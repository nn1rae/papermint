import { expect, test, type Locator, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { startWork } from './play';

const ids = (things: Locator, name: string) => things.evaluateAll((els, name) => els.map((el) => el.getAttribute(name)), name);
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};

async function openPile(page: Page) {
  await page.goto('/');
  await page.evaluate(({ results, completed, id }) => {
    const tally = { heldUp: 1, total: 2 };
    const result = { score: 80, caught: 1, totalFindings: 1, wronglyAccused: 0, confidence: { hunch: tally, likely: tally, certain: tally } };
    localStorage.setItem(results, JSON.stringify({ [id]: result }));
    localStorage.setItem(completed, JSON.stringify([id]));
  }, { results: CASE_RESULTS_STORAGE_KEY, completed: COMPLETED_CASES_STORAGE_KEY, id: CASE_POOL[0].id });
  await page.reload();
  await page.locator('#desk-folders').click();
}

async function drag(page: Page, from: [number, number], to: [number, number], name: string) {
  await page.mouse.move(...from);
  await page.mouse.down();
  await page.mouse.move(...to, { steps: 12 });
  await expect(page.locator('.is-held')).toHaveCount(1);
  await page.waitForTimeout(400);
  await shoot(page, name);
  await page.mouse.up();
  await expect(page.locator('.is-held')).toHaveCount(0);
}

test('the cards of the pile can be put in another order, and the next case comes from it', async ({ page }) => {
  await page.setViewportSize({ width: 871, height: 967 });
  await openPile(page);
  const cards = page.locator('.case-hand__cards [data-case-id]');
  const before = await ids(cards, 'data-case-id');
  await cards.first().focus();
  await page.waitForTimeout(900);

  const first = (await cards.first().boundingBox())!;
  const hand = (await page.locator('.case-hand__cards').boundingBox())!;
  const y = first.y + first.height / 2;
  await drag(page, [first.x + 60, y], [hand.x + hand.width - 100, y + 10], 'cards-held');
  const after = [...before.slice(1), before[0]];
  await expect.poll(() => ids(cards, 'data-case-id')).toEqual(after);
  await expect(page.locator('.case-opening')).toHaveCount(0);
  await page.waitForTimeout(600);
  await shoot(page, 'cards-dropped');

  // The keys do it too, in both directions, and the card keeps the focus.
  for (const [key, at] of [['ArrowLeft', after.length - 2], ['ArrowRight', after.length - 1]] as const) {
    await cards.last().focus();
    if (key === 'ArrowRight') await cards.nth(after.length - 2).focus();
    await page.keyboard.press(`Shift+${key}`);
    await expect(cards.nth(at)).toBeFocused();
    await expect(cards.nth(at)).toHaveAttribute('data-case-id', before[0]!);
  }

  const next = page.locator('.office-desk [data-case-id]');
  const onTop = await next.getAttribute('data-case-id');
  await page.reload();
  await expect(next).toHaveAttribute('data-case-id', onTop!);
  await expect(page.locator('[data-pile-case]')).toHaveAttribute('data-pile-case', after[0]!);
  await page.locator('#desk-folders').click();
  await expect.poll(() => ids(cards, 'data-case-id')).toEqual(after);
});

test('the files on the desk can be put in another order, and a click still opens one', async ({ page }) => {
  await page.setViewportSize({ width: 871, height: 967 });
  await page.goto(`/#case=${CASE_POOL[1].id}`);
  await startWork(page);
  const files = page.locator('.papers [data-doc-id]');
  const before = await ids(files, 'data-doc-id');
  await files.first().evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 200 }));
  await page.waitForTimeout(600);
  const lies = () => page.locator('.paper-spot').first().evaluate((el) => getComputedStyle(el).rotate);
  const [a, b] = [(await files.nth(0).boundingBox())!, (await files.nth(1).boundingBox())!];
  await drag(page, [a.x + 80, a.y + 100], [b.x + 90, b.y + 110], 'files-held');
  const after = [before[1], before[0], ...before.slice(2)];
  await expect.poll(() => ids(files, 'data-doc-id')).toEqual(after);
  await expect(page.locator('.paper-spot.is-loose')).toHaveCount(0);
  expect(await lies()).not.toBe('none');
  await expect(page.locator('.papers')).toBeVisible();
  await shoot(page, 'files-dropped');

  await files.nth(1).focus();
  await page.keyboard.press('Shift+ArrowLeft');
  await expect(files.nth(0)).toBeFocused();
  await expect.poll(() => ids(files, 'data-doc-id')).toEqual(before);
  await page.keyboard.press('Shift+ArrowRight');
  await expect(files.nth(1)).toBeFocused();

  await page.reload();
  await expect.poll(() => ids(files, 'data-doc-id')).toEqual(after);
  await files.first().click();
  await expect(files.first()).toHaveClass(/paper--opened/);
});

