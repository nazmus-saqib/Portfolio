import { test, expect } from '@playwright/test';
import { workflow } from '../src/content.js';

const stageCopy = [
  { id: 'hold', short: 'Quoted', name: 'Hold / Quoted', what: 'I clarify the client’s brief, deliverables, specifications, quantities and deadline, compare vendor quotes and negotiate pricing, then send options with design, pickup and delivery estimates when needed.', guard: 'Details missing? - I ask.\nTimeline too short? - I call the client for the event date, so I know exactly how many days I have.', who: 'Client chooses an option' },
  { id: 'processing', short: 'Order', name: 'Order processing', what: 'After quote approval I negotiate again with suppliers to meet the deadline. When design is needed, I brief designers, coordinate client feedback and creative revisions, and obtain final design approval.', guard: 'Confirm supplier timing and client design approval before production starts.', who: 'Client approves the quote and design' },
  { id: 'production', short: 'Production', name: 'Production', what: 'I select the supplier based on price, capability and commitment to the deadline, then send the approved project specifications and artwork for production.', guard: 'The vendor is chosen on their date commitment, not on price alone.', who: 'Vendor produces' },
  { id: 'finishing', short: 'Finishing', name: 'Finishing', what: 'I follow up with suppliers by email, phone or vendor portal and keep the Trello card current as work nears completion.', guard: 'Status is checked until the job is complete, so there are no surprises.', who: 'Vendor finishes' },
  { id: 'delivery', short: 'Ready', name: 'Ready for delivery or pickup', what: 'Once the vendor confirms the job is complete, I email the client the pickup details, the delivery time or the tracking numbers.', guard: 'I only tell the client after the vendor confirms the job is complete.', who: 'Client picks up or receives' },
  { id: 'invoicing', short: 'Invoice', name: 'Invoicing', what: 'I complete the card (quantity, vendor, cost, sell price, delivery) and check the supplier’s invoice against the quote.', guard: 'The Missing info label blocks invoicing. Price differences go to the vendor, with accounts.', who: 'Accounts sends the invoice' },
  { id: 'payable', short: 'Payment', name: 'Payment follow-up', what: 'Accounts manages payments. I email clients to clear what is still owed.', guard: 'Open payments are followed up until they are cleared.', who: 'Accounts and I follow up' },
];

const rushCopy = {
  hold: { what: 'Same steps, plus a call to confirm the event date. The rush charge is shown separately in the quote.', guard: 'The exact date is known, so I know how many days the vendor has.' },
  processing: { what: 'After approval I reconfirm supplier timing, coordinate design feedback and approvals when needed, and plan local same-day delivery if courier transit would miss the deadline.', guard: 'Delivery is chosen by the deadline: courier or local same-day.' },
  delivery: { what: 'Once the vendor confirms it is complete, I email the pickup details or the same-day delivery time.', guard: 'Same rule: I tell the client only when the job is complete.' },
};



const commonIssues = [
  'Client changes the order', 'A vendor makes an error', 'Deadline at risk',
  'A vendor raises the price', 'An item is unavailable', 'An invoice does not match',
];

const cardLabels = [
  ['missing', 'Missing info', /hold invoicing/i],
  ['rush', 'Rush/Urgent', /prioritize a tight deadline/i],
  ['shipping', 'Shipping', /delivery to the customer/i],
  ['pickup', 'Pick Up details sent', /pickup instructions have reached the client/i],
  ['design', 'Design', /coordinating design work/i],
  ['invoiced', 'Invoiced', /client invoice has been sent/i],
];

const footnote = 'Illustrative example. The last stage is the Accounts Payable column on my board.';

function stageButton(work, index) {
  return work.locator(`[data-workflow-stage="${stageCopy[index].id}"]`);
}

