import { test, expect } from '@playwright/test';
import { projects } from '../src/content.js';

const siteUrl = (baseURL, params = '') => `${baseURL.replace(/\/?$/, '/')}?${params}`;
const fieldServiceCases = [
  {
    id: 'retail-health-checks',
    title: 'Retail technology health checks at Old Navy Canada, Lime Ridge Mall, Hamilton',
    journeyLabel: 'Retail technology health checks',
    site: 'Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario',
    duration: '11 on-site days',
    photos: ['retail-pos-station.webp', 'retail-charging-adapter.webp', 'retail-checkout-ethernet.webp', 'retail-day8-checkout-cables.webp'],
    scope: [/Wi-Fi/i, /time clocks/i, /traffic counters/i, /video wall/i],
    troubleshooting: [/Ethernet cable/i, /adapter/i, /restart/i, /Network Support/i, /secondary network cable/i],
    outcome: [/test transactions/i, /cash.drawe[r]/i, /Wi-Fi coverage/i, /receipt printing/i, /switch.*rack cabling/i],
  },
  {
    id: 'suzy-store-setup-lime-ridge-mall',
    title: 'Suzy Store Setup at Lime Ridge Mall, Hamilton',
    journeyLabel: 'Suzy Store Setup',
    site: 'Lime Ridge Mall, Hamilton',
    duration: 'Two-day visit',
    photos: [
      'suzy-pos-and-extender.webp', 'suzy-rack-setup.jpg', 'suzy-router-installation.webp', 'suzy-manager-workstation.jpg',
      'suzy-telephones.jpg', 'suzy-cctv-camera-installation.webp', 'suzy-counter-installation.webp',
    ],
    scope: [/three.*(?:POS|point.of.sale) registers/i, /switch/i, /router/i, /\bUPS\b/i, /Cloudcover/i, /Grandstream/i,
      /music amplifier/i, /workstation/i, /printer/i, /telephones/i, /CCTV/i, /counter/i, /Store Tech Support/i],
    troubleshooting: [/extender/i, /signal|connection/i, /Level 2/i],
    outcome: [/three registers were connected/i, /extender was back online/i],
  },
  {
    id: 'industrial-network-support',
    title: 'Industrial site network support at Air Liquide Store, Hamilton',
    journeyLabel: 'Industrial Site Network Support',
    site: 'Air Liquide Store, Hamilton',
    duration: 'Two-day visit',
    photos: ['industrial-rj45-tools.jpg', 'industrial-patch-panel-bypass.webp', 'industrial-dining-cable.jpg'],
    scope: ['I ran a separate Ethernet cable for the new TV in the dining area.'],
    troubleshooting: [/Port 1.*Port 6/i, /RJ45/i, /patch panel/i, /switch/i, /dispatch/i],
    outcome: [/site contact signed the service release/i],
  },
];

const fieldSections = [
  ['process', 'Work photos'],
  ['productDetails', 'Scope of work'],
  ['challenges', 'Troubleshooting'],
  ['outcome', 'Result'],
];

async function expectFieldOverview(page, { id, title }) {
  await expect(page).toHaveURL(url => url.searchParams.get('project') === id && url.hash === '');
  const detail = page.getByRole('dialog', { name: title, exact: true });
  await expect(detail.locator(`#case-${id}-brief`).getByRole('heading', { name: title, exact: true })).toBeVisible();
  await expect.poll(() => detail.locator('#dialog-content').evaluate(node => node.scrollTop)).toBe(0);
  return detail;
}