test.describe('with a finger', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  test('a file moves after a short hold, and a swipe only scrolls', async ({ page }) => {
    await page.goto(`/#case=${CASE_POOL[1].id}`);
    await startWork(page);
    const files = page.locator('.papers [data-doc-id]');
    const before = await ids(files, 'data-doc-id');
    await files.first().evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120 }));
    await page.waitForTimeout(600);
    const cdp = await page.context().newCDPSession(page);
    const swipe = async (wait: number, by: number) => {
      const box = (await files.first().boundingBox())!;
      const [x, y] = [box.x + 120, box.y + 150];
      const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', to: number) =>
        cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: to }] });
      await touch('touchStart', y);
      await page.waitForTimeout(wait);
      for (let i = 1; i <= 10; i++) await touch('touchMove', y + (by * i) / 10);
      await page.waitForTimeout(300);
      await touch('touchEnd', y + by);
    };
    const top = () => page.evaluate(() => window.scrollY);
    const still = await top();
    await swipe(500, 330);
    await expect.poll(() => ids(files, 'data-doc-id')).toEqual([before[1], before[0], ...before.slice(2)]);
    expect(Math.abs((await top()) - still)).toBeLessThan(5);

    await page.waitForTimeout(600);
    await swipe(0, -100);
    await expect.poll(top).toBeGreaterThan(still + 40);
    expect((await ids(files, 'data-doc-id'))[0]).toBe(before[1]);
  });

  test('the card that is up stays under the finger, along the hand and when it is lifted', async ({ page }) => {
    await openPile(page);
    await page.waitForTimeout(900);
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x = 0, y = 0) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    const hand = (await page.locator('.case-hand__cards').boundingBox())!;
    const y = hand.y + 130;
    const isUnder = (x: number, y: number) =>
      page.evaluate(([x, y]) => {
        const cards = [...document.querySelectorAll<HTMLElement>('.case-hand__cards > li')];
        const up = cards.reduce((a, b) => (Number(b.style.zIndex) > Number(a.style.zIndex) ? b : a));
        return up.contains(document.elementFromPoint(x, y));
      }, [x, y]);
    await touch('touchStart', hand.x + 30, y);
    for (let x = 40; x <= hand.width - 20; x += 20) {
      await touch('touchMove', hand.x + x, y);
      await page.waitForTimeout(350);
      expect(await isUnder(hand.x + x, y), `finger at ${x}`).toBe(true);
      if (x === 160) await shoot(page, 'phone-slide');
    }
    const end = hand.x + hand.width - 20;
    for (let i = 1; i <= 8; i++) await touch('touchMove', end - i * 15, y - i * 20);
    await page.waitForTimeout(500);
    await expect(page.locator('.case-hand .is-held')).toHaveCount(1);
    const box = (await page.locator('.case-hand .is-held').boundingBox())!;
    expect(end - 120).toBeGreaterThan(box.x);
    expect(end - 120).toBeLessThan(box.x + box.width);
    await shoot(page, 'phone-lift');
    await touch('touchMove', hand.x + 60, y);
    await page.waitForTimeout(500);
    const id = await page.locator('.case-hand .is-held [data-case-id]').getAttribute('data-case-id');
    await touch('touchEnd');
    const cards = page.locator('.case-hand__cards [data-case-id]');
    await expect.poll(async () => (await ids(cards, 'data-case-id')).indexOf(id)).toBeLessThan(4);
    await expect(page.locator('.case-opening')).toHaveCount(0);
  });
});
