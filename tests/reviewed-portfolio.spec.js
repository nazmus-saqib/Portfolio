import { test, expect } from '@playwright/test';

// Keep the public URL contract independent of the registry under test.
const cases = {
  'suzy-store-setup-lime-ridge-mall': 'Suzy Store Setup at Lime Ridge Mall, Hamilton',
  'retail-health-checks': 'Retail Technology Health Checks at Old Navy Canada, Lime Ridge Mall, Hamilton',
  'industrial-network-support': 'Industrial Site Network Support at Air Liquide Store, Hamilton',
  'human-appeal-ris25-promotion': 'Coordinating Human Appeal Canada’s Marketing and Promotional Materials',
  'invoice-investigation': 'Investigating an Invoice Discrepancy',
  'change-coordination': 'Managing Project Risks, Changes & Delivery Dependencies',
  'supplier-coordination': 'Coordinating Multiple Suppliers: From Requirements to Delivery',
  'multi-city-event': 'Coordinating Multi-City Event Deliverables',
  convay: 'Convay', ereturn: 'eReturn', biwta: 'BIWTA', signfy: 'Signfy', qare: 'Qare',
  odin: 'ODIN', 'mideast-fashion': 'Mid East Fashion', quantibly: 'Quantibly',
};
const aliases = {
  'retail-storage-installation': cases['suzy-store-setup-lime-ridge-mall'],
  'suzy-store-setup': cases['suzy-store-setup-lime-ridge-mall'],
  conference: cases['human-appeal-ris25-promotion'],
};

test('each case and legacy alias survives a direct reload', async ({ page, baseURL }) => {
  for (const [id, title] of Object.entries({ ...cases, ...aliases })) {
    await page.goto(new URL('?project=' + id, baseURL).href);
    await expect(page.locator('#dialog-title'), id).toHaveText(title);
    await page.reload();
    await expect(page.locator('#dialog-title'), id).toHaveText(title);
  }
});

test('every project opens its full study with the original galleries', async ({ page, baseURL }) => {
  const fieldPhotos = new Set();
  const sources = new Set();
  for (const id of Object.keys(cases)) {
    await page.goto(new URL('?project=' + id, baseURL).href);
    const content = page.locator('[data-original-study]');
    await expect(page.locator('#detail:modal'), id).toBeVisible();
    await expect(content, id).toHaveAttribute('data-loaded', 'true');
    await expect(content.locator('.case-header h2'), id).toBeVisible();
    const data = await content.evaluate(root => ({
      photos: [...root.querySelectorAll('[data-work-photo]')].map(button => button.dataset.workPhoto),
      images: [...root.querySelectorAll('img[src], a.study-picture-link[href]')].map(el => el.src || el.href),
      brokenLinks: [...root.querySelectorAll('a[href^="#case-"],a[href^="#coordination-"]')].filter(a => !document.querySelector(a.hash)).map(a => a.hash),
    }));
    for (const photo of data.photos) fieldPhotos.add(photo);
    for (const src of data.images) sources.add(src);
    expect(data.brokenLinks, id).toEqual([]);
  }
  expect(fieldPhotos.size).toBeGreaterThanOrEqual(31);
  // Count both thumbnails and their linked full-resolution originals.
  expect(sources.size).toBeGreaterThanOrEqual(135);
  await page.evaluate(async urls => {
    for (const url of urls) {
      const img = new Image();
      img.src = url;
      await img.decode().catch(() => { throw new Error('Could not load ' + url); });
    }
  }, [...sources]);
});

test('field photos support keyboard navigation and return focus on close', async ({page, baseURL}) => {
  await page.goto(new URL('?project=retail-health-checks#original-study', baseURL).href);
  const photos = page.locator('[data-work-photo]');
  await photos.first().press('Enter');
  const dialog = page.locator('#case-photo-dialog');
  await expect(dialog).toBeVisible();
  const image = dialog.locator('img');
  await expect(image).toHaveAttribute('src', await photos.first().getAttribute('data-work-photo'));
  await page.keyboard.press('ArrowRight');
  await expect(image).toHaveAttribute('src', await photos.nth(1).getAttribute('data-work-photo'));
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(photos.first()).toBeFocused();
  const day = '#case-retail-health-checks-task-day-8';
  await page.locator(`a[href="${day}"]`).click();
  expect(new URL(page.url()).hash).toBe(day);
  await page.reload();
  await expect(page.locator(day + ' > h3')).toBeInViewport();
});

test('the Identify bookmark opens the role workflow', async ({ page, baseURL }) => {
  await page.goto(new URL('?project=identify', baseURL).href);
  const workflow = page.locator('#identify-workflow');
  await expect(workflow).toBeVisible();
  await expect(workflow).toBeInViewport();
});