async function assertFieldLayout(detail, { id, title, site, duration }) {
  const banner = detail.locator('.case-cover--photo .case-cover-image');
  await expect(banner).toBeVisible();
  const thumbnail = projects.find(project => project.id === id).image.split('/').at(-1);
  expect(await banner.evaluate(image => new URL(image.src).pathname.split('/').at(-1))).toBe(thumbnail);
  await expect.poll(() => banner.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  await expect(detail.locator('.case-cover-credit')).toHaveCount(0);

  const overview = detail.locator(`#case-${id}-brief`);
  const heading = overview.getByRole('heading', { level: 2, name: title, exact: true });
  const graphic = overview.locator('.case-workflow-cover');
  await expect(heading).toBeVisible();
  await expect(graphic).toBeVisible();
  await expect(graphic.getByRole('heading', { level: 3, name: 'Project overview', exact: true })).toBeVisible();
  await expect(graphic.getByRole('listitem')).toHaveCount(3);
  expect(await graphic.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
  const order = await detail.locator('.case-cover--photo, #dialog-title, .case-workflow-cover').evaluateAll(nodes =>
    nodes.map(node => node.matches('.case-cover--photo') ? 'photo-banner' : node.id || 'overview-cards')
  );
  expect(order).toEqual(['photo-banner', 'dialog-title', 'overview-cards']);

  const facts = overview.locator('.case-study-facts');
  await expect(facts).toContainText('Field Technician, Level 1');
  await expect(facts).toContainText(site);
  await expect(facts).toContainText(duration);
  await expect(facts).toContainText(/Level 2/i);
  await expect(overview).toContainText('Dynamic Infotech');
  const sectionIds = ['brief', ...fieldSections.map(([suffix]) => suffix)].map(suffix => `case-${id}-${suffix}`);
  expect(await detail.locator(sectionIds.map(sectionId => `#${sectionId}`).join(', '))
    .evaluateAll(sections => sections.map(section => section.id))).toEqual(sectionIds);
  for (const [suffix, name] of fieldSections) {
    const section = detail.locator(`#case-${id}-${suffix}`);
    await expect(section.getByRole('heading', { level: 3, name, exact: true })).toBeVisible();
  }
  await expect(detail.locator('[data-study-step], [data-study-process], [data-study-process-select], [data-study-gallery], .study-process-note')).toHaveCount(0);
  await expect(detail.getByRole('tab')).toHaveCount(0);
  await expect(detail).not.toContainText(/select a (?:day|step)|choose a (?:day|step)|selected stage/i);
  await expect(detail).not.toContainText(/\b(?:AI.generated|cropped|label obscured)\b/i);
  await expect(detail).not.toContainText(/Cabling tools and cable|Who handled each part of the work|Field service team record/i);
}

async function assertFieldPhotos(detail, photos) {
  const grid = detail.locator('.case-work-photos-grid');
  const pictures = grid.locator('figure');
  await expect(pictures).toHaveCount(photos.length);
  await expect(pictures.filter({ visible: true })).toHaveCount(photos.length);
  await expect(pictures.locator('.study-picture-basis')).toHaveCount(0);
  expect(await pictures.locator('img').evaluateAll(images =>
    images.map(image => new URL(image.src).pathname.split('/').at(-1))
  )).toEqual(photos);
  for (const picture of await pictures.all()) {
    const image = picture.getByRole('img');
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute('alt', /\S/);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(node => node.naturalWidth)).toBeGreaterThan(0);
    const imageUrl = await image.evaluate(node => node.src);
    expect(new URL(imageUrl).origin).toBe(new URL(detail.page().url()).origin);
    const fullSizePhoto = await picture.getByRole('link').evaluate(link => link.href);
    expect(fullSizePhoto).toBe(imageUrl);
  }
}

async function assertFieldWidth(detail) {
  const overflowing = await detail.evaluate(dialog => {
    const bounded = [document.documentElement, dialog, ...dialog.querySelectorAll('#dialog-content, .case-workflow-cover, .case-work-photos-grid, .case-work-photos-grid figure')];
    return bounded.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.id || node.className || node.tagName);
  });
  expect(overflowing).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('every project has a refreshable direct link, while invalid project IDs recover safely', async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  for (const project of projects) {
    await page.goto(siteUrl(baseURL, `ref=recruiter&project=${encodeURIComponent(project.id)}`));
    await expect(page.locator('#project-dialog')).toBeVisible();
    await expect(page.locator('#dialog-title')).toHaveText(project.title);
    const fieldCase = fieldServiceCases.find(item => item.id === project.id);
    if (fieldCase) await expectFieldOverview(page, fieldCase);
    const cover = page.locator('#project-dialog .case-cover');
    await expect(cover).toHaveCSS('background-color', 'rgb(234, 246, 253)');
    await expect(cover).toHaveCSS('background-image', 'none');
    await expect(page.locator('#project-dialog details, #project-dialog summary')).toHaveCount(0);
    await expect(page.locator('.case-share, [data-copy-project-link], [data-case-link-fallback]')).toHaveCount(0);
    const tools = page.locator('.case-project-tools');
    if (fieldCase) {
      await expect(tools).toHaveCount(0);
    } else {
      await expect(tools).toHaveCount(1);
      await expect(tools).toContainText('Tools & methods');
      for (const tool of project.tools) await expect(tools).toContainText(tool);
    }
    expect(new URL(page.url()).searchParams.get('ref')).toBe('recruiter');
    await page.locator('#dialog-close').click();
    await expect(page.locator('#project-dialog')).not.toBeVisible();
    expect(new URL(page.url()).searchParams.has('project')).toBe(false);
    expect(new URL(page.url()).searchParams.get('ref')).toBe('recruiter');
  }
  await page.goto(siteUrl(baseURL, 'ref=recruiter&project=unknown-project'));
  await expect(page.locator('#about-card')).toBeVisible();
  await expect(page.locator('#project-dialog')).not.toBeVisible();
  expect(new URL(page.url()).searchParams.has('project')).toBe(false);
  expect(new URL(page.url()).searchParams.get('ref')).toBe('recruiter');
});