async function expectStage(work, index, rush = false) {
  const stage = stageCopy[index];
  const copy = { ...stage, ...(rush ? rushCopy[stage.id] : {}) };
  await expect(stageButton(work, index)).toHaveAttribute('aria-current', 'step');
  await expect(work.locator('[data-workflow-stage][aria-current="step"]')).toHaveCount(1);
  await expect(work.locator('[data-workflow-stage][data-completed="true"]')).toHaveCount(index);
  const detail = work.locator('[data-workflow-detail]');
  await expect(detail).toBeVisible();
  await expect(detail).toContainText(`Stage ${index + 1} of 7`);
  await expect(detail.locator('[data-workflow-title]')).toHaveText(stage.name);
  for (const kind of ['what', 'guard']) {
    const description = detail.locator(`[data-workflow-${kind}]`);
    await expect(description).toBeVisible();
    await expect(description).toHaveText(copy[kind]);
  }
  await expect(detail.locator('[data-workflow-details-toggle]')).toHaveCount(0);
  await expect(detail.getByRole('button', { name: /Read more|Show less/i })).toHaveCount(0);
  const guardLeads = await detail.evaluate(element => {
    const guard = element.querySelector('[data-workflow-guard]').getBoundingClientRect();
    const what = element.querySelector('[data-workflow-what]').getBoundingClientRect();
    return guard.top < what.top || (guard.top === what.top && guard.left < what.left);
  });
  expect(guardLeads).toBe(true);
  await expect(detail.locator('[data-workflow-who]')).toContainText(stage.who);
  await expect(work.locator('[data-workflow-progress]')).toHaveJSProperty('value', index + 1);
  await expect(work.locator('[data-workflow-progress]')).toHaveJSProperty('max', 7);
  await expect(work.locator('[data-workflow-field], [data-workflow-label], [data-workflow-card-details]')).toHaveCount(0);
  const rushTag = detail.locator('[data-workflow-rush-tag]');
  if (rush) await expect(rushTag).toBeVisible();
  else await expect(rushTag).toBeHidden();
}