test('All lists each project once and filter counts match their contents', async ({ page, baseURL }) => {
  await page.goto(new URL('?filter=all#projects', baseURL).href);
  const cards = page.locator('.project-list [data-case]');
  await expect(cards).toHaveCount(16);
  for (const [id, title] of Object.entries(cases)) {
    await expect(page.locator(`[data-case="${id}"] h2`)).toHaveText(title);
  }
  await expect(cards.locator('img.project-image')).toHaveCount(9);
  await expect(cards.locator('.art')).toHaveCount(7);
  const cardIds = () => cards.evaluateAll(items => items.map(item => item.dataset.case));
  expect(await cardIds()).toEqual(Object.keys(cases));
  for (const [key, count] of Object.entries({ featured: 3, it: 3, delivery: 5, digital: 8, all: 16 })) {
    const filter = page.locator(`.filters [data-filter="${key}"]`);
    await expect(filter.locator('span')).toHaveText(String(count));
    await filter.click();
    await expect(cards).toHaveCount(count);
    await expect(page.locator('.project-list [data-explore], .project-list .story-panel')).toHaveCount(0);
    await expect(cards.locator('button')).toHaveCount(0);
    expect(await cards.evaluateAll(items => items.every(card => {
      const links = card.querySelectorAll('a[href]');
      return links.length === 1 && links[0].matches('.read')
        && links[0].textContent.trim() === 'Read Case Study'
        && links[0].getAttribute('aria-label') === 'Read Case Study — ' + card.querySelector('h2').textContent
        && new URL(links[0].href).searchParams.get('project') === card.dataset.case;
    }))).toBe(true);
    if (key === 'it') await expect(cards.locator('img')).toHaveCount(3);
    if (key === 'digital') {
      await expect(cards.locator('img')).toHaveCount(6);
      expect(await cardIds()).toEqual(Object.keys(cases).slice(-count));
    }
  }
});

test('project images align with summaries and leave a consistent gap above Read Case Study', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(new URL('?filter=all#projects', baseURL).href);
  const cards = page.locator('.project-list [data-case]');
  await expect(cards).toHaveCount(16);
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height, stacked] of [
    [320, 568, true], [390, 844, true], [768, 1024, true], [1024, 768, false],
    [1366, 768, false], [1620, 900, false], [1920, 1080, false], [2560, 1440, false],
  ]) {
    await page.setViewportSize({ width, height });
    await expect.poll(() => cards.evaluateAll((items, stacked) => items.filter(card => {
      const box = selector => card.querySelector(selector).getBoundingClientRect();
      const image = box('.project-image, .art'), title = box('h2'), summary = box('p'), link = box('.read');
      const near = (a, b) => Math.abs(a - b) < 1;
      const aligned = stacked
        ? image.bottom <= title.top && [title, summary].every(r => near(image.left, r.left) && near(image.right, r.right))
        : title.bottom <= image.top && near(image.top, summary.top) && image.right <= Math.min(summary.left, link.left);
      return !aligned || title.bottom > summary.top || !near(link.top - summary.bottom, stacked ? 22.4 : 17)
        || card.scrollWidth > card.clientWidth + 1;
    }).map(card => card.dataset.case), stacked), { message: `Misaligned cards at ${width} × ${height}` }).toEqual([]);
  }
});

test('the Old Navy card leads straight to the original troubleshooting evidence', async ({page, baseURL}) => {
  await page.goto(new URL('?filter=featured#projects',baseURL).href);
  await page.locator('[data-case="retail-health-checks"] .read').click();
  await expect(page.locator('#dialog-title')).toHaveText(cases['retail-health-checks']);
  const day = page.locator('#case-retail-health-checks-task-day-8');
  await expect(day).toContainText('When it stayed offline, I replaced the Ethernet adapter');
  await expect(day).toContainText('a full checkout test, including the cash drawer');
  await expect(day.locator('[data-work-photo]').first()).toBeAttached();
});

test('field shortcuts, study titles and fact cards use title case and preserve names', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(new URL('?role=dynamic',baseURL).href);
  const shortcuts = page.locator('#career-role .project-chips a');
  await expect(shortcuts).toHaveText(['Suzy Store Setup','Industrial Site Network Support','Retail Technology Health Checks']);
  await shortcuts.first().click();
  await expect(page.locator('#dialog-title')).toHaveText(cases['suzy-store-setup-lime-ridge-mall']);
  const context = page.locator('#detail .case-eyebrow');
  await expect(context).toHaveText('Dynamic Infotech · Canada / Field Service');
  await expect(context).toHaveCSS('text-transform', 'none');
  await expect(page.locator('#detail .case-fact-cards dt')).toHaveText(['Role','Client','Site','Visit','Worked With']);
  await expect(page.locator('#detail .case-fact-cards dd')).toHaveText([
    'Field Technician, Level 1', 'Suzy', 'Lime Ridge Mall, Hamilton', 'Two-Day Visit', 'Store Tech Support and Level 2 Support',
  ]);
});

test('the 3D homepage connects employers to their work and supports reading mode', async ({page,baseURL})=>{
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto(baseURL);
  const map = page.locator('#career-map');
  await expect(map.locator('.world-label')).toHaveCount(7);
  await map.locator('.world-label').filter({hasText:'Dynamic Infotech'}).press('Enter');
  await expect(page.locator('#career-role')).toContainText('Field Technician, Level 1');
  await page.locator('#career-role').getByText('Retail Technology Health Checks').click();
  await expect(page.locator('#dialog-title')).toHaveText(cases['retail-health-checks']);
  await page.goBack();
  await expect(page.locator('#career-role')).toContainText('Dynamic Infotech');
  await page.locator('#focus-mode').click();
  await expect(map.locator('canvas')).toHaveCount(0);
  await expect(page.locator('#identity')).toBeVisible();
  await page.locator('#focus-mode').click();
  await expect(map.locator('canvas')).toBeVisible();
  await expect(page.locator('#workflow-slot #identify-workflow')).toBeVisible();
});

