import { test, expect } from '@playwright/test';

const stages = [
  ['hold', 'Hold / Quoted'],
  ['processing', 'Order Processing'],
  ['production', 'Production'],
  ['finishing', 'Finishing'],
  ['delivery', 'Ready for delivery/Pick up'],
  ['invoicing', 'Invoicing'],
  ['payable', 'Accounts Payable'],
];

const stageDetails = {
  hold: [/missing quantities, sizes and specifications/i, /call the client.*event date/i, /compare vendor quotes.*markup/i, /pickup and delivery pricing/i, /rush charges separately.*design costs/i],
  processing: [/negotiate with vendors again/i, /local same-day delivery.*courier/i, /overseas vendors.*lower-cost/i, /brief the designer.*revisions.*client approves/i],
  production: [/select the vendor/i, /commitment.*timeline/i, /send the job for execution/i, /move the Trello card to Production/i],
  finishing: [/email or phone.*internal portal/i, /partly completed.*touch-ups/i, /update the Trello card/i],
  delivery: [/email the client.*ready/i, /pickup details.*local delivery time.*courier tracking numbers/i],
  invoicing: [/quantity, sell price and delivery charge/i, /accounts can issue a client invoice at any stage/i, /Missing info label is cleared/i, /check supplier invoices.*agreed prices.*report discrepancies.*accounts team/i],
  payable: [/accounts manages payments and accounting/i, /follow-up emails to clients.*outstanding payments/i],
};

const cardLabels = [
  ['missing', 'Missing info', /hold invoicing/i],
  ['rush', 'Rush/Urgent', /prioritize a tight deadline/i],
  ['shipping', 'Shipping', /delivery to the customer/i],
  ['pickup', 'Pick Up details sent', /pickup instructions have reached the client/i],
  ['design', 'Design', /coordinating design work/i],
  ['invoiced', 'Invoiced', /client invoice has been sent/i],
];

const commonIssues = [
  'Client changes the order',
  'A vendor makes an error',
  'Deadline at risk',
  'A vendor raises the price',
  'An item is unavailable',
  'An invoice does not match',
];