async function expectNoOverflow(page, work) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await work.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
}

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`Home workflow at ${viewport.width}px`, () => {
    test.use({ viewport, hasTouch: viewport.width === 390, isMobile: viewport.width === 390 });

    test('stages, rush mode, simplified workflow and disclosures work on Home', async ({ page, baseURL }) => {
      const activate = locator => viewport.width === 390 ? locator.tap() : locator.click();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(baseURL);
      const navigation = page.locator('header #panel-nav');
      await expect(navigation.getByRole('button')).toHaveText(['Home', 'Journey', 'Projects', 'Contact']);
      await expect(navigation.getByRole('button', { name: 'Home', exact: true })).toHaveAttribute('aria-pressed', 'true');
      for (const link of await navigation.getByRole('button').all()) await expect(link).toBeInViewport();
      await expect(navigation.getByRole('button', { name: 'Work Process', exact: true })).toHaveCount(0);
      const profile = page.locator('#about-card');
      const work = profile.locator('[data-home-workflow]');
      await expect(work.getByRole('heading', { name: 'Work Process', exact: true })).toBeVisible();
      await expect(work.locator('[data-workflow-stage]')).toHaveCount(7);
      await expect(work.locator('[data-workflow-field], [data-workflow-label], [data-workflow-card-details]')).toHaveCount(0);
      await expect(work.getByText(footnote, { exact: true })).toBeVisible();
      await expect(work.getByText('Tracked in Trello', { exact: true })).toBeVisible();
      const trackTop = await stageButton(work, 0).evaluate(el => el.getBoundingClientRect().top);
      const playControl = work.locator('[data-workflow-action="play"]');
      await expect(playControl).toBeVisible();
      expect(await playControl.evaluate(el => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(trackTop);
      const mode = name => work.locator(`[data-workflow-mode="${name}"]`);
      await expect(mode('regular')).toHaveAttribute('aria-pressed', 'true');
      const movingCard = work.locator('[data-workflow-job-card]');
      if (viewport.width === 390) await expect(movingCard).toBeHidden();
      else await expect(movingCard).toBeVisible();
      for (let index = 0; index < stageCopy.length; index++) {
        const stage = stageButton(work, index);
        await expect(stage).toHaveJSProperty('tagName', 'BUTTON');
        await expect(stage).toContainText(stageCopy[index].short);
        await expect(stage).toHaveAttribute('title', stageCopy[index].name);
        const size = await stage.boundingBox();
        expect(size.width).toBeGreaterThanOrEqual(44);
        expect(size.height).toBeGreaterThanOrEqual(44);
      }
      await expectStage(work, 0);
      for (let index = 0; index < stageCopy.length; index++) {
        await activate(stageButton(work, index));
        await expectStage(work, index);
      }
      await expect(work.locator('[data-workflow-detail]')).toHaveAttribute('aria-live', 'polite');

      await activate(mode('rush'));
      await expect(mode('rush')).toHaveAttribute('aria-pressed', 'true');
      await expect(mode('regular')).toHaveAttribute('aria-pressed', 'false');
      for (let index = 0; index < stageCopy.length; index++) {
        await activate(stageButton(work, index));
        await expectStage(work, index, true);
      }
      await activate(stageButton(work, 4));
      await expectStage(work, 4, true);
      await activate(mode('regular'));
      await expectStage(work, 4);
      await expectStage(work, 4);
      if (viewport.width !== 390) {
        await stageButton(work, 0).focus();
        await page.keyboard.press('ArrowRight');
        await expectStage(work, 1);
        await expect(stageButton(work, 1)).toBeFocused();
        await page.keyboard.press('ArrowLeft');
        await expectStage(work, 0);
        await expect(stageButton(work, 0)).toBeFocused();
      }
      await activate(stageButton(work, 0));
      await expectStage(work, 0);

      const projectValues = profile.locator('[data-evidence=value], [data-evidence=conference]');
      await expect(projectValues.locator('strong')).toHaveText(['$2,000–$12,000', '$55,000']);
      const sideBySide = await projectValues.evaluateAll(([typical, conference]) => {
        const a = typical.getBoundingClientRect();
        const b = conference.getBoundingClientRect();
        return Math.abs(a.top - b.top) < 1 && b.left >= a.right;
      });
      expect(sideBySide).toBe(true);
      const issuesOuter = profile.locator('[data-workflow-disclosure="issues"]');
      const toolsOuter = profile.locator('[data-workflow-disclosure="templates"]');
      const issues = issuesOuter.locator('details[data-work-issue]');
      const templates = toolsOuter.locator('[data-work-template]');
      await expect(issuesOuter.locator(':scope > summary')).toHaveText('When things go wrong');
      await expect(toolsOuter.locator(':scope > summary')).toHaveText('Templates and tools I use');
      for (const disclosure of [issuesOuter, toolsOuter]) {
        await expect(disclosure).toHaveJSProperty('open', true);
      }
      await expect(issues.first()).toBeVisible();
      await expect(templates.first()).toBeVisible();
      await expect(toolsOuter.locator('details[data-work-template][open]')).toHaveCount(0);
      await expect(issues.locator('summary')).toHaveText(commonIssues);
      await expect(issuesOuter.locator('details[data-work-issue][open]')).toHaveCount(0);
      for (const issue of await issues.all()) {
        await activate(issue.locator('summary'));
        await expect(issue).toHaveJSProperty('open', true);
        await expect(issue.locator(':scope > :not(summary)').first()).toBeVisible();
      }
      await expect(issuesOuter.locator('details[data-work-issue][open]')).toHaveCount(commonIssues.length);
      await activate(issues.first().locator('summary'));
      await expect(issues.first()).toHaveJSProperty('open', false);
      await expect(issues.last()).toHaveJSProperty('open', true);
      await activate(issuesOuter.locator(':scope > summary'));
      await expect(issues.first()).toBeHidden();
      await activate(issuesOuter.locator(':scope > summary'));
      for (const issue of await issues.all()) {
        if (await issue.evaluate(element => element.open)) await activate(issue.locator('summary'));
      }
      await expect(issuesOuter.locator('details[data-work-issue][open]')).toHaveCount(0);

      expect(await templates.evaluateAll(cards => cards.map(card => card.dataset.workTemplate)))
        .toEqual(['trello', 'excel', 'wave', 'quote', 'artwork', 'email']);
      for (const title of ['Trello', 'Excel delivery log', 'Wave', 'Quote template', 'Artwork setup guide', 'Email templates']) {
        await expect(toolsOuter.getByText(title, { exact: true })).toBeVisible();
      }
      for (const template of await templates.all()) {
        await activate(template.locator('summary'));
        await expect(template.locator('.work-template-preview')).toBeVisible();
        await activate(template.locator('summary'));
        await expect(template.locator('.work-template-preview')).toBeHidden();
      }
      await activate(toolsOuter.locator(':scope > summary'));
      await expect(templates.first()).toBeHidden();
      await activate(toolsOuter.locator(':scope > summary'));
      await expect(templates.first()).toBeVisible();
      await expectNoOverflow(page, work);

      // Home contains the workflow and disclosures directly, without a secondary profile or story view.
      await expect(page.locator('[data-profile-tab], #profile-view-1, #story-journey, #about-personal')).toHaveCount(0);
      for (const name of ['Profile', 'How I got here']) {
        await expect(page.getByRole('button', { name, exact: true })).toHaveCount(0);
        await expect(page.getByRole('tab', { name, exact: true })).toHaveCount(0);
      }
      await expect(profile.locator('#profile-currently-building, .workflow-reference, .professional-coordination-evidence')).toHaveCount(0);
      await expect(profile.locator('[data-current-experience]')).toBeVisible();
      await expect(page.getByRole('link', { name: 'Download my résumé' })).toBeVisible();
      await expectNoOverflow(page, profile);

      await activate(page.locator('#reading-toggle'));
      const reading = profile.locator('ol[data-workflow-reading]');
      await expect(reading).toBeVisible();
      await expect(profile.locator('.home-workflow-reading').getByRole('heading', { name: 'Work Process', exact: true })).toBeVisible();
      await expect(profile.locator('.home-workflow-reading .workflow-footnote')).toHaveText(footnote);
      await expect(profile.locator('.home-workflow-reading .workflow-footnote')).toBeVisible();
      await expect(reading.locator(':scope > li')).toHaveCount(7);
      for (const [index, stage] of stageCopy.entries()) {
        const item = reading.locator(':scope > li').nth(index);
        for (const text of [stage.name, stage.what, stage.guard]) await expect(item).toContainText(text);
      }
      await expect(profile.locator('[data-workflow-stage]')).toHaveCount(0);
      await expect(profile.locator('[data-workflow-disclosure]')).toHaveCount(2);
      await expect(profile.locator('[data-workflow-disclosure][open]')).toHaveCount(2);
      await expect(profile.locator('[data-work-issue][open], [data-work-template][open]')).toHaveCount(0);
      await expect(page.locator('[data-profile-tab], #profile-view-1, #story-journey, #about-personal')).toHaveCount(0);
      await activate(page.locator('#reading-toggle'));
      await expect(work).toBeVisible();
      await activate(navigation.getByRole('button', { name: 'Journey', exact: true }));
      await expect(page.locator('#company-name')).toHaveText('Identify BDA');
    });
  });
}

