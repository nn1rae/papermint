import { expect, test } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import { openTab } from './play';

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

test('proof reads as plain text, and fades where it goes on', async ({ page }) => {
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

  const fade = (i: number) => cards.nth(i).evaluate((el) => {
    const size = getComputedStyle(el).maskSize;
    return size.includes('calc') || !size.endsWith('100%') ? 'off' : 'on';
  });
  expect(await cards.first().evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  await expect.poll(() => fade(0)).toBe('on');
  expect(await cards.nth(1).evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(false);
  expect(await fade(1)).toBe('off');
  await cards.first().evaluate((el) => { el.scrollTop = el.scrollHeight; });
  await expect.poll(() => fade(0)).toBe('off');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
