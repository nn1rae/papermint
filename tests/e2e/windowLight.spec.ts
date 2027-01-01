import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { getTotalSlots, STORAGE_PREFIX } from '../../src/engine/storage';
import { weatherAt } from '../../src/engine/weather';
import { deskHeading, openTab, startWork } from './play';

const caseDef = CASE_POOL.find((c) => c.id === 'glimhurst-peeper-2029')!;
const slots = Array.from({ length: getTotalSlots(caseDef.schedule) }, (_, slot) => slot);
const at = (kind: string) => slots.filter((slot) => weatherAt(caseDef.id, caseDef.schedule, slot)?.kind === kind);

async function goTo(page: Page, slotsSpent: number) {
  await page.evaluate(
    ({ key, slotsSpent }) => {
      localStorage.setItem(key, JSON.stringify({ ...JSON.parse(localStorage.getItem(key)!), slotsSpent, midweek: 'read' }));
    },
    { key: STORAGE_PREFIX + caseDef.id, slotsSpent }
  );
  await page.reload();
  await expect(deskHeading(page)).toBeVisible();
}

const shoot = async (page: Page, name: string) => {
  if (!process.env.SHOT) return;
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};

for (const [width, height] of [[1440, 900], [871, 967], [390, 780]]) {
  test(`the window lights the desk and is never in the way, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(`/#case=${caseDef.id}`);
    await startWork(page);
    await expect(deskHeading(page)).toBeVisible();
    await expect(page.locator('.window-shade')).toHaveCount(0);

    await goTo(page, at('mist')[1]);
    await expect(page.locator('.window-shade--mist')).toHaveCSS('opacity', '1');
    const drawing = page.locator('.window-drawing path');
    await drawing.scrollIntoViewIfNeeded();
    await shoot(page, `mist-${width}`);
    // No words and no paper touch the drawing.
    const touched = await drawing.evaluate((path) => {
      const a = path.getBoundingClientRect();
      const hits = (b: DOMRect) => b.width > 0 && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      const range = document.createRange();
      const words = [...document.querySelectorAll('.desk-files .section-header-row :is(h2, p)')].flatMap((el) => {
        range.selectNodeContents(el);
        return [...range.getClientRects()];
      });
      const papers = [...document.querySelectorAll('.desk .paper, .planner')].map((el) => el.getBoundingClientRect());
      return [...words, ...papers].filter(hits).map((b) => [b.x, b.y, b.width, b.height, a.x, a.y, a.width, a.height].map(Math.round));
    });
    expect(touched).toEqual([]);

    await goTo(page, at('rain')[0]);
    await expect(page.locator('.window-shade--rain')).toHaveCSS('opacity', '1');
    await shoot(page, `rain-${width}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    // The shade lies over the files, and the click still reaches one.
    await page.locator('[data-doc-id]').first().click();
    await expect(page.locator('.white-sheet')).toBeVisible();
    await shoot(page, `open-${width}`);
    await page.keyboard.press('Escape');
    await openTab(page, 'Board');
    await expect(page.locator('.window-shade')).toHaveCount(0);
  });
}

test('the rain hangs still with less motion, and goes with simpler graphics or daylight', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/#case=${caseDef.id}`);
  await startWork(page);
  await goTo(page, at('rain')[0]);
  const shade = page.locator('.window-shade--rain');
  await expect(shade).toHaveCSS('opacity', '1');
  const picture = () => shade.locator('canvas').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
  const before = await picture();
  await page.waitForTimeout(500);
  expect(await picture()).toBe(before);
  await page.evaluate(() => document.documentElement.classList.add('low-graphics'));
  await expect(shade).toBeHidden();
  await page.evaluate(() => {
    document.documentElement.classList.remove('low-graphics');
    document.documentElement.dataset.light = 'morning';
  });
  await expect(shade).toHaveCSS('opacity', '0');
});

test('passing headlights and bird shadows stay behind the desk, respect motion settings, and never block clicks', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/#case=${caseDef.id}`);
  await startWork(page);
  await goTo(page, at('rain')[0]);

  const passLayer = page.locator('.window-pass');
  await expect(passLayer).toHaveCount(1);
  await expect(passLayer).toHaveCSS('pointer-events', 'none');

  // Trigger an evening passing car headlight sweep and verify it animates without overflowing.
  await page.evaluate(() => {
    window.dispatchEvent(
      new CustomEvent('papermint:outside', {
        detail: { kind: 'car', dir: 1, durationMs: 3400, wet: true, light: 'evening', audible: true },
      })
    );
  });
  const activeHeadlights = await page.locator('.window-pass__headlight').evaluate((el) => el.getAnimations().length);
  expect(activeHeadlights).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);

  // Clicking a file while headlights pass still opens the document cleanly.
  await page.locator('[data-doc-id]').first().click();
  await expect(page.locator('.white-sheet')).toBeVisible();
  // While the desk is covered by an open file, active passes are cancelled.
  const whileCovered = await page.locator('.window-pass__headlight').evaluate((el) => el.getAnimations().length);
  expect(whileCovered).toBe(0);
  await page.keyboard.press('Escape');

  // Switch to morning daylight and trigger a pigeon wing-shadow pass.
  await page.evaluate(() => {
    document.documentElement.dataset.light = 'morning';
    window.dispatchEvent(
      new CustomEvent('papermint:outside', {
        detail: { kind: 'pigeon', dir: 1, durationMs: 950, light: 'morning', audible: true },
      })
    );
  });
  const activeBird = await page.locator('.window-pass__bird').evaluate((el) => el.getAnimations().length);
  expect(activeBird).toBeGreaterThan(0);

  // Simpler graphics hides the passing layer cleanly.
  await page.evaluate(() => document.documentElement.classList.add('low-graphics'));
  await expect(passLayer).toBeHidden();
  await page.evaluate(() => document.documentElement.classList.remove('low-graphics'));

  // Leaving the desk removes the passing layer.
  await openTab(page, 'Board');
  await expect(passLayer).toHaveCount(0);
});

test('passing window light stays still under reduced motion and fits phone screens', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto(`/#case=${caseDef.id}`);
  await startWork(page);
  await goTo(page, at('rain')[0]);

  await page.evaluate(() => {
    window.dispatchEvent(
      new CustomEvent('papermint:outside', {
        detail: { kind: 'car', dir: 1, durationMs: 3400, wet: true, light: 'evening', audible: true },
      })
    );
  });
  const anims = await page.locator('.window-pass__headlight').evaluate((el) => el.getAnimations().length);
  expect(anims).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
