import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';
import { caseHash } from '../../src/engine/caseLink';
import { DEADLINE_NEWS } from '../../src/engine/office';
import { STORAGE_PREFIX } from '../../src/engine/storage';
import { CALLERS } from '../../src/story/callers';
import { chooseVerdict, fileReport, openTab, bookMeeting, startWork } from './play';

const [caller] = CALLERS;
const caseDef = CASE_POOL.find((c) => c.id === caller.caseId)!;
const card = (page: Page) => page.locator('.day-card');
const bar = (page: Page) => page.locator('.aftermath-bar').filter({ hasText: caller.note });

async function open(page: Page, slotsSpent: number) {
  await page.goto(`/${caseHash(caseDef.id)}`);
  await startWork(page);
  await jumpTo(page, slotsSpent);
}

async function jumpTo(page: Page, slotsSpent: number) {
  await page.evaluate(
    ([key, slots]) => {
      const saved = JSON.parse(localStorage.getItem(key)!);
      localStorage.setItem(key, JSON.stringify({ ...saved, slotsSpent: slots, midweek: 'read' }));
    },
    [STORAGE_PREFIX + caseDef.id, slotsSpent] as const
  );
  await page.reload();
}

/** Spends one slot, which ends the day in these tests. */
async function endDay(page: Page) {
  const oneSlot = caseDef.documentRequests.filter((r) => r.slotCost === 1).map((r) => r.title);
  for (const title of oneSlot) {
    const ask = page.locator('li, article').filter({ has: page.getByText(title, { exact: true }) }).getByRole('button', { name: 'Request file' });
    if (await ask.count()) return ask.first().click();
  }
  throw new Error('No file for one slot is left');
}

for (const width of [320, 1280]) {
  test(`somebody calls on Thursday, and Friday tells how it ended, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 568 });
    await open(page, 2);
    await endDay(page);
    await expect(card(page)).toContainText(caller.news);
    await page.keyboard.press('Enter');

    await jumpTo(page, 8);
    await endDay(page);
    await expect(card(page)).toContainText('Thursday');
    await expect(bar(page)).toBeHidden();
    // Whoever knocks does not move the page that the player reads.
    const slip = page.locator('.slip').last();
    await slip.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const before = (await slip.boundingBox())!.y;
    await page.keyboard.press('Enter');
    await expect(bar(page)).toBeVisible();
    expect(Math.abs((await slip.boundingBox())!.y - before)).toBeLessThan(2);

    // Not at the top of the desk either, where the knock is in view.
    await page.reload();
    const file = page.locator('.paper').first();
    await expect(file).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 60));
    const top = (await file.boundingBox())!.y;
    await expect(bar(page)).toBeVisible();
    expect(Math.abs((await file.boundingBox())!.y - top)).toBeLessThan(2);

    // Closing the book leaves the caller waiting.
    await bar(page).getByRole('button', { name: 'Open the book' }).click();
    const book = page.getByRole('dialog', { name: 'Visitors' });
    await expect(book.getByRole('heading', { name: 'Visitors' })).toBeInViewport();
    await expect(book.getByRole('row')).toHaveCount(5);
    await expect(book).toContainText(caller.says);
    expect(await book.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
    await page.keyboard.press('Escape');
    await expect(book).toHaveCount(0);
    await bar(page).getByRole('button', { name: 'Open the book' }).click();
    await book.getByRole('button', { name: 'Send them away' }).click();
    await expect(book).toContainText('Crossed out by you');
    await expect(book.getByRole('button', { name: 'Back to work' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(book).toHaveCount(0);
    await expect(bar(page)).toHaveCount(0);

    await jumpTo(page, 11);
    await expect(bar(page)).toHaveCount(0);
    await endDay(page);
    await expect(card(page)).toContainText(caller.after.away);
  });
}

test('nobody knocks during a meeting, and Noor sees to a caller who was left waiting', async ({ page }) => {
  await open(page, 8);
  await openTab(page, 'Interviews');
  await bookMeeting(page, caseDef.people.find((p) => p.slotCost === 1)!.name);
  await page.waitForTimeout(1500);
  await expect(bar(page)).toBeHidden();
  await openTab(page, 'Desk');
  await page.locator('.day-card').click();
  await expect(bar(page)).toBeVisible();
  await jumpTo(page, 11);
  await expect(bar(page)).toBeVisible();
  await endDay(page);
  await expect(card(page)).toContainText(caller.after.noor);
  await page.keyboard.press('Enter');
  await expect(bar(page)).toHaveCount(0);
});

test('without day cards, the filed report tells how it ended', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 9);
  await bar(page).getByRole('button', { name: 'Leave it to Noor' }).click();
  await chooseVerdict(page, 0);
  await fileReport(page);
  await expect(page.locator('.filing__words')).toContainText(caller.after.noor);
  await expect(page.locator('.filing__words')).toContainText(DEADLINE_NEWS);
});

test('nobody calls again in a case that was filed before', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(
    ([key, id]) => {
      const tally = { heldUp: 0, total: 0 };
      const result = { score: 50, caught: 0, totalFindings: 1, wronglyAccused: 0, confidence: { hunch: tally, likely: tally, certain: tally }, verdict: 'approve', aftermathTold: true, aftermathRead: true };
      localStorage.setItem(key, JSON.stringify({ [id]: result }));
    },
    [CASE_RESULTS_STORAGE_KEY, caseDef.id] as const
  );
  await open(page, 9);
  await page.waitForTimeout(1500);
  await expect(bar(page)).toHaveCount(0);
});
