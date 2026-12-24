import { test, expect } from '@playwright/test';
import { projects } from '../src/content.js';

const siteUrl = (baseURL, params = '') => `${baseURL.replace(/\/?$/, '/')}?${params}`;
const oldNavyDays = [
  ['Headsets and walkie-talkies', /speaker and microphone function/i, /handed the faulty units.*store management/i],
  ['Charging dock and printer checks', /four of the eight Zebra printers/i, /both docks worked.*two printer faults/i],
  ['Desk and handheld phone tests', /Zoom Phone on all eight handhelds/i, /confirmed that calls worked with store staff/i],
  ['Wi-Fi coverage and printer batteries', /weak Wi-Fi.*Network Support/i, /verified coverage across the store/i],
  ['Handheld inventory and spare batteries', /Device Locator inventory check/i, /every device was accounted for and reporting/i],
  ['Payment terminals and receipt printing', /secondary connection outage/i, /payments and receipt printing worked/i],
  ['Register, charging and scanner faults', /charger swaps.*adapter and stand/i, /ordered a replacement stand/i],
  ['Offline register and printer batteries', /Ethernet cable.*adapter.*restarted/i, /back online.*full checkout test.*cash drawer/i],
  ['Replacement stand and checkout unit', /installed and set up the replacement stand and checkout unit/i, /confirmed a test transaction/i],
  ['Register audit and scanner fix', /moved the scanner cable from the stand to the printer/i, /scanner worked.*printer batteries were replaced/i],
  ['Network switch and rack cabling', /installed a network switch.*cabling/i, /organized cable runs/i],
];
const oldNavyPhotos = {
  1: ['retail-day1-radio-docks.webp', 'retail-day1-headsets.webp'],
  2: ['retail-day2-printer-inspection.webp', 'retail-day2-test-print.webp', 'retail-day2-workstation.webp'],
  3: ['retail-day3-desk-phone.webp', 'retail-day3-zoom-phone.webp'],
  4: ['retail-day4-checkout-area.webp', 'retail-day4-loopback-ping.webp'],
  5: ['retail-day5-handheld-inventory.webp'],
  6: ['retail-day6-payment-terminals.webp'],
  7: [
    'retail-pos-station.webp',
    'retail-charging-adapter.webp',
    'retail-day7-invue-stand.webp',
    'retail-day7-checkout-wiring.webp',
  ],
  8: [
    'retail-checkout-ethernet.webp',
    'retail-day8-checkout-cables.webp',
    'retail-day8-printer-battery-check.webp',
    'retail-day8-ethernet-warning.webp',
  ],
  9: ['retail-day9-checkout-test.webp'],
  10: [],
  11: ['retail-day11-network-rack.webp'],
};
const fieldServiceCases = [
  {
    id: 'retail-health-checks',
    title: 'Retail technology health checks at Old Navy Canada, Lime Ridge Mall, Hamilton',
    journeyLabel: 'Retail technology health checks',
    site: 'Old Navy Canada, Lime Ridge Mall, Hamilton, Ontario',
    duration: '11 on-site days',
    tasks: oldNavyDays.map(([title, work, result], index) => {
      const day = index + 1;
      return {
        id: `day-${day}`,
        title: `Day ${day} · ${title}`,
        work: [work],
        results: [result],
        photos: oldNavyPhotos[day],
      };
    }),
  },
  {
    id: 'suzy-store-setup-lime-ridge-mall',
    title: 'Suzy Store Setup at Lime Ridge Mall, Hamilton',
    journeyLabel: 'Suzy Store Setup',
    site: 'Lime Ridge Mall, Hamilton',
    duration: 'Two-day visit',
    tasks: [
      {
        id: 'pos-and-extender',
        title: 'POS & Extender',
        photos: ['suzy-pos-and-extender.webp'],
        work: [/three POS registers/i, /Store Tech Support.*network registration/i, /extender.*no signal.*Level 2/i],
        results: [/all three.*connected.*store network/i, /extender.*(?:back online|restored)/i],
      },
      {
        id: 'switch-and-router',
        title: 'Switch & Router Installation',
        photos: ['suzy-rack-setup.jpg', 'suzy-router-installation.webp'],
        work: [/switch/i, /router/i, /\bUPS\b/i, /Cloudcover/i, /Grandstream/i, /music amplifier/i],
        results: [/backup power/i, /store audio equipment/i],
      },
      {
        id: 'workstation-and-phones',
        title: 'Workstation and telephones',
        photos: ['suzy-manager-workstation.jpg', 'suzy-telephones.jpg'],
        work: [/computer and printer/i, /telephones/i],
        results: [/office and phone equipment/i],
      },
      {
        id: 'cctv-and-counter',
        title: 'CCTV & Counter',
        photos: ['suzy-cctv-camera-installation.jpg', 'suzy-counter-installation.webp'],
        work: [/digital CCTV camera/i, /counter/i],
        results: [/installed both|both.*installed/i],
      },
    ],
  },
  {
    id: 'industrial-network-support',
    title: 'Industrial site network support at Air Liquide Store, Hamilton',
    journeyLabel: 'Industrial Site Network Support',
    site: 'Air Liquide Store, Hamilton',
    duration: 'Two-day visit',
    tasks: [
      {
        id: 'inactive-ports',
        title: 'Traced two inactive ports',
        photos: ['industrial-rj45-tools.jpg'],
        work: [/Port 1.*Port 6.*no signal/i, /replace.*wiring/i],
        results: [/installed an RJ45 wall jack/i],
      },
      {
        id: 'patch-panel-bypass',
        title: 'Bypassed the patch panel',
        photos: ['industrial-patch-panel-bypass.webp'],
        work: [/workstation lost internet access.*patch panel/i, /Port 1.*dispatch desk.*lost.*connections/i],
        results: [/workstation.*Port 1.*dispatch desk.*directly to the switch/i],
      },
      {
        id: 'new-tv',
        title: 'Cabled for a new TV',
        photos: ['industrial-dining-cable.jpg'],
        work: ['I ran a separate Ethernet cable for the new TV in the dining area.'],
        results: [/documented the cabling and connection changes/i, /site contact signed the service release/i],
      },
    ],
  },
];

