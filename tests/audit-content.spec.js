import { test, expect } from '@playwright/test';
import { workflow } from '../src/content.js';

test('the Human Appeal case connects promotional materials to onsite support and reusable templates', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${baseURL}?project=human-appeal-ris25-promotion`);
  const dialog = page.locator('#project-dialog');
  await expect(dialog.getByRole('heading', { name: 'Coordinating Human Appeal Canada’s Marketing and Promotional Materials', exact: true })).toBeVisible();
  await expect(dialog.locator('.case-summary')).toHaveCount(0);
  const brief = dialog.locator('#coordination-human-appeal-ris25-promotion-brief');
  await expect(brief.getByRole('heading', { level: 3, name: 'The brief', exact: true })).toBeVisible();
  await expect(brief.getByRole('heading', { name: /^Understanding Client['’]s Requirements/ })).toHaveCount(0);
  const intro = brief.locator('p').first();
  await expect(intro.locator('strong').first()).toHaveText(/^Understanding Client['’]s Requirements\.?$/);
  await expect(intro).toHaveText(/Platinum Sponsor at RIS 2025.*marketing and promotional materials.*before the conference starts\.$/i);
  const actions = dialog.locator('.coordination-actions');
  await expect(actions.getByRole('listitem').first()).toContainText(/order requirements from Pixel 8.*event management agency/i);
  await expect(actions).toContainText(/compared.*local and overseas vendors/i);
  await expect(actions).toContainText(/sent the quote to Pixel 8/i);
  await expect(actions).toContainText(/Pixel 8 on design requirements and artwork approval/i);
  await expect(actions).not.toContainText(/for Human Appeal Canada|for RIS 2025/i);
  await expect(actions).toContainText(/internal accounts team.*billing/i);
  const setup = actions.getByRole('listitem').filter({ hasText: /incorrect backdrop.frame/i });
  await expect(setup).toContainText(/supported booth setup/i);
  await expect(dialog.locator('.coordination-facts')).toContainText('8 vendors');
  await expect(dialog.locator('.coordination-facts')).toContainText('3 weeks');
  await expect(dialog.locator('.coordination-result')).toContainText('without delaying the conference');
  await expect(dialog.getByRole('heading', { name: 'Who did what', exact: true })).toBeVisible();
  await expect(dialog.locator('.coordination-ownership dl')).toBeVisible();
  const ownership = dialog.locator('.coordination-ownership');
  await expect(ownership).toContainText(/My contribution.*Pixel 8.*project closeout/i);
  const approvals = ownership.locator('dl > div').filter({ hasText: 'Supplier decisions and artwork approval' });
  await expect(approvals).toContainText(/management the supplier quotes.*decide.*artwork approval through Pixel 8/i);
  const tracker = dialog.locator('[data-coordination-template="task-tracker"]');
  await expect(tracker.getByRole('heading', { name: 'Task tracker template', exact: true })).toBeVisible();
  await expect(tracker.getByRole('region')).toBeVisible();
  await expect(tracker.getByRole('columnheader', { name: 'Next action', exact: true })).toBeVisible();
  await expect(tracker).toContainText('[Responsible person]');
});

test('all coordination templates remain usable on a narrow phone without overflowing the page', async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const id of ['human-appeal-ris25-promotion', 'multi-city-event', 'invoice-investigation', 'supplier-coordination', 'change-coordination']) {
    await page.goto(`${baseURL}?project=${id}`);
    const caseStudy = page.locator('[data-coordination-case]');
    await expect(caseStudy).toHaveAttribute('data-coordination-case', id);
    await expect(caseStudy.locator('.case-summary, .case-study-label')).toHaveCount(0);
    const jumps = caseStudy.locator('.coordination-jumps a');
    const sections = caseStudy.locator('.coordination-section');
    const labels = ['The brief', 'Actions and decisions', 'Result and reflection', 'Working templates'];
    await expect(jumps).toHaveCount(labels.length);
    for (const [index, label] of labels.entries()) {
      await expect(jumps.nth(index)).toHaveAccessibleName(label);
    }
    expect(await jumps.evaluateAll(links => links.map(link => link.hash))).toEqual(
      await sections.evaluateAll(items => items.map(section => `#${section.id}`)),
    );
    if (id === 'multi-city-event') {
      const brief = caseStudy.locator('#coordination-multi-city-event-brief > .case-study-prose > p').first();
      await expect(brief).toHaveText(/two Canadian cities.*quotes by location.*approved artwork.*ready for collection/i);
    }
    for (const template of await page.locator('.coordination-template').all()) {
      const region = template.getByRole('region');
      await region.scrollIntoViewIfNeeded();
      await expect(region).toBeVisible();
      await region.focus();
      await expect(region).toBeFocused();
      const sizes = await region.evaluate(node => ({ client: node.clientWidth, scroll: node.scrollWidth }));
      expect(sizes.scroll).toBeGreaterThan(sizes.client);
      await page.keyboard.press('End');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('.case-art-note')).toHaveCount(0);
  }
});

