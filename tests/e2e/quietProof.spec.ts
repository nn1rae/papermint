import { expect, test } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import { openTab, showBoardAsList } from './play';

const caseDef = CASE_POOL.find((c) => !c.isShort)!;
const byLength = [...new Set(buildPinRegistry(caseDef).values())]
  .filter((pin) => caseDef.initialDocumentIds.includes(pin.sourceId) && /\p{L}{5}/u.test(pin.text))
  .sort((a, b) => b.text.length - a.text.length);
const pins = [byLength[0], byLength.at(-1)!]
  .map((pin, i) => ({ ...pin, x: i * 292, y: 48, groupId: null, note: '', pinnedAtSlot: 0 }));
const state = {
  ...createInitialGameState(caseDef),
  hasCompletedIntro: true,
  pins,
  draftFinding: { page: 'A', pinIds: pins.map((pin) => pin.pinId) },
};

test('long proof opens in place, with the same word and whole-line searches', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [`due-diligence:state:v1:${caseDef.id}`, JSON.stringify(state)]);
  await page.goto(`/#case=${caseDef.id}`);
  await openTab(page, 'Report');
  const cards = page.locator('.clip__search');
  const words = cards.first().locator('.word');
  const line = (i: number) => words.nth(i).evaluate((el) => getComputedStyle(el).textDecorationColor);
  await expect(words.first()).toBeVisible();
  const clear = 'rgba(0, 0, 0, 0)';
  expect(new Set(await words.evaluateAll((all) => all.map((el) => getComputedStyle(el).textDecorationColor)))).toEqual(new Set([clear]));
  await expect(page.locator('.gap-row__key')).toBeInViewport({ ratio: 1 });

  await words.first().press('ArrowRight');
  await expect(words.nth(1)).toBeFocused();
  expect(await line(1)).not.toBe(clear);
  await words.nth(2).hover();
  expect(await line(2)).not.toBe(clear);
  expect(await line(3)).toBe(clear);

  const long = page.locator('.clip').first();
  const preview = long.locator('.pin-preview');
  const read = long.getByRole('button', { name: /^Read more/ });
  await expect(read).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.clip').nth(1).getByRole('button', { name: /^Read more/ })).toHaveCount(0);
  expect(await cards.first().evaluate((el) => el.scrollHeight <= el.clientHeight)).toBe(true);
  expect(await preview.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/preview.png` });

  await read.press('Enter');
  const less = long.getByRole('button', { name: /^Show less/ });
  await expect(less).toHaveAttribute('aria-expanded', 'true');
  expect(await preview.evaluate((el) => el.scrollHeight <= el.clientHeight)).toBe(true);
  await expect(cards.first()).toHaveText(pins[0].text);
  await expect(long.locator('.clip__word')).toHaveCount(0);
  await expect(long.locator('[aria-pressed="true"]')).toHaveCount(0);
  await less.click();
  await expect(read).toBeVisible();

  // Arrowing past the preview must never leave focus on a hidden word.
  await words.nth(-2).focus();
  await page.keyboard.press('ArrowRight');
  await expect(words.last()).toBeFocused();
  await expect(less).toBeVisible();
  await expect(words.last()).toBeInViewport();
  await words.last().click();
  await expect(words.last()).toHaveAttribute('aria-pressed', 'true');
  await less.click();
  const whole = long.getByRole('button', { name: /^Ask with the whole line/ });
  await whole.click();
  await expect(whole).toHaveAttribute('aria-pressed', 'true');
  await expect(read).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('a tall list pin leaves the neighbouring columns free', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const more = byLength.slice(-14, -1).map((pin) => ({ ...pins[1], ...pin }));
  await page.addInitScript(([k, v]) => localStorage.setItem(k, v),
    [`due-diligence:state:v1:${caseDef.id}`, JSON.stringify({ ...state, pins: [...pins, ...more] })]);
  await page.goto(`/#case=${caseDef.id}`);
  await openTab(page, 'Board');
  await showBoardAsList(page);
  const cards = page.locator('.note--flat');
  const long = cards.filter({ hasText: pins[0].text });
  const read = long.getByRole('button', { name: /^Read more/ });
  await expect(read).toHaveAttribute('aria-expanded', 'false');
  const height = await long.evaluate((el) => el.clientHeight);
  await read.click();
  await expect(long.getByRole('button', { name: 'Select', exact: true })).toHaveAttribute('aria-pressed', 'false');
  expect(await long.evaluate((el) => el.clientHeight)).toBeGreaterThan(height);
  await expect.poll(() => cards.evaluateAll((items) => {
    const ends = new Map<number, number>();
    return items.every((item) => {
      const { left, top, bottom } = item.getBoundingClientRect();
      const above = ends.get(left);
      ends.set(left, bottom);
      return above === undefined || (top - above >= 15 && top - above <= 21);
    }) && ends.size > 1;
  })).toBe(true);
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/expanded-list.png` });
  await long.getByRole('button', { name: /^Show less/ }).click();
  await expect(read).toBeVisible();
  expect(await long.evaluate((el) => el.clientHeight)).toBe(height);
  await page.getByRole('searchbox').fill(pins[0].text.slice(-30));
  await expect(read).toBeVisible();
  await page.setViewportSize({ width: 320, height: 568 });
  await read.click();
  await expect(long.locator('.note__text')).toHaveText(pins[0].text);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