async function expectFieldOverview(page, { id, title }) {
  await expect(page).toHaveURL(url => url.searchParams.get('project') === id && url.hash === '');
  const detail = page.getByRole('dialog', { name: title, exact: true });
  await expect(detail.locator('.case-header').getByRole('heading', { level: 2, name: title, exact: true })).toBeVisible();
  await expect(detail.locator(`#case-${id}-brief`).getByRole('heading', { level: 3, name: 'The brief', exact: true })).toBeVisible();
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

  const header = detail.locator('.case-header');
  const heading = header.getByRole('heading', { level: 2, name: title, exact: true });
  const graphic = detail.locator('.coordination-actions');
  await expect(heading).toBeVisible();
  await expect(graphic).toBeVisible();
  await expect(detail.getByRole('heading', { level: 3, name: 'Coordination & risk mitigation', exact: true })).toBeVisible();
  await expect(graphic.getByRole('listitem')).toHaveCount(3);
  expect(await graphic.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
  const order = await detail.locator('.case-cover--photo, #dialog-title, .coordination-actions').evaluateAll(nodes =>
    nodes.map(node => node.matches('.case-cover--photo') ? 'photo-banner' : node.id || 'overview-cards')
  );
  expect(order).toEqual(['photo-banner', 'dialog-title', 'overview-cards']);

  const facts = header.locator('dl.case-fact-cards.case-study-facts');
  await expect(facts).toContainText('Field Technician, Level 1');
  await expect(facts).toContainText(site);
  await expect(facts).toContainText(duration);
  await expect(facts).toContainText(/Level 2/i);
  await expect(detail).toContainText('Dynamic Infotech');
  const sectionLinks = header.locator('nav.case-section-links.case-study-navigation').getByRole('link');
  await assertSectionLinkLabels(sectionLinks, ['The brief', 'Challenges', 'Coordination & risk', 'Outcomes', 'Field notes & photos']);
  await expect(sectionLinks.nth(0)).toHaveAttribute('href', `#case-${id}-brief`);
  await expect(sectionLinks.nth(4)).toHaveAttribute('href', `#case-${id}-process`);
  await expect(detail.locator('.coordination-section > h3')).toHaveText([
    'The brief', 'The challenge & constraints', 'Coordination & risk mitigation', 'Outcome & deliverables',
  ]);
  await expect(detail.locator('.delivery-result-title')).toHaveText(/verified|three/i);
  await assertCaseBlockOrder(detail, ['.case-header', `#case-${id}-brief`, `#case-${id}-constraints`, `#case-${id}-coordination`, `#case-${id}-deliverables`, `#case-${id}-process`]);
  const retiredSections = ['showcase', 'productDetails', 'challenges', 'outcome'].map(suffix => `#case-${id}-${suffix}`);
  await expect(detail.locator(retiredSections.join(', '))).toHaveCount(0);
  await expect(detail.locator('[data-study-step], [data-study-process], [data-study-process-select], [data-study-gallery], .study-process-note')).toHaveCount(0);
  await expect(detail.getByRole('tab')).toHaveCount(0);
  await expect(detail).not.toContainText(/select a (?:day|step)|choose a (?:day|step)|selected stage/i);
  await expect(detail).not.toContainText(/\b(?:AI.generated|cropped|label obscured)\b/i);
  await expect(detail).not.toContainText(/Cabling tools and cable|Who handled each part of the work|Field service team record/i);
}

async function assertTaskPhotos(task, photos) {
  const grid = task.locator('.case-work-photos-grid');
  const pictures = grid.locator('figure');
  await expect(grid).toHaveCount(photos.length > 0 ? 1 : 0);
  await expect(pictures.filter({ visible: true })).toHaveCount(photos.length);
  expect(await pictures.locator('img').evaluateAll(images =>
    images.map(image => new URL(image.src).pathname.split('/').at(-1))
  )).toEqual(photos);
  await expect(pictures.locator('.study-picture-basis')).toHaveCount(0);
  for (const picture of await pictures.all()) {
    const image = picture.locator('img');
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute('alt', /\S/);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(node => node.naturalWidth)).toBeGreaterThan(0);
    const imageUrl = await image.evaluate(node => node.src);
    expect(new URL(imageUrl).origin).toBe(new URL(task.page().url()).origin);
    const title = await picture.getByRole('heading', { level: 4 }).textContent();
    const thumbnail = picture.getByRole('button', { name: `View ${title} full size`, exact: true });
    await expect(thumbnail).toHaveAttribute('data-work-photo', /.*/);
    await expect(thumbnail).toHaveAttribute('aria-haspopup', 'dialog');
    await expect(picture.getByRole('link')).toHaveCount(0);
  }
}

