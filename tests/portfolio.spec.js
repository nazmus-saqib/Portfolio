import { test, expect } from '@playwright/test';
import { aboutMe, careerStops, education, formatTenure, ongoingLearning, professionalSummary, professionalTools, projects, skills, workflow } from '../src/content.js';

const companies = ['Synesis IT', 'iQuantile', 'iStoreiSend', 'Innovibiz Inc.', 'Dynamic Infotech', 'The UPS Store Canada', 'Identify BDA'];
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

async function expectFocusedHome(page) {
  const home = page.locator('#about-card');
  await expect(home).toBeVisible();
  await expect(page.locator('#sidebar-body [data-profile-tab], #profile-view-1, #story-journey, #about-personal')).toHaveCount(0);
  for (const name of ['Profile', 'How I got here']) {
    await expect(page.getByRole('button', { name, exact: true })).toHaveCount(0);
    await expect(page.getByRole('tab', { name, exact: true })).toHaveCount(0);
  }
  await expect(page.locator('#sidebar-body #profile-skills, #sidebar-body #profile-tools, #sidebar-body #profile-learning, #sidebar-body #profile-currently-building, #sidebar-body .workflow-reference, #sidebar-body .professional-coordination-evidence')).toHaveCount(0);
  const qualifications = home.locator('#profile-education');
  await expect(qualifications.getByRole('heading', { name: 'Education', exact: true })).toBeVisible();
  const cards = qualifications.locator('.profile-education-card');
  await expect(cards).toHaveCount(education.length);
  for (const [index, item] of education.entries()) {
    await expect(cards.nth(index)).toContainText(item.title);
    await expect(cards.nth(index)).toContainText(item.school);
    await expect(cards.nth(index)).toContainText(item.qualification);
    await expect(cards.nth(index)).toContainText(item.year);
  }
  return home;
}

async function loadWorld(page, baseURL) {
  await loadHome(page, baseURL);
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('canvas.world-canvas')).toBeVisible();
  await expect(page.locator('.world-label')).toHaveCount(companies.length);
}

async function selectCompany(page, company) {
  await page.getByRole('button', { name: worldLabelName(company), exact: true }).click();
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

function worldLabelName(company) {
  const index = companies.indexOf(company);
  return `Visit company: ${String(index + 1).padStart(2, '0')} ${company} ${worldLabelPeriod(careerStops[index])}`;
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
  await expect(page.locator('#about-card')).toBeVisible();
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
  await expect(page.locator('#stop-counter')).toHaveText('02 / 07');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '1');
  expect(page.url()).toBe(originalURL);
});