test('the header keeps its cube toggle and résumé actions across the three map views', async ({page,baseURL}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(baseURL);
  const toggle = page.locator('#focus-mode');
  const pdf = page.locator('a.header-resume');
  await expect(pdf).toHaveText('Résumé');
  await expect(pdf).toHaveAttribute('target','_blank');
  const download = page.getByRole('link',{name:'Download Résumé',exact:true});
  await expect(download).toHaveAttribute('href',await pdf.getAttribute('href'));
  const [file] = await Promise.all([page.waitForEvent('download'),download.click()]);
  expect(file.suggestedFilename()).toBe('Molla_Nazmus_Saqib_Project_Coordinator_Resume.pdf');
  for (const name of ['Home','Projects','Contact']) {
    await page.locator('#nav').getByText(name,{exact:true}).click();
    await expect(page.locator('#career-map canvas')).toBeVisible();
    await expect(toggle).toHaveAccessibleName('Focus on Content');
    await expect(toggle).toHaveAttribute('aria-pressed','false');
    await expect(toggle.locator('svg')).toBeVisible();
    await toggle.click();
    await expect(page.locator('#career-map canvas')).toHaveCount(0);
    await expect(toggle).toHaveAccessibleName('Return to 3D');
    await expect(toggle).toHaveAttribute('aria-pressed','true');
    await toggle.click();
    await expect(page.locator('#career-map canvas')).toBeVisible();
  }
});

test('the beaver waves on each arrival and points the way until Identify BDA', async ({page, baseURL}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(baseURL);
  const map = page.locator('#career-map');
  // Observe each animation phase as it happens, independent of the frame rate.
  const gesture = phase => page.waitForFunction(expected =>
    document.getElementById('career-map')?.dataset.gesture === expected, phase);
  await gesture('wave');
  await gesture('point');
  const targets = (await map.locator('.world-label').all()).reverse();
  targets.push(map.locator('.world-home-target'));
  for (const [index,target] of targets.entries()) {
    await target.click();
    await expect(map).toHaveAttribute('data-active-station', index===7 ? '-1' : String(index));
    await gesture('walk');
    await gesture('wave');
    await expect(map).toHaveAttribute('data-traveling','false');
    await expect(map).toHaveAttribute('data-greeting-paw', index < 7 && index % 2 ? 'left' : 'right');
    await gesture(index === 6 ? 'smile' : 'point');
  }
});

test('without WebGL a visitor can still select every job',async ({page,baseURL})=>{
  await page.addInitScript(()=>{
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type,...args) {
      return type.startsWith('webgl') ? null : native.call(this,type,...args);
    };
  });
  await page.goto(baseURL);
  await expect(page.locator('#career-map')).toContainText('3D is unavailable');
  for (const option of await page.locator('#workplace option').all()) {
    const value = await option.getAttribute('value');
    if(value === '-1') continue;
    await page.selectOption('#workplace',value);
    await expect(page.locator('#career-role .company-employer')).toHaveText(await option.textContent());
  }
});

test('the desktop map stays in place as the details scroll and restore on Back', async ({page, baseURL}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(baseURL);
  const map = page.locator('#career-stage');
  const details = page.locator('.landing-copy');
  await expect(map.locator('.world-label')).toHaveCount(7);
  const initial = await map.boundingBox();
  const link = page.locator('#nav').getByText('Projects');
  await details.locator('#education').evaluate(el => el.scrollIntoView({block:'end'}));
  const top = await details.evaluate(el => el.scrollTop);
  expect(top).toBeGreaterThan(0);
  expect(await map.boundingBox()).toEqual(initial);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await link.click();
  await expect(page.locator('#project-heading')).toBeVisible();
  await page.goBack();
  await expect(link).toBeFocused();
  await expect(details).toHaveJSProperty('scrollTop', top);
  await map.locator('[data-latest]').click();
  await expect(details).toHaveJSProperty('scrollTop', 0);
  await expect(details.locator('#career-role .company-employer')).toHaveText('Identify BDA');
});

for (const width of [390, 1440]) {
  test('Home and Projects stay separate at ' + width + 'px', async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(baseURL);
    await expect(page.locator('#nav')).not.toContainText('Journey');
    const home = page.locator('#home');
    await expect(home.locator('#identity')).toHaveText('Project & Operations Coordinator');
    await expect(home.locator('.specialty strong')).toHaveText('Technology. Operations. Delivery.');
    await expect(home.locator('.lede')).toHaveText([
      'I coordinate projects from initial requirements through delivery, working with clients, suppliers and cross-functional teams to manage schedules, costs, approvals and changing priorities. Alongside my coordination role, I provide hands-on IT field support, installing equipment and troubleshooting network and hardware issues.',
      'My background in computer science, UX design and project management shapes how I work. I consider the people involved, the technical requirements and the business impact when making decisions and solving problems.',
    ]);
    await expect(home.locator('#identify-workflow')).toBeVisible();
    await expect(home.locator('#education article')).toHaveCount(4);
    const itil = home.locator('#education article').filter({hasText:'ITIL Foundation (Version 5)'});
    await expect(itil).toContainText('Global Skills Development Agency');
    await expect(itil).toContainText('In Progress');
    await expect(home).not.toContainText(/Hamilton|Selected Projects|Current Experience|Earlier Experience|Skills in Practice/);
    await expect(home.locator('.hero-actions, #projects, #contact, #experience')).toHaveCount(0);
    if (width === 390) await page.locator('#menu').click();
    await page.locator('#nav').getByText('Projects').press('Enter');
    await expect(home).toBeHidden();
    await expect(page.locator('#experience')).toBeHidden();
    await expect(page.locator('#contact')).toBeHidden();
    await expect(page.locator('#projects [data-case]')).toHaveCount(3);
    await page.locator('[data-filter="digital"]').press('Enter');
    const link = page.locator('[data-case="ereturn"] .read');
    await link.press('Enter');
    await expect(page.locator('#dialog-title')).toHaveText('eReturn');
    await page.goBack();
    await expect(link).toBeFocused();
    await expect(page.locator('#projects [data-case]')).toHaveCount(8);
  });
}

