import { expect, test, type Locator } from '@playwright/test';
import { CASE_13 } from '../../case/case13';
import { caseHash } from '../../src/engine/caseLink';
import { openTab, requestFile, startWork } from './play';

/** Whether the envelope lies on the name of the tab or on its number, or the tab cuts it off. */
const hidesWords = (envelope: Locator) =>
  envelope.evaluate((el) => {
    const tab = el.closest('.nav-tab')!;
    const words = document.createRange();
    words.selectNodeContents(tab.firstChild!);
    const number = document.createRange();
    number.selectNodeContents(tab.querySelector('.nav-count')!);
    const a = el.querySelector('svg')!.getBoundingClientRect();
    return getComputedStyle(tab).clipPath !== 'none' || [words, number].some((range) => {
      const b = range.getBoundingClientRect();
      return Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    });
  });

for (const width of [320, 390, 871, 1280]) {
  test(`an email waits on the desk and covers nothing on any page, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/${caseHash(CASE_13.id)}`);
    await startWork(page);
    const bar = page.locator('.aftermath-bar');
    const envelope = page.locator('.desk-post');
    const asked = page.locator('.slip').first();
    let before = 0;
    for (let i = 0; i < 8 && !(await bar.count()); i++) {
      await page.getByRole('button', { name: 'Request file' }).first().scrollIntoViewIfNeeded();
      before = (await asked.boundingBox())!.y;
      await requestFile(page);
    }
    await expect(bar).toBeVisible();
    await expect(envelope).toBeVisible();

    // It does not push the slips down. The page may still move a little to show the whole new file.
    if (width >= 871) expect(Math.abs((await asked.boundingBox())!.y - before)).toBeLessThan(60);
    // Every button on the desk can be clicked where it stands, however far the page is scrolled.
    const covered = await page.evaluate(() => {
      const found: string[] = [];
      const end = document.documentElement.scrollHeight;
      for (let y = 0; y < end; y += 200) {
        window.scrollTo(0, y);
        const mail = document.querySelector('.aftermath-bar')!.getBoundingClientRect();
        for (const button of document.querySelectorAll('.desk button')) {
          const b = button.getBoundingClientRect();
          if (Math.min(mail.right, b.right) - Math.max(mail.left, b.left) > 0 && Math.min(mail.bottom, b.bottom) - Math.max(mail.top, b.top) > 0) {
            found.push(button.textContent!);
          }
        }
      }
      return found;
    });
    expect(covered).toEqual([]);

    // The tab leads up to it.
    await openTab(page, 'Desk');
    await expect(bar).toBeInViewport({ ratio: 1 });
    expect(await hidesWords(envelope), 'Desk').toBe(false);

    for (const name of ['Report', 'Board', 'Interviews'] as const) {
      await openTab(page, name);
      await expect(bar).toBeHidden();
      await expect(envelope).toBeVisible();
      await expect(page.locator('.nav-tab', { hasText: 'Desk' })).toContainText('Something is waiting on your desk');
      expect(await hidesWords(envelope), name).toBe(false);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }

    await openTab(page, 'Desk');
    await expect(bar).toBeInViewport({ ratio: 1 });
    await bar.getByRole('button', { name: 'Later' }).click();
    await expect(envelope).toHaveCount(0);
    await openTab(page, 'Report');
    await expect(envelope).toHaveCount(0);
  });
}