test('old field-service gallery bookmarks open and focus Work photos', async ({ page, baseURL }) => {
  for (const { id, title } of fieldServiceCases) {
    const processHash = `#case-${id}-process`;
    const detail = page.getByRole('dialog', { name: title, exact: true });
    const photos = detail.locator(processHash).getByRole('heading', { name: 'Work photos', exact: true });
    const oldIds = id === 'suzy-store-setup-lime-ridge-mall' ? ['retail-storage-installation', 'suzy-store-setup', id] : [id];
    for (const oldId of oldIds) {
      await page.goto(siteUrl(baseURL, `project=${oldId}&ref=bookmark#case-${oldId}-showcase`));
      await expect(detail).toBeVisible();
      const url = new URL(page.url());
      expect(url.searchParams.get('project')).toBe(id);
      expect(url.searchParams.get('ref')).toBe('bookmark');
      expect(url.hash).toBe(processHash);
      await expect(photos).toBeFocused();
      await page.reload();
      await expect(detail).toBeVisible();
      await expect(photos).toBeFocused();
    }
  }
});

test('Projects opens each field case at its overview and close clears its case route', async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto(siteUrl(baseURL, 'ref=recruiter&view=field'));
  await page.locator('#panel-nav [data-panel="projects"]').click();
  await page.locator('button[data-filter="technical-support"]').click();
  const projectsPanel = page.locator('#project-list');
  for (const id of ['suzy-store-setup-lime-ridge-mall', 'industrial-network-support', 'retail-health-checks']) {
    const fieldCase = fieldServiceCases.find(item => item.id === id);
    const project = projectsPanel.locator(`[data-project="${id}"]`);
    await project.click();
    const detail = await expectFieldOverview(page, fieldCase);
    const opened = new URL(page.url());
    expect(opened.searchParams.get('ref')).toBe('recruiter');
    expect(opened.searchParams.get('view')).toBe('field');
    if (id === 'suzy-store-setup-lime-ridge-mall') {
      await page.goBack();
      await expect(detail).not.toBeVisible();
      await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.hash === '');
      await page.goForward();
      await expectFieldOverview(page, fieldCase);
    }
    await detail.locator('#dialog-close').click();
    await expect(detail).not.toBeVisible();
    await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.hash === '');
    const closed = new URL(page.url());
    expect(closed.searchParams.get('ref')).toBe('recruiter');
    expect(closed.searchParams.get('view')).toBe('field');
  }
});

