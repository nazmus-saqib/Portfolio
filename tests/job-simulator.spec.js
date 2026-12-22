import { test, expect } from '@playwright/test';

const scenarios = [
  { supplier: 'a', next: 'Request approvals', kind: 'ready', outcome: 'On track for Day 1' },
  { supplier: 'b', next: 'Request approvals', kind: 'watch', outcome: 'On track, with stock to confirm' },
  { supplier: 'c', next: 'Request approvals & arrange local pickup', kind: 'watch', outcome: 'On track for event day with local pickup' },
  { supplier: 'c', next: 'Use supplier courier', kind: 'late', outcome: 'Courier delivery misses the event' },
  { supplier: 'a', next: 'Try to release now', kind: 'hold', outcome: 'Approvals needed' },
];

const quoteCosts = {
  a: { unit: '$5.50', products: '$2,750', delivery: 'Included', total: '$2,750' },
  b: { unit: '$4.50', products: '$2,250', delivery: 'Included', total: '$2,250' },
  c: { unit: '$3.50', products: '$1,750', delivery: '$200', total: '$1,950' },
};

async function expectTrackerCosts(dialog, supplier) {
  const tracker = dialog.locator('.job-sim-tracker dl');
  const costs = quoteCosts[supplier];
  const localPickup = supplier === 'c';
  const field = label => tracker.locator('dt', { hasText: new RegExp(`^${label}$`) }).locator('..').locator('dd');
  await expect(field('Products')).toHaveText(`${costs.products} CAD`);
  await expect(field(localPickup ? 'Local pickup & delivery' : 'Delivery')).toHaveText(localPickup ? '$200 CAD' : 'Included');
  await expect(field(localPickup ? 'Estimated total with local pickup' : 'Estimated delivered total')).toHaveText(`${costs.total} CAD`);
}

async function expectStep(dialog, number) {
  await expect(dialog.locator('[data-job-step]')).toHaveAttribute('data-job-step', String(number));
  await expect(dialog.locator('[data-job-step]')).toContainText(new RegExp(`\\b${number} of 4\\b`));
  await expect(dialog.locator('[aria-current="step"]')).toHaveCount(1);
  await expect(dialog.getByRole('heading', { level: 3 })).toBeFocused();
}

async function completeJob(dialog, { supplier, next, kind, outcome }, touch = false) {
  const activate = button => touch ? button.tap() : button.click();
  await expectStep(dialog, 1);
  await expect(dialog.locator('.job-sim-request')).toContainText('We need 500 branded promotional items for our event in 3 days. Will it be possible? Please quote and could you please deliver to our event location?');
  await expect(dialog.locator('.job-sim-scenario')).toContainText('simulated');
  await activate(dialog.getByRole('button', { name: 'Compare suppliers', exact: true }));
  await expectStep(dialog, 2);
  const radios = dialog.locator('input[name="job-supplier"]');
  await expect(radios).toHaveCount(3);
  await expect(dialog.getByRole('radio', { name: /Supplier A/ })).not.toBeChecked();
  await expect(dialog.getByRole('radio', { name: /Supplier B/ })).not.toBeChecked();
  await expect(dialog.getByRole('radio', { name: /Supplier C/ })).not.toBeChecked();
  for (const [id, costs] of Object.entries(quoteCosts)) {
    const price = dialog.locator(`#job-supplier-${id}-price`);
    const breakdown = dialog.locator(`#job-supplier-${id}-costs`);
    await expect(price.locator('small').first()).toHaveText('Total delivered cost');
    await expect(price).toContainText(costs.total);
    await expect(price.locator('small').last()).toHaveText(`${costs.unit} per item`);
    const rows = breakdown.locator('.job-sim-cost-line');
    await expect(rows.locator(':scope > span')).toHaveText(['Products', id === 'c' ? 'Local pickup & delivery' : 'Delivery']);
    await expect(rows.locator(':scope > strong')).toHaveText([costs.products, costs.delivery]);
    expect(await breakdown.evaluate(node => node.scrollWidth <= node.clientWidth + 1)).toBe(true);
  }
  await expect(dialog.locator('#job-supplier-c-lead')).toHaveText('3-day delivery');
  await expect(dialog.locator('#job-supplier-c-note')).toContainText('Courier delivery would arrive after the event');
  const recommendation = dialog.getByRole('button', { name: 'Recommend supplier', exact: true });
  await expect(recommendation).toBeDisabled();
  const selected = dialog.locator(`input[name="job-supplier"][value="${supplier}"]`);
  await selected.check();
  await expect(recommendation).toBeEnabled();
  await activate(recommendation);
  await expectStep(dialog, 3);
  await expect(dialog.locator('.job-sim-step')).toContainText(/select the vendor based on cost, timing and delivery risk/i);
  await expect(dialog.locator('.job-sim-step')).toContainText(/client’s quote and artwork approvals/i);
  await expectTrackerCosts(dialog, supplier);
  if (supplier === 'b') {
    await activate(dialog.getByRole('button', { name: 'Compare again', exact: true }));
    await expectStep(dialog, 2);
    await expect(selected).toBeChecked();
    await activate(recommendation);
    await expectStep(dialog, 3);
    await expectTrackerCosts(dialog, supplier);
  }
  await activate(dialog.getByRole('button', { name: next, exact: true }));
  await expectStep(dialog, 4);
  const result = dialog.locator('[data-job-outcome]');
  await expect(result).toHaveAttribute('data-job-outcome', kind);
  await expect(result).toContainText('Simulated result');
  await expect(result).toContainText(outcome);
  if (supplier === 'c') await expect(result).toContainText(/local pickup.*delivery partner/i);
  await expectTrackerCosts(dialog, supplier);
  if (supplier === 'c' && kind === 'late') {
    await expect(result).toContainText('The local pickup alternative has an estimated total of $1,950 CAD.');
    await expect(result).toContainText('Courier charges would need a separate quote.');
  }
  await expect(dialog.getByRole('heading', { name: outcome, exact: true })).toBeVisible();
}