test('closing a case after resizing restores the original card across scrolling layouts', async ({page,baseURL}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  const projects = new URL('?filter=all#projects',baseURL).href;
  const link = page.locator('.project-list [data-case="quantibly"] .read');
  for (const [width,height,rotatedWidth,rotatedHeight] of [[390,844,1024,700],[768,1024,667,320]]) {
    await page.setViewportSize({width,height});
    await page.goto(projects);
    await link.click();
    await expect(page.locator('#dialog-title')).toHaveText('Quantibly');
    await page.setViewportSize({width:rotatedWidth,height:rotatedHeight});
    await expect(page.locator('#projects.with-map')).toHaveCount(rotatedWidth>=960 ? 1 : 0);
    await page.locator('#dialog-close').click();
    await expect(page).toHaveURL(projects);
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport({ratio:1});
  }
});

test('wide landscape phones can open the map and return to the introduction', async ({page,baseURL})=>{
  await page.setViewportSize({width:915,height:412});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(baseURL);
  await page.locator('.map-invite').click();
  await expect(page.locator('#career-map canvas')).toBeVisible();
  await expect(page.locator('#workplace')).toBeVisible();
  const nav=page.locator('.company-navigation');
  await nav.getByRole('button',{name:'Job Role',exact:true}).click();
  await expect(page.locator('#career-role .company-employer')).toBeInViewport();
  await nav.getByRole('button',{name:'About Me',exact:true}).click();
  await expect(page.locator('#identity')).toBeInViewport({ratio:1});
});

test('closing a full case on a short screen restores its link in view', async ({page, baseURL}) => {
  await page.setViewportSize({width:720, height:450});
  await page.goto(new URL('?filter=all#projects',baseURL).href);
  const trigger = page.locator('[data-case="human-appeal-ris25-promotion"] .read');
  await trigger.click();
  await expect(page.locator('#dialog-title')).toHaveText(cases['human-appeal-ris25-promotion']);
  await page.locator('#dialog-close').click();
  await expect(trigger).toBeFocused();
  await expect(trigger).toBeInViewport({ratio:1});
});

test('Field Tech and Identify BDA stay open with independent stages and one set of tools', async ({page, baseURL}) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto(baseURL);
  const tools = page.locator('#identify-templates');
  const field = page.locator('#field-workflow');
  const agency = page.locator('#identify-workflow');
  const stages = field.locator('[data-workflow-stage]');
  await expect(tools).toBeHidden();
  await expect(page.locator('#workflow-slot [data-process] h3')).toHaveText([
    /Field Services.*Dynamic Infotech/, /Project Coordination.*Identify BDA/
  ]);
  await expect(field).toBeVisible();
  await expect(agency).toBeVisible();
  for (const mode of ['deployment','service']) {
    await field.locator('[data-workflow-mode="'+mode+'"]').click();
    await expect(field.locator('a[href*=project]')).toHaveCount(0);
    await expect(stages).toHaveCount(7);
    for (let i=0; i<7; i++) {
      await stages.nth(i).press('Enter');
      await expect(field.locator('.ws-stage')).toContainText('Stage '+(i+1)+' of 7');
      await expect(field.locator('.ws-stage dt')).toHaveText(['Risk Guard','What I Do','Who Acts','Next Action']);
    }
  }

  await agency.locator('[data-workflow-play]').click();
  await expect(agency.locator('[data-workflow-play]')).toHaveText('Pause');
  const rush = agency.locator('[data-workflow-mode="rush"]');
  const rushTag = agency.locator('[data-workflow-rush-tag]');
  await expect(rushTag).toHaveCount(0);
  await rush.click();
  await expect(rush).toHaveCSS('border-color','rgb(230, 201, 154)');
  for (const indicator of [rush, rushTag]) {
    await expect(indicator).toHaveText('Rush Job');
    await expect(indicator).toHaveCSS('background-color','rgb(255, 242, 215)');
    await expect(indicator).toHaveCSS('color','rgb(112, 67, 0)');
  }
  await expect(agency.locator('[data-workflow-play]')).toHaveText('Play');
  await agency.locator('[data-workflow-stage="processing"]').click();
  await expect(tools).toBeHidden();
  await agency.locator('[data-tool="artwork"]').press('Enter');
  await expect(page.locator('#identify-controls #template-artwork p')).toBeVisible();
  await page.locator('#template-artwork summary').click();
  await page.goBack();
  await expect(agency.locator('[data-tool="artwork"]')).toBeFocused();
  await expect(field.locator('[data-workflow-mode="service"]')).toHaveAttribute('aria-pressed','true');
  await expect(field.locator('.ws-stage')).toContainText('Stage 7 of 7');
  await page.locator('[data-latest]').click();
  await expect(page.locator('#career-role .company-employer')).toHaveText('Identify BDA');
  await expect(field).toBeHidden();
  await expect(agency.locator('.ws-stage')).toContainText('Stage 2 of 7');
  await expect(rushTag).toBeVisible();
  await agency.locator('[data-workflow-mode="regular"]').click();
  await expect(rushTag).toHaveCount(0);
  await expect(tools).toHaveCount(1);
  await expect(tools).toHaveJSProperty('open', true);
  await expect(tools.locator('details[open]')).toHaveCount(0);
  await expect(tools.locator('details summary')).toHaveText([
    'Trello','Excel Delivery Log','Wave','Quote Template','Artwork Setup Guide','Email Templates'
  ]);
  await agency.locator('[data-tool="artwork"]').press('Enter');
  await expect(tools.locator('#template-artwork summary')).toBeFocused();
  await expect(tools.locator('#template-artwork p')).toBeVisible();
  await expect(page.locator('#career-role')).not.toContainText(/About Me|All Experience/);
  await page.locator('.world-home-target').click();
  await expect(page.locator('#identify-controls #identify-templates')).toHaveCount(1);
  await expect(tools).toBeHidden();
});

