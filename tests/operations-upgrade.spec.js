import { test, expect } from '@playwright/test';
import { careerStops } from '../src/content.js';

const siteUrl = (baseURL, project) => `${baseURL.replace(/\/?$/, '/')}?project=${project}`;
const operationCases = [
  ['human-appeal-ris25-promotion', 'Coordinating Human Appeal Canada’s Marketing and Promotional Materials'],
  ['multi-city-event', 'Coordinating Multi-City Event Deliverables'],
  ['invoice-investigation', 'Investigating an Invoice Discrepancy'],
  ['supplier-coordination', 'Coordinating Multiple Suppliers: From Requirements to Delivery'],
  ['change-coordination', 'Managing Project Risks, Changes & Delivery Dependencies'],
];
const digitalCases = [['ereturn', 'eReturns'], ['convay', 'Convay'], ['signfy', 'Signfy'], ['biwta', 'BIWTA']];
const technicalCases = [
  ['suzy-store-setup-lime-ridge-mall', 'Suzy Store Setup at Lime Ridge Mall, Hamilton'],
  ['industrial-network-support', 'Industrial site network support at Air Liquide Store, Hamilton'],
  ['retail-health-checks', 'Retail technology health checks at Old Navy Canada, Lime Ridge Mall, Hamilton'],
];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('Projects filters the selected cases and Journey retains the employer projects', async ({ page, baseURL }) => {
  await page.goto(baseURL);
  await page.locator('#panel-nav [data-panel="projects"]').click();
  const panel = page.locator('#sidebar-body');
  await expect(panel.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
  await expect(page.locator('#panel-nav [data-panel="projects"]')).toHaveText('Projects');
  await expect(panel.locator('[data-show-tools]')).toHaveCount(0);
  await expect(panel.locator('button[data-filter]')).toHaveText(['Operations', 'Technical Support', 'Earlier digital work', 'All']);
  const cards = panel.locator('#project-list .case-open');
  for (const [filter, cases] of [
    ['operations', operationCases],
    ['technical-support', technicalCases],
    ['digital', digitalCases],
    ['all', [...operationCases, ...technicalCases, ...digitalCases]],
  ]) {
    const button = panel.locator(`button[data-filter="${filter}"]`);
    if (filter !== 'operations') {
      await button.press('Enter');
      await expect(button).toBeFocused();
    }
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(panel.locator('button[data-filter][aria-pressed="true"]')).toHaveCount(1);
    await expect(cards).toHaveCount(cases.length);
    expect(await cards.evaluateAll(buttons => buttons.map(button => button.dataset.project))).toEqual(cases.map(([id]) => id));
    await expect(cards.locator('strong')).toHaveText(cases.map(([, title]) => title));
  }
  for (const selector of ['.case-thumb', '.case-card-company', '.case-card-summary', '.case-card-context']) {
    await expect(cards.locator(selector)).toHaveCount(12);
  }

  await expect(cards.getByText('Project case study', { exact: true })).toHaveCount(0);

  await expect(cards.and(page.locator('[data-project="industrial-network-support"]')).locator('.case-thumb img'))
    .toHaveAttribute('src', /industrial-dining-cable\.jpg$/);

  const convay = cards.and(page.locator('[data-project="convay"]'));
  await convay.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Convay', exact: true })).toBeVisible();
  expect(new URL(page.url()).searchParams.get('project')).toBe('convay');
  await page.keyboard.press('Escape');
  await expect(convay).toBeFocused();

  await page.locator('#panel-nav [data-panel="journey"]').click();
  const identifyProjects = page.locator('#company-card[data-stop="identify"] [data-project]');
  const identify = careerStops.find(stop => stop.id === 'identify');
  expect(await identifyProjects.evaluateAll(buttons => buttons.map(button => button.dataset.project).sort())).toEqual([...identify.projectIds].sort());
  await page.locator('#reading-toggle').click();
  for (const stop of careerStops) {
    const related = page.locator(`#reading-view [data-stop="${stop.id}"] [data-project]`);
    await expect(related).toHaveCount(stop.projectIds.length);
    expect(await related.evaluateAll(buttons => buttons.map(button => button.dataset.project).sort())).toEqual([...stop.projectIds].sort());
  }
});

for (const width of [1440, 320]) {
  test(`new project examples preserve bounded outcomes, ownership and history at ${width}px`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(siteUrl(baseURL, 'multi-city-event'));
    await expect(page.locator('[data-coordination-case]')).toHaveAttribute('data-coordination-case', 'multi-city-event');
    const multiResult = page.locator('.coordination-result');
    await expect(multiResult).toContainText(/ready for collection/i);
    await expect(multiResult).toContainText(/receipt.*acceptance.*unconfirmed/i);
    await page.reload();
    await expect(page.locator('[data-coordination-case]')).toHaveAttribute('data-coordination-case', 'multi-city-event');
    const ownership = page.locator('.coordination-ownership');
    await expect(ownership.getByRole('heading', { name: 'Who did what', exact: true })).toBeVisible();
    await expect(ownership.locator('dl')).toBeVisible();
    await expect(ownership).toContainText(/vendor|supplier/i);
    await page.keyboard.press('Escape');
    await expect(page.locator('#project-dialog')).not.toBeVisible();
    await page.locator('#panel-nav [data-panel="projects"]').click();
    await page.locator('.case-open[data-project="invoice-investigation"]').click();
    await expect(page.locator('.coordination-result')).toContainText(/administrator.*(different|distinct) work/i);
    await expect(page.locator('.coordination-result')).toContainText(/final payment status.*unconfirmed/i);
    await expect(page.locator('.coordination-ownership dl')).toBeVisible();
    await expect(page.locator('.coordination-ownership')).toContainText(/administrator/i);
    await expect(page.locator('.coordination-ownership')).toContainText(/payment follow-up/i);
    await page.reload();
    await expect(page.locator('[data-coordination-case]')).toHaveAttribute('data-coordination-case', 'invoice-investigation');
    await page.goBack();
    await expect(page.locator('#project-dialog')).not.toBeVisible();
    await page.goForward();
    await expect(page.locator('[data-coordination-case]')).toHaveAttribute('data-coordination-case', 'invoice-investigation');
    await page.keyboard.press('Escape');
    await expect(page.locator('#project-dialog')).not.toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('risk notes describe the real Trello practice and clearly identify the proposed illustration', async ({ page, baseURL }) => {
  await page.goto(siteUrl(baseURL, 'change-coordination'));
  const dialog = page.locator('#project-dialog');
  await expect(dialog.locator('#dialog-title')).toHaveText('Managing Project Risks, Changes & Delivery Dependencies');
  const brief = dialog.locator('#coordination-change-coordination-brief > .case-study-prose > p').first();
  await expect(brief).toContainText(/Trello card descriptions/i);
  await expect(brief).toContainText(/CEO.*when needed/i);
  await expect(dialog).toContainText(/risk.*(future|could|potential)/i);
  await expect(dialog).toContainText(/issue.*(occurred|happened|already)/i);
  const reconstructed = dialog.locator('[data-coordination-template="trello-description"]');
  await expect(reconstructed.getByRole('heading', { name: 'Illustrative risk note based on Trello descriptions', exact: true })).toBeVisible();
  await expect(reconstructed.getByRole('region')).toBeVisible();
  await expect(reconstructed).toContainText(/proposed|suggested/i);
  await expect(reconstructed).toContainText(/not.*(standard|previous|original)/i);
  await expect(reconstructed).toContainText(/artwork/i);
  await expect(reconstructed).toContainText(/CEO/i);
  await page.goto(siteUrl(baseURL, 'supplier-coordination'));
  const comparison = page.locator('[data-coordination-template="supplier-comparison"]');
  await expect(comparison).toContainText('Vendor A');
  await expect(comparison).toContainText('Vendor B');
  await expect(comparison).toContainText(/delivery risk/i);
  await expect(comparison).toContainText(/approval owner/i);
});

test('personal AI fluency and practical risk awareness remain distinct from workplace results', async ({ page, baseURL }) => {
  await page.goto(baseURL);
  const workSummary = page.locator('.professional-quick-view');
  await expect(workSummary).toBeVisible();
  await expect(workSummary).toContainText(/risk/i);
  await expect(workSummary).toContainText(/Trello card descriptions/i);
  const skills = page.locator('#profile-skills');
  await expect(skills).toBeVisible();
  await expect(skills.getByText('Risk & dependency checks', { exact: true })).toBeVisible();
  const learning = page.locator('#profile-learning');
  await expect(learning).toBeVisible();
  const ai = learning.locator('.profile-ai-practice');
  await expect(ai.getByRole('heading', { name: 'How I use AI', exact: true })).toBeVisible();
  await expect(ai).toContainText('I use Claude for research and analysis and Manus for creating presentations.');
  await expect(ai).toContainText(/Codex/);
  await expect(ai).toContainText(/GitHub/);
  await expect(ai).toContainText(/check AI outputs before using them/i);
  const tools = page.locator('#profile-tools');
  for (const tool of ['Claude', 'Manus']) {
    await expect(tools.getByText(tool, { exact: true })).toBeVisible();
  }
  const course = learning.locator('.profile-current-course');
  await expect(course.getByRole('heading', { name: 'ITIL Version 5', exact: true })).toBeVisible();
  await expect(course).toContainText('Global Skills Development Agency · In progress');
  await expect(learning).not.toContainText(/employer-wide AI automation|saved \d+ hours/i);
});
