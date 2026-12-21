import { test, expect } from '@playwright/test';
import { careerStops, formatTenure } from '../src/content.js';

const companies = ['Synesis IT', 'iQuantile', 'iStoreiSend', 'Innovibiz Inc.', 'Dynamic Infotech', 'Identify BDA'];
const journeyCompanies = [...companies].reverse();
const errorsByPage = new WeakMap();

test.beforeEach(async ({ page }) => {
  const errors = [];
  errorsByPage.set(page, errors);
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test.afterEach(async ({ page }) => {
  expect(errorsByPage.get(page), 'No uncaught browser errors').toEqual([]);
});

async function loadHome(page, baseURL) {
  await page.goto(baseURL || '/');
  await expect(page.locator('#world-loading')).toHaveClass(/loaded/);
  if (page.viewportSize().width <= 860) {
    await expect(page.locator('#world-pane')).toBeHidden();
    await expect(page.locator('canvas.world-canvas')).not.toBeVisible();
    await expect(page.locator('#mobile-world-toggle')).toBeVisible();
    await expect(page.locator('#mobile-world-toggle')).toHaveAttribute('aria-expanded', 'false');
  } else {
    await expect(page.locator('canvas.world-canvas')).toBeVisible();
    await expect(page.locator('.world-label')).toHaveCount(companies.length);
  }
}

async function loadWorld(page, baseURL) {
  await loadHome(page, baseURL);
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('canvas.world-canvas')).toBeVisible();
  await expect(page.locator('.world-label')).toHaveCount(companies.length);
}

async function selectCompany(page, company) {
  const chapter = String(companies.indexOf(company) + 1).padStart(2, '0');
  await page.getByRole('button', { name: `Visit company ${chapter} ${company}`, exact: true }).click();
  await expect(page.locator('#company-name')).toHaveText(company);
}

async function readRoutePosition(world) {
  const { start, end, position } = await world.evaluate(node => ({
    start: Number(node.dataset.routeStart),
    end: Number(node.dataset.routeEnd),
    position: Number(node.dataset.routePosition),
  }));
  expect(start).toBe(0);
  expect(end).toBe(1);
  expect(position).toBeGreaterThanOrEqual(start);
  expect(position).toBeLessThanOrEqual(end);
  return position;
}

async function expectRoadTravel(world, navigate, direction) {
  await readRoutePosition(world);
  await world.evaluate(node => {
    const positions = [Number(node.dataset.routePosition)];
    const collectPosition = () => {
      const position = Number(node.dataset.routePosition);
      if (position !== positions.at(-1)) positions.push(position);
    };
    const observer = new MutationObserver(collectPosition);
    observer.observe(node, { attributes: true, attributeFilter: ['data-route-position'] });
    node.routeTrace = { positions, collectPosition, observer };
  });
  await navigate();
  await expect(world).toHaveAttribute('data-traveling', 'true');
  await expect(world).toHaveAttribute('data-traveling', 'false', { timeout: 30_000 });
  const positions = await world.evaluate(node => {
    const trace = node.routeTrace;
    trace.collectPosition();
    trace.observer.disconnect();
    delete node.routeTrace;
    return trace.positions;
  });
  expect(positions.length, 'Walking visits positions between the origin and destination').toBeGreaterThan(2);
  expect(positions.every(position => position >= 0 && position <= 1), 'Travel stays between the ends of the road').toBe(true);
  expect(direction * (positions.at(-1) - positions[0])).toBeGreaterThan(0);
  expect(positions.slice(1).every((position, index) => direction * (position - positions[index]) >= -0.0001),
    'Travel follows the chronological road in the chosen direction').toBe(true);
}

function worldLabelPeriod(stop) {
  const startYear = stop.start.slice(0, 4);
  const endYear = stop.end?.slice(0, 4) || 'present';
  const dates = startYear === endYear ? startYear : `${startYear}–${endYear}`;
  const country = stop.location === 'Toronto' ? 'Canada' : stop.location.split(', ').at(-1);
  return `${dates} · ${country}`;
}

async function assertSingleViewport(page) {
  const dimensions = await page.evaluate(() => ({
    width: innerWidth, height: innerHeight,
    documentWidth: document.documentElement.scrollWidth,
    documentHeight: document.documentElement.scrollHeight,
    bodyHeight: document.body.scrollHeight,
    x: scrollX, y: scrollY,
  }));
  expect(dimensions.documentWidth, 'No horizontal document overflow').toBeLessThanOrEqual(dimensions.width);
  expect(dimensions.documentHeight, 'Portfolio stays inside the viewport').toBeLessThanOrEqual(dimensions.height);
  expect(dimensions.bodyHeight, 'Only internal panels may scroll').toBeLessThanOrEqual(dimensions.height);
  expect(dimensions.x).toBe(0);
  expect(dimensions.y).toBe(0);
}

async function assertContributionDescriptionsVisible(page, stop) {
  const contribution = page.locator(`[data-role-contributions="${stop.id}"]`);
  if (!stop.highlights.length) {
    await expect(contribution).toHaveCount(0);
    return contribution;
  }
  await expect(contribution.getByRole('heading', { name: 'What I brought to the work', exact: true })).toBeVisible();
  const cards = contribution.locator('.contribution-cards [data-contribution-index]');
  const items = contribution.locator('[data-contribution-takeaway-index]');
  await expect(cards).toHaveCount(stop.highlights.length);
  await expect(items).toHaveCount(stop.highlights.length);
  await expect(contribution.locator(':scope > .contribution-takeaway')).toHaveCount(0);
  expect(await contribution.locator('[data-contribution-index][aria-expanded="true"]').count()).toBeLessThanOrEqual(1);
  for (let index = 0; index < stop.highlights.length; index += 1) {
    const card = cards.nth(index);
    const item = items.nth(index);
    await expect(card.getByText(stop.highlights[index], { exact: true })).toBeVisible();
    await expect(item.getByText('What I carry forward', { exact: true })).toHaveCount(1);
    await expect(item.locator('.contribution-takeaway-copy')).not.toBeEmpty();
    const takeawayId = await item.getAttribute('id');
    expect(takeawayId, 'Each takeaway panel has an addressable ID').toMatch(/\S+/);
    await expect(card, 'Each contribution controls its own inline takeaway').toHaveAttribute('aria-controls', takeawayId);
    expect(await item.evaluate(panel => {
      const card = panel.parentElement.querySelector('[data-contribution-index]');
      return card && card.parentElement === panel.parentElement && card.nextElementSibling === panel;
    }), 'Each takeaway immediately follows its contribution inside the same card').toBe(true);
    const expanded = await card.getAttribute('aria-expanded');
    expect(['true', 'false']).toContain(expanded);
    await expect(item).toHaveJSProperty('hidden', expanded === 'false');
    if (expanded === 'true') await expect(item).toBeVisible();
    else await expect(item).toBeHidden();
  }
  return contribution;
}

test('Meet me today offers email options without changing the selected panel or Journey stop', async ({ page, baseURL }) => {
  await loadHome(page, baseURL);
  const meetMe = page.getByRole('link', { name: 'Meet me today', exact: false });
  await expect(meetMe).toHaveAttribute('id', 'go-today');
  await expect(meetMe).toHaveAttribute('href', 'mailto:saqibmollanazmus@gmail.com');
  await expect(meetMe).toHaveJSProperty('tagName', 'A');
  const originalURL = page.url();

  await meetMe.click();
  const emailDialog = page.getByRole('dialog', { name: 'Send an email', exact: true });
  await expect(emailDialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(emailDialog).not.toBeVisible();
  await expect(meetMe).toBeFocused();
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#profile-view-0 #about-card')).toBeVisible();
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  expect(page.url()).toBe(originalURL);

  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await selectCompany(page, 'iQuantile');
  await meetMe.focus();
  await page.keyboard.press('Enter');
  await expect(emailDialog).toBeVisible();
  await emailDialog.getByRole('button', { name: 'Close email options', exact: true }).click();
  await expect(emailDialog).not.toBeVisible();
  await expect(meetMe).toBeFocused();
  await expect(page.locator('#panel-nav [data-panel="journey"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#company-name')).toHaveText('iQuantile');
  await expect(page.locator('#stop-counter')).toHaveText('02 / 06');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '1');
  expect(page.url()).toBe(originalURL);
});

test('About Me opens at the start of the road and preserves the personal story outside the employer Journey', async ({ page, baseURL }) => {
  await loadHome(page, baseURL);
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await expect(page.locator('#world')).toHaveAttribute('data-traveling', 'false');
  await expect(page.locator('[data-world-home]')).toHaveAttribute('aria-pressed', 'true');
  expect(await readRoutePosition(page.locator('#world'))).toBe(0);
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveText('Home');
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('tab', { name: 'Profile', exact: true })).toHaveAttribute('aria-selected', 'true');
  const about = page.locator('#profile-view-0 #about-card');
  await expect(about).toBeVisible();
  await expect(about.getByRole('heading', { name: 'Molla Nazmus Saqib', exact: true })).toBeVisible();
  await expect(about.locator('.professional-position')).toHaveText('Project & Operations Coordinator');
  await expect(page.locator('.header-actions .resume-link')).toBeVisible();
  const professionalCopy = about.locator('.professional-summary');
  await expect(professionalCopy).toContainText(/marketing, promotional and print jobs.*client requests through delivery and invoicing follow-up/i);
  await expect(professionalCopy).toContainText(/suppliers?/i);
  await expect(professionalCopy).toContainText(/Trello/i);
  await expect(professionalCopy).toContainText(/local same-day delivery/i);
  const evidence = about.locator('.professional-evidence > li');
  await expect(evidence.locator('strong')).toHaveText(['25+', '20+', '6–10', '3']);
  await expect(evidence.locator('span:not(.professional-evidence-icon)')).toHaveText([
    'Clients supported', 'Suppliers coordinated', 'Projects delivered per month', 'Countries in my journey',
  ]);
  await expect(about.locator('button[data-project="human-appeal-ris25-promotion"]')).toHaveCount(0);
  await expect(page.locator('#reading-toggle')).toContainText('Focus on content');
  const desktopPanels = await page.locator('.experience-layout').evaluate(node => {
    const world = node.querySelector('.world-pane').getBoundingClientRect();
    const content = node.querySelector('.sidebar').getBoundingClientRect();
    return { worldWidth: world.width, contentWidth: content.width, contentLeft: content.left, worldLeft: world.left };
  });
  expect(desktopPanels.worldLeft).toBeLessThan(desktopPanels.contentLeft);
  expect(desktopPanels.contentWidth).toBe(560);
  expect(desktopPanels.worldWidth).toBeGreaterThan(desktopPanels.contentWidth);
  await page.setViewportSize({width:1000,height:800});
  await expect.poll(()=>page.locator('.world-label').evaluateAll(labels=>{
    const boxes=labels.filter(label=>getComputedStyle(label).visibility==='visible').map(label=>label.getBoundingClientRect());
    return boxes.reduce((total,a,i)=>total+boxes.slice(i+1).filter(b=>Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)).length,0);
  })).toBe(0);
  await page.setViewportSize({width:1440,height:1000});
  const quickWork = about.locator('.professional-quick-view');
  await expect(about.locator('.professional-personal-links')).toHaveCount(0);
  await expect(about.getByRole('button', { name: 'My story: Bangladesh to Canada', exact: true })).toHaveCount(0);
  await expect(quickWork).toHaveJSProperty('tagName', 'SECTION');
  await expect(quickWork.getByRole('heading', { level: 2, name: 'My work in 30 seconds', exact: true })).toBeVisible();
  await expect(quickWork.locator('details, summary')).toHaveCount(0);
  await expect(quickWork.getByText(/\$55,000/)).toBeVisible();
  await expect(quickWork.getByText(/15 repeat/i)).toBeVisible();
  const workGraphic = quickWork.locator('.professional-workflow');
  await expect(workGraphic).toBeVisible();
  await expect(workGraphic.locator('.professional-workflow-stages li')).toHaveText([
    'Hold / Quoted', 'Order Processing', 'Production', 'Finishing',
    'Ready for delivery/Pick up', 'Invoicing', 'Accounts Payable',
  ]);
  const riskControls = quickWork.locator('.professional-risk-controls');
  await expect(riskControls).toBeVisible();
  for (const label of ['Missing info', 'Rush/Urgent', 'Delivery plan']) {
    await expect(riskControls.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(riskControls).toContainText(/invoic/i);
  await quickWork.getByRole('button', { name: 'Explore Work Process', exact: true }).click();
  await expect(page.locator('#how-i-work')).toBeVisible();
  await expect(page.locator('header #panel-nav [data-panel="work"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('header #panel-nav [data-panel="profile"]').click();
  await expect(about).toBeVisible();
  const storyPanel = page.locator('#profile-view-1');
  const personal = storyPanel.locator('#about-personal');
  await expect(personal).toBeHidden();
  await expect(page.locator('.profile-stat-grid')).toHaveCount(0);
  await expect(about.locator('.about-position')).toHaveCount(0);
  const storyTab = page.getByRole('tab', { name: 'How I got here', exact: true });
  await storyTab.click();
  await expect(storyTab).toHaveAttribute('aria-selected', 'true');
  await expect(about).toBeHidden();
  await expect(personal).toBeVisible();
  await expect(personal).toHaveJSProperty('tagName', 'SECTION');
  await expect(personal.getByRole('heading', { name: 'My story & beyond work', exact: true })).toBeVisible();
  await expect(personal.locator('details, summary')).toHaveCount(0);
  await expect(personal.locator('.about-motivation')).toBeVisible();
  await expect(personal).not.toContainText(/\b(?:Hamilton|Ontario|now live)\b/i);
  expect(await storyPanel.locator('#story-journey, #about-personal').evaluateAll(elements => elements.map(element => element.id)))
    .toEqual(['story-journey', 'about-personal']);
  for (const text of ['Bringing it all together.', 'Bangladesh', 'Canada', '2022', 'Centennial College', 'Sir Sandford Fleming College', 'October 2024', 'Fine Tuned Autos']) {
    await expect(storyPanel).toContainText(text);
  }
  await expect(personal).toContainText(/two months/i);
  await expect(personal.getByRole('link', { name: 'Fine Tuned Autos', exact: true })).toHaveAttribute('href', 'https://finetunedautos.ca/');
  await expect(storyPanel.locator('.story-country')).toHaveText(['Bangladesh', 'Canada']);
  await expect(personal).not.toContainText('Assistant Project Manager');
  await expect(personal).not.toContainText('Where I’m headed');
  await expect(page.locator('.profile-target')).toHaveCount(0);
  await page.getByRole('button', { name: 'Read my story: Bangladesh to Canada', exact: true }).click();
  await expect(page.locator('#about-story-title')).toBeInViewport();
  await expect(page.locator('#about-story-title')).toBeFocused();
  await expect(page.locator('#story-panel-0')).toBeVisible();
  await expect(page.locator('#story-panel-0')).toContainText('North South University');
  await expect(page.locator('#story-panel-0')).toContainText('solve problems systematically');
  await expect(page.locator('#story-panel-0')).toContainText('propose solutions based on their needs');
  await page.locator('[data-story-milestone="1"]').click();
  await expect(page.locator('#story-panel-1')).toBeVisible();
  await expect(page.locator('#story-panel-1')).toContainText('2022');
  await expect(page.locator('#story-panel-1')).toContainText('Centennial College');
  await expect(page.locator('#story-panel-1')).toContainText('Sir Sandford Fleming College');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-story-milestone="2"]')).toBeFocused();
  await expect(page.locator('[data-story-milestone="2"]')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#story-panel-2')).toBeVisible();
  await expect(page.locator('#story-panel-2')).toContainText('Project Coordinator');
  await expect(page.locator('#story-panel-2')).toContainText('Identify BDA');
  await expect(page.locator('#story-journey [role="tabpanel"]:visible')).toHaveCount(1);
  await page.keyboard.press('Home');
  await expect(page.locator('[data-story-milestone="0"]')).toBeFocused();
  await expect(page.locator('#story-panel-0')).toBeVisible();
  await page.keyboard.press('End');
  await expect(page.locator('[data-story-milestone="2"]')).toBeFocused();
  await expect(page.locator('#story-panel-2')).toBeVisible();
  await page.getByRole('button', { name: 'Read about my auto repair learning', exact: true }).click();
  await expect(page.locator('#about-learning-title')).toBeInViewport();
  await expect(page.locator('#about-learning-title')).toBeFocused();
  await assertSingleViewport(page);

  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('#company-card .eyebrow')).toHaveText('06 / Canada');
  await expect(page.locator('#stop-counter')).toHaveText('06 / 06');
  await expect(page.locator('#about-card')).toHaveCount(0);
  await expect(page.locator('#previous-stop')).toBeDisabled();
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Dynamic Infotech');
  await expect(page.locator('#previous-stop')).toBeEnabled();
  await page.locator('#previous-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('#previous-stop')).toBeDisabled();

  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await page.getByRole('tab', { name: 'Profile', exact: true }).click();
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(about).toBeVisible();
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await selectCompany(page, 'Dynamic Infotech');
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await page.locator('.professional-current[data-current-experience]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await page.getByRole('button', { name: 'Nazmus Saqib, About Me', exact: true }).click();
  await expect(about).toBeVisible();
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');

  await page.locator('#reading-toggle').click();
  await expect(page.locator('#reading-view .reading-company')).toHaveCount(companies.length);
  await expect(page.locator('#reading-view > .reading-company').first()).toContainText('06 / Canada');
  await expect(page.locator('#reading-view #about-card')).toHaveCount(0);
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await storyTab.click();
  await expect(personal).toBeVisible();
  await page.locator('[data-story-milestone="2"]').click();
  await storyPanel.getByText('In October 2024,', { exact: false }).scrollIntoViewIfNeeded();
  await assertSingleViewport(page);
});

test('the About Me control returns to the start from every workplace and preserves the remembered Journey stop', async ({ page, baseURL }) => {
  await loadHome(page, baseURL);
  const home = page.getByRole('button', { name: 'Go to About Me', exact: true });
  await expect(home).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await expect(page.locator('#world')).toHaveAttribute('data-traveling', 'false');
  expect(await readRoutePosition(page.locator('#world'))).toBe(0);

  for (const company of companies) {
    await selectCompany(page, company);
    await expect(page.locator('#company-name')).toHaveText(company);
    const companyPosition = await readRoutePosition(page.locator('#world'));
    expect(companyPosition).toBeGreaterThan(0);
    await expect(home).toHaveAttribute('aria-pressed', 'false');
    await home.click();
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
    expect(await readRoutePosition(page.locator('#world'))).toBe(0);
    await expect(home).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('tab', { name: 'Profile', exact: true })).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#profile-view-0 #about-card')).toBeVisible();
    await page.locator('#panel-nav button[data-panel="journey"]').click();
    await expect(page.locator('#company-name')).toHaveText(company);
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', String(companies.indexOf(company)));
    expect(await readRoutePosition(page.locator('#world'))).toBeCloseTo(companyPosition, 6);
  }

  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await page.getByRole('tab', { name: 'How I got here', exact: true }).click();
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await expect(page.getByRole('tab', { name: 'How I got here', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await home.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('tab', { name: 'Profile', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await page.getByRole('button', { name: 'Nazmus Saqib, About Me', exact: true }).click();
  await expect(page.locator('#profile-view-0 #about-card')).toBeVisible();
  await expect(home).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await assertSingleViewport(page);
});

test('animated travel follows the chronological road in both directions and returns home from exploration', async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await loadHome(page, baseURL);
  const world = page.locator('#world');
  await expect(world).toHaveAttribute('data-active-station', '-1');
  await expect(world).toHaveAttribute('data-traveling', 'false');
  expect(await readRoutePosition(world)).toBe(0);
  await expectRoadTravel(world, () => page.locator('.professional-current[data-current-experience]').click(), 1);
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  expect(await readRoutePosition(world)).toBe(1);
  await expectRoadTravel(world, () => selectCompany(page, 'Synesis IT'), -1);
  await expect(world).toHaveAttribute('data-active-station', '0');
  await expect(page.getByRole('button', { name: 'Visit company 01 Synesis IT', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#travel-status')).toHaveText('At Synesis IT');
  const firstEmployer = await readRoutePosition(world);
  expect(firstEmployer).toBeGreaterThan(0);
  expect(firstEmployer).toBeLessThan(1);
  await expectRoadTravel(world, () => page.locator('#previous-stop').click(), 1);
  await expect(page.locator('#company-name')).toHaveText('iQuantile');
  await expect(world).toHaveAttribute('data-active-station', '1');
  await expect(page.locator('#travel-status')).toHaveText('At iQuantile');
  await page.locator('#explore-toggle').click();
  await expect(page.locator('#explore-toggle')).toHaveAttribute('aria-pressed', 'true');
  await expectRoadTravel(world, () => page.getByRole('button', { name: 'Go to About Me', exact: true }).click(), -1);
  await expect(world).toHaveAttribute('data-active-station', '-1');
  await expect(page.locator('#explore-toggle')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#touch-controls')).toBeHidden();
  await expect(page.locator('#profile-view-0 #about-card')).toBeVisible();
  expect(await readRoutePosition(world)).toBe(0);
  await expect(page.getByRole('button', { name: 'Go to About Me', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await assertSingleViewport(page);
});

test('Journey and the map show six employers in reverse career order', async ({ page, baseURL }) => {
  expect(careerStops.map(stop => stop.company)).toEqual(companies);
  await loadWorld(page, baseURL);
  const labels = page.locator('.world-label');
  await expect(labels).toHaveCount(companies.length);
  await expect(labels.locator('.world-label-name')).toHaveText(companies.map((company, index) => `0${index + 1} ${company}`).reverse());
  await expect(labels.locator('.world-label-period')).toHaveText([...careerStops].reverse().map(worldLabelPeriod));
  const home = page.getByRole('button', { name: 'Go to About Me', exact: true });
  await expect(home).toHaveText('About Me');
  await expect(home).toBeVisible();
  await expect(page.locator('.journey-footer')).toHaveCount(0);
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('#company-role')).toHaveText('Project Coordinator');
  const identifyProjectTitles = [
    'Promotional materials',
    'Multi-city events',
    'Invoice discrepancy',
    'Supplier coordination',
    'Project risks & changes',
    'Request to delivery',
  ];
  await expect(page.locator('#company-card .project-chips button')).toHaveText(identifyProjectTitles);
  const dynamicProjectTitles = ['Suzy Store Setup', 'Industrial Site Network Support', 'Retail technology health checks'];
  await expect(page.locator('#company-dates')).toHaveText('Oct 2024–Present');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '5');
  await expect(page.locator('#previous-stop')).toHaveAttribute('aria-label', 'More recent role');
  await expect(page.locator('#previous-stop')).toBeDisabled();

  const positions = [];
  for (const [index, company] of journeyCompanies.entries()) {
    if (index > 0) {
      await expect(page.locator('#next-stop')).toContainText('Previous role');
      await page.locator('#next-stop').click();
    }
    const station = companies.indexOf(company);
    const stop = careerStops[station];
    await expect(page.locator('#company-name')).toHaveText(company);
    await expect(page.locator('#company-role')).toHaveText(stop.role);
    await expect(page.locator('#company-dates')).toHaveText(stop.period);
    await expect(page.locator('#company-role')).toHaveJSProperty('tagName', 'H2');
    await expect(page.locator('#company-name')).toHaveJSProperty('tagName', 'P');
    expect(await page.locator('#company-role').evaluate(role => Boolean(role.compareDocumentPosition(document.querySelector('#company-name')) & Node.DOCUMENT_POSITION_FOLLOWING)), 'The position title precedes the employer, as in an experience entry').toBe(true);
    await expect(page.locator('#stop-counter')).toHaveText(`0${journeyCompanies.length - index} / 06`);
    const chapter = `0${station + 1}`;
    await expect(page.locator('#company-card .eyebrow')).toHaveText(`${chapter} / ${stop.location}`);
    const projectLinks = page.locator('#company-card > .job-dates + .company-projects .project-chips button.button-dark');
    expect(await projectLinks.evaluateAll(links => links.map(link => link.dataset.project))).toEqual(stop.projectIds);
    await expect(page.locator('#world')).toHaveAttribute('data-active-company', company);
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', String(station));
    positions[station] = await readRoutePosition(page.locator('#world'));
    if (index > 0) expect(positions[station]).toBeLessThan(positions[station + 1]);
    if (company === 'iStoreiSend') await expect(page.locator('canvas.world-canvas')).toHaveAttribute('aria-label', /automated fulfillment.*robotic parcel handler/i);
    if (company === 'Dynamic Infotech') {
      await expect(page.locator('#company-card .employment-type')).toHaveText('Part-time · Overlapping roles');
      await expect(page.locator('canvas.world-canvas')).toHaveAttribute('aria-label', /desktop computer setup.*server rack/i);
      await expect(projectLinks).toHaveText(dynamicProjectTitles);
    }
    const worldLabel = page.getByRole('button', { name: `Visit company ${chapter} ${company}`, exact: true });
    await expect(worldLabel).toHaveAttribute('aria-pressed', 'true');
    await assertContributionDescriptionsVisible(page, stop);
    await expect(page.locator('#company-card .profile-stat-grid')).toHaveCount(company === 'Identify BDA' ? 1 : 0);
    if (index > 0) await expect(page.locator('#previous-stop')).toBeEnabled();
  }
  expect(positions[0]).toBeGreaterThan(0);
  expect(positions.at(-1)).toBe(1);
  await expect(page.locator('#company-dates')).toHaveText('Aug 2020–Nov 2021');
  await expect(page.locator('#company-tenure')).toHaveText('1 yr 4 mos');
  await expect(page.locator('#next-stop')).toContainText('Back to current role');
  await page.locator('#previous-stop').click();
  await expect(page.locator('#company-name')).toHaveText('iQuantile');
  await expect(page.locator('#stop-counter')).toHaveText('02 / 06');
  expect(await readRoutePosition(page.locator('#world'))).toBeCloseTo(positions[1], 6);
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Synesis IT');
  expect(await readRoutePosition(page.locator('#world'))).toBeCloseTo(positions[0], 6);
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  expect(await readRoutePosition(page.locator('#world'))).toBe(1);
  await expect(page.locator('#stop-counter')).toHaveText('06 / 06');
  await expect(page.locator('#previous-stop')).toBeDisabled();

  await page.locator('#reading-toggle').click();
  const readingCards = page.locator('#reading-view > .reading-company');
  await expect(readingCards).toHaveCount(companies.length);
  expect(await readingCards.evaluateAll(cards => cards.map(card => card.dataset.stop))).toEqual(['identify', 'dynamic', 'innovibiz', 'istoreisend', 'iquantile', 'synesis']);
  const journeyStops = [...careerStops].reverse();
  await expect(readingCards.locator('h2.company-position')).toHaveText(journeyCompanies.map(company => journeyStops.find(stop => stop.company === company).role));
  await expect(readingCards.locator('p.company-employer')).toHaveText(journeyCompanies);
  await expect(readingCards.locator('.job-dates > span:first-child')).toHaveText(journeyStops.map(stop => stop.period));
  await expect(readingCards.locator(':scope > .job-dates + .company-projects')).toHaveCount(companies.length);
  await expect(readingCards.first().locator('.project-chips button')).toHaveText(identifyProjectTitles);
  await expect(page.locator('#reading-view [data-stop="dynamic"] .project-chips button')).toHaveText(dynamicProjectTitles);
  await expect(page.locator('#reading-view [data-stop="dynamic"] .employment-type')).toHaveText('Part-time · Overlapping roles');
  await expect(readingCards.locator(':scope > .job-dates + .company-projects [data-project="identify"]')).toBeVisible();
  await expect(page.locator('#reading-view [data-stop="innovibiz"] .employment-type')).toHaveText('Part-time');
  await expect(page.locator('#reading-view')).not.toContainText(/\bUPS\b|Staples/i);
  await expect(readingCards.first()).toContainText('06 / Canada');
  await expect(readingCards.last()).toContainText('01 / Dhaka, Bangladesh');
  await page.locator('#reading-toggle').click();

  await selectCompany(page, 'Synesis IT');
  await expect(page.locator('#company-dates')).toHaveText('Aug 2020–Nov 2021');
  await expect(page.locator('#company-tenure')).toHaveText('1 yr 4 mos');
  await expect(page.locator('#company-role')).toHaveText('UX Intern → UX Designer');
  await expect(page.getByRole('button', { name: 'Read BIWTA project story' })).toBeVisible();
  await selectCompany(page, 'Dynamic Infotech');
  await expect(page.locator('#company-card')).toContainText('Overlapping roles');

  await selectCompany(page, 'Innovibiz Inc.');
  await expect(page.locator('#company-card')).toHaveAttribute('data-stop', 'innovibiz');
  await expect(page.locator('#company-card .eyebrow')).toHaveText('04 / Toronto');
  await expect(page.locator('#company-card .employment-type')).toHaveText('Part-time');
  await expect(page.locator('#company-tenure')).toHaveText('7 mos');
  await expect(page.locator('#company-card [data-project]')).toHaveCount(1);
  await expect(page.locator('#company-card [data-project="mideast-fashion"]')).toBeVisible();
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '3');
  await expect(page.locator('canvas.world-canvas')).toHaveAttribute('aria-label', /UX design desk.*wireframes/i);
  await page.locator('#previous-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Dynamic Infotech');
  await page.locator('#previous-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Dynamic Infotech');
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Innovibiz Inc.');
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('iStoreiSend');
  await assertSingleViewport(page);
});

test('contribution cards keep their takeaways inline and remain independent in reading view', async ({ page, baseURL }) => {
  await loadWorld(page, baseURL);
  await selectCompany(page, 'Synesis IT');
  const contribution = await assertContributionDescriptionsVisible(page, careerStops[0]);
  expect(await contribution.evaluate(element => element.closest('details'))).toBeNull();
  await expect(contribution.locator('summary, details')).toHaveCount(0);
  const cards = contribution.locator('[data-contribution-index]');
  const items = contribution.locator('[data-contribution-takeaway-index]');
  await expect(cards).toHaveCount(3);
  await expect(contribution.locator('[data-contribution-index][aria-expanded="true"]')).toHaveCount(1);
  const takeawayCopies = contribution.locator('.contribution-takeaway-copy');
  const originalTakeaways = await takeawayCopies.allTextContents();

  await cards.nth(1).hover();
  await expect(cards.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(items.nth(1)).toBeVisible();
  await expect(items.nth(0)).toBeHidden();
  await expect(contribution.locator('[data-contribution-takeaway-index]:not([hidden])')).toHaveCount(1);
  await expect(takeawayCopies).toHaveText(originalTakeaways);
  await assertContributionDescriptionsVisible(page, careerStops[0]);

  await cards.nth(1).focus();
  await page.keyboard.press('ArrowRight');
  await expect(cards.nth(2)).toBeFocused();
  await expect(cards.nth(2)).toHaveAttribute('aria-expanded', 'true');
  await expect(items.nth(2)).toBeVisible();
  await page.keyboard.press('Home');
  await expect(cards.nth(0)).toBeFocused();
  await expect(items.nth(0)).toBeVisible();
  await expect(takeawayCopies).toHaveText(originalTakeaways);
  await page.keyboard.press('End');
  await expect(cards.nth(2)).toBeFocused();
  await expect(cards.nth(2)).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Enter');
  await expect(cards.nth(2)).toHaveAttribute('aria-expanded', 'false');
  await expect(items.nth(2)).toBeHidden();
  await page.keyboard.press('Space');
  await expect(cards.nth(2)).toHaveAttribute('aria-expanded', 'true');
  await expect(items.nth(2)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(cards.nth(2)).toBeFocused();
  await expect(cards.nth(2)).toHaveAttribute('aria-expanded', 'false');
  await expect(contribution.locator('[data-contribution-takeaway-index]:not([hidden])')).toHaveCount(0);
  await expect(takeawayCopies).toHaveText(originalTakeaways);
  await assertContributionDescriptionsVisible(page, careerStops[0]);
  await page.keyboard.press('Space');

  await page.locator('#reading-toggle').click();
  await expect(page.locator('#reading-view .profile-stat-grid')).toHaveCount(1);
  const readingIdentify = page.locator('#reading-view [data-stop="identify"]');
  await expect(readingIdentify.locator('.profile-stat-grid')).toBeVisible();
  await expect(readingIdentify.locator('.profile-stat-grid > .profile-stat')).toHaveCount(2);
  await expect(readingIdentify.getByRole('list', { name: /coordination workflow/i })).toHaveCount(1);
  await expect(readingIdentify.locator('.identify-workflow-stages')).toHaveCount(1);
  await expect(readingIdentify.locator('.company-workflow + .role-contributions')).toHaveCount(1);
  await expect(readingIdentify.locator('[data-project="identify"]')).toHaveCount(1);
  await expect(page.locator('#reading-view .role-contributions')).toHaveCount(6);
  await expect(page.locator('#reading-view [data-contribution-takeaway-index]')).toHaveCount(careerStops.reduce((total, stop) => total + stop.highlights.length, 0));
  const first = await assertContributionDescriptionsVisible(page, careerStops[0]);
  const second = await assertContributionDescriptionsVisible(page, careerStops[1]);
  const secondTakeaways = await second.locator('.contribution-takeaway-copy').allTextContents();
  const secondSelection = await second.locator('[data-contribution-index][aria-expanded="true"]').getAttribute('data-contribution-index');
  const current = Number(await first.locator('[data-contribution-index][aria-expanded="true"]').getAttribute('data-contribution-index'));
  await first.locator('[data-contribution-index]').nth((current + 1) % 3).hover();
  await expect(second.locator('.contribution-takeaway-copy')).toHaveText(secondTakeaways);
  await expect(second.locator(`[data-contribution-index="${secondSelection}"]`)).toHaveAttribute('aria-expanded', 'true');
  await expect(second.locator(`[data-contribution-takeaway-index="${secondSelection}"]`)).toBeVisible();
  await expect(first.locator('[data-contribution-index][aria-expanded="true"]')).toHaveCount(1);
  await expect(first.locator('[data-contribution-takeaway-index]:not([hidden])')).toHaveCount(1);
  for (const stop of careerStops) await assertContributionDescriptionsVisible(page, stop);
  const ids = await page.locator('#reading-view .role-contributions [id]').evaluateAll(elements => elements.map(element => element.id));
  expect(new Set(ids).size, 'Contribution controls and inline panels have unique IDs in reading view').toBe(ids.length);
  await assertSingleViewport(page);
});

test('contribution takeaways open on hover and keyboard focus and remain dismissible', async ({ page, baseURL }) => {
  await loadWorld(page, baseURL);
  const stop = careerStops.find(stop => stop.id === 'identify');
  const contribution = await assertContributionDescriptionsVisible(page, stop);
  const cards = contribution.locator('[data-contribution-index]');
  const panels = contribution.locator('[data-contribution-takeaway-index]');
  await expect(panels.nth(0)).toContainText(/client’s approval before production/i);

  await cards.nth(1).hover();
  await expect(cards.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(panels.nth(1)).toBeVisible();
  await expect(panels.nth(0)).toBeHidden();
  await contribution.locator('.contribution-heading').hover();
  await expect(panels.nth(1), 'Moving off the card does not remove a takeaway while it is being read').toBeVisible();

  await cards.nth(0).hover();
  await cards.nth(0).click();
  await expect(cards.nth(0), 'A pointer click can collapse the hovered disclosure without focus reopening it').toHaveAttribute('aria-expanded', 'false');
  await expect(panels.nth(0)).toBeHidden();
  await cards.nth(0).click();
  await expect(panels.nth(0)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(cards.nth(0)).toBeFocused();
  await expect(panels.nth(0)).toBeHidden();
  await page.keyboard.press('Tab');
  await expect(cards.nth(1)).toBeFocused();
  await expect(cards.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(panels.nth(1)).toBeVisible();
  await assertContributionDescriptionsVisible(page, stop);
});

test('contribution takeaways open on the first phone tap and close on the next tap', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await loadWorld(page, baseURL);
    const stop = careerStops.find(stop => stop.id === 'identify');
    const contribution = await assertContributionDescriptionsVisible(page, stop);
    const cards = contribution.locator('[data-contribution-index]');
    const panels = contribution.locator('[data-contribution-takeaway-index]');
    await cards.nth(1).tap();
    await expect(cards.nth(1), 'Touch focus must not open and immediately toggle the same panel closed').toHaveAttribute('aria-expanded', 'true');
    await expect(panels.nth(1)).toBeVisible();
    await expect(panels.nth(0)).toBeHidden();
    await cards.nth(1).tap();
    await expect(cards.nth(1)).toHaveAttribute('aria-expanded', 'false');
    await expect(panels.nth(1)).toBeHidden();
    await cards.nth(3).tap();
    await expect(panels.nth(3)).toBeVisible();
    await assertContributionDescriptionsVisible(page, stop);
    await assertSingleViewport(page);
    expect(errors).toEqual([]);
  } finally {
    await context.close();
  }
});

test('the character renders movement with on-screen and focused keyboard controls', async ({ page, baseURL }) => {
  await loadWorld(page, baseURL);
  await selectCompany(page, 'iStoreiSend');
  await expect(page.locator('#pause-world')).toHaveAttribute('aria-label', 'Resume scene animation');
  await page.locator('#explore-toggle').click();
  await expect(page.locator('#explore-toggle')).toHaveAttribute('aria-pressed', 'true');
  const canvas = page.locator('canvas.world-canvas');
  const world = page.locator('#world');
  const buttons = page.locator('#touch-controls button:visible');
  await expect(buttons).toHaveCount(2);
  const forward = page.getByRole('button', { name: 'Move forward', exact: true });
  const back = page.getByRole('button', { name: 'Move back', exact: true });
  await expect(forward).toHaveAttribute('data-direction', 'up');
  await expect(back).toHaveAttribute('data-direction', 'down');
  await expect(canvas).toBeFocused();
  const beforePosition = await readRoutePosition(world);
  const beforeTouch = await canvas.screenshot();
  await forward.click();
  const forwardPosition = await readRoutePosition(world);
  expect(forwardPosition).toBeGreaterThan(beforePosition);
  const afterTouch = await canvas.screenshot();
  expect(beforeTouch.equals(afterTouch), 'A single step changes the rendered character').toBe(false);
  await canvas.focus();
  await page.keyboard.press('ArrowRight');
  const keyboardPosition = await readRoutePosition(world);
  expect(keyboardPosition).toBeGreaterThan(forwardPosition);
  const afterKeyboard = await canvas.screenshot();
  expect(afterTouch.equals(afterKeyboard), 'Focused arrow keys move the rendered character').toBe(false);
  await page.keyboard.press('ArrowLeft');
  const arrowBackPosition = await readRoutePosition(world);
  expect(arrowBackPosition).toBeLessThan(keyboardPosition);
  await back.click();
  const backPosition = await readRoutePosition(world);
  expect(backPosition).toBeLessThan(arrowBackPosition);
  await canvas.focus();
  await page.keyboard.press('d');
  const wasdPosition = await readRoutePosition(world);
  expect(wasdPosition).toBeGreaterThan(backPosition);
  await page.keyboard.press('a');
  expect(await readRoutePosition(world)).toBeLessThan(wasdPosition);

  await page.locator('#explore-toggle').click();
  await selectCompany(page, 'Identify BDA');
  await page.locator('#explore-toggle').click();
  expect(await readRoutePosition(world)).toBe(1);
  await forward.click();
  expect(await readRoutePosition(world)).toBe(1);
  await canvas.focus();
  await page.keyboard.press('ArrowRight');
  expect(await readRoutePosition(world)).toBe(1);
  await page.getByRole('button', { name: 'Go to About Me', exact: true }).click();
  await page.locator('#explore-toggle').click();
  expect(await readRoutePosition(world)).toBe(0);
  await back.click();
  expect(await readRoutePosition(world)).toBe(0);
  await canvas.focus();
  await page.keyboard.press('ArrowLeft');
  expect(await readRoutePosition(world)).toBe(0);
  await assertSingleViewport(page);
});

test('company project actions open details and return focus to the selected employer card', async ({ page, request, baseURL }) => {
  await loadWorld(page, baseURL);
  await selectCompany(page, 'Synesis IT');
  const biwta = page.getByRole('button', { name: 'Read BIWTA project story' });
  await biwta.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('#dialog-title')).toHaveText('BIWTA');
  await expect(page.getByRole('dialog')).toContainText('Individual project');
  await page.getByText('Explore the prototype screens', { exact: true }).click();
  await expect(page.locator('.project-gallery figure')).toHaveCount(17);
  for (const src of await page.locator('.project-gallery img').evaluateAll(images => images.map(image => image.src))) {
    const result = await request.get(src);
    expect(result.status()).toBe(200);
    expect(result.headers()['content-type']).toContain('image/webp');
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(biwta).toBeFocused();
  await expect(page.locator('#company-name')).toHaveText('Synesis IT');
  await page.locator('#previous-stop').click();
  await page.getByRole('button', { name: 'Read Quantibly project story' }).click();
  await expect(page.getByRole('dialog')).toContainText('Internal product details stay confidential');
  await page.locator('#dialog-close').click();
  await selectCompany(page, 'Identify BDA');
  const workflow = page.locator('.identify-workflow-stages');
  for (const stage of ['Understand', 'Design & source', 'Coordinate', 'Deliver']) {
    await expect(workflow.getByText(stage, { exact: true })).toBeVisible();
  }
  const workflowNote = page.locator('.identify-workflow-preview figcaption');
  await expect(workflowNote).toContainText(/needed artwork.*looked for suppliers while working with designers.*feedback/i);
  await expect(workflowNote).toContainText(/client approved the artwork.*confirmed the specs.*sent the job to production/i);
  const conference = page.getByRole('button', { name: 'Read Promotional materials project story', exact: true });
  await conference.click();
  await expect(page.locator('#dialog-title')).toHaveText('Coordinating Human Appeal Canada’s Marketing and Promotional Materials');
  await page.locator('#dialog-close').click();
  const exploreFlow = page.getByRole('button', { name: 'Read Request to delivery project story', exact: true });
  await exploreFlow.click();
  await expect(page.getByRole('dialog')).toContainText('Project Coordinator');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('20+ external vendors');
  await expect(dialog).toContainText(/briefed designers.*client feedback.*final client approval before production/i);
  await expect(dialog.locator('[data-working-controls]')).toContainText(/Confirmed specifications, dimensions and artwork version before production release/i);
  await page.locator('#dialog-close').click();
  await expect(exploreFlow).toBeFocused();
  await assertSingleViewport(page);
});

test('BIWTA and eReturn connect needs, persona stories, and design evidence with keyboard controls', async ({ page, baseURL }) => {
  await loadWorld(page, baseURL);
  await page.locator('#panel-nav button[data-panel="projects"]').click();
  await page.locator('button[data-filter="digital"]').click();
  for (const [id, title] of [['biwta', 'BIWTA'], ['ereturn', 'eReturn']]) {
    const trigger = page.locator(`.case-open[data-project="${id}"]`);
    await trigger.click();
    const dialog = page.getByRole('dialog');
    for (const heading of ['Requirements analysis', 'Research, learnings, and findings', 'User personas', 'Design thinking process', 'Initial sketch study', 'From challenges to design solutions', 'Site map and information architecture', 'Inspiration board']) {
      await expect(dialog.getByRole('heading', { name: heading, exact: true, includeHidden: true })).toHaveCount(1);
    }
    await expect(dialog.locator(`#case-${id}-personas .study-reconstruction-tag`)).toContainText('Reconstructed role profiles');
    const stage = dialog.locator('[data-study-process-select]').nth(1);
    await stage.focus();
    await page.keyboard.press('Enter');
    await expect(stage).toHaveAttribute('aria-pressed', 'true');
    await expect(dialog.locator('[data-study-process-detail="1"]')).toBeVisible();

    const personaControls = dialog.locator('[data-study-persona-select]');
    for (let index = 0; index < await personaControls.count(); index += 1) {
      const control = personaControls.nth(index);
      await control.focus();
      await page.keyboard.press('Enter');
      await expect(control).toHaveAttribute('aria-pressed', 'true');
      await expect(dialog.locator('[data-study-persona-detail]:visible')).toHaveCount(1);
      const profile = dialog.locator('[data-study-persona-detail]').nth(index);
      await expect(profile.locator('.study-persona-story')).toBeVisible();
      await expect(profile.locator('.study-persona-evidence')).toBeVisible();
      await expect(profile.locator('.study-persona-user-story')).toBeVisible();
      await expect(profile.getByRole('heading', { name: 'Design response', exact: true })).toHaveCount(1);
    }

    const sketch = dialog.locator(`#case-${id}-sketches`);
    await expect(sketch.locator('.study-structure-details')).toBeVisible();
    const annotation = sketch.locator('[data-study-sketch-select]').last();
    await annotation.focus();
    await page.keyboard.press('Space');
    await expect(annotation).toHaveAttribute('aria-pressed', 'true');
    await expect(sketch.locator('[data-sketch-region].is-selected')).toHaveCount(1);
    await expect(dialog.locator(`#case-${id}-sitemap`).getByRole('heading', { name: 'Site map and information architecture', exact: true })).toBeVisible();
    const leaf = dialog.locator('[data-study-map-select]').last();
    await leaf.click();
    await expect(leaf).toHaveAttribute('aria-pressed', 'true');
    await expect(dialog.locator('[data-study-map-status]')).not.toContainText('Select an area');
    const direction = dialog.locator('[data-study-inspiration-select]').last();
    await direction.click();
    await expect(direction).toHaveAttribute('aria-pressed', 'true');
    await dialog.locator(`a[href="#case-${id}-requirements"]`).click();
    const requirements = dialog.locator(`#case-${id}-requirements`);
    await expect(requirements.getByRole('heading', { name: 'Requirements analysis', exact: true })).toBeFocused();
    const requirement = requirements.locator('.study-requirement').first();
    await expect(requirement.locator('dd').first()).toBeVisible();
    if (id === 'biwta') {
      const prototypeGallery = dialog.locator('.project-gallery [data-study-portal-detail]:visible [data-study-gallery]');
      await expect(prototypeGallery.locator('[data-study-picture-detail]:visible')).toHaveCount(1);
      const lastImage = prototypeGallery.locator('[data-study-picture-select]').last();
      await lastImage.focus();
      await page.keyboard.press('Space');
      await expect(lastImage).toHaveAttribute('aria-pressed', 'true');
      await expect(prototypeGallery.locator('[data-study-picture-detail]:visible')).toHaveCount(1);
      await expect(prototypeGallery.locator('[data-study-picture-status]')).toContainText('8 of 8');
    } else {
      const sketchGallery = sketch.locator('[data-study-gallery]').first();
      await expect(sketchGallery.locator('[data-study-picture-select]')).toHaveCount(3);
      await sketchGallery.locator('[data-study-picture-select]').last().click();
      await expect(sketchGallery.locator('[data-study-picture-detail]:visible')).toHaveCount(1);
      await expect(sketchGallery.locator('[data-study-picture-status]')).toContainText('3 of 3');
    }
    const ids = await dialog.locator('[id]').evaluateAll(elements => elements.map(element => element.id));
    expect(new Set(ids).size, 'Case-study controls and sections have unique IDs').toBe(ids.length);
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  }
  await assertSingleViewport(page);
});

for (const viewport of [{ width: 1440, height: 1000 }, { width: 360, height: 740 }]) {
  test(`eReturn ${viewport.width}px registration scenarios preserve the source handoffs and readable evidence`, async ({ page, request, baseURL }) => {
    await page.setViewportSize(viewport);
    await loadWorld(page, baseURL);
    await page.locator('#panel-nav button[data-panel="projects"]').click();
    await page.locator('button[data-filter="digital"]').click();
    const trigger = page.locator('.case-open[data-project="ereturn"]');
    await trigger.click();
    const dialog = page.getByRole('dialog');
    const journeys = dialog.locator('#case-ereturn-registrationJourneys');
    await expect(journeys).toHaveCount(1);
    await expect(dialog.locator('.study-persona-story')).toHaveCount(3);
    await expect(dialog.locator('.study-persona-user-story')).toHaveCount(3);
    await expect(dialog.locator('#case-ereturn-planningArtifacts img')).not.toHaveCount(0);
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);

    const controls = journeys.locator('[data-study-journey-select]');
    const panels = journeys.locator('[data-study-journey-detail]');
    await expect(controls).toHaveCount(3);
    const sourceFiles = ['registration-matched-original.webp', 'registration-mismatch-original.webp', 'registration-non-nid-original.webp'];
    for (let index = 0; index < 3; index += 1) {
      const control = controls.nth(index);
      await control.focus();
      await page.keyboard.press(index % 2 ? 'Space' : 'Enter');
      await expect(control).toBeFocused();
      await expect(control).toHaveAttribute('aria-pressed', 'true');
      await expect(journeys.locator('[data-study-journey-select][aria-pressed="true"]')).toHaveCount(1);
      await expect(journeys.locator('[data-study-journey-detail]:visible')).toHaveCount(1);
      const panel = panels.nth(index);
      await expect(panel).toBeVisible();
      await expect(control).toHaveAttribute('aria-controls', await panel.getAttribute('id'));
      await expect(journeys.locator('[data-study-journey-status]')).toContainText(await control.locator('strong').textContent());
      await expect(panel.locator('.study-journey-steps')).toContainText(index === 2 ? 'Tax Circle' : 'OTP');
      if (index === 1) await expect(panel).toContainText(/correct|another/i);
      if (index === 2) {
        await expect(panel).toContainText('DCT');
        await expect(panel.locator('.study-picture img[src$="registration-circle-original.webp"]')).toHaveCount(1);
      }
      const sourceImage = panel.locator(`.study-picture img[src$="${sourceFiles[index]}"]`);
      await sourceImage.scrollIntoViewIfNeeded();
      await expect.poll(() => sourceImage.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
      await expect(sourceImage.locator('..')).toHaveAttribute('target', '_blank');
    }

    const prefix = new URL(baseURL || page.url()).pathname.replace(/\/?$/, '/');
    const sources = await dialog.locator('img').evaluateAll(images => [...new Set(images.map(image => image.src))]);
    expect(sources.length, 'The case study includes original source diagrams and sketch/prototype evidence').toBeGreaterThan(5);
    for (const source of sources) {
      expect(new URL(source).pathname.startsWith(prefix), 'Case-study assets respect the deployment base path').toBe(true);
      if (viewport.width === 1440) {
        const response = await request.get(source);
        expect(response.ok(), `Case-study image resolves: ${new URL(source).pathname}`).toBe(true);
        expect(response.headers()['content-type']).toMatch(/^image\//);
      }
    }
    for (const image of await dialog.locator('img:visible').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(element => element.complete && element.naturalWidth > 0)).toBe(true);
    }
    const overflow = await dialog.locator('#dialog-content, .study-persona, .study-journey-panel:visible, .study-picture, .study-sitemap').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => ({ className: element.className, width: element.clientWidth, scrollWidth: element.scrollWidth })));
    expect(overflow, 'Stories, routes, maps, and source images remain readable without horizontal overflow').toEqual([]);
    await assertSingleViewport(page);
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  });
}

test('personal profile, qualifications, Identify coordination, projects, and contact remain in one viewport', async ({ page, request, baseURL }) => {
  await loadWorld(page, baseURL);
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('.profile-stat-grid')).toHaveCount(1);
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveText('Home');
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  const detail = page.locator('#sidebar-body');
  const profile = page.locator('#profile-view-0');
  await expect(profile.locator('#about-card')).toBeVisible();
  await expect(page.locator('.profile-stat-grid')).toHaveCount(0);
  await expect(profile).toBeVisible();
  await expect(page.locator('#profile-explorer > [role="tablist"] [role="tab"]')).toHaveText(['Profile', 'How I got here']);
  await expect(page.locator('#profile-explorer > .profile-view')).toHaveCount(2);
  const sectionIds = await profile.locator('#about-card, #profile-education, #profile-skills, #profile-tools, #profile-learning')
    .evaluateAll(elements => elements.map(element => element.id));
  expect(sectionIds).toEqual(['about-card', 'profile-education', 'profile-skills', 'profile-tools', 'profile-learning']);
  await expect(profile.locator('details, summary')).toHaveCount(0);
  const education = profile.locator('#profile-education');
  await expect(education.getByRole('heading', { level: 2, name: 'Education', exact: true })).toBeVisible();
  await expect(education.locator('.profile-education-card')).toHaveCount(3);
  for (const qualification of ['Computer Science & Engineering', 'Sir Sandford Fleming College', 'Centennial College']) {
    await expect(education.getByText(qualification, { exact: true })).toBeVisible();
  }
  await expect(education.getByText('Interactive Media Management', { exact: true })).toBeVisible();
  await expect(education.locator('[data-project="cozey"]')).toHaveCount(0);
  const skillsPanel = profile.locator('#profile-skills');
  await expect(skillsPanel).toBeVisible();
  await expect(page.locator('.profile-stat-grid')).toHaveCount(0);
  const strengthCards = skillsPanel.locator('.profile-skill-card');
  await expect(strengthCards).toHaveCount(4);
  await expect(skillsPanel.locator('details, summary')).toHaveCount(0);
  for (const card of await strengthCards.all()) {
    await expect(card.getByRole('heading', { level: 3 })).toBeVisible();
    await expect(card.locator('.profile-skill-body > p')).toBeVisible();
    for (const tag of await card.locator('.profile-skill-tags > li').all()) await expect(tag).toBeVisible();
  }
  await expect(skillsPanel).toContainText(/pric[^.]*negotiat|negotiat[^.]*pric/i);
  const tools = profile.locator('#profile-tools');
  await expect(tools.locator('#profile-tools-title')).toBeVisible();
  await expect(tools.locator('.profile-tools-groups > article')).toHaveCount(4);
  for (const tool of ['Microsoft Project', 'Trello', 'Microsoft Excel', 'Wave', 'SharePoint', 'Adobe XD']) {
    await expect(tools).toContainText(tool);
  }
  await expect(profile.locator('.profile-ai-practice')).toContainText(/How I use AI/i);
  await expect(profile.getByRole('heading', { name: 'Teaching design skills', exact: true })).toHaveCount(0);
  await expect(profile.locator('.profile-learning-card')).toHaveCount(2);
  await expect(profile.locator('.credentials')).toHaveCount(0);
  await expect(profile).not.toContainText(/UI \/ UX Design Specialization|CalArts · Coursera|Complete Web & Mobile Designer|User Experience Design Essentials/i);
  await page.locator('[data-profile-tab="0"]').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-profile-tab="1"]')).toBeFocused();
  await expect(page.locator('[data-profile-tab="1"]')).toHaveAttribute('aria-selected', 'true');
  const storyPanel = page.locator('#profile-view-1');
  await expect(storyPanel).toBeVisible();
  await expect(storyPanel).toContainText('Fine Tuned Autos');
  await expect(profile).toBeHidden();
  await expect(page.locator('.profile-stat-grid')).toHaveCount(0);
  await expect(page.locator('#profile-explorer > .profile-view:visible')).toHaveCount(1);
  await page.locator('[data-profile-tab="1"]').focus();
  await page.keyboard.press('Home');
  await expect(page.locator('[data-profile-tab="0"]')).toBeFocused();
  await expect(page.locator('#profile-view-0')).toBeVisible();
  await expect(page.locator('.profile-stat-grid')).toHaveCount(0);

  await detail.evaluate(element => element.scrollTop = element.scrollHeight);
  await expect(page.getByRole('link', { name: 'Download my résumé' })).toBeVisible();
  const pdf = await request.get(await page.getByRole('link', { name: 'Download my résumé' }).getAttribute('href'));
  expect(pdf.status()).toBe(200);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await assertSingleViewport(page);

  await page.locator('.professional-current[data-current-experience]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  const coordination = page.locator('#company-card');
  await expect(coordination.locator('.profile-stat-grid')).toBeVisible();
  await expect(coordination.locator('.profile-stat-grid > .profile-stat')).toHaveCount(2);
  await expect(coordination.getByText('25+', { exact: true })).toBeVisible();
  await expect(coordination.getByText('Clients supported', { exact: true })).toBeVisible();
  await expect(coordination).not.toContainText('6–10');
  await expect(coordination.getByText('20+', { exact: true })).toBeVisible();
  await expect(coordination.getByText('Project Coordinator', { exact: true })).toHaveCount(1);
  await expect(coordination.getByRole('list', { name: /coordination workflow/i })).toHaveCount(1);
  await expect(coordination.locator('.company-workflow + .role-contributions')).toHaveCount(1);
  const workflow = coordination.locator('.identify-workflow-stages');
  await expect(workflow).toHaveCount(1);
  for (const stage of ['Understand', 'Design & source', 'Coordinate', 'Deliver']) {
    await expect(workflow.getByText(stage, { exact: true })).toBeVisible();
  }
  await expect(coordination.locator('[data-project="identify"]')).toHaveCount(1);
  const coordinationStory = coordination.getByRole('button', { name: 'Read Request to delivery project story', exact: true });
  await coordinationStory.click();
  await expect(page.locator('#dialog-title')).toHaveText('From request to delivery');
  await page.locator('#dialog-close').click();
  await expect(coordinationStory).toBeFocused();
  await assertSingleViewport(page);

  await page.locator('#panel-nav button[data-panel="projects"]').click();
  await expect(page.locator('.case-card')).toHaveCount(5);
  await expect(page.locator('button[data-filter]')).toHaveCount(4);
  await expect(page.locator('[data-show-tools]')).toHaveCount(0);

  await expect(page.locator('header #panel-nav > button')).toHaveText(['Home', 'Work Process', 'Journey', 'Projects', 'Contact']);
  await page.getByRole('button', { name: 'Contact', exact: true }).click();
  await expect(page.locator('#panel-nav [data-panel="contact"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#sidebar-body')).toHaveAttribute('aria-label', 'Contact details');
  await expect(page.locator('.contact-panel').getByRole('heading', { name: 'Let’s talk.', exact: true })).toBeVisible();
  await expect(page.locator('.contact-panel')).toContainText('a project you’d like to discuss');
  await expect(page.locator('.contact-panel')).not.toContainText(/Hamilton|Based in|Ontario/i);
  await expect(page.getByRole('link', { name: 'Start a conversation' })).toHaveAttribute('href', 'mailto:saqibmollanazmus@gmail.com');
  await expect(page.locator('.contact-panel')).not.toContainText(/seeking opportunities|Assistant Project Manager|Implementation Coordinator/i);
  await assertSingleViewport(page);

  await page.goto(new URL('?project=cozey', baseURL).href);
  await expect(page.locator('#about-card')).toBeVisible();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect.poll(() => new URL(page.url()).searchParams.has('project')).toBe(false);
});

for (const viewport of [{ width: 390, height: 844 }, { width: 360, height: 640 }]) {
  test(`mobile ${viewport.width}×${viewport.height} keeps the world, company card, and panels within the viewport`, async ({ page, baseURL }) => {
    await page.setViewportSize(viewport);
    await loadWorld(page, baseURL);
    await assertSingleViewport(page);
    await expect(page.locator('#world-pane')).toBeVisible();
    await expect(page.locator('#company-name')).toHaveText('Identify BDA');
    await expect(page.locator('#company-card .eyebrow')).toHaveText('06 / Canada');
    await page.locator('#panel-nav button[data-panel="profile"]').click();
    await page.getByRole('tab', { name: 'Profile', exact: true }).click();
    await expect(page.locator('#about-card')).toBeVisible();
    const workGraphic = page.locator('.professional-quick-view .professional-workflow');
    await expect(workGraphic).toBeVisible();
    for (const graphic of [workGraphic, page.locator('.professional-risk-controls')]) {
      expect(await graphic.evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    }
    await expect(workGraphic.locator('.professional-workflow-stages li')).toHaveCount(7);
    await expect(page.locator('#world-pane')).toBeHidden();
    await page.locator('#mobile-world-toggle').click();
    await expect(page.locator('#mobile-world-toggle')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('canvas.world-canvas')).toBeVisible();
    await page.locator('#mobile-world-toggle').click();
    await expect(page.locator('#world-pane')).toBeHidden();
    await page.getByRole('tab', { name: 'How I got here', exact: true }).click();
    const story = page.locator('#profile-view-1');
    await expect(story).toBeVisible();
    await expect(story.locator('#about-personal')).toBeVisible();
    expect(await story.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    await page.locator('[data-story-milestone="2"]').click();
    await expect(page.locator('#story-panel-2')).toBeVisible();
    await expect(page.locator('#story-journey [role="tabpanel"]:visible')).toHaveCount(1);
    expect(await page.locator('#story-panel-2 .about-story-paragraph').evaluate(element => getComputedStyle(element).fontSize)).toBe('16px');
    await story.getByText('In October 2024,', { exact: false }).scrollIntoViewIfNeeded();
    await assertSingleViewport(page);
    await page.locator('#panel-nav button[data-panel="journey"]').click();
    await expect(page.locator('#company-name')).toHaveText('Identify BDA');
    await page.locator('#next-stop').click();
    await expect(page.locator('#company-name')).toHaveText('Dynamic Infotech');
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', '4');
    await expect(page.locator('.world-label[aria-label="Visit company 05 Dynamic Infotech"]')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#next-stop').click();
    await expect(page.locator('#company-name')).toHaveText('Innovibiz Inc.');
    await expect(page.locator('#company-dates')).toHaveText('Mar 2023–Sep 2023');
    await expect(page.locator('#company-card .employment-type')).toHaveText('Part-time');
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', '3');
    const innovibizMarker = page.locator('.world-label[aria-label="Visit company 04 Innovibiz Inc."]');
    await expect(innovibizMarker).toHaveAttribute('aria-pressed', 'true');
    const mideastCase = page.locator('#company-card [data-project="mideast-fashion"]');
    await mideastCase.click();
    await expect(page.getByRole('dialog', { name: 'Mid East Fashion', exact: true })).toBeVisible();
    await expect(page.locator('#dialog-close')).toBeInViewport();
    await assertSingleViewport(page);
    await page.keyboard.press('Escape');
    await expect(mideastCase).toBeFocused();
    for (let step = 0; step < 2; step += 1) await page.locator('#next-stop').click();
    await expect(page.locator('#company-name')).toHaveText('iQuantile');
    const contribution = await assertContributionDescriptionsVisible(page, careerStops[1]);
    expect(await contribution.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    expect(await contribution.locator('.contribution-takeaway, .contribution-takeaway-item').evaluateAll(elements => elements.every(element => element.scrollWidth <= element.clientWidth))).toBe(true);
    expect(await contribution.getByText(careerStops[1].highlights[1], { exact: true }).evaluate(element => getComputedStyle(element).fontSize)).toBe('16px');
    expect(await contribution.locator('.contribution-takeaway-copy').first().evaluate(element => getComputedStyle(element).fontSize)).toBe('16px');
    await contribution.locator('[data-contribution-index="2"]').hover();
    await expect(contribution.locator('[data-contribution-index="2"]')).toHaveAttribute('aria-expanded', 'true');
    await assertContributionDescriptionsVisible(page, careerStops[1]);
    await assertSingleViewport(page);
    await page.locator('#next-stop').click();
    await expect(page.locator('#company-name')).toHaveText('Synesis IT');
    const biwta = page.getByRole('button', { name: 'Read BIWTA project story' });
    await biwta.click();
    await expect(page.locator('#dialog-title')).toHaveText('BIWTA');
    await expect(page.locator('#dialog-close')).toBeInViewport();
    await page.locator('#dialog-close').click();
    await assertSingleViewport(page);
    await page.locator('#panel-nav button[data-panel="profile"]').click();
    await page.getByRole('tab', { name: 'Profile', exact: true }).click();
    const profile = page.locator('#profile-view-0');
    await expect(profile).toBeVisible();
    await expect(profile.locator('#profile-education')).toContainText('Centennial College');
    const overflowing = await profile.locator('#profile-education, #profile-skills, #profile-tools, #profile-learning').evaluateAll(
      elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id),
    );
    expect(overflowing).toEqual([]);
    await page.locator('#sidebar-body').evaluate(element => element.scrollTop = element.scrollHeight);
    await expect(page.getByRole('link', { name: 'Download my résumé' })).toBeVisible();
    await assertSingleViewport(page);
    await page.getByRole('tab', { name: 'How I got here', exact: true }).click();
    await page.locator('#reading-toggle').click();
    await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-profile-tab="1"]')).toHaveAttribute('aria-selected', 'true');
    await expect(story).toBeVisible();
    await page.locator('#panel-nav button[data-panel="journey"]').click();
    await expect(page.locator('#reading-view .reading-company')).toHaveCount(companies.length);
    await expect(page.locator('#reading-view #about-card')).toHaveCount(0);
    await expect(page.locator('#reading-view > .reading-company').first()).toContainText('06 / Canada');
    await expect(page.locator('#world-pane')).toBeHidden();
    await page.locator('#reading-view [data-stop="identify"]').scrollIntoViewIfNeeded();
    await expect(page.getByRole('button', { name: 'Read Request to delivery project story', exact: true })).toBeVisible();
    await assertSingleViewport(page);
    await page.locator('#reading-toggle').click();
    await expect(page.locator('#world-pane')).toBeVisible();
    await assertSingleViewport(page);
  });
}

test('without WebGL the complete career and clickable projects remain available in reading view', async ({ page, baseURL }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (String(type).startsWith('webgl') || type === 'experimental-webgl') return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto(baseURL || '/');
  await expect(page.locator('.world-fallback')).toBeVisible();
  await expect(page.locator('#explore-toggle')).toBeDisabled();
  await page.getByRole('button', { name: 'Read my journey' }).click();
  await expect(page.locator('#reading-view #about-card')).toHaveCount(0);
  await expect(page.locator('#reading-view .reading-company')).toHaveCount(companies.length);
  await expect(page.locator('#reading-view > .reading-company').first()).toContainText('06 / Canada');
  await expect(page.locator('#reading-view')).toContainText('Oct 2024–Present');
  await page.getByRole('button', { name: 'Read Request to delivery project story', exact: true }).click();
  await expect(page.locator('#dialog-title')).toHaveText('From request to delivery');
  await page.locator('#dialog-close').click();
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await page.getByRole('tab', { name: 'How I got here', exact: true }).click();
  await expect(page.locator('#profile-view-1')).toContainText('Bangladesh');
  await expect(page.locator('#profile-view-1')).toContainText('Canada');
  await assertSingleViewport(page);
});

test('month-level tenure remains consistent for completed and current roles', () => {
  expect(formatTenure('2018-01', '2020-07')).toBe('2 yrs 7 mos');
  expect(formatTenure('2020-08', '2021-11')).toBe('1 yr 4 mos');
  expect(formatTenure('2021-12', '2022-05')).toBe('6 mos');
  expect(formatTenure('2022-06', '2023-02')).toBe('9 mos');
  expect(formatTenure('2023-03', '2023-09')).toBe('7 mos');
  expect(formatTenure('2023-01', '2024-09')).toBe('1 yr 9 mos');
  expect(formatTenure('2024-10', null, new Date('2026-10-30T12:00:00Z'))).toBe('2 yrs');
});