async function assertInPagePhotoViewer(detail, useTouch = false) {
  const page = detail.page();
  const project = page.locator('#project-dialog');
  const content = project.locator('#dialog-content');
  const figures = detail.locator('.case-work-photos-grid figure');
  const photos = await figures.evaluateAll(nodes => nodes.map(figure => {
    const image = figure.querySelector('img');
    return { title: figure.querySelector('figcaption h4').textContent, src: image.src, alt: image.alt };
  }));
  expect(photos.length).toBeGreaterThan(2);
  const openingIndex = 1;
  const thumbnail = figures.nth(openingIndex).getByRole('button', {
    name: `View ${photos[openingIndex].title} full size`,
    exact: true,
  });
  await thumbnail.scrollIntoViewIfNeeded();
  if (!useTouch) await thumbnail.focus();
  const projectUrl = page.url();
  const projectScroll = await content.evaluate(node => node.scrollTop);
  expect(projectScroll).toBeGreaterThan(0);
  const expectProjectPosition = async () => {
    await expect(page).toHaveURL(projectUrl);
    await expect.poll(() => content.evaluate((node, previous) => Math.abs(node.scrollTop - previous), projectScroll)).toBeLessThanOrEqual(1);
  };

  if (useTouch) await thumbnail.tap();
  else await thumbnail.press('Enter');
  const viewer = page.locator('#case-photo-dialog');
  await expect(viewer).toBeVisible();
  await expect(project).toHaveAttribute('open', '');
  expect(await viewer.evaluate(dialog => dialog.matches(':modal') && dialog.contains(document.activeElement))).toBe(true);
  const image = viewer.getByRole('img');
  const previous = viewer.locator('button#case-photo-previous');
  const next = viewer.locator('button#case-photo-next');
  const expectPhoto = async index => {
    const { title, src, alt } = photos[index];
    await expect(viewer).toBeVisible();
    await expect(viewer).toHaveAccessibleName(title);
    await expect(viewer.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(image).toHaveAttribute('alt', alt);
    expect(await image.evaluate(node => node.src)).toBe(src);
    await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth > 0)).toBe(true);
    expect(await image.evaluate(node => {
      const bounds = node.getBoundingClientRect();
      return bounds.left >= 0 && bounds.right <= innerWidth && bounds.top >= 0 && bounds.bottom <= innerHeight;
    })).toBe(true);
    for (const [button, label, neighbor] of [
      [previous, 'Previous photo', photos[index - 1]],
      [next, 'Next photo', photos[index + 1]],
    ]) {
      await expect(button).toBeVisible();
      if (neighbor) {
        await expect(button).toHaveAccessibleName(`${label}, ${neighbor.title}`);
        await expect(button).toContainText(neighbor.title, { useInnerText: true });
        await expect(button).toBeEnabled();
      } else {
        await expect(button).toHaveAccessibleName(label);
        await expect(button).toHaveAttribute('aria-disabled', 'true');
      }
    }
    await expectProjectPosition();
  };

  await expectPhoto(openingIndex);
  if (useTouch) await previous.tap();
  else await page.keyboard.press('ArrowLeft');
  await expectPhoto(0);
  if (useTouch) await previous.tap({ force: true });
  else await page.keyboard.press('ArrowLeft');
  await expect(viewer).toHaveAccessibleName(photos[0].title);

  for (let index = 1; index < photos.length; index += 1) {
    if (useTouch) await next.tap();
    else if (index === 1) await page.keyboard.press('ArrowRight');
    else await next.click();
    await expectPhoto(index);
  }
  if (useTouch) await next.tap({ force: true });
  else await page.keyboard.press('ArrowRight');
  await expect(viewer).toHaveAccessibleName(photos.at(-1).title);
  expect(page.context().pages()).toEqual([page]);

  const close = viewer.getByRole('button', { name: 'Close photo', exact: true });
  await expect(close).toHaveAttribute('id', 'case-photo-close');
  if (useTouch) await close.tap();
  else await page.keyboard.press('Escape');
  await expect(viewer).not.toBeVisible();
  await expect(project).toBeVisible();
  await expect(thumbnail).toBeFocused();
  await expectProjectPosition();
}

