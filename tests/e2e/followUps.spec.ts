import { expect, test, type Locator, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_04 } from '../../case/case04';
import { CASE_12 } from '../../case/case12';
import { CASE_13 } from '../../case/case13';
import { REAL_CASE } from '../../case/realCase';
import { SHORT_01 } from '../../case/short01';
import { SHORT_06 } from '../../case/short06';
import { SHORT_15 } from '../../case/short15';
import { SHORT_18 } from '../../case/short18';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY, type CaseResult } from '../../src/engine/caseSelector';
import { summariseCase } from '../../src/engine/caseSummary';
import { decodeCaseSolution } from '../../src/engine/codec';
import { getMidweekSlot } from '../../src/engine/midweek';
import { readAftermath } from '../../src/engine/aftermath';
import { chooseVerdict, fileReport, leaveCase, readScore, requestFile, startWork } from './play';

const THREADS = [CASE_13, SHORT_18, REAL_CASE, SHORT_15, CASE_04, CASE_12, SHORT_01, SHORT_06];
const [laterCase, secondLaterCase] = CASE_POOL.filter((c) =>
  !THREADS.some((t) => t.id === c.id) && !c.isShort &&
  c.documentRequests.slice(0, 3).reduce((sum, r) => sum + r.slotCost, 0) < getMidweekSlot(c.schedule)
);
const tally = { heldUp: 0, total: 0 };
const base: CaseResult = {
  score: 72, caught: 1, totalFindings: 1, wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  verdict: 'approve', aftermathTold: true, aftermathRead: true,
};
const bar = (page: Page) => page.locator('.aftermath-bar');
const mailRows = (page: Page) => page.locator('.inbox-list button');