test('About Me opens at the start of the road with the focused Home overview', async ({ page, baseURL }) => {
  await loadHome(page, baseURL);
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await expect(page.locator('#world')).toHaveAttribute('data-traveling', 'false');
  await expect(page.locator('[data-world-home]')).toHaveAttribute('aria-pressed', 'true');
  expect(await readRoutePosition(page.locator('#world'))).toBe(0);
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveText('Home');
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
  await expectFocusedHome(page);
  const about = page.locator('#about-card');
  await expect(about).toBeVisible();
  await expect(about.getByRole('heading', { name: 'Molla Nazmus Saqib', exact: true })).toBeVisible();
  await expect(about.locator('.professional-position')).toHaveText('Project & Operations Coordinator');
  await expect(page.locator('.header-actions .resume-link')).toBeVisible();
  const professionalCopy = about.locator('.professional-summary');
  await expect(professionalCopy).toHaveText('At Identify BDA, I coordinate marketing and promotional projects from the initial client brief through delivery and payment follow-up. I clarify requirements and deadlines, brief designers, coordinate creative revisions and client approvals, compare supplier quotes, and track each project in Trello. A card only moves forward when its risks are cleared.');
  await expect(about.locator('.professional-availability')).toHaveCount(0);
  const evidence = about.locator('.professional-evidence > li');
  await expect(evidence.locator('strong')).toHaveText(['25+', '20+', '$2,000–$12,000', '$55,000']);
  await expect(evidence.locator('span:not(.professional-evidence-icon)')).toHaveText([
    'Clients supported', 'Suppliers coordinated', 'Typical project value', 'RIS 2025 conference project',
  ]);
  await expect(evidence.locator('small')).toHaveText(['Identify BDA', 'Canada, the US and overseas', 'Identify BDA', 'Approximate value']);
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
  const workGraphic = about.locator('[data-home-workflow]');
  await expect(about.locator('.professional-personal-links')).toHaveCount(0);
  await expect(about.getByRole('button', { name: 'My story: Bangladesh to Canada', exact: true })).toHaveCount(0);
  await expect(workGraphic).toHaveJSProperty('tagName', 'SECTION');
  await expect(workGraphic.getByRole('heading', { level: 2, name: 'Work Process', exact: true })).toBeVisible();
  await expect(workGraphic.locator('[data-workflow-stage]')).toHaveCount(7);
  await expect(workGraphic.getByText('Tracked in Trello', { exact: true })).toBeVisible();
  await expect(workGraphic.locator('[data-workflow-label], [data-workflow-field]')).toHaveCount(0);
  await expect(about.locator('[data-evidence=conference] strong')).toHaveText('$55,000');
  await expect(about.getByText(/15 repeat/i)).toHaveCount(0);
  expect(await about.locator('.professional-summary, [data-home-workflow], .professional-evidence, #profile-education, [data-workflow-disclosure]').evaluateAll(elements =>
    elements.map(element => element.matches('.professional-summary') ? 'intro' : element.matches('[data-home-workflow]') ? 'workflow' :
      element.matches('.professional-evidence') ? 'stats' : element.id === 'profile-education' ? 'education' : element.dataset.workflowDisclosure),
  )).toEqual(['intro', 'workflow', 'stats', 'education', 'issues', 'templates']);
  await expect(about.locator('[data-workflow-disclosure][open]')).toHaveCount(2);
  await expect(page.locator('header #panel-nav [data-panel="work"]')).toHaveCount(0);
  await expectFocusedHome(page);
  await expect(page.locator('.profile-stat-grid')).toHaveCount(0);
  await expect(about.locator('.about-position')).toHaveCount(0);
  await expect(about).not.toContainText(/(?:Hamilton|now live)/i);
  await expect(about).not.toContainText('Assistant Project Manager');
  await expect(about).not.toContainText('Where I’m headed');
  await expect(page.locator('.profile-target')).toHaveCount(0);
  await expect(about.locator('[data-current-experience]')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download my résumé' })).toBeVisible();
  await assertSingleViewport(page);

  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('#company-card .eyebrow')).toHaveText('07 / Canada');
  await expect(page.locator('#stop-counter')).toHaveText('07 / 07');
  await expect(page.locator('#about-card')).toHaveCount(0);
  await expect(page.locator('#previous-stop')).toBeDisabled();
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('The UPS Store Canada');
  await expect(page.locator('#previous-stop')).toBeEnabled();
  await page.locator('#previous-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('#previous-stop')).toBeDisabled();

  await page.locator('#panel-nav button[data-panel="profile"]').click();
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
  await expect(page.locator('#reading-view > .reading-company').first()).toContainText('07 / Canada');
  await expect(page.locator('#reading-view #about-card')).toHaveCount(0);
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await expectFocusedHome(page);
  await expect(about.locator('[data-workflow-reading] > li')).toHaveCount(7);
  await expect(about.locator('[data-workflow-stage]')).toHaveCount(0);
  await about.locator('[data-workflow-disclosure="templates"] > summary').scrollIntoViewIfNeeded();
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
    await expectFocusedHome(page);
    await expect(page.locator('#about-card')).toBeVisible();
    await page.locator('#panel-nav button[data-panel="journey"]').click();
    await expect(page.locator('#company-name')).toHaveText(company);
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', String(companies.indexOf(company)));
    expect(await readRoutePosition(page.locator('#world'))).toBeCloseTo(companyPosition, 6);
  }

  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await expectFocusedHome(page);
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  await expectFocusedHome(page);
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await home.focus();
  await page.keyboard.press('Enter');
  await expectFocusedHome(page);
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
  await page.locator('#panel-nav button[data-panel="journey"]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await page.getByRole('button', { name: 'Nazmus Saqib, About Me', exact: true }).click();
  await expect(page.locator('#about-card')).toBeVisible();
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
  await expect(page.getByRole('button', { name: worldLabelName('Synesis IT'), exact: true })).toHaveAttribute('aria-pressed', 'true');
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
  await expect(page.locator('#about-card')).toBeVisible();
  expect(await readRoutePosition(world)).toBe(0);
  await expect(page.getByRole('button', { name: 'Go to About Me', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await assertSingleViewport(page);
});

test('Journey and the map show seven employers in reverse career order', async ({ page, baseURL }) => {
  expect(careerStops.map(stop => stop.company)).toEqual(companies);
  await loadWorld(page, baseURL);
  const labels = page.locator('.world-label');
  await expect(labels).toHaveCount(companies.length);
  await expect(labels.locator('.world-label-name')).toHaveText(companies.map((company, index) => `0${index + 1} ${company}`).reverse());
  await expect(labels.locator('.world-label-period')).toHaveText([...careerStops].reverse().map(worldLabelPeriod));
  expect(await labels.evaluateAll(elements => elements.map(label => label.getAttribute('aria-label')))).toEqual(journeyCompanies.map(worldLabelName));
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
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '6');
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
    await expect(page.locator('#stop-counter')).toHaveText(`0${journeyCompanies.length - index} / 07`);
    const chapter = `0${station + 1}`;
    await expect(page.locator('#company-card .eyebrow')).toHaveText(`${chapter} / ${stop.location}`);
    const projectLinks = page.locator('#company-card > .job-dates + .company-projects .project-chips button.button-dark');
    expect(await projectLinks.evaluateAll(links => links.map(link => link.dataset.project))).toEqual(stop.projectIds);
    await expect(page.locator('#world')).toHaveAttribute('data-active-company', company);
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', String(station));
    positions[station] = await readRoutePosition(page.locator('#world'));
    if (index > 0) expect(positions[station]).toBeLessThan(positions[station + 1]);
    if (company === 'iStoreiSend') await expect(page.locator('canvas.world-canvas')).toHaveAttribute('aria-label', /automated fulfillment.*robotic parcel handler/i);
    if (company === 'The UPS Store Canada') {
      await expect(page.locator('#company-role')).toHaveText('Graphic Designer');
      await expect(page.locator('#company-dates')).toHaveText('Oct 2023–Sep 2024');
      await expect(page.locator('#company-card .employment-type')).toHaveText('Permanent part-time');
      await expect(projectLinks).toHaveCount(0);
    }
    if (company === 'Dynamic Infotech') {
      await expect(page.locator('#company-card .employment-type')).toHaveText('Part-time · Overlapping roles');
      await expect(page.locator('canvas.world-canvas')).toHaveAttribute('aria-label', /desktop computer setup.*server rack/i);
      await expect(projectLinks).toHaveText(dynamicProjectTitles);
    }
    const worldLabel = page.getByRole('button', { name: worldLabelName(company), exact: true });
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
  await expect(page.locator('#stop-counter')).toHaveText('02 / 07');
  expect(await readRoutePosition(page.locator('#world'))).toBeCloseTo(positions[1], 6);
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Synesis IT');
  expect(await readRoutePosition(page.locator('#world'))).toBeCloseTo(positions[0], 6);
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  expect(await readRoutePosition(page.locator('#world'))).toBe(1);
  await expect(page.locator('#stop-counter')).toHaveText('07 / 07');
  await expect(page.locator('#previous-stop')).toBeDisabled();

  await page.locator('#reading-toggle').click();
  const readingCards = page.locator('#reading-view > .reading-company');
  await expect(readingCards).toHaveCount(companies.length);
  expect(await readingCards.evaluateAll(cards => cards.map(card => card.dataset.stop))).toEqual(['identify', 'ups', 'dynamic', 'innovibiz', 'istoreisend', 'iquantile', 'synesis']);
  const journeyStops = [...careerStops].reverse();
  await expect(readingCards.locator('h2.company-position')).toHaveText(journeyCompanies.map(company => journeyStops.find(stop => stop.company === company).role));
  await expect(readingCards.locator('p.company-employer')).toHaveText(journeyCompanies);
  await expect(readingCards.locator('.job-dates > span:first-child')).toHaveText(journeyStops.map(stop => stop.period));
  await expect(readingCards.locator(':scope > .job-dates + .company-projects')).toHaveCount(careerStops.filter(stop => stop.projectIds.length).length);
  await expect(readingCards.first().locator('.project-chips button')).toHaveText(identifyProjectTitles);
  await expect(page.locator('#reading-view [data-stop="dynamic"] .project-chips button')).toHaveText(dynamicProjectTitles);
  await expect(page.locator('#reading-view [data-stop="dynamic"] .employment-type')).toHaveText('Part-time · Overlapping roles');
  await expect(readingCards.locator(':scope > .job-dates + .company-projects [data-project="identify"]')).toBeVisible();
  await expect(page.locator('#reading-view [data-stop="innovibiz"] .employment-type')).toHaveText('Part-time');
  await expect(page.locator('#reading-view')).not.toContainText(/Staples/i);
  await expect(readingCards.first()).toContainText('07 / Canada');
  await expect(readingCards.last()).toContainText('01 / Dhaka, Bangladesh');
  await page.locator('#reading-toggle').click();

  await selectCompany(page, 'Synesis IT');
  await expect(page.locator('#company-dates')).toHaveText('Aug 2020–Nov 2021');
  await expect(page.locator('#company-tenure')).toHaveText('1 yr 4 mos');
  await expect(page.locator('#company-role')).toHaveText('UX Intern → UX Designer');
  await expect(page.getByRole('button', { name: 'Read BIWTA project story' })).toBeVisible();
  await selectCompany(page, 'The UPS Store Canada');
  await expect(page.locator('#company-card')).toHaveAttribute('data-stop', 'ups');
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '5');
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
  await expect(page.locator('#company-name')).toHaveText('The UPS Store Canada');
  await page.locator('#previous-stop').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await page.locator('#next-stop').click();
  await expect(page.locator('#company-name')).toHaveText('The UPS Store Canada');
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
  await expect(page.locator('#reading-view .role-contributions')).toHaveCount(companies.length);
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

test('focused Home, Identify coordination, projects, and contact remain in one viewport', async ({ page, request, baseURL }) => {
  await loadWorld(page, baseURL);
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('.profile-stat-grid')).toHaveCount(1);
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveText('Home');
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  const detail = page.locator('#sidebar-body');
  const profile = page.locator('#about-card');
  await expect(profile).toBeVisible();
  await expect(page.locator('.profile-stat-grid')).toHaveCount(0);
  await expect(profile).toBeVisible();
  await expectFocusedHome(page);
  await expect(profile.locator('[data-home-workflow]')).toBeVisible();
  await expect(profile.locator('[data-workflow-disclosure]')).toHaveCount(2);
  await expect(profile.locator('[data-workflow-disclosure][open]')).toHaveCount(2);
  await expect(profile.locator('.professional-evidence > li')).toHaveCount(4);
  await expect(profile.getByRole('heading', { name: 'Teaching design skills', exact: true })).toHaveCount(0);
  await expect(profile.locator('.credentials')).toHaveCount(0);
  await expect(profile).not.toContainText(/UI \/ UX Design Specialization|CalArts · Coursera|Complete Web & Mobile Designer|User Experience Design Essentials/i);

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

  await expect(page.locator('header #panel-nav > button')).toHaveText(['Home', 'Journey', 'Projects', 'Contact']);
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
    await expect(page.locator('#company-card .eyebrow')).toHaveText('07 / Canada');
    await page.locator('#panel-nav button[data-panel="profile"]').click();
    await expect(page.locator('#about-card')).toBeVisible();
    const workGraphic = page.locator('#about-card [data-home-workflow]');
    await expect(workGraphic).toBeVisible();
    for (const graphic of [workGraphic, workGraphic.locator('[data-workflow-detail]')]) {
      expect(await graphic.evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    }
    await expect(workGraphic.locator('[data-workflow-stage]')).toHaveCount(7);
    await expect(page.locator('#world-pane')).toBeHidden();
    await page.locator('#mobile-world-toggle').click();
    await expect(page.locator('#mobile-world-toggle')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('canvas.world-canvas')).toBeVisible();
    await page.locator('#mobile-world-toggle').click();
    await expect(page.locator('#world-pane')).toBeHidden();
    await expectFocusedHome(page);
    expect(await workGraphic.evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    const production = workGraphic.locator('[data-workflow-stage="production"]');
    await production.click();
    await expect(production).toHaveAttribute('aria-current', 'step');
    await expect(workGraphic.locator('[data-workflow-title]')).toHaveText('Production');
    await expect(workGraphic.locator('[data-workflow-detail]:visible')).toHaveCount(1);
    await workGraphic.locator('[data-workflow-detail]').scrollIntoViewIfNeeded();
    await assertSingleViewport(page);
    await page.locator('#panel-nav button[data-panel="journey"]').click();
    await expect(page.locator('#company-name')).toHaveText('Identify BDA');
    await page.locator('#next-stop').click();
    await expect(page.locator('#company-name')).toHaveText('The UPS Store Canada');
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', '5');
    await page.locator('#next-stop').click();
    await expect(page.locator('#company-name')).toHaveText('Dynamic Infotech');
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', '4');
    await expect(page.getByRole('button', { name: worldLabelName('Dynamic Infotech'), exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#next-stop').click();
    await expect(page.locator('#company-name')).toHaveText('Innovibiz Inc.');
    await expect(page.locator('#company-dates')).toHaveText('Mar 2023–Sep 2023');
    await expect(page.locator('#company-card .employment-type')).toHaveText('Part-time');
    await expect(page.locator('#world')).toHaveAttribute('data-active-station', '3');
    const innovibizMarker = page.getByRole('button', { name: worldLabelName('Innovibiz Inc.'), exact: true });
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
    const profile = page.locator('#about-card');
    await expect(profile).toBeVisible();
    await expect(profile.locator('#profile-skills, #profile-tools, #profile-learning')).toHaveCount(0);
    await expectFocusedHome(page);
    const overflowing = await profile.locator('[data-home-workflow], [data-workflow-detail], .professional-evidence, #profile-education, [data-workflow-disclosure]').evaluateAll(
      elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.className),
    );
    expect(overflowing).toEqual([]);
    await page.locator('#sidebar-body').evaluate(element => element.scrollTop = element.scrollHeight);
    await expect(page.getByRole('link', { name: 'Download my résumé' })).toBeVisible();
    await assertSingleViewport(page);
    await page.locator('#reading-toggle').click();
    await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
    await expectFocusedHome(page);
    await expect(profile.locator('[data-workflow-reading] > li')).toHaveCount(7);
    await expect(profile.locator('[data-workflow-stage]')).toHaveCount(0);
    await page.locator('#panel-nav button[data-panel="journey"]').click();
    await expect(page.locator('#reading-view .reading-company')).toHaveCount(companies.length);
    await expect(page.locator('#reading-view #about-card')).toHaveCount(0);
    await expect(page.locator('#reading-view > .reading-company').first()).toContainText('07 / Canada');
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
  await expect(page.locator('#reading-view > .reading-company').first()).toContainText('07 / Canada');
  await expect(page.locator('#reading-view')).toContainText('Oct 2024–Present');
  await page.getByRole('button', { name: 'Read Request to delivery project story', exact: true }).click();
  await expect(page.locator('#dialog-title')).toHaveText('From request to delivery');
  await page.locator('#dialog-close').click();
  await page.locator('#panel-nav button[data-panel="profile"]').click();
  const home = await expectFocusedHome(page);
  await expect(home.locator('[data-workflow-reading] > li')).toHaveCount(7);
  await expect(home.locator('.professional-evidence')).toContainText('$2,000–$12,000');
  await assertSingleViewport(page);
});

test('personal story, qualifications and tools remain in the portfolio data', () => {
  expect(aboutMe.storyMilestones.map(milestone => milestone.id)).toEqual(['roots', 'canada', 'coordination']);
  expect(aboutMe.story[0]).toMatch(/North South University.*solve problems systematically.*understand the problems.*propose solutions/i);
  expect(aboutMe.story[1]).toMatch(/Canada in 2022.*Centennial College.*Sir Sandford Fleming College/i);
  expect(aboutMe.story[2]).toMatch(/October 2024.*Identify BDA.*Project Coordinator/i);
  expect(aboutMe.handsOnLearning).toMatchObject({
    introduction: 'I spent two months learning auto repair at',
    organization: 'Fine Tuned Autos',
    url: 'https://finetunedautos.ca/',
  });
  expect(JSON.stringify(aboutMe)).not.toMatch(/Hamilton|now live|Assistant Project Manager/i);
  expect(education.map(({ title, school, year }) => [title, school, year])).toEqual([
    ['Project Management', 'Sir Sandford Fleming College', '2024'],
    ['Interactive Media Management', 'Centennial College', '2023'],
    ['Computer Science & Engineering', 'North South University', '2019'],
  ]);
  expect(education).toHaveLength(3);
  expect(professionalSummary.background).toBe('My background includes UX design, on-site technical support and project management training.');
  expect(skills.flatMap(skill => skill.items)).toEqual(expect.arrayContaining(['Pricing negotiation', 'Risk & dependency checks']));
  expect(professionalTools.flatMap(group => group.items)).toEqual(expect.arrayContaining([
    'Trello', 'Microsoft Project', 'Microsoft Excel', 'Wave', 'SharePoint', 'Adobe XD', 'Claude', 'Manus',
  ]));
  expect(ongoingLearning).toEqual({
    title: 'ITIL Version 5', provider: 'Global Skills Development Agency', status: 'In progress',
  });
  expect(workflow.currentlyBuilding).toEqual(['Advanced Excel', 'Process mapping', 'Power BI']);
  expect(workflow.previousOverview).toMatch(/marketing, promotional and print jobs.*local same-day delivery.*Trello/i);
  const conference = projects.find(project => project.id === 'human-appeal-ris25-promotion');
  expect(JSON.stringify(conference)).toMatch(/Approximately \$55,000/i);
  expect(conference.approach.join(' ')).toMatch(/eight vendors over three weeks/i);
  expect(conference.outcome).toMatch(/resolved.*backdrop-frame issue without delaying the conference/i);
  expect(projects.find(project => project.id === 'identify').outcome).toMatch(/approximately 15 repeat clients/i);
});

test('month-level tenure remains consistent for completed and current roles', () => {
  expect(formatTenure('2018-01', '2020-07')).toBe('2 yrs 7 mos');
  expect(formatTenure('2020-08', '2021-11')).toBe('1 yr 4 mos');
  expect(formatTenure('2021-12', '2022-05')).toBe('6 mos');
  expect(formatTenure('2022-06', '2023-02')).toBe('9 mos');
  expect(formatTenure('2023-03', '2023-09')).toBe('7 mos');
  expect(formatTenure('2023-10', '2024-09')).toBe('1 yr');
  expect(formatTenure('2024-10', null, new Date('2026-10-30T12:00:00Z'))).toBe('2 yrs');
});
