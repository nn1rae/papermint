import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { caseHash } from '../../src/engine/caseLink';
import { COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { DESK_KEEPS } from '../../src/engine/office';
import { STORAGE_PREFIX } from '../../src/engine/storage';
import { CALLERS } from '../../src/story/callers';
import { startWork } from './play';

const [first, second] = CASE_POOL.slice(0, MAIN_GAME.length).filter((c) => !c.isShort);
const withCaller = CASE_POOL.find((c) => c.id === CALLERS[0].caseId)!;
const card = (page: Page) => page.locator('.day-card');

/** Ends this day, from 0, by asking for a file with its last slot. */
async function endDay(page: Page, caseDef: typeof first, day: number) {
  await page.evaluate(
    ([key, slots]) => {
      const saved = JSON.parse(localStorage.getItem(key)!);
      localStorage.setItem(key, JSON.stringify({ ...saved, slotsSpent: slots, midweek: 'read' }));
    },
    [STORAGE_PREFIX + caseDef.id, (day + 1) * caseDef.schedule.slotsPerDay - 1] as const
  );
  await page.reload();
  const { title } = caseDef.documentRequests.filter((r) => r.slotCost === 1)[day];
  await page
    .locator('li, article')
    .filter({ has: page.getByText(title, { exact: true }) })
    .getByRole('button', { name: 'Request file' })
    .first()
    .click();
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`the first full case says that the desk keeps, with motion ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`/${caseHash(first.id)}`);
    await startWork(page);
    await endDay(page, first, 0);
    await expect(card(page)).toContainText(DESK_KEEPS);
    await expect(card(page)).toHaveCSS('opacity', '1');
    const box = (await card(page).locator('.day-card__gossip').boundingBox())!;
    expect(box.y + box.height).toBeLessThan(568);
    await page.keyboard.press('Enter');
    await expect(card(page)).toHaveCount(0);
  });
}

test('a caller’s news comes first, and the desk keeps a day later', async ({ page }) => {
  await page.goto(`/${caseHash(withCaller.id)}`);
  await startWork(page);
  await endDay(page, withCaller, 0);
  await expect(card(page)).toContainText(CALLERS[0].news);
  await page.keyboard.press('Enter');
  await endDay(page, withCaller, 1);
  await expect(card(page)).toContainText(DESK_KEEPS);
});

test('nobody says it again after a full case is filed', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(([key, id]) => localStorage.setItem(key, JSON.stringify([id])), [COMPLETED_CASES_STORAGE_KEY, first.id] as const);
  await page.goto(`/${caseHash(second.id)}`);
  await page.reload();
  await startWork(page);
  await endDay(page, second, 0);
  await expect(card(page)).toBeVisible();
  await expect(card(page)).not.toContainText(DESK_KEEPS);
});