test('field case bookmarks recover from a different case fragment and preserve valid fragments', async ({ page, baseURL }) => {
  const airLiquide = fieldServiceCases.find(item => item.id === 'industrial-network-support');
  const unrelatedHash = '#about-card';
  const sectionHash = `#case-${airLiquide.id}-outcome`;
  const reference = 'ref=bookmark';
  const direct = `${reference}&project=${airLiquide.id}`;
  await page.goto(siteUrl(baseURL, `${reference}${unrelatedHash}`));
  await page.goto(siteUrl(baseURL, `${direct}#case-suzy-store-setup-lime-ridge-mall-process`));
  await expectFieldOverview(page, airLiquide);
  expect(new URL(page.url()).searchParams.get('ref')).toBe('bookmark');
  await page.reload();
  await expectFieldOverview(page, airLiquide);
  await page.goBack();
  await expect(page.locator('#project-dialog')).not.toBeVisible();
  await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.hash === unrelatedHash);
  await page.goForward();
  const detail = await expectFieldOverview(page, airLiquide);

  await page.goto(siteUrl(baseURL, `${direct}${sectionHash}`));
  await expect(page).toHaveURL(url => url.searchParams.get('project') === airLiquide.id && url.hash === sectionHash);
  await expect(detail.locator(sectionHash).getByRole('heading', { name: 'Result', exact: true })).toBeFocused();

  await page.goto(siteUrl(baseURL, `${direct}&jump=result${sectionHash}`));
  await expect(page).toHaveURL(url => url.searchParams.get('project') === airLiquide.id && url.hash === sectionHash);
  await expect(detail.locator(sectionHash).getByRole('heading', { name: 'Result', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(detail).not.toBeVisible();
  await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.hash === '');
  expect(new URL(page.url()).searchParams.get('ref')).toBe('bookmark');
  expect(new URL(page.url()).searchParams.get('jump')).toBe('result');

  await page.goto(siteUrl(baseURL, `${direct}${unrelatedHash}`));
  await expect(detail).toBeVisible();
  await expect(page).toHaveURL(url => url.searchParams.get('project') === airLiquide.id && url.hash === unrelatedHash);
  await page.keyboard.press('Escape');
  await expect(detail).not.toBeVisible();
  await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.hash === unrelatedHash);
  expect(new URL(page.url()).searchParams.get('ref')).toBe('bookmark');
});

test('the old conference link opens the Human Appeal case and preserves the bookmarked section', async ({ page, baseURL }) => {
  await page.goto(siteUrl(baseURL, 'project=conference&ref=bookmark#coordination-conference-actions'));
  const detail = page.getByRole('dialog', { name: 'Coordinating Human Appeal Canada’s Marketing and Promotional Materials', exact: true });
  await expect(detail).toBeVisible();
  const url = new URL(page.url());
  expect(url.searchParams.get('project')).toBe('human-appeal-ris25-promotion');
  expect(url.searchParams.get('ref')).toBe('bookmark');
  expect(url.hash).toBe('#coordination-human-appeal-ris25-promotion-actions');
  await expect(detail.locator(url.hash)).toHaveCount(1);
});

test('project links follow back/forward, survive reload, and Escape removes only the project parameter', async ({ page, baseURL }) => {
  await page.goto(siteUrl(baseURL, 'ref=career'));
  await page.locator('#panel-nav [data-panel="projects"]').click();
  await page.locator('button[data-filter="digital"]').click();
  await page.locator('[data-project="ereturn"]').click();
  await expect(page.locator('#dialog-title')).toHaveText('eReturn');
  expect(new URL(page.url()).searchParams.get('project')).toBe('ereturn');
  await page.goBack();
  await expect(page.locator('#project-dialog')).not.toBeVisible();
  await page.goForward();
  await expect(page.locator('#dialog-title')).toHaveText('eReturn');
  await page.reload();
  await expect(page.locator('#dialog-title')).toHaveText('eReturn');
  await page.keyboard.press('Escape');
  await expect(page.locator('#project-dialog')).not.toBeVisible();
  expect(new URL(page.url()).searchParams.has('project')).toBe(false);
  expect(new URL(page.url()).searchParams.get('ref')).toBe('career');
});