async function assertFieldTasks(detail, { id, tasks }) {
  const process = detail.locator(`#case-${id}-process`);
  const articles = process.locator('.case-field-task');
  expect(await articles.evaluateAll(nodes => nodes.map(node => node.id)))
    .toEqual(tasks.map(({ id: taskId }) => `case-${id}-task-${taskId}`));
  await expect(process.locator('.case-field-photo-placeholder')).toHaveCount(0);
  for (const { id: taskId, title, work, results, photos } of tasks) {
    const article = process.locator(`#case-${id}-task-${taskId}`);
    await expect(article.getByRole('heading', { level: 3, name: title, exact: true })).toBeVisible();
    const workDetail = article.locator('.case-field-task-work');
    await expect(workDetail).not.toBeEmpty();
    for (const term of work) await expect(workDetail).toContainText(term);
    await assertTaskPhotos(article, photos);
    const contentOrder = await article.locator('.case-field-task-work, .case-work-photos-grid, .case-field-task-result')
      .evaluateAll(blocks => blocks.map(block => {
        if (block.matches('.case-field-task-work')) return 'work';
        return block.matches('.case-work-photos-grid') ? 'photos' : 'result';
      }));
    expect(contentOrder).toEqual(['work', ...(photos.length ? ['photos'] : []), 'result']);
    const result = article.locator('.case-field-task-result');
    await expect(result.getByRole('heading', { level: 4, name: 'Result', exact: true })).toBeVisible();
    await expect(result.locator('p').first()).not.toBeEmpty();
    for (const term of results) await expect(result).toContainText(term);
  }
}

async function assertTaskPhotoSizing(detail) {
  const viewportWidth = await detail.evaluate(() => innerWidth);
  const grids = await detail.locator('.case-work-photos-grid').evaluateAll(nodes => nodes.map(grid => ({
    width: grid.clientWidth,
    photos: Array.from(grid.querySelectorAll('figure img'), image => {
      const { width, height, left, top } = image.getBoundingClientRect();
      return { width, height, left, top, fit: getComputedStyle(image).objectFit };
    }),
  })));
  for (const { width, photos } of grids) {
    const [first, second] = photos;
    for (const photo of photos) expect(photo.fit).toBe('contain');
    if (viewportWidth <= 360) {
      for (const photo of photos) expect(photo.width).toBeGreaterThan(width * 0.85);
      if (second) {
        expect(second.top).toBeGreaterThan(first.top + first.height);
        expect(Math.abs(second.left - first.left)).toBeLessThan(2);
      }
    } else if (second) {
      for (const photo of photos) {
        expect(photo.width).toBeGreaterThan(width * 0.4);
        if (viewportWidth >= 1024) expect(photo.width).toBeGreaterThan(245);
      }
      expect(second.left).toBeGreaterThan(first.left + first.width);
      expect(Math.abs(second.top - first.top)).toBeLessThan(2);
      expect(Math.abs(second.width - first.width)).toBeLessThan(2);
    } else {
      expect(first.width).toBeGreaterThan(Math.min(360, width * 0.85));
      if (viewportWidth >= 1024 && width > 400) expect(first.height).toBeGreaterThan(250);
    }
  }
}

async function assertFieldWidth(detail) {
  const overflowing = await detail.evaluate(dialog => {
    const bounded = [document.documentElement, dialog, ...dialog.querySelectorAll('#dialog-content, .coordination-actions, .case-field-task, .case-field-task-work, .case-field-task-result, .case-work-photos-grid, .case-work-photos-grid figure')];
    return bounded.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.id || node.className || node.tagName);
  });
  expect(overflowing).toEqual([]);
  await assertTaskPhotoSizing(detail);
}

