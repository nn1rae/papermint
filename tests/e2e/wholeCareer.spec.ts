import { expect, test, type Locator, type Page } from '@playwright/test';
import { openLetterBook, pickUp, readPass } from './play';
import { CASE_POOL } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { CASE_04 } from '../../case/case04';
import { CASE_11 } from '../../case/case11';
import { CASE_12 } from '../../case/case12';
import { CASE_13 } from '../../case/case13';
import { SHORT_03 } from '../../case/short03';
import { SHORT_13 } from '../../case/short13';
import { SHORT_18 } from '../../case/short18';
import { readAftermath } from '../../src/engine/aftermath';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY, type CaseResult } from '../../src/engine/caseSelector';
import { summariseCase } from '../../src/engine/caseSummary';

const tally = { heldUp: 1, total: 2 };
const baseResult: CaseResult = {
  score: 76,
  caught: 1,
  totalFindings: 1,
  wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  verdict: 'approve',
  aftermathTold: true,
};

// Long evidence records for testing the review layout.
const LONG_EVIDENCE_CASES = [SHORT_03, SHORT_13, CASE_11];

function buildCareerResults(mode: 'skip-all' | 'mixed'): Record<string, CaseResult> {
  const verdicts = ['approve', 'approve_with_conditions', 'reject'] as const;
  return Object.fromEntries(
    CASE_POOL.map((c, idx) => {
      // Rejection can end a thread without a review. Keep these reviews available in any case order.
      const verdict = LONG_EVIDENCE_CASES.includes(c) ? 'approve' : verdicts[idx % verdicts.length];
      const clauseIds = verdict === 'approve_with_conditions' ? c.clauses?.slice(0, 1).map((cl) => cl.id) ?? [] : [];
      const common: CaseResult = {
        ...baseResult,
        score: 64 + (idx % 5) * 7,
        verdict,
        clauseIds,
        strings: idx % 2,
      };
      if (mode === 'skip-all') {
        return [c.id, { ...common, aftermathRead: false }];
      }
      if (c.id === SHORT_18.id) {
        return [c.id, {
          ...common, verdict: 'approve', aftermathRead: true,
          review: { citation: 'B', decision: 'close', filed: true },
          laterTold: true, laterRead: true,
        }];
      }
      if (c.id === CASE_13.id) {
        return [c.id, {
          ...common, verdict: 'approve', aftermathRead: true,
          review: { citation: 'A', decision: 'more', filed: true },
          laterTold: true, laterRead: false,
        }];
      }
      if (c.id === CASE_04.id) {
        return [c.id, { ...common, verdict: 'approve', aftermathRead: true, review: { citation: 'B' } }];
      }
      if (c.id === CASE_12.id) {
        return [c.id, { ...common, verdict: 'approve', aftermathRead: true }];
      }
      return [c.id, { ...common, aftermathRead: idx % 2 === 0 }];
    })
  );
}

/** The shelf does not count. The cabinet does. */
async function expectKeepsakes(page: Page, count: number) {
  await page.locator('.souvenir-shelf').getByRole('button', { name: 'Curio cabinet' }).click();
  const cabinet = page.getByRole('dialog', { name: 'Curio cabinet' });
  await expect(cabinet).toContainText(`${count} keepsakes`);
  await cabinet.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('.curio-dialog')).toHaveCount(0);
}

