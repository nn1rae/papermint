import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import type { CaseDefinition, Confidence, RiskLevel } from '../../src/engine/types';
import {
  chooseVerdict,
  clipPins,
  fileReport,
  fillGap,
  linesToPin,
  openLetterBook,
  openTab,
  pickUp,
  rateFinding,
  readScore,
  saveFinding,
  startWork,
} from './play';

const VERDICT_INDEX = { approve: 0, approve_with_conditions: 1, reject: 2 } as const;

async function pinTwoSourcesForFinding(page: Page, caseDef: CaseDefinition, findingIndex = 0) {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const sf = solution.findings[findingIndex];
  const initialDocs = new Set(caseDef.initialDocumentIds);
  const pinRegistry = buildPinRegistry(caseDef);

  for (const grp of linesToPin(caseDef, sf)) {
    const { rawPinId } = grp;
    const pinId = pinRegistry.get(rawPinId)?.pinId ?? rawPinId;
    if (grp.sourceId.startsWith('interview:')) {
      const personId = grp.sourceId.replace('interview:', '');
      const person = caseDef.people.find((p) => p.id === personId)!;
      await openTab(page, 'Interviews');
      if (caseDef.people.length > 1) {
        await page.locator('.visitor', { hasText: person.name }).click();
      }
      const book = page.getByRole('button', { name: /^Book a meeting/ });
      if (await book.isVisible()) await book.click();
      const question = person.questions.find((q) => q.responsePinId === rawPinId)!;
      await page.getByRole('button', { name: question.prompt }).click();
      await page.locator(`[data-pin-id="${pinId}"]`).click();
    } else {
      await openTab(page, 'Desk');
      if (!initialDocs.has(grp.sourceId)) {
        const req = caseDef.documentRequests.find((r) => r.documentId === grp.sourceId)!;
        const slip = page.locator('.slip', { hasText: req.title });
        const reqBtn = slip.getByRole('button', { name: /^(Request file|Search)$/ });
        if (await reqBtn.isVisible()) await reqBtn.click();
      }
      await page.locator(`[data-doc-id="${grp.sourceId}"]`).click();
      await page.locator(`[data-pin-id="${pinId}"]`).click();
      await page.getByRole('button', { name: /^Close/ }).click();
    }
  }
}

async function playShortCase(
  page: Page,
  caseDef: CaseDefinition,
  options: {
    mode: 'empty_miss' | 'clean_catch' | 'clean_supplier';
    impactOverride?: RiskLevel;
    confidence?: Confidence;
    rationale?: string;
  }
) {
  await page.locator(`[data-case-id="${caseDef.id}"]`).click();
  await startWork(page);

  const solution = decodeCaseSolution(caseDef.encodedSolution);
  if (options.mode === 'clean_catch') {
    const [sf] = solution.findings;
    await pinTwoSourcesForFinding(page, caseDef, 0);
    await openTab(page, 'Report');
    await fillGap(page, 'evidence', caseDef.statementParts.evidence.find((e) => e.id === sf.evidencePartId)!.text);
    await fillGap(page, 'claim', caseDef.statementParts.claims.find((c) => c.id === sf.claimPartId)!.text);
    await fillGap(page, 'impact', caseDef.statementParts.impacts.find((m) => m.id === sf.impactPartId)!.text);
    await clipPins(page, 2);
    await rateFinding(
      page,
      sf.likelihood,
      options.impactOverride ?? sf.impact,
      sf.csfFunction,
      options.confidence ?? 'certain'
    );
    await saveFinding(page);
  }

  const chosenVerdict = solution.verdict.recommended;
  await chooseVerdict(page, VERDICT_INDEX[chosenVerdict]);
  if (chosenVerdict === 'approve_with_conditions') {
    const clauseList = page.getByRole('group', { name: /On these conditions/ });
    const strongClauses = (solution.clauses ?? []).filter((c) => c.findingId).slice(0, 3);
    for (const sc of strongClauses) {
      const text = caseDef.clauses!.find((c) => c.id === sc.clauseId)!.text;
      await clauseList.getByRole('button', { name: text }).click();
    }
  }
  if (options.rationale) {
    await page.getByRole('textbox', { name: 'Because' }).fill(options.rationale);
  }
  await fileReport(page);
  await readScore(page);
}