test('Explore exposes the workplace controls and supports reduced motion', async ({page, baseURL}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(baseURL);
  const canvas = page.locator('#career-map canvas');
  await expect(canvas).toBeVisible();
  await expect(page.locator('#workplace')).toBeHidden();
  await page.locator('[data-explore-map]').click();
  await expect(canvas).toBeFocused();
  await canvas.press('ArrowRight');
  expect(Number(await page.locator('#career-map').getAttribute('data-route-position'))).toBeGreaterThan(0);
  await page.locator('[data-walk="1"]').click();
  await expect(page.locator('#career-role')).toBeVisible();
  await page.locator('[data-walk="-1"]').click();
  await expect(page.locator('#identity')).toBeVisible();
  await expect(page.locator('[data-pause-map]')).toBeHidden();
});


test('a click opens a takeaway once, while hover and keyboard can still preview it', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(new URL('?role=synesis',baseURL).href);
  const cards = page.locator('#career-role [data-contribution-index]');
  const second = cards.nth(1);
  await expect(second).toHaveAttribute('aria-expanded','false');
  await second.click();
  await expect(second).toHaveAttribute('aria-expanded','true');
  await second.click();
  await expect(second).toHaveAttribute('aria-expanded','false');
  await cards.first().hover();
  await expect(cards.first()).toHaveAttribute('aria-expanded','true');
  await cards.first().press('ArrowDown');
  await expect(second).toBeFocused();
  await expect(second).toHaveAttribute('aria-expanded','true');
  await second.press('Enter');
  await expect(second).toHaveAttribute('aria-expanded','false');
});

for (const width of [1440, 320]) {
  test('career buttons take visitors from About Me through all seven roles and back at '+width+'px', async ({page,baseURL})=>{
    await page.setViewportSize({width,height:844});
    await page.emulateMedia({reducedMotion:'reduce'});
    const roles = [
      ['synesis','Synesis IT'], ['iquantile','iQuantile'], ['istoreisend','iStoreiSend'],
      ['innovibiz','Innovibiz Inc.'], ['dynamic','Dynamic Infotech'],
      ['ups','The UPS Store Canada'], ['identify','Identify BDA'],
    ];
    const nav = page.locator('.company-navigation');
    const button = name => nav.getByRole('button',{name,exact:true});
    const checkRole = async i => {
      const [id,company] = roles[i];
      await expect(page).toHaveURL(new URL('?role='+id,baseURL).href);
      const employer = page.locator('#career-role .company-employer');
      await expect(employer).toHaveText(company);
      await expect(employer).toBeInViewport();
      await expect(button('Job Role')).toBeHidden();
      await expect(button(i===0 ? 'About Me' : 'Previous Role')).toBeVisible();
      await expect(button(i===0 ? 'Previous Role' : 'About Me')).toBeHidden();
      await expect(button('Next Role')).toHaveCount(i===roles.length-1 ? 0 : 1);
      expect(await nav.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
    };

    await page.goto(baseURL);
    await page.locator('#education article').last().scrollIntoViewIfNeeded();
    await expect(nav.locator('.career-start')).toHaveText('Work Experience');
    await expect(button('Job Role')).toBeInViewport();
    await button('Job Role').click();
    for (let i=0;i<roles.length;i++) {
      if (i) await button('Next Role').click();
      await checkRole(i);
    }
    // The return journey must also work for a visitor with only a shared link.
    await page.goto('about:blank');
    await page.goto(new URL('?role=identify',baseURL).href);
    for (let i=roles.length-1;i>=0;i--) {
      await checkRole(i);
      await button(i===0 ? 'About Me' : 'Previous Role').click();
    }
    await expect(page).toHaveURL(baseURL);
    await expect(page.locator('#identity')).toBeInViewport();
    await expect(button('Job Role')).toBeVisible();
    await expect(button('Previous Role')).toBeHidden();
    await expect(button('Next Role')).toBeHidden();
  });
}

test('Journey details, navigation and the original role overview remain accessible', async ({page,baseURL}) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto(baseURL);
  await page.locator('[data-latest]').click();
  const role = page.locator('#career-role');
  await expect(role.locator('.company-position')).toHaveText('Project Coordinator');
  await expect(role.locator('.project-chips a')).toHaveCount(6);
  const nav = page.locator('.company-navigation');
  await nav.getByRole('button',{name:'Previous Role',exact:true}).click();
  await expect(role.locator('.company-employer')).toHaveText('The UPS Store Canada');
  await nav.getByRole('button',{name:'Next Role',exact:true}).click();
  await role.getByText('Request to Delivery', {exact:true}).click();
  await expect(page.locator('#dialog-title')).toHaveText('From Request to Delivery');
  await page.locator('a[href="#case-identify-controls"]').click();
  await expect(page.locator('#case-identify-controls')).toBeInViewport();
  await page.locator('.case-contact').click();
  await expect(page.locator('.contact-links a')).toHaveText(['Résumé','GitHub','LinkedIn']);
  await expect(page.locator('.job-link')).toHaveText('Run a Job: 60 Seconds');
  await page.locator('.job-link').click();
  await expect(page.locator('#supplier-decision[open]')).toBeInViewport();
});


