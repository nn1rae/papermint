import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { CASE_POOL } from '../../case/all';

// Playwright turns off the memory of whole pages that browsers use for the Back button.
test.use({ launchOptions: { ignoreDefaultArgs: ['--disable-back-forward-cache'] } });

const caseDef = CASE_POOL[0];
const RESULTS = 'papermint:case-results:v1';
const lines = (page: Page) => page.locator('.white-sheet [data-pin-id]');
const desk = (page: Page) => page.getByRole('heading', { name: 'Evidence on Your Desk' });
const debrief = (page: Page) => page.getByTestId('debrief-screen');
const saved = (page: Page) =>
  page.evaluate((id) => JSON.parse(localStorage.getItem(`due-diligence:state:v1:${id}`)!), caseDef.id);

async function start(page: Page) {
  await page.goto('/');
  await page.locator(`[data-case-id="${caseDef.id}"]`).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
}
async function pin(page: Page, ...indexes: number[]) {
  await page.locator('[data-doc-id]').first().click();
  for (const i of indexes) await lines(page).nth(i).click();
  await page.keyboard.press('Escape');
}
async function openVerdict(page: Page) {
  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  await page.getByRole('button', { name: '2. VERDICT' }).click();
  await page.getByRole('radio').first().click();
}
async function fileReport(page: Page) {
  await openVerdict(page);
  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
  await page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/i }).click();
  await expect(debrief(page)).toBeVisible();
}

test('the same case in two tabs stays the same, and an old tab never undoes a filed report', async ({
  page,
  context,
}) => {
  await start(page);
  const other = await context.newPage();
  await other.goto('/');
  await expect(desk(other)).toBeVisible();

  await pin(page, 0, 1);
  await expect(other.getByRole('button', { name: /EVIDENCE BOARD/i })).toContainText('2');
  await pin(other, 2);
  await expect(page.getByRole('button', { name: /EVIDENCE BOARD/i })).toContainText('3');
  expect((await saved(page)).pins).toHaveLength(3);

  await fileReport(page);
  await expect(debrief(other)).toBeVisible();
  await other.reload();
  await expect(debrief(other)).toBeVisible();
  expect((await saved(page)).submission).not.toBeNull();
});

test('work that could not be saved is not replaced by an older save from another tab', async ({
  page,
  context,
}) => {
  await start(page);
  const other = await context.newPage();
  await other.goto('/');
  await expect(desk(other)).toBeVisible();
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('full', 'QuotaExceededError');
    };
  });
  await pin(page, 0, 1);
  await expect(page.locator('.save-warning')).toBeVisible();
  await pin(other, 2);
  await page.waitForTimeout(200);
  await expect(page.getByRole('button', { name: /EVIDENCE BOARD/i })).toContainText('2');
});

test('the Back button does not bring back an older save', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'In Playwright, WebKit always loads the page again');
  await start(page);
  await page.evaluate(() => Object.assign(window, { sameCopy: true }));
  await page.goto('/index.html');
  await pin(page, 0, 1);
  await page.evaluate(() => window.history.back());
  // The browser shows the first copy again, as it was.
  await page.waitForFunction(() => 'sameCopy' in window);
  await expect(page.getByRole('button', { name: /EVIDENCE BOARD/i })).toContainText('2');
  await page.locator('[data-doc-id]').nth(1).click();
  expect((await saved(page)).pins).toHaveLength(2);
});

test('a double click never answers the question that it opens', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await start(page);
  await openVerdict(page);
  const submit = page.getByRole('button', { name: /SUBMIT FINAL REPORT/i });
  const box = (await submit.boundingBox())!;
  await submit.dblclick({ position: { x: box.width * 0.2, y: box.height / 2 } });
  const seal = page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i });
  await expect(seal).toBeVisible();
  expect((await saved(page)).submission).toBeNull();
  // Still works from the keyboard.
  await seal.press('Enter');
  await page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/i }).click();

  // The same for a question in a dialog, wherever the button that asks happens to be.
  await page.getByRole('button', { name: 'PLAY AGAIN', exact: true }).click();
  const replay = page.getByRole('button', { name: 'DELETE AND PLAY AGAIN' });
  await replay.dispatchEvent('click', { detail: 2 });
  await expect(replay).toBeVisible();
  await replay.click();
  await expect(debrief(page)).toHaveCount(0);
});

test('a score that could not be stored warns the player, and is stored once there is room', async ({
  page,
}) => {
  await start(page);
  await page.evaluate((key) => {
    const real = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, value) {
      if (k === key) throw new DOMException('full', 'QuotaExceededError');
      real.call(this, k, value);
    };
  }, RESULTS);
  await fileReport(page);
  await expect(page.locator('.save-warning')).toBeVisible();
  const score = /SCORE: (\d+)/.exec((await page.getByTestId('debrief-score').textContent())!)![1];

  await page.reload();
  await expect(debrief(page)).toBeVisible();
  await expect(page.locator('.save-warning')).toHaveCount(0);
  await page.getByRole('button', { name: /ALL CASES/i }).click();
  await expect(page.locator(`[data-case-id="${caseDef.id}"]`)).toContainText(`FIRST RUN: ${score}`);
});

for (const width of [360, 1280]) {
  test(`${width}px wide: an unreadable save is never replaced without a yes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await start(page);
    await pin(page, 0, 1);
    const key = `due-diligence:state:v1:${caseDef.id}`;
    const raw = () => page.evaluate((k) => localStorage.getItem(k), key);
    const damaged = (await raw())!.slice(0, -20);
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, damaged]);
    await page.reload();

    const title = page.getByRole('heading', { name: 'This save cannot be read' });
    await expect(title).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/damaged-${width}.png` });
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'DOWNLOAD THE DAMAGED SAVE' }).click();
    expect(readFileSync(await (await download).path(), 'utf8')).toBe(damaged);

    await page.getByRole('button', { name: /ALL CASES/i }).click();
    await page.locator(`[data-case-id="${caseDef.id}"]`).click();
    await page.keyboard.press('Escape');
    const again = page.getByRole('button', { name: 'START AGAIN', exact: true });
    await again.click();
    await page.getByRole('button', { name: 'KEEP IT' }).click();
    await expect(title).toBeVisible();
    expect(await raw()).toBe(damaged);

    await again.click();
    await page.getByRole('button', { name: 'DELETE AND START AGAIN' }).click();
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await expect(desk(page)).toBeVisible();
    expect((await saved(page)).pins).toHaveLength(0);
  });
}