for (const width of [1440, 320]) {
  test.describe(`Run a job at ${width}px`, () => {
    test.use({ viewport: { width, height: 780 }, hasTouch: width === 320, isMobile: width === 320 });

    test('the job simulation branches, resets and hands off to the real case study', async ({ page, baseURL }) => {
      const site = new URL(baseURL);
      site.searchParams.set('ref', 'simulator-test');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(site.href);
      await page.locator('#panel-nav [data-panel="projects"]').click();
      await page.locator('button[data-filter="technical-support"]').click();
      const launcher = page.locator('.header-actions #job-simulator-open');
      await expect(launcher).toHaveAccessibleName('Run a job: 60 seconds');
      if (width === 320) {
        await expect(launcher).toHaveText('Run a job', { useInnerText: true });
        await expect(launcher.locator('.job-launch-duration')).toBeHidden();
      } else {
        await expect(launcher).toHaveText('Run a job: 60 seconds', { useInnerText: true });
        await expect(launcher.locator('.job-launch-duration')).toBeVisible();
      }
      await expect(launcher).toBeInViewport();
      const resume = page.locator('.header-actions .resume-link');
      await expect(resume).toBeInViewport();
      const preservedUrl = page.url();
      if (width === 320) await launcher.tap();
      else await launcher.press('Enter');

      const dialog = page.getByRole('dialog', { name: 'Run a job', exact: true });
      await expect(dialog).toHaveAttribute('id', 'job-simulator-dialog');
      await expect(dialog).toBeVisible();
      await expect(page).toHaveURL(preservedUrl);
      const close = dialog.getByRole('button', { name: 'Close job simulator', exact: true });
      for (const scenario of scenarios) {
        await completeJob(dialog, scenario, width === 320);
        expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth + 1)).toBe(true);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        await dialog.getByRole('button', { name: 'Run again', exact: true }).click();
        await expectStep(dialog, 1);
      }

      if (width === 320) await close.tap();
      else await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
      await expect(launcher).toBeFocused();
      await expect(page).toHaveURL(preservedUrl);
      await expect(page.locator('#panel-nav [data-panel="projects"]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('button[data-filter="technical-support"]')).toHaveAttribute('aria-pressed', 'true');

      await launcher.click();
      await completeJob(dialog, scenarios[0], width === 320);
      await dialog.getByRole('button', { name: 'Read the RIS 2025 case', exact: true }).click();
      await expect(dialog).not.toBeVisible();
      await expect(page.getByRole('dialog', {
        name: 'Coordinating Human Appeal Canada’s Marketing and Promotional Materials', exact: true,
      })).toBeVisible();
      const destination = new URL(page.url());
      expect(destination.searchParams.get('project')).toBe('human-appeal-ris25-promotion');
      expect(destination.searchParams.get('ref')).toBe('simulator-test');
    });
  });
}