test('Reading view preserves the About tab, Projects filter, Contact, and their reading positions', async ({ page, baseURL }) => {
  await page.goto(baseURL);
  await page.locator('[data-profile-tab="1"]').click();
  await page.locator('#sidebar-body').evaluate(node => { node.scrollTop = 160; });
  const before = await page.locator('#sidebar-body').evaluate(node => node.scrollTop);
  await page.locator('#reading-toggle').click();
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-profile-tab="1"]')).toHaveAttribute('aria-selected', 'true');
  const position = await page.locator('#sidebar-body').evaluate(node => ({ top: node.scrollTop, max: node.scrollHeight - node.clientHeight }));
  expect(position.top).toBeCloseTo(Math.min(before, position.max), 0);
  await page.locator('#reading-toggle').click();
  await expect(page.locator('[data-profile-tab="1"]')).toHaveAttribute('aria-selected', 'true');
  await page.setViewportSize({ width: 390, height: 560 });
  await page.locator('#panel-nav [data-panel="projects"]').click();
  const projectsPanel = page.locator('#sidebar-body');
  const digital = projectsPanel.locator('button[data-filter="digital"]');
  await digital.click();
  await projectsPanel.evaluate(node => { node.scrollTop = 160; });
  const projectScroll = await projectsPanel.evaluate(node => node.scrollTop);
  expect(projectScroll).toBeGreaterThan(0);
  await page.locator('#reading-toggle').click();
  await expect(page.locator('#panel-nav [data-panel="projects"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(projectsPanel.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
  await expect(digital).toHaveAttribute('aria-pressed', 'true');
  await expect(projectsPanel.locator('.case-card')).toHaveCount(4);
  const projectPosition = await projectsPanel.evaluate(node => ({ top: node.scrollTop, max: node.scrollHeight - node.clientHeight }));
  expect(projectPosition.top).toBeCloseTo(Math.min(projectScroll, projectPosition.max), 0);
  await page.locator('#panel-nav [data-panel="contact"]').click();
  await page.locator('#reading-toggle').click();
  await expect(page.locator('#panel-nav [data-panel="contact"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.contact-email')).toHaveAttribute('href', 'mailto:saqibmollanazmus@gmail.com');
});

test('Innovibiz and Dynamic Infotech link their case studies from the work history', async ({ page, baseURL }) => {
  await page.goto(baseURL);
  await page.getByRole('button', { name: 'Visit company 05 Innovibiz Inc.', exact: true }).click();
  const innovibiz = page.locator('#company-card[data-stop="innovibiz"]');
  await expect(innovibiz.locator('.employment-type')).toHaveText('Part-time');
  await expect(innovibiz).toContainText(/\btech(?:nology)? company\b/i);
  const midEast = innovibiz.getByRole('button', { name: 'Read Mid East Fashion project story', exact: true });
  await midEast.focus();
  await page.keyboard.press('Enter');
  const study = page.getByRole('dialog', { name: 'Mid East Fashion', exact: true });
  await expect(study).toBeVisible();
  expect(new URL(page.url()).searchParams.get('project')).toBe('mideast-fashion');
  await expect(study).toContainText('Innovibiz Inc.');
  await expect(study.getByRole('heading', { name: 'My contribution', exact: true })).toBeVisible();
  await expect(study).toContainText(/storefront|customer-facing/i);
  await expect(study).toContainText(/admin(?:istrative)?/i);
  await expect(study).toContainText(/hand[- ]?off|implementation/i);
  await expect(study).toContainText(/quality assurance|\bQA\b/i);
  const qaStage = study.getByRole('button', { name: /Design QA/i });
  await qaStage.click();
  await expect(qaStage).toHaveAttribute('aria-pressed', 'true');
  const qaPanel = study.locator(`#${await qaStage.getAttribute('aria-controls')}`);
  await expect(qaPanel).toBeVisible();
  await expect(qaPanel).toContainText(/design specifications/i);
  const storefront = study.getByRole('link', { name: /visit the current Mid East Fashion storefront/i });
  await expect(storefront).toHaveAttribute('href', 'https://mideastfashion.ca/');
  await page.keyboard.press('Escape');
  await expect(midEast).toBeFocused();

  await page.locator('#reading-toggle').click();
  const reading = page.locator('#reading-view');
  await expect(reading.locator('[data-stop="innovibiz"] [data-project="mideast-fashion"]')).toBeVisible();
  const dynamic = reading.locator('[data-stop="dynamic"]');
  for (const fieldCase of fieldServiceCases) {
    const { id, journeyLabel, photos, scope, troubleshooting, outcome } = fieldCase;
    const button = dynamic.getByRole('button', { name: `Read ${journeyLabel} project story`, exact: true });
    await expect(button).toHaveAttribute('data-project', id);
    await button.click();
    const detail = await expectFieldOverview(page, fieldCase);
    await assertFieldLayout(detail, fieldCase);
    await assertFieldWidth(detail);
    await assertFieldPhotos(detail, photos);
    for (const [suffix, name] of fieldSections) {
      const section = detail.locator(`#case-${id}-${suffix}`);
      const link = detail.getByRole('link', { name, exact: true });
      await expect(link).toHaveAttribute('href', `#case-${id}-${suffix}`);
      await link.press('Enter');
      await expect(section.getByRole('heading', { level: 3, name, exact: true })).toBeFocused();
    }
    for (const term of scope) await expect(detail.locator(`#case-${id}-productDetails`)).toContainText(term);
    for (const term of troubleshooting) await expect(detail.locator(`#case-${id}-challenges`)).toContainText(term);
    for (const term of outcome) await expect(detail.locator(`#case-${id}-outcome`)).toContainText(term);
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
  }
});

test.describe('Technical Support cases on touch screens', () => {
  test.use({ viewport: { width: 320, height: 780 }, hasTouch: true, isMobile: true });

  test('each Dynamic Infotech case fits and loads its static work photo grid', async ({ page, baseURL }) => {
    test.setTimeout(75_000);
    for (const fieldCase of fieldServiceCases) {
      const { id, photos } = fieldCase;
      await page.setViewportSize({ width: 320, height: 780 });
      await page.goto(siteUrl(baseURL, `project=${id}`));
      const detail = await expectFieldOverview(page, fieldCase);
      await assertFieldLayout(detail, fieldCase);
      await detail.getByRole('link', { name: 'Work photos', exact: true }).tap();
      await expect(detail.locator(`#case-${id}-process`).getByRole('heading', { name: 'Work photos', exact: true })).toBeFocused();
      await assertFieldPhotos(detail, photos);
      await assertFieldWidth(detail);
      await page.setViewportSize({ width: 768, height: 900 });
      await assertFieldWidth(detail);
    }
  });
});

test('mobile keeps a readable résumé action and direct access to current experience', async ({ page, baseURL, request }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  const worldRequests=[];
  page.on('request',request=>{if(/(?:world-[^/]+\.js|\/src\/world\.js)(?:\?|$)/.test(request.url()))worldRequests.push(request.url());});
  await page.goto(baseURL);
  const resume = page.locator('.header-actions .resume-link');
  await expect(resume).toBeVisible();
  expect(await resume.evaluate(node => parseFloat(getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(14);
  expect((await request.get(await resume.getAttribute('href'))).status()).toBe(200);
  await expect(page.locator('.professional-position')).toBeVisible();
  await expect(page.locator('#world-pane')).not.toBeVisible();
  await expect(page.locator('canvas.world-canvas')).toHaveCount(0);
  expect(worldRequests).toEqual([]);
  await page.locator('#mobile-world-toggle').click();
  await expect(page.locator('#world-pane')).toBeVisible();
  await expect(page.locator('canvas.world-canvas')).toBeVisible();
  await expect(page.locator('#world')).toHaveAttribute('data-active-station','-1');
  await expect.poll(()=>worldRequests.length).toBeGreaterThan(0);
  await expect(page.locator('#mobile-world-toggle')).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mobile-world-toggle').click();
  await expect(page.locator('#world-pane')).not.toBeVisible();
  await page.locator('.professional-current[data-current-experience]').click();
  await expect(page.locator('#company-name')).toHaveText('Identify BDA');
  await expect(page.locator('#company-role')).toHaveText('Project Coordinator');
  // A visitor can enter reading mode on a phone, then resume 3D after resizing.
  await page.goto(baseURL);
  await page.locator('#reading-toggle').click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator('#reading-toggle').click();
  await expect(page.locator('canvas.world-canvas')).toBeVisible();
  await expect(page.locator('#world')).toHaveAttribute('data-active-station', '-1');
});


test('related coordination cases open inside the dialog and remain navigable with browser history', async ({page,baseURL})=>{
  await page.goto(siteUrl(baseURL,'project=change-coordination'));
  await page.locator('#project-dialog [data-project="human-appeal-ris25-promotion"]').click();
  await expect(page.locator('#dialog-title')).toHaveText('Coordinating Human Appeal Canada’s Marketing and Promotional Materials');
  expect(new URL(page.url()).searchParams.get('project')).toBe('human-appeal-ris25-promotion');
  await page.goBack();
  await expect(page.locator('#dialog-title')).toHaveText('Managing Project Risks, Changes & Delivery Dependencies');
  await page.keyboard.press('Escape');
  await expect(page.locator('#project-dialog')).not.toBeVisible();
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toBeFocused();
});