test('the detailed coordination reference stays in source data when the story panel is removed', () => {
  expect(workflow.currentlyBuilding).toEqual(['Advanced Excel', 'Process mapping', 'Power BI']);
  const reference = workflow.reference;
  expect(reference.heading).toBe('Coordination reference');
  expect(reference.quoteDetails).toMatch(/quantity, size, item specifications, deadline and actual event date/i);
  expect(reference.routes.map(route => route.label)).toEqual(['Regular order', 'Rush order', 'Custom order']);
  const route = id => reference.routes.find(item => item.id === id).steps.join(' ');
  expect(route('regular')).toMatch(/pickup and delivery options with prices/i);
  expect(route('rush')).toMatch(/local same-day delivery.*courier transit/i);
  expect(route('custom')).toMatch(/markup, delivery details and estimated finish time/i);
  expect(route('custom')).toMatch(/rush production and local delivery.*rush custom orders/i);
  expect(reference.quoteNote).toMatch(/estimate for design work/i);
  expect(reference.cardFields).toEqual([
    'Quantity', 'Size', 'Vendor name', 'Item model', 'Deadline', 'Cost', 'Sell price',
    'Delivery charge (if applicable)', 'Delivery by / partner',
  ]);
  expect(reference.cardLabels).toHaveLength(cardLabels.length);
  for (const [key, label, meaning] of cardLabels) {
    const labelData = reference.cardLabels.find(item => item.id === key);
    expect(labelData.name).toBe(label);
    expect(labelData.description).toMatch(meaning);
  }
  expect(reference.invoiceHeading).toBe('Invoicing can happen at any stage');
  expect(reference.invoiceRule).toMatch(/Accounts can invoice when quantity, sell price and applicable delivery charges are complete.*Missing info label is cleared/i);
  expect(reference.checks).toEqual(['Confirm the event deadline', 'Verify vendor commitment', 'Choose a delivery method that meets the deadline']);
  expect(reference.stages).toHaveLength(7);
  const previousDetails = [
    [/missing quantities, sizes and specifications/i, /call the client.*event date/i, /compare vendor quotes.*markup/i, /pickup and delivery pricing/i, /rush charges separately.*design costs/i],
    [/negotiate with vendors again/i, /local same-day delivery.*courier/i, /overseas vendors.*lower-cost/i, /brief the designer.*revisions.*client approves/i],
    [/select the vendor/i, /commitment.*timeline/i, /send the job for execution/i, /move the Trello card to Production/i],
    [/email or phone.*internal portal/i, /partly completed.*touch-ups/i, /update the Trello card/i],
    [/email the client.*ready/i, /pickup details.*local delivery time.*courier tracking numbers/i],
    [/quantity, sell price and delivery charge/i, /accounts can issue a client invoice at any stage/i, /Missing info label is cleared/i, /check supplier invoices.*agreed prices.*report discrepancies.*accounts team/i],
    [/accounts manages payments and accounting/i, /follow-up emails to clients.*outstanding payments/i],
  ];
  for (const [index, checks] of previousDetails.entries()) {
    const stage = reference.stages[index];
    const text = [...stage.action, ...stage.watch, stage.handoff].join(' ');
    for (const check of checks) expect(text).toMatch(check);
  }
});