async function assertLiveWebsite(detail, { label, url }) {
  const entries = detail.locator('.case-prototype-entry');
  await expect(entries.first()).toHaveAttribute('aria-label', 'Live website');
  const website = entries.and(detail.locator('[aria-label="Live website"]'));
  await expect(website).toHaveCount(1);
  const link = website.getByRole('link', { name: label });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', url);
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', /(?:^|\s)noopener(?:\s|$)/);
  await expect(link).toHaveAttribute('rel', /(?:^|\s)noreferrer(?:\s|$)/);
  await link.scrollIntoViewIfNeeded();
  expect(await website.evaluate(node => {
    const { left, right } = node.getBoundingClientRect();
    return left >= 0 && right <= innerWidth && node.scrollWidth <= node.clientWidth + 1;
  })).toBe(true);
}

const midEastWebsite = {
  label: 'Visit the current Mid East Fashion storefront',
  url: 'https://mideastfashion.ca/',
};

async function assertMidEastCover(detail) {
  const cover = detail.locator('.case-cover-mideast-fashion');
  const image = cover.locator('.case-cover-image');
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute('alt', /(?=.*Mid East Fashion)(?=.*(?:home ?page|storefront))/i);
  const source = new URL(await image.evaluate(node => node.src));
  expect(source.origin).toBe(new URL(detail.page().url()).origin);
  expect(source.pathname).toMatch(/\/projects\/mideast-fashion\/images\/storefront-homepage\.jpg$/);
  await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth > 0)).toBe(true);
  const credit = cover.locator('.case-cover-credit');
  await expect(credit).toBeVisible();
  await expect(credit).toHaveText('Current public storefront');
}

function caseBriefSelector(project) {
  return `#${project.coordinationCaseStudy ? 'coordination' : 'case'}-${project.id}-brief`;
}

async function assertSectionLinkLabels(links, labels) {
  await expect(links).toHaveCount(labels.length);
  for (const [index, label] of labels.entries()) {
    await expect(links.nth(index)).toHaveAccessibleName(label);
  }
}

async function assertCaseBlockOrder(detail, order) {
  const actualOrder = await detail.locator(order.join(', ')).evaluateAll(
    (nodes, selectors) => nodes.map(node => selectors.find(selector => node.matches(selector))),
    order,
  );
  expect(actualOrder).toEqual(order);
}

