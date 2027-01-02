import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import { ACTIVE_CASE_STORAGE_KEY } from '../../src/engine/caseSelector';
import { CSF_FUNCTION_NAMES } from '../../src/engine/frameworks';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import type { CaseDefinition, Confidence, NistCsfFunction, RiskLevel } from '../../src/engine/types';
import {
  chooseVerdict,
  clipPins,
  fileReport,
  fillGap,
  hearCommittee,
  linesToPin,
  openTab,
  rateFinding,
  readScore,
  saveFinding,
  startWork,
} from './play';

const VERDICT_INDEX = { approve: 0, approve_with_conditions: 1, reject: 2 } as const;

async function pinCaseInStorage(page: Page, caseId: string) {
  await page.addInitScript(
    ([key, id]) => {
      window.localStorage.setItem(key, id);
    },
    [ACTIVE_CASE_STORAGE_KEY, caseId]
  );
}

/** Pins two valid evidence items (from two separate sources) for the given finding in a short case. */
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

async function fileOneFinding(
  page: Page,
  caseDef: CaseDefinition,
  options: {
    confidence?: Confidence;
    csf?: NistCsfFunction;
    likelihood?: RiskLevel;
    impact?: RiskLevel;
    verdictOverride?: keyof typeof VERDICT_INDEX;
  } = {}
) {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const [sf] = solution.findings;
  const claim = caseDef.statementParts.claims.find((c) => c.id === sf.claimPartId)!.text;
  const evidence = caseDef.statementParts.evidence.find((e) => e.id === sf.evidencePartId)!.text;
  const impactText = caseDef.statementParts.impacts.find((m) => m.id === sf.impactPartId)!.text;

  await pinTwoSourcesForFinding(page, caseDef, 0);
  await openTab(page, 'Report');
  await fillGap(page, 'evidence', evidence);
  await fillGap(page, 'claim', claim);
  await fillGap(page, 'impact', impactText);
  await clipPins(page, 2);
  await rateFinding(
    page,
    options.likelihood ?? sf.likelihood,
    options.impact ?? sf.impact,
    options.csf ?? sf.csfFunction,
    options.confidence ?? 'certain'
  );
  await saveFinding(page);

  const chosenVerdict = options.verdictOverride ?? solution.verdict.recommended;
  await chooseVerdict(page, VERDICT_INDEX[chosenVerdict]);
  if (chosenVerdict === 'approve_with_conditions') {
    const clauseList = page.getByRole('group', { name: /On these conditions/ });
    const strongClauses = (solution.clauses ?? []).filter((c) => c.findingId).slice(0, 3);
    for (const sc of strongClauses) {
      const text = caseDef.clauses!.find((c) => c.id === sc.clauseId)!.text;
      await clauseList.getByRole('button', { name: text }).click();
    }
  }
  await fileReport(page);
}

/** Finds a 1-finding short case so a single 2-point deduction produces the 94/100 score. */
const singleFindingShort = CASE_POOL.find(
  (c) => c.isShort && decodeCaseSolution(c.encodedSolution).findings.length === 1
)!;

