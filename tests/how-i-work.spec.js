import { test, expect } from '@playwright/test';

const stages = [
  ['hold', 'Hold / Quoted'],
  ['processing', 'Processing'],
  ['production', 'Production'],
  ['finishing', 'Finishing'],
  ['delivery', 'Ready for delivery'],
  ['invoicing', 'Invoicing'],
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
        const currentPanel = work.locator(`#work-stage-panel-${key}`);
        await expect(currentPanel).toBeVisible();
        await expect(work.locator('[data-work-stage-panel]:visible')).toHaveCount(1);
        for (const heading of ['What I do', 'What I watch', 'Who decides']) {
          await expect(currentPanel.getByRole('heading', { name: heading, exact: true })).toBeVisible();
        }
      }
      if (width !== 320) {
        await page.keyboard.press('Home');
        await expect(stageTabs.getByRole('tab').first()).toBeFocused();
        await expect(stagePanels.first()).toBeVisible();
        await page.keyboard.press('End');
        await expect(stageTabs.getByRole('tab').last()).toBeFocused();
        await expect(stagePanels.last()).toBeVisible();
      }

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