for (const phone of [true, false]) {
  const [width, height] = phone ? [320, 568] : [1280, 720];
  test.describe(`Whole career audit · ${width}px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height }, hasTouch: phone });
    const activate = (item: Locator) => (phone ? item.tap() : item.press('Space'));

    test('mixed career matches skip-all career and renders full inbox and long evidence cleanly', async ({ page }) => {
      const allIds = CASE_POOL.map((c) => c.id);
      const skipResults = buildCareerResults('skip-all');
      const mixedResults = buildCareerResults('mixed');

      // 1. Measure the skip-all completed career.
      await page.goto('/');
      await page.evaluate(({ rKey, cKey, results, ids }) => {
        localStorage.setItem(rKey, JSON.stringify(results));
        localStorage.setItem(cKey, JSON.stringify(ids));
      }, { rKey: CASE_RESULTS_STORAGE_KEY, cKey: COMPLETED_CASES_STORAGE_KEY, results: skipResults, ids: allIds });
      await page.reload();

      const skipPass = await readPass(page);
      await pickUp(page, 'archive');
      const skipFolders = await page.locator('[data-case-id]').count();
      expect(skipPass).toContain('Managing Partner');
      // The main game is filed in the week, so the Archive and the last folder are left.
      expect(skipFolders).toBe(CASE_POOL.length - MAIN_GAME.length + 1);
      // The shelf is a separate download, so wait for it.
      await expect(page.locator('[data-souvenir]')).toHaveCount(4);
      await expectKeepsakes(page, CASE_POOL.length);
      await openLetterBook(page);
      await expect(page.locator('.inbox-list button')).toHaveCount(CASE_POOL.length);

      // 2. Compare with the mixed career (drafts, answered letters, unread mail and follow-ons).
      await page.evaluate(({ rKey, cKey, results, ids }) => {
        localStorage.setItem(rKey, JSON.stringify(results));
        localStorage.setItem(cKey, JSON.stringify(ids));
      }, { rKey: CASE_RESULTS_STORAGE_KEY, cKey: COMPLETED_CASES_STORAGE_KEY, results: mixedResults, ids: allIds });
      await page.reload();

      expect(await readPass(page)).toBe(skipPass);
      await expect(page.locator('[data-souvenir]')).toHaveCount(4);
      await expectKeepsakes(page, CASE_POOL.length);
      await pickUp(page, 'archive');
      expect(await page.locator('[data-case-id]').count()).toBe(skipFolders);

      const register = page.getByRole('region', { name: 'The post' });
      const rows = register.locator('.inbox-list button');
      const letter = (title: string) => rows.filter({ hasText: title });
      const dialog = page.getByRole('dialog');
      await openLetterBook(page);
      await expect(rows).toHaveCount(CASE_POOL.length);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

      // 3. Open long evidence reviews in the full inbox and check layout.
      for (const source of LONG_EVIDENCE_CASES) {
        const expected = readAftermath(summariseCase(source), mixedResults[source.id])!;
        expect(expected?.review, source.title).toBeDefined();
        await activate(letter(source.title));
        await activate(dialog.getByRole('button', { name: /^Review the/ }));
        for (const record of Object.values(expected.review!.evidence)) {
          await expect(dialog).toContainText(record.source);
          await expect(dialog).toContainText(record.text);
        }
        expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        await page.keyboard.press('Escape');
      }

      // 4. File CASE_12 at the end of the career and verify its follow-on arrives immediately with no orphaned thread.
      const followOnExpected = readAftermath(summariseCase(CASE_12), {
        ...mixedResults[CASE_12.id],
        review: { citation: 'B', decision: 'close', filed: true },
        laterTold: true,
      })!;
      await activate(letter(CASE_12.title));
      await activate(dialog.getByRole('button', { name: /^Review the/ }));
      await activate(dialog.getByRole('radio').nth(1));
      await activate(dialog.getByRole('radio', { name: followOnExpected.review!.actions!.close, exact: true }));
      await activate(dialog.getByRole('button', { name: 'File review' }));
      await expect(dialog).toContainText(followOnExpected.review!.replies.close);
      await activate(dialog.getByRole('button', { name: 'Back to work' }));

      await expect(letter(CASE_12.title)).toContainText('Sealed');
      await expect(letter(CASE_12.title)).toContainText(followOnExpected.later!.subject);
      await openLetterBook(page, 'Follow-ups');
      await expect(rows).toHaveCount(3);
      expect(await readPass(page)).toBe(skipPass);
    });
  });
}

test('restores pre-review, pilot-era and current backups cleanly through Settings', async ({ page }, testInfo) => {
  const restoreJson = async (name: string, payload: unknown) => {
    const filePath = testInfo.outputPath(name);
    const { writeFileSync } = await import('node:fs');
    writeFileSync(filePath, JSON.stringify(payload, null, 2));
    await page.getByRole('button', { name: 'Settings' }).click();
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Restore a backup' }).click();
    await (await chooser).setFiles(filePath);
    await page.getByRole('button', { name: 'Replace everything' }).click();
  };

  await page.goto('/');

  // 1. Pre-review save (no review/later fields; preserves read receipts and scores).
  await restoreJson('pre-review.json', {
    app: 'papermint',
    version: 1,
    data: {
      [COMPLETED_CASES_STORAGE_KEY]: JSON.stringify([SHORT_18.id, SHORT_03.id]),
      [CASE_RESULTS_STORAGE_KEY]: JSON.stringify({
        [SHORT_18.id]: { ...baseResult, aftermathRead: true },
        [SHORT_03.id]: { ...baseResult, aftermathRead: false },
      }),
    },
  });
  const rows = page.locator('.inbox-list button');
  await openLetterBook(page);
  await expect(rows).toHaveCount(2);
  await expect(rows.filter({ hasText: SHORT_18.title })).toContainText('Opened');
  await expect(rows.filter({ hasText: SHORT_03.title })).toContainText('Sealed');

  // 2. Pilot-era save (SHORT_18 filed, CASE_13 draft, SHORT_03 pre-review).
  await restoreJson('pilot-era.json', {
    app: 'papermint',
    version: 1,
    data: {
      [COMPLETED_CASES_STORAGE_KEY]: JSON.stringify([SHORT_18.id, CASE_13.id, SHORT_03.id]),
      [CASE_RESULTS_STORAGE_KEY]: JSON.stringify({
        [SHORT_18.id]: {
          ...baseResult, aftermathRead: true,
          review: { citation: 'B', decision: 'close', filed: true },
        },
        [CASE_13.id]: {
          ...baseResult, aftermathRead: true,
          review: { citation: 'A' },
        },
        [SHORT_03.id]: { ...baseResult, aftermathRead: true },
      }),
    },
  });
  await openLetterBook(page);
  await expect(rows).toHaveCount(3);
  await expect(rows.filter({ hasText: SHORT_18.title })).toContainText('You closed the issue');
  await expect(rows.filter({ hasText: CASE_13.title })).toContainText('Resume draft');
  await expect(rows.filter({ hasText: SHORT_03.title })).toContainText('Awaiting judgement');

  // 3. Current mixed backup downloaded from the app and restored after clearing storage.
  const allIds = CASE_POOL.map((c) => c.id);
  const mixedResults = buildCareerResults('mixed');
  await page.evaluate(({ rKey, cKey, results, ids }) => {
    localStorage.setItem(rKey, JSON.stringify(results));
    localStorage.setItem(cKey, JSON.stringify(ids));
  }, { rKey: CASE_RESULTS_STORAGE_KEY, cKey: COMPLETED_CASES_STORAGE_KEY, results: mixedResults, ids: allIds });
  await page.reload();
  const careerBefore = await readPass(page);
  await expectKeepsakes(page, CASE_POOL.length);
  const souvenirsBefore = await page.locator('[data-souvenir]').count();

  await page.getByRole('button', { name: 'Settings' }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save a backup' }).click();
  const backupPath = await (await download).path();
  await page.keyboard.press('Escape');

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('.office-desk')).toHaveCount(0);

  await page.getByRole('button', { name: 'Settings' }).click();
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Restore a backup' }).click();
  await (await chooser).setFiles(backupPath);
  await page.getByRole('button', { name: 'Replace everything' }).click();

  await openLetterBook(page);
  await expect(rows).toHaveCount(CASE_POOL.length);
  expect(await readPass(page)).toBe(careerBefore);
  await expect(page.locator('[data-souvenir]')).toHaveCount(souvenirsBefore);
  await expectKeepsakes(page, CASE_POOL.length);
  await openLetterBook(page, 'Follow-ups');
  await expect(rows).toHaveCount(2);
});