test('Next Case Study follows each Projects tab, wraps, and closes to the original card', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const dialog = page.locator('#detail');
  const next = dialog.locator('.case-footer .case-next');
  for (const filter of ['featured','it','delivery','digital','all']) {
    const url = new URL('?filter='+filter+'#projects',baseURL).href;
    await page.goto(url);
    const cards = page.locator('#projects [data-case]');
    const ids = await cards.evaluateAll(nodes=>nodes.map(card=>card.dataset.case));
    expect(ids.length).toBeGreaterThan(1);
    const opener = cards.first().locator('.read');
    await opener.click();
    for (let i=0;i<ids.length;i++) {
      const target = ids[(i+1)%ids.length];
      await expect(next).toHaveAccessibleName('Next Case Study — '+cases[target]);
      await expect(next).toHaveAttribute('href','?project='+target);
      await next.click();
      await expect(page.locator('#dialog-title')).toHaveText(cases[target]);
      await expect(page.locator('#dialog-content')).toHaveJSProperty('scrollTop',0);
      await expect(page.locator('#dialog-close')).toBeFocused();
    }
    await page.locator('#dialog-close').click();
    await expect(page).toHaveURL(url);
    await expect(opener).toBeFocused();
  }
});

test('the phone footer works from shared links, the role overview and the simulator', async ({page,baseURL})=>{
  await page.setViewportSize({width:320,height:568});
  const next = page.locator('.case-footer .case-next');
  await page.goto(new URL('?project=identify#case-top',baseURL).href);
  await next.press('Enter');
  await expect(page.locator('#dialog-title')).toHaveText(cases['human-appeal-ris25-promotion']);
  await page.goBack();
  await expect(next).toBeFocused();
  await expect(next).toBeInViewport();
  await page.goto(new URL('?project=supplier-coordination#supplier-decision',baseURL).href);
  await expect(page.locator('#supplier-decision[open] + .case-footer')).toBeVisible();
  await next.scrollIntoViewIfNeeded();
  for (const action of ['.case-contact','.case-next','.case-back-to-top']) {
    await expect(page.locator(action)).toBeInViewport({ratio:1});
  }
  await next.click();
  await expect(page.locator('#dialog-title')).toHaveText(cases['multi-city-event']);
  await next.click();
  await expect(page.locator('#dialog-title')).toHaveText(cases.convay);
});

test('a study scrolls in its own dialog and returns to its card or to the list for a direct link', async ({page,baseURL}) => {
  await page.goto(new URL('?filter=all#projects',baseURL).href);
  const list = page.locator('#projects .project-list');
  const opener = list.locator('[data-case="ereturn"] .read');
  await opener.scrollIntoViewIfNeeded();
  const saved = await list.evaluate(node=>node.scrollTop);
  expect(saved).toBeGreaterThan(0);
  await opener.click();
  const dialog = page.locator('#detail');
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAccessibleName('eReturn');
  await expect(page.locator('#dialog-close')).toBeFocused();
  expect((await dialog.boundingBox()).width).toBe(840);
  await page.locator('.case-section-links a').last().click();
  await expect(page.locator('#dialog-content')).not.toHaveJSProperty('scrollTop',0);
  await expect(page.locator('#dialog-close')).toBeInViewport();
  await page.locator('.case-back-to-top').click();
  await expect(page.locator('#dialog-content')).toHaveJSProperty('scrollTop',0);
  await page.locator('#dialog-close').click();
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  expect(Math.abs(saved-await list.evaluate(node=>node.scrollTop))).toBeLessThanOrEqual(1);
  await page.goto(new URL('?project=retail-health-checks',baseURL).href);
  await expect(page.locator('#dialog-title')).toHaveText(cases['retail-health-checks']);
  await page.mouse.click(7,7);
  await expect(dialog).toBeHidden();
  await expect(page.locator('[data-filter="it"]')).toHaveAttribute('aria-current','page');
});

test('Contact retains the original actions in the right pane',async({page,baseURL})=>{
  await page.goto(new URL('#contact',baseURL).href);
  const panel = page.locator('#contact');
  await expect(panel.locator('h1')).toHaveText('Let’s Talk.');
  await expect(panel.locator('.contact-panel')).toBeVisible();
  await expect(panel.locator('.contact-links a')).toHaveText(['Résumé','GitHub','LinkedIn']);
  for (const link of await panel.locator('[data-email-compose]').all()) {
    await link.click();
    await expect(page.locator('#email-dialog:modal')).toBeVisible();
    await expect(page.locator('#email-dialog .email-app-link')).toHaveAttribute('href',await link.getAttribute('href'));
    await page.keyboard.press('Escape');
    await expect(link).toBeFocused();
  }
});


