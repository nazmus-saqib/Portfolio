import { test, expect } from '@playwright/test';
import { projects } from '../src/content.js';

const siteUrl = (baseURL, params = '') => `${baseURL.replace(/\/?$/, '/')}?${params}`;
const fieldServiceCases = [
  {
    id: 'retail-health-checks',
    title: 'Retail technology health checks at Old Navy Canada, Lime Ridge Mall, Hamilton',
    journeyLabel: 'Retail technology health checks',
    firstWorkPhoto: 'retail-checkout-ethernet.webp',
    galleryTitle: 'Work photos',
    galleryLabel: 'From the work orders',
    task: /Ethernet cable.*adapter/i,
    outcome: /back online.*checkout test.*weak Wi-Fi/i,
  },
  {
    id: 'suzy-store-setup-lime-ridge-mall',
    title: 'Suzy Store Setup at Lime Ridge Mall',
    journeyLabel: 'Suzy Store Setup',
    task: /three (?:POS|point.of.sale) registers/i,
    outcome: /extender.*resolved|resolved.*extender/i,
  },
  {
    id: 'industrial-network-support',
    title: 'Industrial site network support at Air Liquide Store, Hamilton',
    journeyLabel: 'Industrial Site Network Support',
    firstWorkPhoto: 'industrial-rj45-tools.jpg',
    galleryTitle: 'Work images',
    galleryLabel: 'On-site work',
    task: /patch panel.*switch/i,
    outcome: /site contact signed the service release/i,
  },
];