const shortWithFindings = CASE_POOL.filter(
  (c) => c.isShort && decodeCaseSolution(c.encodedSolution).findings.length === 1
);
const cleanSupplierShort = CASE_POOL.find(
  (c) => c.isShort && decodeCaseSolution(c.encodedSolution).findings.length === 0
);

test.describe('Colleague memories and optional case history comparison (3B)', () => {
  test('desktop: repeat habit, unrelated clean case, genuine improvement, replay stability and history comparison', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    const [c1, c2, c3, c4, c5] = shortWithFindings;

    // Cases 1 & 2: miss the real problem (not yet 2 prior opportunities -> base notes, not a repeat habit yet)
    await playShortCase(page, c1, { mode: 'empty_miss', rationale: 'Missed on first run.' });
    const firstQuote = await page.locator('.colleague-quote blockquote').innerText();
    expect(firstQuote).toContain('Something got past you');
    await expect(page.getByTestId('aftermath-comparison')).toHaveCount(0); // No post arrived yet!
    await page.getByRole('button', { name: 'All cases' }).click();

    await playShortCase(page, c2, { mode: 'empty_miss' });
    await expect(page.locator('.colleague-quote blockquote')).toContainText('eleven sorts of biscuit');
    await page.getByRole('button', { name: 'All cases' }).click();

    // Case 3: 3rd missed issue -> repeat habit confirmed by Wilbur!
    await playShortCase(page, c3, { mode: 'empty_miss' });
    const c3Quote = (await page.locator('.colleague-quote blockquote').textContent()) ?? '';
    expect(c3Quote).toMatch(/Another folder with a real problem left behind|stopped looking/i);
    await expect(page.locator('.colleague-quote figcaption')).toContainText('Wilbur Rook');
    await page.getByRole('button', { name: 'All cases' }).click();

    // Home screen avoids showing the same missed-issues lesson in both ColleagueQuote and What to work on
    await pickUp(page, 'pass');
    const homeWeakSpots = (await page.getByTestId('weak-spots').textContent()) ?? '';
    const homeQuote = (await page.locator('.career__notes .colleague-quote blockquote').textContent()) ?? '';
    if (homeWeakSpots.includes('You missed')) {
      expect(homeQuote).not.toBe(c3Quote);
    }

    // Unrelated clean supplier case (0 findings) supplies NO evidence of improvement for missed issues
    // The pool has had no clean supplier since 29 December 2026.
    if (cleanSupplierShort) {
      await playShortCase(page, cleanSupplierShort, { mode: 'clean_supplier' });
      const cleanQuote = (await page.locator('.colleague-quote blockquote').textContent()) ?? '';
      expect(cleanQuote).not.toMatch(/You raised every issue/i);
      await page.getByRole('button', { name: 'All cases' }).click();
    }

    // Case 4: 1st clean catch -> still not enough subsequent evidence for improvement
    await playShortCase(page, c4, { mode: 'clean_catch' });
    const c4Quote = (await page.locator('.colleague-quote blockquote').textContent()) ?? '';
    expect(c4Quote).not.toMatch(/You raised every issue/i);
    await page.getByRole('button', { name: 'All cases' }).click();

    // Case 5: 2nd clean catch -> verified improvement!
    await playShortCase(page, c5, { mode: 'clean_catch' });
    await expect(page.locator('.colleague-quote blockquote')).toContainText(
      'You raised every issue in the last two folders that had any.'
    );
    await page.getByRole('button', { name: 'All cases' }).click();

    // Case 1's client post has now arrived in the Risk register -> open optional comparison!
    await openLetterBook(page);
    const register = page.getByRole('region', { name: 'The post' });
    await expect(register).toBeVisible();
    await register.locator('.inbox-list button', { hasText: c1.title }).click();
    const dialog = page.getByRole('dialog');
    const compare = dialog.getByTestId('aftermath-comparison');
    await expect(compare).toBeVisible();
    // Collapsed by default (optional)
    await expect(compare).not.toHaveAttribute('open', '');
    await compare.locator('summary').click();
    await expect(compare).toHaveAttribute('open', '');
    await expect(compare).toContainText('Original advice (first report)');
    await expect(compare).toContainText('Missed on first run.');
    await expect(compare).toContainText('Knowable at the time:');
    await expect(compare).toContainText('never rescored with hindsight');
    await page.keyboard.press('Escape');

    // Replay Case 1 with a 100/100 catch -> Case 1's comparison & colleague memory stay anchored to the first run!
    await page.locator(`[data-case-id="${c1.id}"]`).click();
    await page.getByRole('button', { name: 'Play again', exact: true }).click();
    await page.getByRole('button', { name: 'Delete and play again' }).click();
    await startWork(page);
    const [sf1] = decodeCaseSolution(c1.encodedSolution).findings;
    await pinTwoSourcesForFinding(page, c1, 0);
    await openTab(page, 'Report');
    await fillGap(page, 'evidence', c1.statementParts.evidence.find((e) => e.id === sf1.evidencePartId)!.text);
    await fillGap(page, 'claim', c1.statementParts.claims.find((c) => c.id === sf1.claimPartId)!.text);
    await fillGap(page, 'impact', c1.statementParts.impacts.find((m) => m.id === sf1.impactPartId)!.text);
    await clipPins(page, 2);
    await rateFinding(page, sf1.likelihood, sf1.impact, sf1.csfFunction, 'certain');
    await saveFinding(page);
    const sol1 = decodeCaseSolution(c1.encodedSolution);
    await chooseVerdict(page, VERDICT_INDEX[sol1.verdict.recommended]);
    if (sol1.verdict.recommended === 'approve_with_conditions') {
      const clauseList = page.getByRole('group', { name: /On these conditions/ });
      for (const sc of (sol1.clauses ?? []).filter((c) => c.findingId).slice(0, 3)) {
        const text = c1.clauses!.find((c) => c.id === sc.clauseId)!.text;
        await clauseList.getByRole('button', { name: text }).click();
      }
    }
    await page.getByRole('textbox', { name: 'Because' }).fill('Replay rationale.');
    await fileReport(page);
    await readScore(page);

    await expect(page.getByTestId('debrief-score')).toContainText('100');
    await expect(page.locator('.colleague-quote')).toContainText('On your first report');
    await expect(page.locator('.payslip')).toContainText('From your first report');
    await expect(page.locator('.colleague-quote blockquote')).toHaveText(firstQuote);
    const debriefCompare = page.getByTestId('aftermath-comparison');
    await expect(debriefCompare).toBeVisible();
    await debriefCompare.locator('summary').click();
    await expect(debriefCompare.getByTestId('aftermath-comparison-replay')).toBeVisible();
    await expect(debriefCompare).toContainText('Missed on first run.');
    await expect(debriefCompare).not.toContainText('Replay rationale.');
  });

  test('phone (320x568): case history comparison unfolds cleanly by touch without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const [target] = shortWithFindings;
    const sol = decodeCaseSolution(target.encodedSolution);

    await page.addInitScript(
      ({ resKey, doneKey, id, verdict }) => {
        const zero = { heldUp: 0, total: 0 };
        window.localStorage.setItem(doneKey, JSON.stringify([id]));
        window.localStorage.setItem(
          resKey,
          JSON.stringify({
            [id]: {
              score: 94,
              caught: 1,
              totalFindings: 1,
              wronglyAccused: 0,
              confidence: { hunch: zero, likely: { heldUp: 1, total: 1 }, certain: zero },
              verdict,
              verdictAlignment: 'recommended',
              rationale: 'Backed by two files.',
              aftermathTold: true,
              aftermathRead: false,
            },
          })
        );
      },
      {
        resKey: CASE_RESULTS_STORAGE_KEY,
        doneKey: COMPLETED_CASES_STORAGE_KEY,
        id: target.id,
        verdict: sol.verdict.recommended,
      }
    );

    await page.goto('/');
    await openLetterBook(page);
    const register = page.getByRole('region', { name: 'The post' });
    await register.locator('.inbox-list button').first().click();

    const dialog = page.getByRole('dialog');
    const compare = dialog.getByTestId('aftermath-comparison');
    await expect(compare).toBeVisible();
    await compare.locator('summary').click();
    await expect(compare).toContainText('First-run mark: 94 of 100');
    await expect(compare).toContainText('Backed by two files.');
    await expect(compare).toContainText('never rescored with hindsight');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
  });
});