async function assertCaseHeader(detail, project) {
  const header = detail.locator('.case-header');
  await expect(header).toBeVisible();
  await expect(header.getByRole('heading', { level: 2, name: project.title, exact: true })).toHaveAttribute('id', 'dialog-title');
  await expect(detail.locator('.case-summary, .case-study-lead, .case-study-label')).toHaveCount(0);
  await expect(detail.getByText('Project case study', { exact: true })).toHaveCount(0);
  await expect(detail.getByText(/^0[1-4]\s*\/\s*(?:The Context|Actions & Decisions|Result & Reflection|Make the Method Visible)$/i)).toHaveCount(0);

  const tools = header.locator('.case-project-tools');
  await expect(tools.getByRole('heading', { name: 'Tools & methods', exact: true })).toBeVisible();
  await expect(tools.getByRole('listitem')).toHaveText(project.tools);
  const facts = header.locator('dl.case-fact-cards');
  await expect(facts).toBeVisible();
  const entries = await facts.locator('dt').evaluateAll(nodes => nodes.map(term => ({
    label: term.textContent.trim(),
    value: term.nextElementSibling?.matches('dd') ? term.nextElementSibling.textContent.trim() : '',
  })));
  expect(entries.length).toBeGreaterThan(0);
  expect(entries.every(({ label, value }) => label && value)).toBe(true);

  const brief = caseBriefSelector(project);
  await assertCaseBlockOrder(detail, ['#dialog-title', '.case-project-tools', 'dl.case-fact-cards', 'nav.case-section-links', brief]);
  await expect(detail.locator(brief).getByRole('heading', { level: 3 })).toHaveText('The brief');
  const navigation = header.locator('nav.case-section-links');
  await expect(navigation).toBeVisible();
  const destinations = await navigation.getByRole('link').evaluateAll(links => links.map(link => {
    const href = link.getAttribute('href');
    const target = href?.startsWith('#') && document.getElementById(href.slice(1));
    return { href, local: Boolean(target && link.closest('#project-dialog')?.contains(target)) };
  }));
  expect(destinations.map(item => item.href)).toContain(brief);
  expect(destinations.every(item => item.local)).toBe(true);
  expect(new Set(destinations.map(item => item.href)).size).toBe(destinations.length);

  if (project.id === 'ereturn') {
    await assertSectionLinkLabels(navigation.getByRole('link'), [
      'The brief', 'Personas', 'Design thinking', 'Design solutions', 'Registration journeys',
      'Sketches', 'Explore the prototype screens', 'Requirements and evidence', 'The result',
    ]);
    const formerHeading = 'Make paper forms easier to navigate digitally.';
    const intro = detail.locator(brief).locator('p').first();
    await expect(intro.locator('strong').first()).toHaveText(formerHeading);
    await expect(intro).toContainText(/choose the forms they needed/i);
    await expect(detail.getByRole('heading', { name: formerHeading, exact: true })).toHaveCount(0);
  }
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('every project has a refreshable direct link, while invalid project IDs recover safely', async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  for (const project of projects) {
    await page.goto(siteUrl(baseURL, `ref=recruiter&project=${encodeURIComponent(project.id)}`));
    const detail = page.getByRole('dialog', { name: project.title, exact: true });
    await expect(detail).toBeVisible();
    await assertCaseHeader(detail, project);
    const footer = detail.locator('.case-footer');
    await expect(footer.getByRole('button', { name: 'Let’s talk about the work', exact: true })).toHaveCount(1);
    await expect(footer.getByRole('button', { name: 'Back to top of case study', exact: true })).toHaveCount(1);
    const fieldCase = fieldServiceCases.find(item => item.id === project.id);
    if (fieldCase) await expectFieldOverview(page, fieldCase);
    const cover = page.locator('#project-dialog .case-cover');
    await expect(cover).toHaveCSS('background-color', 'rgb(234, 246, 253)');
    await expect(cover).toHaveCSS('background-image', 'none');
    await expect(page.locator('#project-dialog details, #project-dialog summary')).toHaveCount(0);
    await expect(page.locator('.case-share, [data-copy-project-link], [data-case-link-fallback]')).toHaveCount(0);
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

test('the shared case header fits a narrow phone and the brief links focus their headings', async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  for (const id of ['human-appeal-ris25-promotion', 'ereturn', 'odin', 'retail-health-checks']) {
    const project = projects.find(item => item.id === id);
    await page.goto(siteUrl(baseURL, `project=${id}`));
    const detail = page.getByRole('dialog', { name: project.title, exact: true });
    await assertCaseHeader(detail, project);
    const overflowing = await detail.locator(
      '#dialog-content, .case-header, .case-fact-cards, .case-fact-cards > div, .case-section-links, .case-section-links a',
    ).evaluateAll(nodes => nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.id || node.className));
    expect(overflowing).toEqual([]);
    const brief = caseBriefSelector(project);
    await detail.locator(`.case-section-links a[href="${brief}"]`).press('Enter');
    await expect(detail.locator(brief).getByRole('heading', { level: 3, name: 'The brief', exact: true })).toBeFocused();
  }
});

for (const { width, touch, id } of [
  { width: 1440, touch: false, id: 'ereturn' },
  { width: 320, touch: true, id: 'retail-health-checks' },
]) {
  test.describe(`case footer at ${width}px`, () => {
    test.use({ viewport: { width, height: 780 }, hasTouch: touch });

    test('Back to top resets the case scroll and moves focus to the title', async ({ page, baseURL }) => {
      if (!touch) await page.emulateMedia({ reducedMotion: 'no-preference' });
      const brief = `#case-${id}-brief`;
      await page.goto(siteUrl(baseURL, `project=${id}&ref=recruiter${brief}`));
      const dialog = page.locator('#project-dialog');
      const content = dialog.locator('#dialog-content');
      const footer = content.locator('.case-footer');
      const contact = footer.getByRole('button', { name: 'Let’s talk about the work', exact: true });
      const backToTop = footer.getByRole('button', { name: 'Back to top of case study', exact: true });
      const readPosition = () => content.evaluate(element => element.scrollTop);
      await expect(content.locator(`${brief} h3`)).toBeFocused();
      await content.evaluate(element => { element.scrollTop = element.scrollHeight; });
      expect(await readPosition()).toBeGreaterThan(0);

      const [footerBox, contactBox, topBox] = await Promise.all([footer.boundingBox(), contact.boundingBox(), backToTop.boundingBox()]);
      expect(topBox.x).toBeGreaterThan(contactBox.x + contactBox.width);
      expect(topBox.x + topBox.width).toBeCloseTo(footerBox.x + footerBox.width, 0);
      expect(topBox.y + topBox.height / 2).toBeCloseTo(contactBox.y + contactBox.height / 2, 0);
      expect(topBox.width).toBeGreaterThanOrEqual(44);
      expect(topBox.height).toBeGreaterThanOrEqual(44);
      await expect(backToTop).toBeInViewport();
      const outsideScroll = await page.evaluate(() => window.scrollY);
      const caseUrl = page.url();

      if (touch) await backToTop.tap();
      else await backToTop.press('Enter');
      await expect.poll(readPosition).toBe(0);
      await expect(dialog.locator('#dialog-title')).toBeFocused();
      await expect(dialog).toBeVisible();
      await expect(page).toHaveURL(caseUrl);
      expect(await page.evaluate(() => window.scrollY)).toBe(outsideScroll);

      await contact.click();
      await expect(dialog).not.toBeVisible();
      await expect(page.locator('#panel-nav [data-panel="contact"]')).toHaveAttribute('aria-pressed', 'true');
    });
  });
}

for (const width of [1440, 320]) {
  test(`public website links stay separate from portfolio prototypes at ${width}px`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const website of [
      { id: 'ereturn', title: 'eReturn', label: 'Visit the live eReturn portal', url: 'https://etaxnbr.gov.bd/#/landing-page', hasPrototypeScreens: true },
      { id: 'convay', title: 'Convay', label: 'Visit the Convay website', url: 'https://convay.com/' },
      { id: 'quantibly', title: 'Quantibly', label: 'Visit the Quantibly website', url: 'https://quantibly.com/' },
      { id: 'odin', title: 'ODIN', label: 'Visit the ODIN product page', url: 'https://www.istoreisend.com/odin/' },
      { id: 'mideast-fashion', title: 'Mid East Fashion', ...midEastWebsite },
    ]) {
      const { id, title, hasPrototypeScreens } = website;
      await page.goto(siteUrl(baseURL, `project=${id}`));
      const detail = page.getByRole('dialog', { name: title, exact: true });
      await assertLiveWebsite(detail, website);
      if (hasPrototypeScreens) {
        const prototype = detail.locator('.project-gallery a.case-screen-link:visible').first();
        await expect(prototype).toHaveAttribute('target', '_blank');
        const source = new URL(await prototype.evaluate(link => link.href));
        expect(source.origin).toBe(new URL(page.url()).origin);
        expect(source.pathname).toContain(`/projects/${id}/images/`);
      }
      if (id === 'mideast-fashion') await assertMidEastCover(detail);
    }
  });
}