async function assertFieldCover(detail, firstWorkPhoto) {
  const graphic = detail.locator('.case-cover--workflow .case-workflow-cover');
  await expect(graphic).toBeVisible();
  await expect(graphic.getByRole('listitem')).toHaveCount(3);
  expect(await graphic.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
  const captionOverlapsClose = await graphic.locator('figcaption').evaluate(caption => {
    const close = caption.closest('dialog').querySelector('#dialog-close').getBoundingClientRect();
    const text = document.createRange();
    text.selectNodeContents(caption);
    return [...text.getClientRects()].some(rect => rect.left < close.right && rect.right > close.left && rect.top < close.bottom && rect.bottom > close.top);
  });
  expect(captionOverlapsClose).toBe(false);
  await expect(detail.locator('.case-cover-image, .case-cover-credit')).toHaveCount(0);
  await expect(detail).not.toContainText(/\b(?:AI.generated|cropped|label obscured)\b/i);
  await expect(detail).not.toContainText(/Cabling tools and cable|Who handled each part of the work|Field service team record/i);
  if (firstWorkPhoto) {
    const retainedPhoto = detail.locator('[data-study-picture-detail]').first().getByRole('img');
    expect(await retainedPhoto.evaluate(image => new URL(image.src).pathname.split('/').at(-1))).toBe(firstWorkPhoto);
    const sections = await detail.locator('.case-study-body > section[id]').evaluateAll(nodes =>
      nodes.map(node => node.id.split('-').at(-1))
    );
    expect(sections.indexOf('outcome')).toBeGreaterThanOrEqual(0);
    expect(sections.indexOf('showcase')).toBeGreaterThan(sections.indexOf('outcome'));
  }
}

async function assertHorizontalWorkflow(controls) {
  const layout = await controls.evaluate(row => {
    const buttons = Array.from(row.querySelectorAll(':scope > button'));
    const bounds = buttons.map(button => button.getBoundingClientRect());
    return {
      overflowX: getComputedStyle(row).overflowX,
      scrolls: row.scrollWidth > row.clientWidth,
      staysInViewport: row.getBoundingClientRect().right <= innerWidth,
      singleRow: bounds.every(rect => Math.abs(rect.top - bounds[0].top) < 1),
      fullHeight: bounds.every(rect => rect.height >= 48),
      labelWhiteSpace: Array.from(new Set(buttons.map(button => getComputedStyle(button.querySelector('strong')).whiteSpace))),
    };
  });
  expect(['auto', 'scroll']).toContain(layout.overflowX);
  expect(layout.scrolls).toBe(true);
  expect(layout.staysInViewport).toBe(true);
  expect(layout.singleRow).toBe(true);
  expect(layout.fullHeight).toBe(true);
  expect(layout.labelWhiteSpace).toEqual(['nowrap']);
}

async function assertSuzySetupWorkflow(detail, { touch = false } = {}) {
  const process = detail.locator('[data-study-section="process"]');
  const steps = process.locator('[data-study-process-select]');
  const stepDetails = [
    {
      title: 'POS setup and registration',
      photos: ['suzy-pos-setup.jpg'],
      topics: [/Store Tech Support.*register(?:ed|ing)?.*store network/i],
    },
    {
      title: 'Extender troubleshooting',
      photos: ['suzy-pos-setup.jpg'],
      topics: [/signal|connection/i, /Level 2/i],
    },
    {
      title: 'Network rack and music amplifier',
      photos: ['suzy-rack-setup.jpg', 'suzy-router-installation.webp'],
      topics: [/switch/i, /router/i, /\bUPS\b/i, /Cloudcover/i, /Grandstream/i, /music amplifier/i],
    },
    {
      title: 'Manager’s workstation and telephones',
      photos: ['suzy-manager-workstation.jpg', 'suzy-telephones.jpg'],
      topics: [/workstation|computer/i, /printer/i, /telephones/i],
    },
    {
      title: 'CCTV camera and counter installation',
      photos: ['suzy-cctv-camera-installation.webp', 'suzy-counter-installation.webp'],
      topics: [/CCTV/i, /counter/i],
    },
  ];
  await expect(steps.locator('strong')).toHaveText(stepDetails.map(({ title }) => title));
  if (touch) await assertHorizontalWorkflow(process.locator('.study-process-controls'));
  const sections = await detail.locator('.case-study-body > section[data-study-section]').evaluateAll(nodes =>
    nodes.map(node => node.dataset.studySection)
  );
  expect(sections).toContain('process');
  expect(sections.indexOf('challenges')).toBeGreaterThan(sections.indexOf('process'));
  await expect(detail.locator('.case-study-showcase, [data-study-gallery]')).toHaveCount(0);
  await expect(detail.getByRole('link', { name: 'Work images', exact: true })).toHaveCount(0);

  for (const [index, { title, photos, topics }] of stepDetails.entries()) {
    const step = steps.nth(index);
    if (touch) await step.tap();
    else await step.click();
    await expect(step).toHaveAttribute('aria-pressed', 'true');
    const panel = process.locator('[data-study-process-detail]:visible');
    await expect(panel.getByRole('heading', { name: title, exact: true })).toBeVisible();
    for (const topic of topics) await expect(panel).toContainText(topic);
    const grid = panel.locator('.study-process-pictures');
    await expect(grid).toBeVisible();
    expect(await grid.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    const pictures = grid.locator('.study-picture');
    await expect(pictures).toHaveCount(photos.length);
    await expect(pictures.filter({ visible: true })).toHaveCount(photos.length);
    expect(await pictures.locator('img').evaluateAll(images =>
      images.map(image => new URL(image.src).pathname.split('/').at(-1))
    )).toEqual(photos);
    for (const [photoIndex, picture] of (await pictures.all()).entries()) {
      const image = picture.getByRole('img');
      await expect(image).toBeVisible();
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(node => node.naturalWidth)).toBeGreaterThan(0);
      expect(await image.evaluate(node => node.getBoundingClientRect().width <= innerWidth)).toBe(true);
      const fullSizePhoto = await picture.getByRole('link').evaluate(link => new URL(link.href).pathname.split('/').at(-1));
      expect(fullSizePhoto).toBe(photos[photoIndex]);
    }
  }
  const panels = process.locator('[data-study-process-detail]');
  await expect(panels.nth(0).locator('figcaption')).toContainText(/illustrat/i);
  await expect(panels.nth(2).locator('figcaption').first()).toContainText(/illustrat/i);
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
    const cover = page.locator('#project-dialog .case-cover');
    await expect(cover).toHaveCSS('background-color', 'rgb(234, 246, 253)');
    await expect(cover).toHaveCSS('background-image', 'none');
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

test('old Suzy gallery bookmarks open and focus the setup workflow', async ({ page, baseURL }) => {
  const suzyId = 'suzy-store-setup-lime-ridge-mall';
  const processHash = `#case-${suzyId}-process`;
  const detail = page.getByRole('dialog', { name: 'Suzy Store Setup at Lime Ridge Mall', exact: true });
  const workflow = detail.locator(processHash).getByRole('heading', { name: 'How I set up the store', exact: true });
  for (const oldId of ['retail-storage-installation', 'suzy-store-setup', suzyId]) {
    await page.goto(siteUrl(baseURL, `project=${oldId}&ref=bookmark#case-${oldId}-showcase`));
    await expect(detail).toBeVisible();
    const url = new URL(page.url());
    expect(url.searchParams.get('project')).toBe(suzyId);
    expect(url.searchParams.get('ref')).toBe('bookmark');
    expect(url.hash).toBe(processHash);
    await expect(workflow).toBeFocused();
    await page.reload();
    await expect(detail).toBeVisible();
    await expect(workflow).toBeFocused();
  }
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
  for (const { id, title, journeyLabel, firstWorkPhoto, task, outcome } of fieldServiceCases) {
    const button = dynamic.getByRole('button', { name: `Read ${journeyLabel} project story`, exact: true });
    await expect(button).toHaveAttribute('data-project', id);
    await button.click();
    const detail = page.getByRole('dialog', { name: title, exact: true });
    await expect(detail).toBeVisible();
    await assertFieldCover(detail, firstWorkPhoto);
    await expect(detail).toContainText('Dynamic Infotech');
    expect(new URL(page.url()).searchParams.get('project')).toBe(id);
    const facts = detail.locator('.case-study-facts');
    await expect(facts).toContainText('Field Technician, Level 1');
    await expect(facts).toContainText(/Level 2/i);
    const lead = detail.locator('.case-study-lead');
    await expect(lead).toContainText(id === 'suzy-store-setup-lime-ridge-mall' ? /on[ -]?site setup at Suzy/i : /(?:only|sole) field technician on[ -]?site/i);
    await expect(detail).toContainText(task);
    if (id === 'retail-health-checks') {
      await expect(detail.locator('.case-study-facts')).toContainText('Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario');
      await expect(detail.locator('.case-study-facts')).toContainText('11 on-site days');
      const scope = detail.locator('#case-retail-health-checks-productDetails');
      await detail.getByRole('link', { name: 'Full checklist' }).press('Enter');
      await expect(scope.getByRole('heading', { name: 'Full technology checklist' })).toBeFocused();
      await expect(scope).toContainText(/Wi-Fi.*time clocks.*traffic counters.*video wall/i);
    }
    const process = detail.locator('[data-study-section="process"]');
    await expect(process.locator('[data-study-process-select]').nth(2)).toBeVisible();
    if (id === 'suzy-store-setup-lime-ridge-mall') {
      await expect(facts).toContainText('Lime Ridge Mall');
      await expect(facts).toContainText('Two-day visit');
      await assertSuzySetupWorkflow(detail);
    }
    if (id === 'industrial-network-support') {
      const firstVisit = process.getByRole('button', { name: /Day 1 · Traced two inactive ports/i });
      const returnVisit = process.getByRole('button', { name: /Day 2 · Bypassed the patch panel/i });
      const tvRun = process.getByRole('button', { name: /Day 2 · Cabled the relocated TV/i });
      const selectedStep = process.locator('[data-study-process-detail]:visible');
      await expect(facts).toContainText('Two-day visit');
      await expect(facts).toContainText('Air Liquide Store, Hamilton');
      await expect(firstVisit).toBeVisible();
      await expect(selectedStep).toContainText(/Port 1.*Port 6.*no signal.*RJ45/i);
      await returnVisit.click();
      await expect(selectedStep).toContainText(/patch panel.*switch.*dispatch/i);
      await tvRun.click();
      await expect(selectedStep).toContainText(/dining.*TV/i);
      const photos = detail.locator('[data-study-picture-detail] img');
      await expect(photos).toHaveCount(3);
      await expect(photos.nth(0)).toHaveAttribute('src', /industrial-rj45-tools\.jpg$/);
      await expect(photos.nth(0)).toHaveAttribute('alt', /cabl.*tool|tool.*cabl/i);
      await expect(detail.getByRole('button', { name: 'Show Day 1 · Replacement RJ45 jack', exact: true })).toBeVisible();
      const patchPanelPhoto = photos.nth(1);
      await detail.getByRole('button', { name: 'Show Day 2 · Bypassed the patch panel', exact: true }).click();
      await expect(patchPanelPhoto).toBeVisible();
      await expect(patchPanelPhoto).toHaveAttribute('src', /industrial-patch-panel-bypass\.webp$/);
      await expect(patchPanelPhoto).toHaveAttribute('alt', /working at the network rack/i);
      await expect(photos.nth(2)).toHaveAttribute('src', /industrial-dining-cable\.jpg$/);
    }
    const result = detail.locator('[id$="-outcome"]');
    await detail.getByRole('link', { name: /Result/ }).press('Enter');
    await expect(result.getByRole('heading')).toBeFocused();
    await expect(result).toContainText(outcome);
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
  }
});

test.describe('Technical Support cases on a narrow touch screen', () => {
  test.use({ viewport: { width: 320, height: 780 }, hasTouch: true, isMobile: true });

  test('each Dynamic Infotech case fits its cover and loads its work photos', async ({ page, baseURL }) => {
    test.setTimeout(75_000);
    for (const { id, firstWorkPhoto, galleryTitle, galleryLabel } of fieldServiceCases) {
      await page.goto(siteUrl(baseURL, `project=${id}`));
      const detail = page.locator('#project-dialog');
      await expect(detail).toBeVisible();
      await assertFieldCover(detail, firstWorkPhoto);
      if (id === 'suzy-store-setup-lime-ridge-mall') {
        await assertSuzySetupWorkflow(detail, { touch: true });
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        continue;
      }
      const photos = projects.find(project => project.id === id).richCaseStudy.showcase;
      expect(photos.length).toBeGreaterThanOrEqual(2);
      if (id === 'retail-health-checks') {
        const process = detail.locator('[data-study-section="process"]');
        const steps = process.locator('[data-study-process-select]');
        const panels = process.locator('[data-study-process-detail]');
        const labels = [
          'Day 1 · Headsets and radios',
          'Day 2 · Charging docks and printers',
          'Day 3 · Phone activation',
          'Day 4 · Store Wi-Fi and batteries',
          'Day 5 · Handheld device audit',
          'Day 6 · Payment devices',
          'Day 7 · Intermittent checkout faults',
          'Day 8 · Offline register and printer batteries',
          'Day 9 · Checkout stand replacement',
          'Day 10 · Register and network follow-up',
          'Day 11 · Network rack setup',
        ];
        await expect(steps.locator('strong')).toHaveText(labels);
        const controls = process.locator('.study-process-controls');
        await assertHorizontalWorkflow(controls);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

        await steps.first().focus();
        for (let index = 1; index < labels.length; index += 1) await page.keyboard.press('Tab');
        const lastStep = steps.last();
        await expect(lastStep).toBeFocused();
        await expect(lastStep).toBeInViewport();
        expect(await controls.evaluate(row => row.scrollLeft)).toBeGreaterThan(0);
        await page.keyboard.press('Enter');
        await expect(lastStep).toHaveAttribute('aria-pressed', 'true');
        await expect(panels.last().getByRole('heading', { name: labels.at(-1), exact: true })).toBeVisible();

        for (const [index, label] of labels.entries()) {
          await steps.nth(index).tap();
          await expect(steps.nth(index)).toHaveAttribute('aria-pressed', 'true');
          const panel = panels.nth(index);
          await expect(panel.getByRole('heading', { name: label, exact: true })).toBeVisible();
          expect(await panel.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
        }
        await expect(lastStep).toBeInViewport();
        await expect(panels.nth(3)).toContainText(/Network Support/i);
        await expect(panels.nth(7)).toContainText(/Ethernet cable.*adapter.*restart/i);
        await expect(panels.nth(9)).toContainText(/secondary network cable/i);
        await expect(panels.nth(9)).toContainText(/confirmed.*(?:stable|stability)/i);
        await expect(panels.nth(10)).toContainText(/switch/i);
        await expect(panels.nth(10)).toContainText(/cabl/i);
      }
      await detail.getByRole('link', { name: galleryTitle, exact: false }).press('Enter');
      await expect(detail.getByRole('heading', { name: galleryTitle, exact: true })).toBeFocused();

      const gallery = detail.locator('[data-study-gallery]');
      const controls = gallery.locator('[data-study-picture-select]');
      const pictures = gallery.locator('[data-study-picture-detail]');
      await expect(controls).toHaveCount(photos.length);
      await expect(pictures).toHaveCount(photos.length);
      await expect(detail.locator('.case-study-showcase .case-study-label')).toHaveText(galleryLabel);
      await expect(pictures.locator('.study-picture-basis')).toHaveCount(0);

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
  await page.locator('#project-dialog [data-project="human-appeal-ris25-promotion"]').click();
  await expect(page.locator('#dialog-title')).toHaveText('Coordinating Human Appeal Canada’s Marketing and Promotional Materials');
  expect(new URL(page.url()).searchParams.get('project')).toBe('human-appeal-ris25-promotion');
  await page.goBack();
  await expect(page.locator('#dialog-title')).toHaveText('Managing Project Risks, Changes & Delivery Dependencies');
  await page.keyboard.press('Escape');
  await expect(page.locator('#project-dialog')).not.toBeVisible();
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toBeFocused();
});