test('the delivered HTML, social image and approved résumé remain useful without JavaScript', async ({ browser, baseURL, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  await page.goto(baseURL);
  await expect(page.getByRole('heading', { name: 'Molla Nazmus Saqib', exact: true })).toBeVisible();
  await expect(page.locator('.static-position')).toHaveText('Project & Operations Coordinator');
  const staticSummary = page.locator('p.static-summary');
  await expect(staticSummary).toHaveText('At Identify BDA, I coordinate marketing and promotional projects from the initial client brief through delivery and payment follow-up. I clarify requirements and deadlines, brief designers, coordinate creative revisions and client approvals, compare supplier quotes, and track each project in Trello. A card only moves forward when its risks are cleared.');
  const staticWorkflow = page.locator('#static-workflow ol[data-workflow-reading]');
  await expect(staticWorkflow).toBeVisible();
  await expect(page.locator('#static-workflow .workflow-footnote')).toHaveText(workflow.footnote);
  await expect(page.locator('#static-workflow .workflow-footnote')).toBeVisible();
  const stages = staticWorkflow.locator(':scope > li');
  await expect(stages).toHaveCount(7);
  expect(workflow.stages).toHaveLength(7);
  for (const [index, stage] of workflow.stages.entries()) {
    const item = stages.nth(index);
    await expect(item).toContainText(stage.name);
    await expect(item).toContainText(stage.what);
    await expect(item).toContainText(stage.guard);
  }
  await expect(stages.first()).toContainText('Details missing? - I ask.');
  await expect(stages.nth(5)).toContainText('The Missing info label blocks invoicing.');
  await expect(stages.last()).toContainText('Open payments are followed up until they are cleared.');
  const stats = page.locator('.static-evidence > li');
  await expect(stats).toHaveCount(4);
  await expect(page.locator('.professional-availability')).toHaveCount(0);
  for (const [index, stat] of workflow.stats.entries()) {
    await expect(stats.nth(index)).toContainText(stat.detail);
  }
  for (const [index, value, label] of [[0, '25+', 'Clients supported'], [1, '20+', 'Suppliers coordinated'], [2, '$2,000–$12,000', 'Typical project value'], [3, '$55,000', 'RIS 2025 conference project']]) {
    await expect(stats.nth(index)).toContainText(value);
    await expect(stats.nth(index)).toContainText(label);
  }
  const learning = page.locator('#static-learning-title').locator('..');
  await expect(learning).toContainText('My background includes UX design, on-site technical support and project management training.');
  await expect(learning).toContainText('Advanced Excel, Process mapping, Power BI');
  for (const school of ['Sir Sandford Fleming College', 'Centennial College', 'North South University']) {
    await expect(learning).toContainText(school);
  }
  for (const tool of ['Trello', 'Microsoft Project', 'Excel', 'Wave', 'SharePoint', 'Adobe XD']) {
    await expect(learning).toContainText(tool);
  }
  await expect(page.locator('[data-profile-tab], #profile-view-1, #about-personal')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'How I got here', exact: true })).toHaveCount(0);
  await expect(learning).toContainText('ITIL Version 5 · Global Skills Development Agency · In progress');
  await expect(learning).toContainText('Claude for research and analysis and Manus for creating presentations.');
  await expect(page.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('href', 'https://www.linkedin.com/in/saqibpronet/');
  await expect(page.locator('.static-case')).toHaveCount(13);
  await expect(page.getByRole('heading', { name: 'How I Work', exact: true })).toHaveCount(0);
  const featured = page.locator('#featured-projects');
  await expect(featured.locator('.static-case')).toHaveCount(12);
  const categoryLinks = featured.getByRole('navigation', { name: 'Project categories' }).getByRole('link');
  await expect(categoryLinks).toHaveText(['Operations', 'Technical Support', 'Earlier digital work', 'All']);
  const groups = [
    ['operations', ['human-appeal-ris25-promotion', 'multi-city-event', 'invoice-investigation', 'supplier-coordination', 'change-coordination']],
    ['technical-support', ['suzy-store-setup-lime-ridge-mall', 'industrial-network-support', 'retail-health-checks']],
    ['digital', ['ereturn', 'convay', 'signfy', 'biwta']],
  ];
  expect(await featured.locator('[data-project-category]').evaluateAll(sections => sections.map(section => section.dataset.projectCategory)))
    .toEqual(groups.map(([group]) => group));
  for (const [group, ids] of groups) {
    const cards = featured.locator(`[data-project-category="${group}"] .static-case`);
    await expect(cards).toHaveCount(ids.length);
    expect(await cards.locator('a').evaluateAll(links => links.map(link => new URL(link.href).searchParams.get('project')))).toEqual(ids);
  }
  await expect(featured.getByRole('heading', { name: 'eReturns', exact: true })).toBeVisible();
  await expect(featured.getByRole('heading', { name: 'Retail technology health checks at Old Navy Canada, Lime Ridge Mall, Hamilton', exact: true })).toBeVisible();
  await expect(featured.getByRole('heading', { name: 'Suzy Store Setup at Lime Ridge Mall, Hamilton', exact: true })).toBeVisible();
  const digitalCase = page.locator('.static-case').filter({ hasText: 'Mid East Fashion' });
  await expect(digitalCase).toBeVisible();
  await expect(digitalCase).toContainText('Innovibiz Inc.');
  await expect(digitalCase).toContainText(/admin/i);
  await expect(digitalCase.getByRole('link')).toHaveAttribute('href', /[?]project=mideast-fashion$/);
  for (const id of ['retail-health-checks', 'suzy-store-setup-lime-ridge-mall', 'industrial-network-support']) {
    await expect(featured.locator(`.static-case a[href$="?project=${id}"]`)).toBeVisible();
  }
  const employment = page.locator('#employment-history');
  await expect(employment.locator('dt')).toHaveCount(7);
  await expect(employment.locator('dt').nth(1)).toHaveText('Graphic Designer · The UPS Store Canada');
  await expect(employment.locator('dt').nth(2)).toHaveText('Field Technician, Level 1 · Dynamic Infotech')
  await expect(employment.locator('dt').nth(3)).toHaveText('UX Designer · Innovibiz Inc.');
  for (const [role, dates] of [
    ['Project Coordinator · Identify BDA', 'Oct 2024–Present'],
    ['Graphic Designer · The UPS Store Canada', 'Oct 2023–Sep 2024 · Canada · Permanent part-time'],
    ['Field Technician, Level 1 · Dynamic Infotech', 'Mar 2023–Present · Canada · Part-time'],
    ['UX Designer · Innovibiz Inc.', 'Mar 2023–Sep 2023 · Toronto · Part-time'],
    ['UX Designer · iStoreiSend', 'Jun 2022–Feb 2023'],
    ['UX Designer · iQuantile', 'Dec 2021–May 2022'],
    ['Synesis IT', 'Aug 2020–Nov 2021'],
  ]) {
    await expect(employment.locator('dt').filter({ hasText: role }).locator('xpath=following-sibling::dd[1]')).toContainText(dates);
  }
  await expect(page.locator('.static-overview')).not.toContainText(/Staples/i);
  const email = page.locator('a[href="mailto:saqibmollanazmus@gmail.com"]').first();
  await expect(email).toBeVisible();
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content', /Hamilton|Ontario/i);
  const resumePage = await request.get(`${baseURL}pages/resume.html`);
  expect(resumePage.ok()).toBe(true);
  expect(await resumePage.text()).not.toMatch(/Hamilton, Ontario/i);
  const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  expect(canonical).toBe('https://nazmus-saqib.github.io/Portfolio/');
  const image = await request.get(`${baseURL}images/social-preview.png`);
  expect(image.status()).toBe(200);
  const png = await image.body();
  expect(png.subarray(1, 4).toString()).toBe('PNG');
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
  const pdf = await request.get(`${baseURL}Molla_Nazmus_Saqib_Project_Coordinator_Resume.pdf`);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await context.close();
});