test('old field-service section bookmarks open and focus the field notes', async ({ page, baseURL }) => {
  test.setTimeout(75_000);
  for (const { id, title } of fieldServiceCases) {
    const processHash = `#case-${id}-process`;
    const detail = page.getByRole('dialog', { name: title, exact: true });
    const notes = detail.locator(processHash).getByRole('heading', { level: 3, name: 'Field notes & photos', exact: true });
    const oldBookmarks = ['showcase', 'productDetails', 'challenges', 'outcome'].map(suffix => [id, suffix]);
    if (id === 'suzy-store-setup-lime-ridge-mall') {
      oldBookmarks.push(['retail-storage-installation', 'showcase'], ['suzy-store-setup', 'showcase']);
    }
    for (const [oldId, suffix] of oldBookmarks) {
      await page.goto(siteUrl(baseURL, `project=${oldId}&ref=bookmark&section=${suffix}#case-${oldId}-${suffix}`));
      await expect(detail).toBeVisible();
      await expect(page).toHaveURL(url => url.searchParams.get('project') === id && url.hash === processHash);
      const url = new URL(page.url());
      expect(url.searchParams.get('ref')).toBe('bookmark');
      expect(url.searchParams.get('section')).toBe(suffix);
      await expect(notes).toBeFocused();
    }
    await page.reload();
    await expect(detail).toBeVisible();
    await expect(notes).toBeFocused();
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
      const thumbnail = await project.locator('.case-thumb img').evaluate(image => image.src);
      expect(new URL(thumbnail).pathname.split('/').at(-1)).toBe('suzy-pos-and-extender.webp');
      const banner = detail.locator('.case-cover--photo img');
      const taskPhoto = detail.locator(`#case-${id}-task-pos-and-extender .case-work-photos-grid img`);
      expect(await banner.evaluate(image => image.src)).toBe(thumbnail);
      expect(await taskPhoto.evaluate(image => image.src)).toBe(thumbnail);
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
  const { id: taskId, title: taskTitle } = airLiquide.tasks[2];
  const sectionHash = `#case-${airLiquide.id}-task-${taskId}`;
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
  await expect(detail.locator(sectionHash).getByRole('heading', { level: 3, name: taskTitle, exact: true })).toBeFocused();

  await page.goto(siteUrl(baseURL, `${direct}&jump=task${sectionHash}`));
  await expect(page).toHaveURL(url => url.searchParams.get('project') === airLiquide.id && url.hash === sectionHash);
  await expect(detail.locator(sectionHash).getByRole('heading', { level: 3, name: taskTitle, exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(detail).not.toBeVisible();
  await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.hash === '');
  expect(new URL(page.url()).searchParams.get('ref')).toBe('bookmark');
  expect(new URL(page.url()).searchParams.get('jump')).toBe('task');

  const overviewHash = `#case-${airLiquide.id}-brief`;
  await page.goto(siteUrl(baseURL, `${direct}${overviewHash}`));
  await expect(page).toHaveURL(url => url.searchParams.get('project') === airLiquide.id && url.hash === overviewHash);
  await expect(detail.locator(overviewHash).getByRole('heading', { level: 3, name: 'The brief', exact: true })).toBeFocused();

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

test('Reading view preserves Home, Projects filter, Contact, and their reading positions', async ({ page, baseURL }) => {
  await page.goto(baseURL);
  const home = page.locator('#about-card');
  await expect(home.locator('[data-home-workflow]')).toBeVisible();
  await page.locator('#sidebar-body').evaluate(node => { node.scrollTop = 160; });
  const before = await page.locator('#sidebar-body').evaluate(node => node.scrollTop);
  await page.locator('#reading-toggle').click();
  await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(home.locator('[data-workflow-reading] > li')).toHaveCount(7);
  await expect(page.locator('[data-profile-tab], #profile-view-1, #about-personal')).toHaveCount(0);
  const position = await page.locator('#sidebar-body').evaluate(node => ({ top: node.scrollTop, max: node.scrollHeight - node.clientHeight }));
  expect(position.top).toBeCloseTo(Math.min(before, position.max), 0);
  await page.locator('#reading-toggle').click();
  await expect(home.locator('[data-home-workflow]')).toBeVisible();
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
  await page.getByRole('button', { name: 'Visit company: 04 Innovibiz Inc. 2023 · Canada', exact: true }).click();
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
  await assertLiveWebsite(study, midEastWebsite);
  await assertMidEastCover(study);
  await page.keyboard.press('Escape');
  await expect(midEast).toBeFocused();

  await page.locator('#reading-toggle').click();
  const reading = page.locator('#reading-view');
  await expect(reading.locator('[data-stop="innovibiz"] [data-project="mideast-fashion"]')).toBeVisible();
  const dynamic = reading.locator('[data-stop="dynamic"]');
  for (const fieldCase of fieldServiceCases) {
    const { id, journeyLabel } = fieldCase;
    const button = dynamic.getByRole('button', { name: `Read ${journeyLabel} project story`, exact: true });
    await expect(button).toHaveAttribute('data-project', id);
    await button.click();
    const detail = await expectFieldOverview(page, fieldCase);
    await assertFieldLayout(detail, fieldCase);
    await assertFieldTasks(detail, fieldCase);
    await assertFieldWidth(detail);
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
  }
});

test('the in-page viewer browses all Technical Support photos in order with keyboard and button controls', async ({ page, baseURL }) => {
  test.setTimeout(75_000);
  await page.goto(siteUrl(baseURL, 'ref=photo-test'));
  await page.locator('#panel-nav [data-panel="projects"]').click();
  await page.locator('button[data-filter="technical-support"]').click();
  for (const fieldCase of fieldServiceCases) {
    await page.locator(`#project-list [data-project="${fieldCase.id}"]`).click();
    const detail = await expectFieldOverview(page, fieldCase);
    await assertInPagePhotoViewer(detail);
    if (fieldCase.id === 'suzy-store-setup-lime-ridge-mall') {
      const viewer = page.locator('#case-photo-dialog');
      await detail.locator('button[data-work-photo]').first().press('Enter');
      await expect(viewer).toBeVisible();
      await page.goBack();
      await expect(viewer).not.toBeVisible();
      await expect(detail).not.toBeVisible();
      await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.searchParams.get('ref') === 'photo-test');
      await page.goForward();
      await expect(detail).toBeVisible();
      await expect(viewer).not.toBeVisible();
    }
    await page.keyboard.press('Escape');
    await expect(detail).not.toBeVisible();
    await expect(page).toHaveURL(url => !url.searchParams.has('project') && url.searchParams.get('ref') === 'photo-test');
  }
});

test.describe('Technical Support cases on touch screens', () => {
  test.use({ viewport: { width: 320, height: 780 }, hasTouch: true, isMobile: true });

  test('each Dynamic Infotech case fits, loads task photos, and supports browsing by touch', async ({ page, baseURL }) => {
    test.setTimeout(75_000);
    for (const fieldCase of fieldServiceCases) {
      const { id } = fieldCase;
      await page.setViewportSize({ width: 320, height: 780 });
      await page.goto(siteUrl(baseURL, `project=${id}`));
      const detail = await expectFieldOverview(page, fieldCase);
      await assertFieldLayout(detail, fieldCase);
      await assertFieldTasks(detail, fieldCase);
      await assertFieldWidth(detail);
      await assertInPagePhotoViewer(detail, true);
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