for (const phone of [true, false]) {
  const [width, height] = phone ? [320, 568] : [1280, 720];
  test.describe(`Follow-on threads · ${width}px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height }, hasTouch: phone });
    const activate = (item: Locator) => (phone ? item.tap() : item.press('Space'));

    test('each of the eight threads shows a distinct later letter for close vs more', async ({ page }) => {
      const dialog = page.getByRole('dialog');
      const filter = page.getByRole('combobox', { name: 'Filter risk register' });
      await page.goto('/');
      for (const source of THREADS) {
        const summary = summariseCase(source);
        const { aftermath } = decodeCaseSolution(source.encodedSolution);
        const verdict = aftermath?.review?.requests.reject ? 'reject' : 'approve';
        const routeBase: CaseResult = { ...base, verdict };
        const expected = {
          close: readAftermath(summary, {
            ...routeBase, review: { citation: 'B', decision: 'close', filed: true }, laterTold: true,
          })!,
          more: readAftermath(summary, {
            ...routeBase, review: { citation: 'B', decision: 'more', filed: true }, laterTold: true,
          })!,
        };
        expect(expected.close.later!.subject).not.toBe(expected.more.later!.subject);
        for (const decision of ['close', 'more'] as const) {
          const other = decision === 'close' ? 'more' : 'close';
          await page.evaluate(({ key, id, saved }) => {
            localStorage.setItem(key, JSON.stringify({ [id]: saved }));
          }, {
            key: CASE_RESULTS_STORAGE_KEY,
            id: source.id,
            saved: { ...routeBase, review: { citation: 'B', decision, filed: true }, laterTold: true },
          });
          await page.reload();
          await filter.selectOption('Follow-ups');
          await expect(mailRows(page)).toHaveCount(1);
          await expect(mailRows(page)).toContainText('Unread');
          await expect(mailRows(page)).toContainText(expected[decision].later!.subject);
          await expect(mailRows(page)).toContainText('Later update');
          await activate(mailRows(page));
          await expect(dialog.locator('#aftermath-subject')).toHaveText(expected[decision].later!.subject);
          for (const paragraph of expected[decision].later!.body) {
            await expect(dialog).toContainText(paragraph);
          }
          await expect(dialog).not.toContainText(expected[other].later!.body[0]);
          await expect(dialog).toContainText(expected[decision].subject);
          await activate(dialog.getByRole('button', { name: 'Read the reply' }));
          await expect(dialog).toContainText(expected[decision].review!.replies[decision]);
          expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true);
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
          await page.keyboard.press('Escape');
          await expect(mailRows(page)).toContainText('Opened');
        }
      }
    });

    test('delivers once after further play, survives dismissal, replay, two tabs and backup', async ({ page, context }) => {
      const source = phone ? SHORT_18 : CASE_13;
      const expected = readAftermath(summariseCase(source), {
        ...base, review: { citation: 'B', decision: 'close', filed: true }, laterTold: true,
      })!;
      await page.goto('/');
      await page.evaluate(({ key, completed, id, saved }) => {
        localStorage.setItem(completed, JSON.stringify([id]));
        localStorage.setItem(key, JSON.stringify({ [id]: saved }));
      }, {
        key: CASE_RESULTS_STORAGE_KEY,
        completed: COMPLETED_CASES_STORAGE_KEY,
        id: source.id,
        saved: { ...base, review: { citation: 'B', decision: 'close', filed: true } },
      });
      const secondTab = await context.newPage();
      await secondTab.goto('/');
      await page.reload();

      // Open laterCase in tab 1 and secondLaterCase in tab 2.
      await page.locator(`[data-case-id="${laterCase.id}"]`).click();
      await startWork(page);
      await secondTab.locator(`[data-case-id="${secondLaterCase.id}"]`).click();
      await startWork(secondTab);

      for (let i = 0; i < 3; i++) await requestFile(page);
      await expect(bar(page)).toContainText('Follow-up on an earlier case');
      await expect(bar(page)).toContainText(expected.later!.subject);
      // Dismiss with Later and confirm it stays dismissed after reload while waiting unread in inbox.
      await bar(page).getByText('Later').click();
      await page.reload();
      await expect(bar(page)).toHaveCount(0);

      // Stale second tab spends 3 slots and must NOT redeliver the follow-on.
      for (let i = 0; i < 3; i++) await requestFile(secondTab);
      await expect(bar(secondTab)).toHaveCount(0);
      await secondTab.close();

      await leaveCase(page);
      await expect(mailRows(page)).toHaveCount(1);
      await expect(mailRows(page)).toContainText('Unread');
      await expect(mailRows(page)).toContainText(expected.later!.subject);
      const careerBefore = await page.locator('.pass').innerText();
      await activate(mailRows(page));
      await expect(page.getByRole('dialog')).toContainText(expected.later!.body[0]);
      await page.keyboard.press('Escape');
      await expect(mailRows(page)).toContainText('Opened');
      expect(await page.locator('.pass').innerText()).toBe(careerBefore);

      // Save backup, replay original case, then restore backup and confirm no duplicate delivery.
      await page.getByRole('button', { name: 'Settings' }).click();
      const download = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Save a backup' }).click();
      const backup = await (await download).path();
      await page.keyboard.press('Escape');

      await page.locator(`[data-case-id="${source.id}"]`).click();
      await startWork(page);
      await chooseVerdict(page, 2);
      await fileReport(page);
      await readScore(page);
      await expect(page.getByText(expected.later!.body[0])).toBeVisible();
      await leaveCase(page);

      await page.getByRole('button', { name: 'Settings' }).click();
      const chooser = page.waitForEvent('filechooser');
      await page.getByRole('button', { name: 'Restore a backup' }).click();
      await (await chooser).setFiles(backup);
      await page.getByRole('button', { name: 'Replace everything' }).click();
      await expect(mailRows(page)).toHaveCount(1);
      await expect(mailRows(page)).toContainText('Opened');
      await expect(mailRows(page)).toContainText(expected.later!.subject);
    });

    test('delivers a due follow-on at the end of a career right after filing in the inbox', async ({ page }) => {
      const source = phone ? SHORT_15 : CASE_04;
      const verdict = phone ? 'approve' : 'reject';
      const routeBase: CaseResult = { ...base, verdict };
      const expected = readAftermath(summariseCase(source), {
        ...routeBase, review: { citation: 'B', decision: 'more', filed: true }, laterTold: true,
      })!;
      const actions = expected.review!.actions ?? { close: 'Close the issue', more: 'Ask for more work' };
      await page.goto('/');
      await page.evaluate(({ key, completed, ids, id, saved }) => {
        localStorage.setItem(completed, JSON.stringify(ids));
        localStorage.setItem(key, JSON.stringify({ [id]: saved }));
      }, {
        key: CASE_RESULTS_STORAGE_KEY,
        completed: COMPLETED_CASES_STORAGE_KEY,
        ids: CASE_POOL.map((c) => c.id),
        id: source.id,
        saved: routeBase,
      });
      await page.reload();
      const dialog = page.getByRole('dialog');
      await activate(mailRows(page));
      await activate(dialog.getByRole('button', { name: /^Review the/ }));
      await activate(dialog.getByRole('radio').nth(1));
      await activate(dialog.getByRole('radio', { name: actions.more, exact: true }));
      await activate(dialog.getByRole('button', { name: 'File review' }));
      await expect(dialog).toContainText(expected.review!.replies.more);
      await activate(dialog.getByRole('button', { name: 'Back to work' }));

      // Closing the dialog at end of career delivers the follow-on unread without a replay.
      await expect(mailRows(page)).toHaveCount(1);
      await expect(mailRows(page)).toContainText('Unread');
      await expect(mailRows(page)).toContainText(expected.later!.subject);
      await page.reload();
      await expect(mailRows(page)).toHaveCount(1);
      await expect(mailRows(page)).toContainText('Unread');
      await activate(mailRows(page));
      await expect(dialog).toContainText(expected.later!.body[0]);
      await page.keyboard.press('Escape');
      await expect(mailRows(page)).toContainText('Opened');
    });
  });
}

test('a follow-on letter keeps its subject and earlier letter readable when download fails and retries', async ({ page }) => {
  const { approve, review } = decodeCaseSolution(SHORT_18.encodedSolution).aftermath!;
  await page.goto('/');
  await page.evaluate(({ key, id, saved }) => {
    localStorage.setItem(key, JSON.stringify({ [id]: saved }));
  }, {
    key: CASE_RESULTS_STORAGE_KEY,
    id: SHORT_18.id,
    saved: { ...base, review: { citation: 'B', decision: 'close', filed: true }, laterTold: true },
  });
  await page.reload();
  const dialog = page.getByRole('dialog');
  await page.route('**/assets/short18-*.js', (route) => route.abort());
  await mailRows(page).click();
  await expect(dialog.locator('#aftermath-subject')).toHaveText(review!.later!.close.subject);
  await expect(dialog).toContainText(approve.body[0]);
  await expect(dialog.getByRole('status')).toContainText('Couldn’t load the rest of this letter');
  await page.unroute('**/assets/short18-*.js');
  await dialog.getByRole('button', { name: 'Try again' }).click();
  await expect(dialog).toContainText(review!.later!.close.body[0]);
  await expect(dialog.getByRole('button', { name: 'Try again' })).toHaveCount(0);
});