test.describe('Debrief committee note and jump-return (3A)', () => {
  for (const [width, likelihood] of [[1280, 'medium'], [320, 'low']] as const) {
    test(`${width}px: the lantern case explains both ratings before the deduction`, async ({ page }) => {
      const lantern = CASE_POOL.find((c) => c.id === 'osierworks-paperfleet-2028')!;
      const [finding] = decodeCaseSolution(lantern.encodedSolution).findings;
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await pinCaseInStorage(page, lantern.id);
      await page.goto('/');
      await startWork(page);
      await fileOneFinding(page, lantern, { likelihood, impact: 'high' });
      await hearCommittee(page);

      for (const view of ['.review__verdict', '.marked'] as const) {
        const ratings = page.locator(`${view} .rating-review`);
        await expect(ratings.locator('dd')).toHaveText([finding.likelihoodReason, finding.impactReason]);
        await expect(ratings.locator('dt')).toContainText([`You chose ${likelihood}`, 'You chose high']);
        await expect(ratings.locator('dl ~ .rating-review__score')).toContainText(
          likelihood === 'medium' ? '−6 points' : '−9 points'
        );
        await expect(ratings.locator('dd').first()).toBeVisible();
        await expect(ratings.locator('dd').last()).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        if (view === '.review__verdict') {
          const next = page.getByRole('button', { name: 'See your score' });
          const box = (await ratings.boundingBox())!;
          expect(box.y + box.height).toBeLessThan((await next.boundingBox())!.y);
          await next.click();
        }
      }

      await page.getByTestId('committee-note').getByRole('button', { name: new RegExp(finding.title) }).click();
      const marked = page.locator('.marked.is-jump-target');
      await expect(marked.locator('details.fold')).not.toHaveAttribute('open', '');
      await marked.getByText('The evidence and the controls').click();
      await expect(marked.locator('details.fold')).toContainText(finding.evidenceGroups[0].explanation);
      await expect(marked.locator('details.fold')).not.toContainText(finding.likelihoodReason);
      await expect(marked.locator('details.fold')).not.toContainText(finding.impactReason);
    });
  }

  test('desktop: explains a 94/100 mark before Next case, jumps to the marked finding and returns cleanly', async ({
    page, browserName,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await pinCaseInStorage(page, singleFindingShort.id);
    await page.goto('/');
    await startWork(page);

    // Play through committee stamping (not skipping) with confidence = likely -> 33/35 = 94/100
    await fileOneFinding(page, singleFindingShort, { confidence: 'likely' });
    await hearCommittee(page);
    await expect(page.getByRole('heading', { name: 'The committee reads your report' })).toBeVisible();
    const stampBtn = page.getByRole('button', { name: 'Stamp it' });
    if (await stampBtn.isVisible()) await stampBtn.click();
    await page.getByRole('button', { name: 'See your score' }).click();

    await expect(page.getByTestId('debrief-score')).toContainText('94');
    const note = page.getByTestId('committee-note');
    await expect(note).toBeVisible();
    await expect(note).toContainText('likely');
    await expect(note).toContainText('certain');

    // Committee note sits beside the score and above Next case on desktop
    const scoreBox = await page.getByTestId('debrief-score').boundingBox();
    const noteBox = await note.boundingBox();
    const nextBtn = page.getByRole('button', { name: 'Next case' });
    const nextBox = await nextBtn.boundingBox();
    expect(scoreBox).not.toBeNull();
    expect(noteBox).not.toBeNull();
    expect(nextBox).not.toBeNull();
    expect(noteBox!.x).toBeGreaterThan(scoreBox!.x);
    expect(noteBox!.y + noteBox!.height).toBeLessThanOrEqual(nextBox!.y + 4);

    // Jump to the exact marked finding and return without losing focus/place
    const jump = note.locator('.committee-note__jump').first();
    await jump.focus();
    await page.keyboard.press('Enter');
    const target = page.locator('.marked.is-jump-target');
    await expect(target).toBeVisible();
    await expect(target).toBeFocused();
    await expect(target.getByRole('button', { name: /Back to score summary/ })).toBeVisible();

    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(target.getByRole('button', { name: /Back to score summary/ })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('.marked.is-jump-target')).toHaveCount(0);
    await expect(jump).toBeFocused();

    // Preserved controls: breakdown, model answer fold, career payslip, exports and replay
    await expect(page.getByTestId('debrief-career')).toBeVisible();
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export my notes (.md)' }).click();
    const notes = readFileSync(await (await download).path(), 'utf8');
    expect(notes).toContain('**Confidence:** LIKELY');
    expect(notes).toContain('**Supporting Pins:**');
    expect(notes).not.toContain('Committee note');
    expect(notes).not.toContain(decodeCaseSolution(singleFindingShort.encodedSolution).verdict.modelRationale);
    await expect(page.getByRole('button', { name: 'Copy my result' })).toBeVisible();
    await page.getByText('Compare your reasons with the model answer').click();
    await expect(page.getByText('What a senior analyst wrote')).toBeVisible();
  });

  test('phone (320x568): keeps Next case prominent, jumps to missed issue/verdict and returns via Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await pinCaseInStorage(page, singleFindingShort.id);
    await page.goto('/');
    await startWork(page);

    // File with no findings and the wrong verdict -> missed issue + wrong verdict -> 0/100
    const solution = decodeCaseSolution(singleFindingShort.encodedSolution);
    const wrongVerdict = (['approve', 'approve_with_conditions', 'reject'] as const).find(
      (v) => v !== solution.verdict.recommended && v !== solution.verdict.arguableAlternative
    )!;
    await chooseVerdict(page, VERDICT_INDEX[wrongVerdict]);
    await fileReport(page);
    await readScore(page);

    await expect(page.getByTestId('debrief-score')).toContainText('0');
    const note = page.getByTestId('committee-note');
    await expect(note).toBeVisible();
    await expect(note).toContainText(solution.findings[0].title);

    // No horizontal overflow on a 320px phone
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);

    // Committee note sits directly below the score, and Next case is prominent and below the note
    const scoreBox = await page.getByTestId('debrief-score').boundingBox();
    const noteBox = await note.boundingBox();
    const nextBtn = page.getByRole('button', { name: 'Next case' });
    const nextBox = await nextBtn.boundingBox();
    expect(noteBox!.y).toBeGreaterThanOrEqual(scoreBox!.y + scoreBox!.height - 4);
    expect(nextBox!.width).toBeGreaterThanOrEqual(140);
    expect(nextBox!.height).toBeGreaterThanOrEqual(40);
    expect(nextBox!.y).toBeGreaterThanOrEqual(noteBox!.y + noteBox!.height - 4);

    // Jump to the missed issue (opens its details fold), then return via Escape
    const missedJump = note.getByRole('button', { name: /Open missed issue/ });
    await missedJump.click();
    const target = page.locator('.marked.is-jump-target');
    await expect(target).toBeFocused();
    await expect(target.locator('details.fold')).toHaveAttribute('open', '');

    await page.keyboard.press('Escape');
    await expect(page.locator('.marked.is-jump-target')).toHaveCount(0);
    await expect(missedJump).toBeFocused();

    // Jump to verdict explanation and return via button
    const verdictJump = note.getByRole('button', { name: /Open verdict/ });
    await verdictJump.click();
    await expect(page.locator('#mark-verdict.is-jump-target')).toBeFocused();
    await page.locator('#mark-verdict').getByRole('button', { name: /Back to score summary/ }).click();
    await expect(verdictJump).toBeFocused();
  });

  test('replay whose result differs from the first run explains the replay and notes the first run', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await pinCaseInStorage(page, singleFindingShort.id);
    await page.goto('/');
    await startWork(page);

    // First run: 0/100 (empty report + wrong verdict)
    const solution = decodeCaseSolution(singleFindingShort.encodedSolution);
    const wrongVerdict = (['approve', 'approve_with_conditions', 'reject'] as const).find(
      (v) => v !== solution.verdict.recommended && v !== solution.verdict.arguableAlternative
    )!;
    await chooseVerdict(page, VERDICT_INDEX[wrongVerdict]);
    await fileReport(page);
    const first = await readScore(page);
    expect(first).toBe(0);
    await expect(page.getByTestId('committee-note-replay')).toHaveCount(0);

    // Replay: perfect 100/100
    await page.getByRole('button', { name: 'Play again', exact: true }).click();
    await page.getByRole('button', { name: 'Delete and play again' }).click();
    await startWork(page);
    await fileOneFinding(page, singleFindingShort, { confidence: 'certain' });
    await readScore(page);

    await expect(page.getByTestId('debrief-score')).toContainText('100');
    await expect(page.getByTestId('committee-note')).toContainText('held up in full');
    await expect(page.getByTestId('committee-note-replay')).toContainText('0 of 100');
  });
});