test('Contact shares the Home map on tablets and computers and skips it on phones', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const sceneRequests = [];
  page.on('request', request => {
    if (/\/world[-.]/.test(request.url())) sceneRequests.push(request.url());
  });
  await page.setViewportSize({width:390,height:844});
  await page.goto(new URL('#contact',baseURL).href);
  const contact = page.locator('#contact');
  const map = contact.locator('#career-map canvas');
  await expect(contact.locator('#contact-heading')).toBeVisible();
  await expect(map).toHaveCount(0);
  expect(sceneRequests).toHaveLength(0);
  for (const [width,height] of [[768,1024],[1024,768],[1440,900]]) {
    await page.setViewportSize({width,height});
    await expect(map).toBeVisible();
    const graphic = await map.boundingBox();
    expect(graphic.x+graphic.width).toBeLessThanOrEqual((await contact.locator('.contact-panel').boundingBox()).x);
    await expect(contact.locator('[data-email-compose]').first()).toBeInViewport();
  }
  const canvas = await map.elementHandle();
  await contact.locator('.world-label').filter({hasText:'Synesis IT'}).click();
  await expect(page).toHaveURL(new URL('?role=synesis',baseURL).href);
  await expect(contact).toBeHidden();
  await expect(page.locator('#home #career-map')).toHaveAttribute('data-active-station','0');
  await expect(page.locator('#career-role .company-employer')).toHaveText('Synesis IT');
  await expect(page.locator('#career-role .company-employer')).toBeInViewport();
  await expect(page.locator('#home #career-map canvas')).toBeVisible();
  expect(await canvas.evaluate(node=>node.isConnected)).toBe(true);
  await page.goBack();
  await expect(page).toHaveURL(new URL('#contact',baseURL).href);
  await expect(contact.locator('#contact-heading')).toBeVisible();
  await expect(map).toHaveCount(1);
  await page.setViewportSize({width:844,height:390});
  await expect(map).toHaveCount(0);
  await expect(page.locator('#contact .contact-email')).toBeVisible();
});

test('hover or Play transfers playback, and Pause holds the selected stage', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:700,height:900});
  await page.clock.install();
  await page.goto(baseURL);
  const field = page.locator('#field-workflow');
  const agency = page.locator('#identify-workflow');
  const play = card => card.locator('[data-workflow-play]');
  const stage = card => card.locator('.ws-stage .ws-kicker');
  async function active(card) {
    await expect(play(field)).toHaveText(card === field ? 'Pause' : 'Play');
    await expect(play(agency)).toHaveText(card === agency ? 'Pause' : 'Play');
  }
  await field.locator('.ws-heading').hover();
  await active(field);
  await page.mouse.move(2,2);
  await page.clock.runFor(6000);
  await expect(stage(field)).toHaveText('Stage 2 of 7');
  await agency.locator('.ws-heading').hover();
  await active(agency);
  await page.clock.runFor(36000);
  await expect(stage(field)).toHaveText('Stage 2 of 7');
  await expect(stage(agency)).toHaveText('Stage 7 of 7');
  await page.clock.runFor(6000);
  await expect(stage(agency)).toHaveText('Stage 1 of 7');
  await field.locator('.ws-heading').hover();
  await active(field);
  await page.clock.runFor(6000);
  await expect(stage(field)).toHaveText('Stage 3 of 7');
  await expect(stage(agency)).toHaveText('Stage 1 of 7');
  await play(field).click();
  await active(null);
  await agency.locator('.ws-heading').hover();
  await field.locator('.ws-heading').hover();
  await active(agency);
  await play(field).press('Enter');
  await active(field);
  await page.clock.runFor(6000);
  await expect(stage(field)).toHaveText('Stage 4 of 7');
  await page.emulateMedia({reducedMotion:'reduce'});
  await agency.locator('.ws-heading').hover();
  await active(null);
});

test('Projects stacks all cards in every filter and reuses the map on large screens', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const sceneRequests = [];
  page.on('request', request => {
    if (/\/world[-.]/.test(request.url())) sceneRequests.push(request.url());
  });
  await page.setViewportSize({width:390,height:844});
  await page.goto(new URL('?filter=featured#projects',baseURL).href);
  const projects = page.locator('#projects');
  const filters = projects.locator('[data-filter]');
  const map = projects.locator('#career-map canvas');
  const cards = projects.locator('[data-case]');
  const tabNames = ['Featured 3','IT Field Work 3','Operations 5','System Design 8','All 16'];
  await expect(filters).toHaveText(tabNames);
  for (const [width,height] of [[390,844],[320,655],[844,390],[768,1024],[1024,768],[1440,900]]) {
    await page.setViewportSize({width,height});
    const phone = width < 720 || height < 500;
    if (phone) {
      await expect(map).toHaveCount(0);
      expect(sceneRequests).toHaveLength(0);
    } else {
      await expect(map).toBeVisible();
      const canvas = await map.boundingBox();
      expect(canvas.x + canvas.width).toBeLessThanOrEqual((await projects.locator('.project-list').boundingBox()).x);
      await expect(projects.locator('.world-label:visible')).toHaveCount(7);
    }
    const handle = phone ? null : await map.elementHandle();
    for (const [i,n] of [3,3,5,8,16].entries()) {
      await filters.nth(i).click();
      await expect(filters.nth(i)).toHaveAttribute('aria-current','page');
      await expect(cards).toHaveCount(n);
      const boxes = await cards.evaluateAll(items => items.map(item => {
        const {x, width, top, bottom} = item.getBoundingClientRect();
        return {x, width, top, bottom};
      }));
      for (let j = 1; j < boxes.length; j++) {
        expect(boxes[j].x).toBe(boxes[0].x);
        expect(boxes[j].width).toBe(boxes[0].width);
        expect(boxes[j].top).toBeGreaterThanOrEqual(boxes[j-1].bottom);
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      if (handle) expect(await handle.evaluate(node=>node.isConnected)).toBe(true);
    }
  }
  const stage = projects.locator('#career-stage');
  const initial = await stage.boundingBox();
  await cards.last().scrollIntoViewIfNeeded();
  expect(await stage.boundingBox()).toEqual(initial);
  expect(await page.evaluate(()=>scrollY)).toBe(0);
  await expect(map).toBeInViewport({ratio:0.95});
  await page.locator('#nav').getByText('Contact').click();
  await expect(page.locator('#contact #career-map canvas')).toBeVisible();
  expect(sceneRequests).toHaveLength(1);
  await page.locator('#nav').getByText('Projects').click();
  await expect(map).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await expect(map).toHaveCount(0);
  await expect(filters).toHaveText(tabNames);
});

