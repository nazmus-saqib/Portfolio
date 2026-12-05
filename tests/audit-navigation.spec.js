import { test, expect } from '@playwright/test';
import { projects } from '../src/content.js';

const siteUrl = (baseURL, params = '') => `${baseURL.replace(/\/?$/, '/')}?${params}`;
const fieldServiceCases = [
  { id: 'retail-health-checks', role: 'Field Technician, Level 1', task: /swapped the Ethernet cable at their direction. The register remained offline, so I changed the Ethernet adapter/i, outcome: /back online and passed the manager’s full checkout test.*weak Wi-Fi/i },
  { id: 'retail-storage-installation', role: 'Field Technician, Level 1', task: /vendor handled remote configuration.*licensing was complete before the final check/i, outcome: /working at the end.of.visit check/i },
  { id: 'industrial-network-support', role: 'Field service team record', task: /two visits.*connectivity troubleshooting and cabling/i, outcome: /site contact signed the service release/i },
];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('every project has a refreshable direct link, while invalid project IDs recover safely', async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  for (const project of projects) {
    await page.goto(siteUrl(baseURL, `ref=recruiter&project=${encodeURIComponent(project.id)}`));
    await expect(page.locator('#project-dialog')).toBeVisible();
    await expect(page.locator('#dialog-title')).toHaveText(project.title);
    await expect(page.locator('#project-dialog details, #project-dialog summary')).toHaveCount(0);
    await expect(page.locator('.case-share, [data-copy-project-link], [data-case-link-fallback]')).toHaveCount(0);
    await expect(page.locator('.case-project-tools')).toHaveCount(1);
    await expect(page.locator('.case-project-tools')).toContainText('Tools & methods');
    for (const tool of project.tools) await expect(page.locator('.case-project-tools')).toContainText(tool);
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
  await page.getByRole('button', { name: 'Visit company 04 Innovibiz Inc.', exact: true }).click();
  const innovibiz = page.locator('#company-card[data-stop="innovibiz"]');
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
  for (const { id, role, task, outcome } of fieldServiceCases) {
    const button = dynamic.locator(`[data-project="${id}"]`);
    await button.click();
    const detail = page.getByRole('dialog', { name: projects.find(project => project.id === id).title, exact: true });
    await expect(detail).toBeVisible();
    await expect(detail).toContainText('Dynamic Infotech');
    expect(new URL(page.url()).searchParams.get('project')).toBe(id);
    await expect(detail.locator('.case-study-facts')).toContainText(role);
    await expect(detail).toContainText(task);
    if (id === 'retail-health-checks') {
      await expect(detail.locator('.case-study-facts')).toContainText('Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario');
      await expect(detail.locator('.case-study-facts')).toContainText('11 on-site days');
      const scope = detail.locator('#case-retail-health-checks-productDetails');
      await detail.getByRole('link', { name: 'Full checklist' }).press('Enter');
      await expect(scope.getByRole('heading', { name: 'Full technology checklist' })).toBeFocused();
      await expect(scope).toContainText(/Wi-Fi.*time clocks.*traffic counters.*video wall/i);
    }
    await expect(detail.locator('[data-study-process-select]').nth(2)).toBeVisible();
    const result = detail.locator('[id$="-outcome"]');
    await detail.getByRole('link', { name: /Result/ }).press('Enter');
    await expect(result.getByRole('heading')).toBeFocused();
    await expect(result).toContainText(outcome);
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
  }
});

test.describe('Work-order photos on a narrow touch screen', () => {
  test.use({ viewport: { width: 320, height: 780 }, hasTouch: true, isMobile: true });

  test('each Dynamic Infotech case loads its gallery and supports touch and keyboard selection', async ({ page, baseURL }) => {
    test.setTimeout(75_000);
    for (const { id } of fieldServiceCases) {
      const photos = projects.find(project => project.id === id).richCaseStudy.showcase;
      expect(photos.length).toBeGreaterThanOrEqual(2);
      await page.goto(siteUrl(baseURL, `project=${id}`));
      const detail = page.locator('#project-dialog');
      await expect(detail).toBeVisible();
      await expect(detail.locator('.case-cover-credit')).toHaveText(/^Work-order photo/);
      await expect.poll(() => detail.locator('.case-cover-image').evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
      await detail.getByRole('link', { name: 'Work photos', exact: false }).press('Enter');
      await expect(detail.getByRole('heading', { name: 'Field work in pictures', exact: true })).toBeFocused();

      const gallery = detail.locator('[data-study-gallery]');
      const controls = gallery.locator('[data-study-picture-select]');
      const pictures = gallery.locator('[data-study-picture-detail]');
      await expect(controls).toHaveCount(photos.length);
      await expect(pictures).toHaveCount(photos.length);
      await expect(pictures.locator('.study-picture-basis')).toHaveText(photos.map(() => /^Work-order photo/));

      const firstImage = pictures.nth(0).getByRole('img');
      await firstImage.scrollIntoViewIfNeeded();
      await expect.poll(() => firstImage.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
      for (let index = 1; index < photos.length; index += 1) {
        await controls.nth(index).tap();
        await expect(controls.nth(index)).toHaveAttribute('aria-pressed', 'true');
        await expect(pictures.nth(index - 1)).toBeHidden();
        const image = pictures.nth(index).getByRole('img');
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate(node => node.naturalWidth)).toBeGreaterThan(0);
        await expect(image).toHaveAttribute('alt', photos[index].alt);
        await expect(gallery.locator('[data-study-picture-status]')).toContainText(`Image ${index + 1} of ${photos.length}`);
        expect(await image.evaluate(node => node.getBoundingClientRect().width <= innerWidth)).toBe(true);
      }

      await controls.nth(0).press('Enter');
      await expect(controls.nth(0)).toHaveAttribute('aria-pressed', 'true');
      await expect(pictures.nth(0)).toBeVisible();
      await expect(pictures.nth(1)).toBeHidden();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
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
  await page.locator('#project-dialog [data-project="conference"]').click();
  await expect(page.locator('#dialog-title')).toHaveText('Coordinating a $55,000 conference project');
  expect(new URL(page.url()).searchParams.get('project')).toBe('conference');
  await page.goBack();
  await expect(page.locator('#dialog-title')).toHaveText('Managing Project Risks, Changes & Delivery Dependencies');
  await page.keyboard.press('Escape');
  await expect(page.locator('#project-dialog')).not.toBeVisible();
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toBeFocused();
});
