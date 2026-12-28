import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { getMidweekSlot } from '../../src/engine/midweek';
import { leaveCase, requestFile, startWork } from './play';

const source = CASE_POOL.find((c) => decodeCaseSolution(c.encodedSolution).aftermath)!;
const subject = decodeCaseSolution(source.encodedSolution).aftermath!.approve.subject;
const [first, second] = CASE_POOL.filter((c) =>
  c.id !== source.id && !c.isShort &&
  c.documentRequests.slice(0, 3).reduce((sum, r) => sum + r.slotCost, 0) < getMidweekSlot(c.schedule)
);
const bar = (page: Page) => page.locator('.aftermath-bar');
const inbox = (page: Page) => page.locator('.inbox-list button');

async function queueLetter(page: Page) {
  await page.goto('/');
  await page.evaluate(({ key, id }) => {
    const tally = { heldUp: 0, total: 0 };
    localStorage.setItem(key, JSON.stringify({
      [id]: {
        score: 0, caught: 0, totalFindings: 0, wronglyAccused: 0, verdict: 'approve',
        confidence: { hunch: tally, likely: tally, certain: tally },
      },
    }));
  }, { key: CASE_RESULTS_STORAGE_KEY, id: source.id });
}

async function refuseNextResultWrite(page: Page) {
  await page.evaluate((key) => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) {
        Storage.prototype.setItem = write;
        throw new DOMException('full', 'QuotaExceededError');
      }
      write.call(this, name, value);
    };
  }, CASE_RESULTS_STORAGE_KEY);
}

async function investigate(page: Page, id: string) {
  await page.locator(`[data-case-id="${id}"]`).click();
  await startWork(page);
}

async function spend(page: Page) {
  for (let i = 0; i < 3; i++) await requestFile(page);
}

for (const width of [360, 1280]) {
  test.describe(`Delivery at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: 'reduce', hasTouch: width === 360 });

    test('a completed drawer retries interrupted delivery without changing receipts', async ({ page }) => {
      await queueLetter(page);
      const opened = CASE_POOL.find((c) => c.id !== source.id && decodeCaseSolution(c.encodedSolution).aftermath)!;
      await page.evaluate(({ key, completed, ids, openedId, pendingId }) => {
        const pending = JSON.parse(localStorage.getItem(key)!)[pendingId];
        localStorage.setItem(key, JSON.stringify({
          [openedId]: { ...pending, aftermathTold: true, aftermathRead: true },
          [pendingId]: pending,
        }));
        localStorage.setItem(completed, JSON.stringify(ids));
        sessionStorage.setItem('blockDelivery', 'yes');
      }, {
        key: CASE_RESULTS_STORAGE_KEY, completed: COMPLETED_CASES_STORAGE_KEY,
        ids: CASE_POOL.map((c) => c.id), openedId: opened.id, pendingId: source.id,
      });
      await page.addInitScript((key) => {
        const write = Storage.prototype.setItem;
        Storage.prototype.setItem = function (name, value) {
          if (name === key && sessionStorage.getItem('blockDelivery')) {
            sessionStorage.setItem('deliveryAttempted', 'yes');
            throw new DOMException('full', 'QuotaExceededError');
          }
          write.call(this, name, value);
        };
      }, CASE_RESULTS_STORAGE_KEY);
      await page.reload();
      await expect.poll(() => page.evaluate(() => sessionStorage.getItem('deliveryAttempted'))).toBe('yes');
      await expect(inbox(page)).toHaveCount(1);
      await expect(inbox(page)).toContainText('Opened');
      await page.evaluate(() => sessionStorage.removeItem('blockDelivery'));
      await page.reload();
      await expect(inbox(page)).toContainText(['Unread', 'Opened']);
      await expect(inbox(page).first()).toContainText(subject);
      await page.reload();
      await expect(inbox(page)).toHaveCount(2);
      await expect(inbox(page)).toContainText(['Unread', 'Opened']);
    });

    test('a refused delivery retries on the next paid action', async ({ page }) => {
      await queueLetter(page);
      await investigate(page, first.id);
      await refuseNextResultWrite(page);
      await spend(page);
      await expect(bar(page)).toHaveCount(0);
      await page.reload();
      await requestFile(page);
      await expect(bar(page)).toContainText(subject);
      await leaveCase(page);
      await expect(inbox(page)).toHaveCount(1);
      await expect(inbox(page)).toContainText('Unread');
    });

    test('a stale second tab cannot redeliver an opened letter', async ({ page, context }) => {
      await queueLetter(page);
      const other = await context.newPage();
      await other.goto('/');
      await investigate(page, first.id);
      await investigate(other, second.id);
      await spend(page);
      await expect(bar(page)).toContainText(subject);
      await bar(page).getByText('Read email').click();
      await expect(page.getByRole('dialog')).toContainText(subject);
      await page.keyboard.press('Escape');
      await expect(bar(page)).toHaveCount(0);

      await spend(other);
      await expect(bar(other)).toHaveCount(0);
      await leaveCase(other);
      await leaveCase(page);
      for (const tab of [page, other]) {
        await tab.reload();
        await expect(inbox(tab)).toHaveCount(1);
        await expect(inbox(tab)).toContainText(subject);
        await expect(inbox(tab)).toContainText('Opened');
      }
    });
  });
}