test.describe('Opening report on a small touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 568 }, reducedMotion: 'reduce' });

  test('a different control classification explains the same 94 and opens its evidence', async ({ page }) => {
    const opening = CASE_POOL.find((c) => c.id === 'kevin-thrupling-it-2027')!;
    const [issue] = decodeCaseSolution(opening.encodedSolution).findings;
    const chosen = issue.csfFunction === 'RC' ? 'PR' : 'RC';
    await pinCaseInStorage(page, opening.id);
    await page.goto('/');
    await startWork(page);
    await fileOneFinding(page, opening, { csf: chosen });
    await readScore(page);

    await expect(page.getByTestId('debrief-score')).toContainText('Score: 94 / 100');
    const note = page.getByTestId('committee-note');
    await expect(note).toContainText(CSF_FUNCTION_NAMES[chosen]);
    await expect(note).toContainText(CSF_FUNCTION_NAMES[issue.csfFunction]);
    const jump = note.getByRole('button', { name: /Open/ });
    await jump.tap();
    const marked = page.locator('.marked.is-jump-target');
    await expect(marked).toBeFocused();
    await expect(marked.locator('.marked__note')).toContainText('−2');
    await expect(marked.locator('.rating-review')).toHaveCount(0);
    await expect(marked.locator('details.fold')).toContainText(issue.likelihoodReason);
    await expect(marked.locator('details.fold')).toContainText(issue.impactReason);
    await expect(marked.getByText(`Why ${CSF_FUNCTION_NAMES[issue.csfFunction]}`)).toBeVisible();
    await expect(marked.locator('details.fold')).toHaveAttribute('open', '');
    await marked.getByRole('button', { name: /Back to score summary/ }).tap();
    await expect(jump).toBeFocused();
    await expect(jump).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
