import { expect, test, type Locator } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_11 } from '../../case/case11';
import { SHORT_02 } from '../../case/short02';
import { SHORT_03 } from '../../case/short03';
import { SHORT_13 } from '../../case/short13';
import { readAftermath } from '../../src/engine/aftermath';
import { CASE_RESULTS_STORAGE_KEY, type CaseResult } from '../../src/engine/caseSelector';
import { summariseCase } from '../../src/engine/caseSummary';
import { decodeCaseSolution } from '../../src/engine/codec';
import { pickUp, chooseVerdict, fileReport, leaveCase, openLetterBook, readScore, startWork } from './play';

// The newest row only. Unit tests file every answer on every route for the whole pool.
const ROW = [SHORT_13, CASE_11, SHORT_02, SHORT_03];
const tally = { heldUp: 0, total: 0 };
const base: CaseResult = {
  score: 61, caught: 0, totalFindings: 1, wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  aftermathTold: true,
};

for (const phone of [true, false]) {
  const [width, height] = phone ? [320, 568] : [1280, 720];
  test.describe(`Client reviews · ${width}px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height }, hasTouch: phone });
    const activate = (item: Locator) => (phone ? item.tap() : item.press('Space'));

    for (const source of ROW) {
      test(`${source.title} writes back on every route`, async ({ page }) => {
        const summary = summariseCase(source);
        const { aftermath, clauses } = decodeCaseSolution(source.encodedSolution);
        const pick = (covers: boolean) => source.clauses!.find(({ id }) => covers === clauses!.some(
          (c) => aftermath && c.clauseId === id && c.findingId === aftermath.findingId
        ))!.id;
        const conditional = { ...base, verdict: 'approve_with_conditions' as const };
        const routes: CaseResult[] = [
          { ...base, verdict: 'approve' },
          { ...conditional, clauseIds: [] },
          { ...conditional, clauseIds: [pick(!!aftermath)] },
          ...(aftermath ? [{ ...conditional, clauseIds: [pick(false)] }] : []),
          { ...base, verdict: 'reject' },
        ];
        const mail = page.locator('.inbox-list button');
        const dialog = page.getByRole('dialog');
        const button = (name: string | RegExp) => dialog.getByRole('button', { name });
        await page.goto('/');
        for (const [i, route] of routes.entries()) {
          const news = readAftermath(summary, route)!;
          await page.evaluate(({ key, id, route }) => {
            localStorage.setItem(key, JSON.stringify({ [id]: route }));
          }, { key: CASE_RESULTS_STORAGE_KEY, id: source.id, route });
          await page.reload();
          await openLetterBook(page);
          await activate(mail);
          for (const paragraph of news.body) await expect(dialog).toContainText(paragraph);
          const review = news.review;
          if (!review) {
            expect(route.verdict).toBe('reject');
            await expect(dialog.locator('.remediation')).toHaveCount(0);
            continue;
          }
          await expect(dialog).toContainText(review.request);
          await activate(button(/^Review the/));
          await expect(dialog).toContainText(review.claim);
          for (const { feedback } of Object.values(review.evidence)) await expect(dialog).not.toContainText(feedback);
          const citation = (['A', 'B', 'C'] as const)[i % 3];
          const decision = i % 2 ? 'close' : 'more';
          await activate(dialog.getByRole('radio').nth(i % 3));
          const actions = review.actions ?? { close: 'Close the issue', more: 'Ask for more work' };
          await activate(dialog.getByRole('radio', { name: actions[decision], exact: true }));
          if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${source.id}-${width}-${i}-ask.png` });
          await activate(button('File review'));
          await expect(dialog.getByRole('heading', { name: /Reply from/ })).toBeFocused();
          if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${source.id}-${width}-${i}-reply.png` });
          await page.reload();
          await openLetterBook(page);
          await activate(mail);
          await activate(button('Read the reply'));
          await expect(dialog).toContainText(review.replies[decision]);
          await expect(dialog).toContainText(review.evidence[citation].feedback);
          expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true);
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        }
      });

      test(`${source.title} writes after being played`, async ({ page }) => {
        const verdict = phone ? 'reject' : 'approve';
        const news = readAftermath(summariseCase(source), { ...base, verdict })!;
        await page.goto('/');
        await page.evaluate((ids) => {
          localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify(ids));
        }, CASE_POOL.filter((c) => c !== source).map((c) => c.id));
        await page.reload();
        await pickUp(page, 'archive');
        await page.locator(`[data-case-id="${source.id}"]`).click();
        await startWork(page);
        await chooseVerdict(page, phone ? 2 : 0);
        await fileReport(page);
        await readScore(page);
        await leaveCase(page);
        const mail = page.locator('.inbox-list button');
        await openLetterBook(page);
        await expect(mail).toContainText(news.subject);
        await activate(mail);
        await expect(page.getByRole('dialog').locator('.remediation')).toHaveCount(news.review ? 1 : 0);
      });
    }
  });
}
