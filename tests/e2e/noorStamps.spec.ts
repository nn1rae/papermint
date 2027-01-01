import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { LAST_CASE } from '../../case/index';
import { SHORT_06 } from '../../case/short06';
import { ACTIVE_CASE_STORAGE_KEY, CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';
import { SETTINGS_KEY } from '../../src/engine/storage';
import { TEAS_KEY } from '../../src/engine/week';
import { chooseVerdict, fileReport, hearCommittee, startWork } from './play';

const RESULT = {
  score: 88, caught: 1, totalFindings: 1, wronglyAccused: 0, verdict: 'approve',
  confidence: { hunch: { heldUp: 0, total: 0 }, likely: { heldUp: 1, total: 1 }, certain: { heldUp: 0, total: 0 } },
};

/** A player who has filed some reports before, and had every tea. */
async function file(page: Page, { reports, id = SHORT_06.id, settings }: { reports: number; id?: string; settings?: object }) {
  const others = CASE_POOL.filter((c) => c.id !== id).slice(0, reports);
  await page.goto('/');
  await page.evaluate((saved) => {
    for (const [key, value] of saved) localStorage.setItem(key, value);
  }, [
    [CASE_RESULTS_STORAGE_KEY, JSON.stringify(Object.fromEntries(others.map((c) => [c.id, RESULT])))],
    [TEAS_KEY, JSON.stringify(Array.from({ length: 20 }, (_, i) => i + 1))],
    [ACTIVE_CASE_STORAGE_KEY, id],
    ...(settings ? [[SETTINGS_KEY, JSON.stringify(settings)]] : []),
  ]);
  await page.reload();
  await fileAgain(page);
}

async function fileAgain(page: Page) {
  await startWork(page);
  await chooseVerdict(page);
  await fileReport(page);
  await expect(page.getByRole('heading', { name: 'Report filed' })).toBeVisible();
}

async function playAgain(page: Page) {
  await page.getByRole('button', { name: 'Play again' }).click();
  await page.getByRole('button', { name: 'Delete and play again' }).click();
  await fileAgain(page);
}

const saved = (page: Page) => page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}').noorStamps, SETTINGS_KEY);
const accept = (page: Page) => page.getByRole('button', { name: 'Let Noor stamp them' });
const takeBack = (page: Page) => page.getByRole('button', { name: 'Take the slip back' });
const myself = (page: Page) => page.getByRole('button', { name: 'Stamp this one myself' });

test('the second report has no slip yet', async ({ page }) => {
  await file(page, { reports: 1 });
  await expect(page.getByRole('button', { name: 'Hear what the committee says' })).toBeVisible();
  await expect(page.locator('.noor-slip')).toHaveCount(0);
});

for (const [width, height] of [[390, 844], [871, 967], [1280, 800]]) {
  test(`${width}px wide: Noor offers once, and a player who passed it over can still say yes`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const shoot = (name: string) => process.env.SHOT && page.screenshot({ path: `${process.env.SHOT}/${name}-${width}.png` });
    await file(page, { reports: 2 });
    await expect(page.getByText('You look as if you have somewhere to be.')).toBeVisible();
    await expect(accept(page)).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.waitForTimeout(600);
    await shoot('offer');

    // Passed over, it is only a button the next time.
    await hearCommittee(page);
    expect(await saved(page)).toBe(false);
    await playAgain(page);
    await expect(accept(page)).toBeVisible();
    await expect(page.getByText('You look as if')).toHaveCount(0);
    await page.waitForTimeout(600);
    await shoot('quiet');
    await accept(page).click();
    await expect(takeBack(page)).toBeFocused();
    // The folder was stamped by the player, and stays so.
    await expect(page.locator('.filing--by-noor')).toHaveCount(0);
    expect(await saved(page)).toBe(true);

  });

  test(`${width}px wide: her slip stands, and the player can have the stamp back for one report`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const shoot = (name: string) => process.env.SHOT && page.screenshot({ path: `${process.env.SHOT}/${name}-${width}.png` });
    await file(page, { reports: 2, settings: { noorStamps: true } });
    await expect(page.locator('.filing--by-noor')).toBeVisible();
    await expect(takeBack(page)).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.getAnimations().filter((a) => 'animationName' in a && String(a.animationName).startsWith('filing')).length)).toBe(0);
    await shoot('stamped');

    await myself(page).click();
    await expect(page.locator('.filing--by-noor')).toHaveCount(0);
    await expect(page.locator('.filing--skipped')).toHaveCount(0);
    await expect(page.getByText('Yours, then.')).toBeVisible();
    await expect(myself(page)).toHaveCount(0);
    // Only this report: the slip still stands.
    expect(await saved(page)).toBe(true);
    await shoot('by-hand');
    await takeBack(page).click();
    await expect(accept(page)).toBeFocused();
    expect(await saved(page)).toBe(false);
  });
}

test('the last report is never stamped by Noor', async ({ page }) => {
  const last = await LAST_CASE();
  await file(page, { reports: CASE_POOL.length, id: last.id, settings: { noorStamps: true } });
  await expect(page.getByText('Not this one.')).toBeVisible();
  await expect(page.locator('.filing--by-noor')).toHaveCount(0);
  await expect(takeBack(page)).toHaveCount(0);
  expect(await saved(page)).toBe(true);
});

test('Settings has the same choice', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Settings' }).first().click();
  const box = page.getByLabel('Noor stamps your reports');
  await expect(box).not.toBeChecked();
  await box.check();
  expect(await saved(page)).toBe(true);
});
