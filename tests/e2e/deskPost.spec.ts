import { expect, test } from '@playwright/test';
import { CASE_13 } from '../../case/case13';
import { caseHash } from '../../src/engine/caseLink';
import { openTab, requestFile, startWork } from './play';

for (const width of [320, 390, 871, 1280]) {
  test(`an email waits on the desk and covers nothing on the other pages, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/${caseHash(CASE_13.id)}`);
    await startWork(page);
    const bar = page.locator('.aftermath-bar');
    const envelope = page.locator('.desk-post');
    for (let i = 0; i < 8 && !(await bar.count()); i++) await requestFile(page);
    await expect(bar).toBeVisible();
    await expect(envelope).toHaveCount(0);

    for (const name of ['Report', 'Board', 'Interviews'] as const) {
      await openTab(page, name);
      await expect(bar).toBeHidden();
      await expect(envelope).toBeVisible();
      await expect(page.locator('.nav-tab', { hasText: 'Desk' })).toContainText('Something is waiting on your desk');
      // It hides neither the name of the tab nor its number.
      const overlap = await envelope.evaluate((el) => {
        const tab = el.closest('.nav-tab')!;
        const words = document.createRange();
        words.selectNodeContents(tab.firstChild!);
        const number = document.createRange();
        number.selectNodeContents(tab.querySelector('.nav-count')!);
        const a = el.querySelector('svg')!.getBoundingClientRect();
        return [words, number].some((range) => {
          const b = range.getBoundingClientRect();
          return Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
        });
      });
      expect(overlap, name).toBe(false);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }

    await openTab(page, 'Desk');
    await expect(bar).toBeVisible();
    await expect(envelope).toHaveCount(0);
    await bar.getByRole('button', { name: 'Later' }).click();
    await openTab(page, 'Report');
    await expect(envelope).toHaveCount(0);
  });
}