test('old Work Process links open Home with the infographic', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const suffix of ['?panel=work', '?panel=work-process', '?tab=work', '#work', '#work-process', '#how-i-work']) {
    await page.goto('about:blank');
    await page.goto(new URL(suffix, baseURL).href);
    await expect(page.locator('#panel-nav [data-panel="profile"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#how-i-work')).toHaveCount(0);
    await expect(page.locator('#about-card [data-home-workflow]')).toBeVisible();
  }
});

test('reduced motion leaves the initial stage unchanged when the workflow is visible', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.install();
  await page.goto(baseURL);
  const work = page.locator('#about-card [data-home-workflow]');
  await work.scrollIntoViewIfNeeded();
  await expectStage(work, 0);
  await page.clock.runFor(5_000);
  await expectStage(work, 0);
  await expect(work.locator('[data-workflow-action="play"]')).toContainText('Play');
});

test('autoplay waits for the infographic to appear, pauses on manual interaction and can replay once', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 320 });
  await page.clock.install();
  await page.goto(baseURL);
  const work = page.locator('#about-card [data-home-workflow]');
  // Keep the infographic below the fold until we intentionally scroll.
  await expect(work).not.toBeInViewport();
  await expectStage(work, 0);
  await page.clock.runFor(5_000);
  await expectStage(work, 0);

  await page.setViewportSize({ width: 390, height: 844 });
  await work.scrollIntoViewIfNeeded();
  await expect(work).toBeInViewport();
  await expect(work.locator('[data-workflow-action="play"]')).toContainText('Pause');
  await expect(work.locator('[data-workflow-detail]')).toHaveAttribute('aria-live', 'off');
  await page.clock.runFor(4_550);
  await expectStage(work, 1);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.runFor(5_000);
  await expectStage(work, 1);
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await stageButton(work, 3).click();
  await expectStage(work, 3);
  await expect(work.locator('[data-workflow-detail]')).toHaveAttribute('aria-live', 'polite');
  await page.clock.runFor(5_000);
  await expectStage(work, 3);

  // Explicit playback is allowed to advance the current stage, then stops at Payment.
  await work.locator('[data-workflow-action="play"]').click();
  await expect(work.locator('[data-workflow-action="play"]')).toContainText('Pause');
  await page.clock.runFor(4_550 * 3);
  await expectStage(work, 6);
  await expect(work.locator('[data-workflow-action="play"]')).toContainText('Replay');
  await page.clock.runFor(5_000);
  await expectStage(work, 6);
  await work.locator('[data-workflow-action="play"]').click();
  await expectStage(work, 0);
});
