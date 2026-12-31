import { expect, test, type Locator } from '@playwright/test';
import { CASE_13 } from '../../case/case13';
import { caseHash } from '../../src/engine/caseLink';
import { STORAGE_PREFIX } from '../../src/engine/storage';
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
    // At the click itself, because Playwright scrolls the page to try again when the card of a new day is in the way.
    await page.evaluate(() => window.addEventListener('click', () => {
      const slip = document.querySelector<HTMLElement>('.slip');
      if (slip) document.body.dataset.slipAtClick = String(slip.getBoundingClientRect().y);
    }, true));
    for (let i = 0; i < 8 && !(await bar.count()); i++) {
      await requestFile(page);
    }
    await expect(bar).toBeVisible();
    await expect(envelope).toBeVisible();

    // Neither the email nor the new file moves the slips.
    const before = Number(await page.locator('body').getAttribute('data-slip-at-click'));
    expect(Math.abs((await asked.boundingBox())!.y - before)).toBeLessThan(2);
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

for (const wait of [100, 750]) {
  test(`a second request ${wait} ms after the one that brings an email still counts`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/${caseHash(CASE_13.id)}`);
    await startWork(page);
    const { slotsPerDay } = CASE_13.schedule;
    await page.evaluate(
      ([key, slots]) => {
        const saved = JSON.parse(localStorage.getItem(key)!);
        localStorage.setItem(key, JSON.stringify({ ...saved, slotsSpent: slots }));
      },
      [STORAGE_PREFIX + CASE_13.id, 2 * slotsPerDay - 1] as const
    );
    await page.reload();
    const ask = page.getByRole('button', { name: 'Request file' });
    await ask.first().evaluate((el) => el.scrollIntoView({ block: 'center' }));
    // Both clicks happen in the page, at the same spot whatever moved, so that a slow machine keeps the pace.
    const hit = await page.evaluate(async (ms) => {
      const [first, second] = [...document.querySelectorAll<HTMLElement>('.slip button')];
      const { x, y, width, height } = second.getBoundingClientRect();
      const card = () => document.querySelector('.day-card');
      first.click();
      if (ms < 700) await new Promise((done) => setTimeout(done, ms));
      else while (!card()) await new Promise((done) => requestAnimationFrame(done));
      const under = document.elementFromPoint(x + width / 2, y + height / 2) as HTMLElement;
      under.click();
      return second.contains(under);
    }, wait);
    expect(hit).toBe(true);
    await expect(page.locator('.slip--delivered')).toHaveCount(2);
    await expect(page.locator('.aftermath-bar')).toBeVisible();
  });
}