test('a Projects map selection opens a shareable role and Back restores the filtered list', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(new URL('?filter=featured#projects',baseURL).href);
  await page.locator('[data-filter="digital"]').click();
  const list = page.locator('#projects .project-list');
  await list.locator('[data-case="quantibly"]').scrollIntoViewIfNeeded();
  const top = await list.evaluate(el => el.scrollTop);
  expect(top).toBeGreaterThan(0);
  const roleURL = new URL('?role=dynamic',baseURL).href;
  const checkRole = async () => {
    await expect(page).toHaveURL(roleURL);
    await expect(page.locator('#nav [aria-current="page"]')).toHaveText('Home');
    await expect(page.locator('#projects')).toBeHidden();
    await expect(page.locator('#home #career-map')).toHaveAttribute('data-active-station','4');
    const employer = page.locator('#career-role .company-employer');
    await expect(employer).toHaveText('Dynamic Infotech');
    await expect(employer).toBeInViewport();
  };
  await page.locator('#projects .world-label').filter({hasText:'Dynamic Infotech'}).click();
  await checkRole();
  await page.goBack();
  await expect(page).toHaveURL(new URL('?filter=digital#projects',baseURL).href);
  await expect(list.locator('[data-filter="digital"]')).toHaveAttribute('aria-current','page');
  await expect(list).toHaveJSProperty('scrollTop',top);
  await page.goForward();
  await checkRole();
  await page.reload();
  await checkRole();
  // A pasted URL must resolve without the original navigation state.
  await page.goto('about:blank');
  await page.goto(roleURL);
  await checkRole();
});

test('tablet map arrows and workplace picker navigate out of side pages and keep the selected role',async ({page,baseURL})=>{
  await page.setViewportSize({width:768,height:1024});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(new URL('#contact',baseURL).href);
  const earlier=page.locator('[data-walk="-1"]');
  const later=page.locator('[data-walk="1"]');
  const picker=page.locator('#workplace');
  await expect(earlier).toBeDisabled();
  await later.click();
  await expect(page).toHaveURL(new URL('?role=synesis',baseURL).href);
  await page.locator('#nav').getByText('Projects').click();
  await picker.selectOption('4');
  await expect(page).toHaveURL(new URL('?role=dynamic',baseURL).href);
  await expect(page.locator('#career-role .company-employer')).toHaveText('Dynamic Infotech');
  await page.goBack();
  await expect(page.locator('#projects')).toBeVisible();
  await expect(picker).toHaveValue('0');
  await earlier.click();
  await expect(page).toHaveURL(baseURL);
  await expect(page.locator('#identity')).toBeVisible();
  await expect(earlier).toBeDisabled();
});

test('About Me and Meet Me Today leave the side page for the matching Home content', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(new URL('#contact',baseURL).href);
  await page.locator('#contact').getByRole('button',{name:'Meet Me Today',exact:true}).press('Enter');
  await expect(page).toHaveURL(new URL('?role=identify',baseURL).href);
  await expect(page.locator('#career-role .company-employer')).toHaveText('Identify BDA');
  await expect(page.locator('#career-role .company-employer')).toBeInViewport();
  await page.locator('#nav').getByText('Projects').click();
  await page.locator('#projects .world-home-target').click();
  await expect(page).toHaveURL(baseURL);
  await expect(page.locator('#home #identity')).toBeInViewport();
  await expect(page.locator('#career-role')).toBeHidden();
  await expect(page.locator('#home #career-map')).toHaveAttribute('data-active-station','-1');
});

test('Home, Projects and Contact share one edge-to-edge split on tablets and desktops', async ({page,baseURL})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(baseURL);
  const views = [
    ['Home', '#home', '.landing-copy'],
    ['Projects', '#projects', '.project-list'],
    ['Contact', '#contact', '.contact-panel'],
  ];
  for (const [width,height] of [[768,1024],[1024,768],[1440,900],[1920,1080]]) {
    await page.setViewportSize({width,height});
    let homeWidth;
    for (const [name,id,selector] of views) {
      await page.locator('#nav').getByText(name,{exact:true}).click();
      const view = page.locator(id);
      await expect(view.locator('#career-map canvas')).toBeVisible();
      const stage = await view.locator('#career-stage').boundingBox();
      const pane = await view.locator(selector).boundingBox();
      if (name === 'Home') homeWidth = stage.width;
      expect(stage.x).toBe(0);
      expect(stage.width).toBeCloseTo(homeWidth, 0);
      expect(Math.abs(pane.x - stage.width)).toBeLessThanOrEqual(1);
      expect(pane.x + pane.width).toBeCloseTo(width, 0);
      await expect(view).toHaveCSS('border-left-width', '0px');
      await expect(view).toHaveCSS('border-right-width', '0px');
    }
  }
});
