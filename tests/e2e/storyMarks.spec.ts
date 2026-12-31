import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { extractDocumentPins } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import { CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';
import { openTab, pickUp } from './play';

const caseDef = CASE_POOL.find((c) => !c.isShort)!;
const key = `due-diligence:state:v1:${caseDef.id}`;
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};

/** A week that is half over, with four cards on the board and one visitor in the room. */
const lines = caseDef.documents
  .filter((d) => caseDef.initialDocumentIds.includes(d.id))
  .slice(0, 2)
  .flatMap((d) => [extractDocumentPins(d)[1], extractDocumentPins(d).at(-2)!]);
const [person] = caseDef.people;
const started = {
  ...createInitialGameState(caseDef),
  hasCompletedIntro: true,
  slotsSpent: 2 * caseDef.schedule.slotsPerDay,
  openedDocumentIds: caseDef.initialDocumentIds,
  unlockedPersonIds: [person.id],
  pins: lines.map(({ pinId, sourceId, sourceCode, sourceTitle, contextLabel, text }, i) => ({
    pinId, sourceId, sourceCode, sourceTitle, contextLabel, text,
    x: 40 + (i % 2) * 292, y: 48 + Math.floor(i / 2) * 260, groupId: null, note: '', pinnedAtSlot: 0,
  })),
};

for (const [width, height] of [[871, 967], [360, 740]]) {
  test(`the office remembers what happened, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(([k, state]) => localStorage.setItem(k, state), [key, JSON.stringify(started)]);
    await page.goto(`/#case=${caseDef.id}`);

    // The desk: a flag for each pinned line, and the cat was here.
    await expect(page.locator('.paper__flag')).toHaveCount(4);
    await expect(page.locator('.paws')).toHaveCount(2);
    await shoot(page, `marks-desk-${width}`);
    await page.locator('.papers').scrollIntoViewIfNeeded();
    await page.locator('[data-doc-id]').first().scrollIntoViewIfNeeded();
    await shoot(page, `marks-flags-${width}`);

    // The board: a card that is dragged away leaves its hole, and so does one that is taken down.
    await openTab(page, 'Board');
    if (width >= 768) {
      const card = (await page.locator('[data-pin-id]').first().boundingBox())!;
      await page.mouse.move(card.x + 40, card.y + 70);
      await page.mouse.down();
      await page.mouse.move(card.x + 480, card.y + 260, { steps: 6 });
      await page.mouse.up();
      await expect(page.locator('.holes circle')).toHaveCount(1);
      const second = page.locator('[data-pin-id]').nth(1);
      await second.hover();
      await second.getByRole('button', { name: /^Unpin/ }).click();
      await expect(page.locator('.holes circle')).toHaveCount(2);
      await page.mouse.move(5, 5);
      await shoot(page, `marks-board-${width}`);
    } else {
      await page.getByRole('button', { name: /^Unpin/ }).first().click();
    }

    // The room: one fold for each paper.
    await openTab(page, 'Interviews');
    const napkin = page.locator('.napkin');
    await expect(napkin).toHaveAttribute('data-folds', '0');
    for (const folds of ['1', '2']) {
      await page.locator('.show .strip').nth(Number(folds) - 1).click();
      await expect(napkin).toHaveAttribute('data-folds', folds);
    }
    await page.locator('.scene').scrollIntoViewIfNeeded();
    await shoot(page, `marks-room-${width}`);

    // The report: only a verdict that stood for a while leaves a ring, and it is there after a reload.
    await openTab(page, 'Report');
    await page.getByRole('button', { name: 'Verdict', exact: true }).click();
    const stamp = (n: number) => page.locator('.verdict__stamp').nth(n);
    await stamp(0).click();
    await page.waitForTimeout(1100);
    await stamp(1).click();
    await stamp(2).click();
    const rubbed = page.locator('.verdict__stamp--rubbed');
    await expect(rubbed).toHaveCount(1);
    await expect(stamp(0)).toHaveClass(/--rubbed/);
    await stamp(0).scrollIntoViewIfNeeded();
    await shoot(page, `marks-verdict-${width}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect.poll(() => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).rubbedOut, key)).toEqual(['approve']);
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), key);
    expect(saved.pinHoles).toHaveLength(width >= 768 ? 2 : 1);
    await page.reload();
    await openTab(page, 'Report');
    await page.getByRole('button', { name: 'Verdict', exact: true }).click();
    await expect(rubbed).toHaveCount(1);
  });

  test(`the pencil gets shorter with each job, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const ids = (await Promise.all(MAIN_GAME.map((load) => load()))).map((c) => c.id);
    const length = async (done: number) => {
      const none = { heldUp: 0, total: 0 };
      const result = { score: 80, caught: 1, totalFindings: 2, wronglyAccused: 0, confidence: { hunch: none, likely: none, certain: none } };
      await page.goto('/');
      await page.evaluate(
        ([k, results]) => localStorage.setItem(k, results),
        [CASE_RESULTS_STORAGE_KEY, JSON.stringify(Object.fromEntries(ids.slice(0, done).map((id) => [id, result])))]
      );
      await page.reload();
      const pencil = page.locator('.office-desk .pencil');
      await pencil.scrollIntoViewIfNeeded();
      await shoot(page, `marks-pencil-${done}-${width}`);
      return Number(await pencil.getAttribute('width'));
    };
    const [first, later] = [await length(1), await length(6)];
    expect(later).toBeLessThan(first);
    await length(ids.length);
    await pickUp(page, 'pass');
    await expect(page.locator('.career').getByRole('img', { name: 'Your pencil. The lettering on it says “THE END”.' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
