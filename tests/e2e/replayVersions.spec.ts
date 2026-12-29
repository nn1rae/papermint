import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { REPLAY_LOADERS } from '../../case/index';
import { CASE_POOL } from '../../case/all';
import { ACTIVE_CASE_STORAGE_KEY, CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import { caseSlot, createInitialGameState, STORAGE_PREFIX } from '../../src/engine/storage';
import { bookMeeting, chooseVerdict, fileReport, leaveCase, openTab, readScore, startWork } from './play';

const get = (page: Page, key: string) => page.evaluate(k => localStorage.getItem(k), key);
const fits = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

test('a saved edition unavailable in this build never opens the published papers instead', async ({ page }) => {
  const original = CASE_POOL[0];
  const slot = caseSlot(original.id, 99999);
  const state = JSON.stringify(createInitialGameState({ ...original, replayVersion: 99999 }));
  await page.goto('/');
  await page.evaluate(([active, completed, prefix, id, slot, state]) => {
    localStorage.setItem(active, slot);
    localStorage.setItem(completed, JSON.stringify([id]));
    localStorage.setItem(prefix + slot, state);
  }, [ACTIVE_CASE_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY, STORAGE_PREFIX, original.id, slot, state]);
  await page.reload();
  await expect(page.getByRole('alert')).toContainText('did not load');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  expect(await get(page, STORAGE_PREFIX + original.id)).toBeNull();
  expect(await get(page, STORAGE_PREFIX + slot)).toBe(state);
  await leaveCase(page);
  await page.locator(`[data-case-id="${original.id}"]`).click();
  await expect(page.locator('.brief__words')).toContainText(original.briefLeadText);
  expect(await get(page, STORAGE_PREFIX + slot)).toBe(state);
});

// Exercise one of each length as editions enter the registry. The case-specific routes live separately.
for (const quick of [true, false]) {
  const replay = REPLAY_LOADERS.find(r => CASE_POOL.some(c => c.id === r.caseId && Boolean(c.isShort) === quick));
  if (!replay) continue;
  const { caseId: id, version, load } = replay;
  const original = CASE_POOL.find(c => c.id === id)!;
  const slot = caseSlot(id, version);
  for (const width of [360, 1280]) {
    test.describe(`${width}px · ${id}`, () => {
      test.use({ viewport: { width, height: 800 }, hasTouch: width === 360 });
      test('chooses, resumes, marks and restarts only the requested edition', async ({ page }) => {
        test.slow();
        const papers = await load();
        const solution = decodeCaseSolution(papers.encodedSolution);
        const fresh = page.getByRole('button', { name: `Try a fresh version of ${original.title}` });
        await page.goto('/');
        await expect(page.locator('#case-select-title')).toBeVisible();
        await expect(fresh).toHaveCount(0);
        // A shared link also opens an original in a still-locked archive.
        await page.goto(`/#case=${id}`);
        await page.keyboard.press('Escape');
        await expect(page.locator('.brief__words')).toContainText(original.briefLeadText);
        await startWork(page);
        await chooseVerdict(page, decodeCaseSolution(original.encodedSolution).verdict.recommended === 'approve' ? 2 : 0);
        await page.locator('#rationale-textarea').fill('First advice on file.');
        await fileReport(page);
        await readScore(page);
        // A delivered letter to compare, plus another due for delivery in a future case.
        await page.evaluate(([key, id, other]) => {
          const results = JSON.parse(localStorage.getItem(key)!);
          results[other] = { ...results[id], aftermathTold: false };
          results[id].aftermathTold = true;
          localStorage.setItem(key, JSON.stringify(results));
        }, [CASE_RESULTS_STORAGE_KEY, id, CASE_POOL.find(c => !REPLAY_LOADERS.some(r => r.caseId === c.id))!.id]);
        const history = await get(page, CASE_RESULTS_STORAGE_KEY);
        const originalSave = await get(page, STORAGE_PREFIX + id);
        const completed = await get(page, COMPLETED_CASES_STORAGE_KEY);
        await expect(page.getByRole('button', { name: 'Play again', exact: true })).toBeVisible();
        await expect(fresh).toBeVisible();
        await leaveCase(page);
        await expect(fresh).toBeVisible();
        await fits(page);
        if (width === 360) await fresh.tap();
        else await fresh.press('Enter');
        await expect(page.locator('.brief__words')).toContainText(papers.briefLeadText);
        await expect(page.getByText('Fresh version', { exact: true })).toBeVisible();
        await fits(page);
        await startWork(page);
        await page.locator('[data-doc-id]').first().click();
        await page.locator('.white-sheet [data-pin-id]').first().click();
        await page.keyboard.press('Escape');
        await openTab(page, 'Interviews');
        await bookMeeting(page);
        await page.locator('.ask__question').first().click();
        await chooseVerdict(page, ['approve', 'approve_with_conditions', 'reject'].indexOf(solution.verdict.recommended));
        await page.locator('#rationale-textarea').fill('Check the papers again.');
        const saved = JSON.parse((await get(page, STORAGE_PREFIX + slot))!);
        expect(saved.askedQuestionIds).toHaveLength(1);
        expect(saved.pins).toHaveLength(1);
        expect(await get(page, ACTIVE_CASE_STORAGE_KEY)).toBe(slot);
        await page.reload();
        await expect(page.locator('.nav-tab', { hasText: 'Board' })).toContainText('1');
        await page.evaluate(id => { location.hash = 'case=' + id; }, id);
        const question = page.getByRole('dialog', { name: 'Leave this case?' });
        await expect(question).toContainText('original version');
        await question.getByRole('button', { name: 'Leave it' }).click();
        await expect(page.getByTestId('debrief-career')).toBeVisible();
        await leaveCase(page);
        const resume = page.locator(`[data-case-id="${slot}"]`);
        await expect(resume).toContainText('Fresh version');
        await fits(page);
        await resume.click();
        await page.keyboard.press('Escape');
        await openTab(page, 'Report');
        await page.locator('.report__tab--verdict').click();
        await expect(page.locator('#rationale-textarea')).toHaveValue(saved.draftRationale);
        await fileReport(page);
        const score = await readScore(page);
        const filed = JSON.parse((await get(page, STORAGE_PREFIX + slot))!);
        expect(filed.transcripts).toEqual(saved.transcripts);
        expect(score).toBe(evaluateCaseSubmission(papers, solution, [], filed.submission).normalizedScore);
        await expect(page.getByTestId('debrief-career')).toHaveCount(0);
        const comparison = page.getByTestId('aftermath-comparison');
        // readScore reads the accessible total before the visible count has settled.
        await expect(page.locator('.debrief-score__stamp--down')).toBeVisible();
        const toggle = comparison.locator('summary');
        await toggle.scrollIntoViewIfNeeded();
        await expect(toggle).toBeInViewport();
        await toggle.click();
        await expect(comparison).toHaveJSProperty('open', true);
        await expect(comparison).toContainText('First advice on file.');
        await expect(comparison).not.toContainText(saved.draftRationale);
        await expect(page.getByTestId('aftermath-comparison-replay')).toBeVisible();
        await expect(page.getByTestId('risk-report')).toContainText('Fresh version');
        await fits(page);
        const download = page.waitForEvent('download');
        await page.getByRole('button', { name: /Export my notes/ }).click();
        const notes = await download;
        expect(notes.suggestedFilename()).toContain(slot);
        expect(readFileSync(await notes.path(), 'utf8')).toContain(saved.pins[0].text);
        await page.reload();
        await expect(page.getByRole('button', { name: 'Open original version' })).toBeVisible();
        await expect(page.locator('.debrief-score__stamp--down')).toBeVisible();
        const restart = page.getByRole('button', { name: 'Play again', exact: true });
        await restart.scrollIntoViewIfNeeded();
        await expect(restart).toBeInViewport();
        await restart.click();
        const confirm = page.getByRole('button', { name: 'Delete and play again' });
        await expect(confirm).toBeVisible();
        await confirm.click();
        await expect(page.locator('.brief__words')).toContainText(papers.briefLeadText);
        expect(await get(page, ACTIVE_CASE_STORAGE_KEY)).toBe(slot);
        expect(await get(page, STORAGE_PREFIX + id)).toBe(originalSave);
        expect(await get(page, CASE_RESULTS_STORAGE_KEY)).toBe(history);
        expect(await get(page, COMPLETED_CASES_STORAGE_KEY)).toBe(completed);
      });
    });
  }
}