for (const width of [1440, 320]) {
  test.describe(`Work Process at ${width}px`, () => {
    test.use({ viewport: { width, height: 780 }, hasTouch: width === 320, isMobile: width === 320 });

    test('global navigation opens the workflow, interactive stages, issues and tools', async ({ page, baseURL }) => {
      const activate = locator => width === 320 ? locator.tap() : locator.click();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(baseURL);

      const navigation = page.locator('header #panel-nav');
      await expect(navigation.getByRole('button')).toHaveText(['Home', 'Work Process', 'Journey', 'Projects', 'Contact']);
      await expect(navigation.getByRole('button', { name: 'Home', exact: true })).toHaveAttribute('aria-pressed', 'true');
      for (const link of await navigation.getByRole('button').all()) {
        await expect(link).toBeInViewport();
      }

      const workLink = navigation.getByRole('button', { name: 'Work Process', exact: true });
      await activate(workLink);
      await expect(workLink).toHaveAttribute('aria-pressed', 'true');
      await expect(navigation.locator('[aria-pressed="true"]')).toHaveCount(1);
      const work = page.locator('#how-i-work');
      await expect(work.getByRole('heading', { name: 'Work Process', exact: true, level: 1 })).toBeVisible();
      await expect(page.locator('#world-pane')).toBeHidden();
      await expect(page.locator('#mobile-world-toggle')).toBeHidden();
      expect(await page.locator('#scene-layout').evaluate(layout => {
        const panel = layout.querySelector('.sidebar');
        return panel.getBoundingClientRect().width >= layout.getBoundingClientRect().width - 1;
      })).toBe(true);

      const stageTabs = work.getByRole('tablist', { name: 'Stages', exact: true });
      const stagePanels = work.locator('[data-work-stage-panel]');
      const sampleCard = work.locator('[data-work-sample-card]');
      const nextStage = work.locator('[data-work-next]');
      await expect(sampleCard).toHaveCount(1);
      await expect(sampleCard).toHaveAttribute('data-current-stage', 'hold');
      await expect(stageTabs.getByRole('tab')).toHaveCount(stages.length);
      await expect(stagePanels).toHaveCount(stages.length);
      await expect(stageTabs.getByRole('tab').first()).toHaveAttribute('aria-selected', 'true');
      for (const [index, [key, name]] of stages.entries()) {
        const tab = stageTabs.locator(`[data-work-stage="${key}"]`);
        await expect(tab).toHaveAccessibleName(name);
        await expect(tab).toHaveAttribute('aria-controls', `work-stage-panel-${key}`);
        if (width === 320) await activate(tab);
        else if (index === 0) await tab.focus();
        else await page.keyboard.press('ArrowDown');
        await expect(tab).toHaveAttribute('aria-selected', 'true');
        if (width !== 320) await expect(tab).toBeFocused();
        await expect(stageTabs.locator('[aria-selected="true"]')).toHaveCount(1);
        await expect(sampleCard).toHaveAttribute('data-current-stage', key);
        await expect(tab.locator('[data-work-sample-card]')).toHaveCount(1);
        const currentPanel = work.locator(`#work-stage-panel-${key}`);
        await expect(currentPanel).toBeVisible();
        await expect(work.locator('[data-work-stage-panel]:visible')).toHaveCount(1);
        for (const heading of ['What I do', 'What I watch', 'Next handoff']) {
          await expect(currentPanel.getByRole('heading', { name: heading, exact: true })).toBeVisible();
        }
        for (const detail of stageDetails[key]) {
          await expect(currentPanel).toContainText(detail);
        }
      }
      if (width !== 320) {
        await page.keyboard.press('Home');
        await expect(stageTabs.getByRole('tab').first()).toBeFocused();
        await expect(stagePanels.first()).toBeVisible();
        await page.keyboard.press('ArrowRight');
        await expect(stageTabs.getByRole('tab').nth(1)).toBeFocused();
        await page.keyboard.press('ArrowLeft');
        await expect(stageTabs.getByRole('tab').first()).toBeFocused();
        await page.keyboard.press('End');
        await expect(stageTabs.getByRole('tab').last()).toBeFocused();
        await expect(stagePanels.last()).toBeVisible();
      }

      // Clicking the sample-card control moves through the seven lists in order.
      await activate(stageTabs.locator('[data-work-stage="hold"]'));
      for (const [key] of stages.slice(1)) {
        await activate(nextStage);
        await expect(sampleCard).toHaveAttribute('data-current-stage', key);
        await expect(stageTabs.locator(`[data-work-stage="${key}"]`)).toHaveAttribute('aria-selected', 'true');
        await expect(work.locator(`#work-stage-panel-${key}`)).toBeVisible();
      }
      await expect(nextStage).toHaveText(/restart workflow/i);
      await activate(nextStage);
      await expect(sampleCard).toHaveAttribute('data-current-stage', 'hold');

      const quoteRoutes = work.locator('.how-work-quote-routing');
      await expect(quoteRoutes.getByRole('heading', { name: 'How I handle a quote request', exact: true })).toBeVisible();
      await expect(quoteRoutes.locator('.how-work-route-start')).toContainText(/quantity, size, item specifications, deadline and actual event date/i);
      await expect(quoteRoutes.locator('[data-work-route] h3')).toHaveText(['Regular order', 'Rush order', 'Custom order']);
      await expect(quoteRoutes.locator('[data-work-route="regular"]')).toContainText(/pickup and delivery options with prices/i);
      await expect(quoteRoutes.locator('[data-work-route="rush"]')).toContainText(/local same-day delivery.*courier transit/i);
      await expect(quoteRoutes.locator('[data-work-route="custom"]')).toContainText(/markup, delivery details and estimated finish time/i);
      await expect(quoteRoutes.locator('[data-work-route="custom"]')).toContainText(/rush production and local delivery.*rush custom orders/i);
      await expect(quoteRoutes).toContainText(/estimate for design work/i);

      const risk = work.locator('.how-work-risk');
      await expect(risk.getByRole('heading', { name: 'Risk controls in Trello', exact: true })).toBeVisible();
      await expect(risk.getByRole('list', { name: 'Trello card fields', exact: true }).getByRole('listitem')).toHaveText([
        'Quantity', 'Size', 'Vendor name', 'Item model', 'Deadline', 'Cost', 'Sell price',
        'Delivery charge (if applicable)', 'Delivery by / partner',
      ]);
      await expect(risk.locator('[data-work-label]')).toHaveCount(cardLabels.length);
      for (const [key, label, meaning] of cardLabels) {
        const labelCard = risk.locator(`[data-work-label="${key}"]`);
        await expect(labelCard.getByRole('heading', { name: label, exact: true })).toBeVisible();
        await expect(labelCard).toContainText(meaning);
      }
      await expect(work.locator('.how-work-board .how-work-invoice-rule')).toContainText(/Invoicing can happen at any stage.*Accounts can invoice when quantity, sell price and applicable delivery charges are complete.*Missing info label is cleared/i);
      await expect(work.locator('.how-work-board-checks')).toContainText(/Confirm the event deadline.*Verify vendor commitment.*Choose a delivery method that meets the deadline/i);

      const issues = work.locator('details[data-work-issue]');
      await expect(issues.locator('summary')).toHaveText(commonIssues);
      await expect(work.locator('details[data-work-issue][open]')).toHaveCount(1);
      await expect(issues.filter({ hasText: 'Deadline at risk' })).toHaveJSProperty('open', true);
      await activate(issues.filter({ hasText: 'Deadline at risk' }).locator('summary'));
      for (const issue of await issues.all()) {
        await activate(issue.locator('summary'));
        await expect(issue).toHaveJSProperty('open', true);
        await expect(issue.locator(':scope > :not(summary)').first()).toBeVisible();
      }
      await expect(work.locator('details[data-work-issue][open]')).toHaveCount(commonIssues.length);
      await activate(issues.first().locator('summary'));
      await expect(issues.first()).toHaveJSProperty('open', false);
      await expect(issues.last()).toHaveJSProperty('open', true);

      await expect(work.getByRole('heading', { name: 'Tools and templates', exact: true })).toBeVisible();
      const templates = work.locator('[data-work-template]');
      expect(await templates.evaluateAll(cards => cards.map(card => card.dataset.workTemplate)))
        .toEqual(['trello', 'excel', 'wave', 'quote', 'artwork', 'email']);
      for (const text of ['Trello', 'Excel delivery log', 'Wave', 'Quote template', 'Artwork setup guide', 'Email templates']) {
        await expect(work.locator('#work-tools-title').locator('..').getByText(text, { exact: true })).toBeVisible();
      }
      for (const template of await templates.all()) {
        await activate(template.locator('summary'));
        await expect(template.locator('.work-template-preview')).toBeVisible();
        await activate(template.locator('summary'));
        await expect(template.locator('.work-template-preview')).toBeHidden();
      }
      await expect(work).toContainText(/illustrative/i);
      await expect(work.locator('.how-work-learning')).toContainText('Currently building');
      await expect(work.locator('.how-work-learning li')).toHaveText(['Advanced Excel', 'Process mapping', 'Power BI']);
      await expect(work).not.toContainText('Practice projects use fictional data.');
      await expect(work.locator('.how-work-learning + .how-work-tools')).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await work.evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);

      await activate(navigation.getByRole('button', { name: 'Home', exact: true }));
      await expect(page.getByRole('tab', { name: 'Profile', exact: true })).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('#profile-view-0 #about-card')).toBeVisible();
      await activate(navigation.getByRole('button', { name: 'Journey', exact: true }));
      await expect(page.locator('#company-name')).toHaveText('Identify BDA');
    });
  });
}
