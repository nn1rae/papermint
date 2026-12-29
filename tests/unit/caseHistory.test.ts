// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { readAftermath } from '../../src/engine/aftermath';
import { createBackup, parseBackup, restoreBackup } from '../../src/engine/backup';
import { buildHistoryComparison } from '../../src/engine/caseHistory';
import {
  CASE_RESULTS_STORAGE_KEY,
  loadCaseResults,
  markCaseCompleted,
  recordFirstResult,
  saveCaseResult,
  type CaseResult,
} from '../../src/engine/caseSelector';
import { summariseCase } from '../../src/engine/caseSummary';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { buildCommitteeNote } from '../../src/engine/committeeNote';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import type { PlayerFinding, PlayerSubmission } from '../../src/engine/types';

const aftermathCase = CASE_POOL.find((c) => {
  const sol = decodeCaseSolution(c.encodedSolution);
  return sol.aftermath?.review?.later && sol.clauses?.length;
})!;

const cleanCase =
  CASE_POOL.find((c) => decodeCaseSolution(c.encodedSolution).findings.length === 0) ??
  (() => {
    const demoSol = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const clauses = Array.from({ length: 6 }, (_, i) => ({ id: `k-0${i + 1}`, text: `Clause ${i + 1}` }));
    const letter = { subject: 'Quiet quarter', body: ['Everything ran smoothly.'] };
    return {
      ...DEMO_CASE,
      clauses,
      encodedSolution: encodeCaseSolution({
        ...demoSol,
        findings: [],
        aftermath: undefined,
        verdict: { ...demoSol.verdict, recommended: 'approve', arguableAlternative: 'approve_with_conditions', expectedConditions: [] },
        clauses: clauses.map((c) => ({ clauseId: c.id, explanation: `Not needed: ${c.text}` })),
        enquiry: { approve: letter, approve_with_conditions: letter, reject: letter },
      }),
    };
  })();

function stubStorage() {
  const map = new Map<string, string>();
  const storage = {
    get length() {
      return map.size;
    },
    key: (i: number) => [...map.keys()][i] ?? null,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
    clear: () => map.clear(),
  };
  vi.stubGlobal('localStorage', storage);
  Object.defineProperty(window, 'localStorage', { value: storage, configurable: true });
}

describe('Optional case history comparison (3B)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  it('returns null before client post has arrived and never leaks undelivered follow-ups', () => {
    const sol = decodeCaseSolution(aftermathCase.encodedSolution);
    const summary = summariseCase(aftermathCase);
    const result: CaseResult = {
      score: 94,
      caught: sol.findings.length,
      totalFindings: sol.findings.length,
      wronglyAccused: 0,
      confidence: {
        hunch: { heldUp: 0, total: 0 },
        likely: { heldUp: 1, total: 1 },
        certain: { heldUp: 0, total: 0 },
      },
      verdict: sol.verdict.recommended,
      verdictAlignment: 'recommended',
      aftermathTold: false,
      laterTold: false,
    };

    const news = readAftermath(summary, result);
    // Not delivered yet -> comparison MUST be null!
    expect(buildHistoryComparison(aftermathCase, result, news)).toBeNull();

    // Once first letter arrives (aftermathTold: true) and review is filed, but laterTold is still false:
    const deliveredFirst: CaseResult = {
      ...result,
      aftermathTold: true,
      review: { citation: 'A', decision: 'close', filed: true },
      laterTold: false,
    };
    const newsFirst = readAftermath(summary, deliveredFirst)!;
    const compFirst = buildHistoryComparison(aftermathCase, deliveredFirst, newsFirst)!;
    expect(compFirst).not.toBeNull();
    expect(compFirst.eventualOutcome.firstLetterSubject).toBe(newsFirst.subject);
    expect(compFirst.eventualOutcome.laterLetterSubject).toBeUndefined();
    expect(compFirst.eventualOutcome.reviewSummary).toContain('Follow-up review filed');

    // Once laterTold is true, the arrived later letter appears.
    const deliveredLater: CaseResult = { ...deliveredFirst, laterTold: true };
    const newsLater = readAftermath(summary, deliveredLater)!;
    const compLater = buildHistoryComparison(aftermathCase, deliveredLater, newsLater)!;
    expect(compLater.eventualOutcome.laterLetterSubject).toBe(newsLater.later!.subject);
  });

  it('compares original advice, knowable evidence and outcome without rescoring or confusing replays', () => {
    stubStorage();
    const sol = decodeCaseSolution(aftermathCase.encodedSolution);
    const summary = summariseCase(aftermathCase);
    const targetFinding = sol.findings.find((f) => f.id === sol.aftermath!.findingId)!;

    // First run: player proves the key finding, approves with strong conditions and writes a rationale
    const firstFinding: PlayerFinding = {
      id: 'pf-1',
      pinIds: targetFinding.evidenceGroups.slice(0, 2).map((g) => g.pinIds[0]),
      claimPartId: targetFinding.claimPartId,
      evidencePartId: targetFinding.evidencePartId,
      impactPartId: targetFinding.impactPartId,
      likelihood: targetFinding.likelihood,
      impact: targetFinding.impact,
      csfFunction: targetFinding.csfFunction,
      confidence: 'certain',
    };
    const strongClauseIds = (sol.clauses ?? [])
      .filter((c) => c.findingId)
      .slice(0, 3)
      .map((c) => c.clauseId);
    const firstSub: PlayerSubmission = {
      verdict: 'approve_with_conditions',
      conditions: 'Verify remediation before go-live.',
      clauseIds: strongClauseIds,
      rationale: 'Key risk proved from two files; enforce before launch.',
      submittedAtSlot: 4,
      scoringVersion: 5,
    };
    const firstEval = evaluateCaseSubmission(aftermathCase, sol, [firstFinding], firstSub);
    recordFirstResult(aftermathCase.id, firstEval, firstSub, 0, undefined, false);
    markCaseCompleted(aftermathCase.id);

    // Simulate replay with a completely different (0-finding reject) submission
    const replaySub: PlayerSubmission = {
      verdict: 'reject',
      conditions: '',
      rationale: 'Replay rationale that must never replace first run.',
      submittedAtSlot: 1,
      scoringVersion: 5,
    };
    const replayEval = evaluateCaseSubmission(aftermathCase, sol, [], replaySub);
    recordFirstResult(aftermathCase.id, replayEval, replaySub, 0);

    // Client post arrives
    const stored = loadCaseResults()[aftermathCase.id];
    saveCaseResult(aftermathCase.id, { ...stored, aftermathTold: true });
    const delivered = loadCaseResults()[aftermathCase.id];
    const news = readAftermath(summary, delivered)!;

    const comp = buildHistoryComparison(aftermathCase, delivered, news)!;
    // Anchored strictly to the first report, never the replay!
    expect(comp.originalAdvice.verdict).toBe('approve_with_conditions');
    expect(comp.originalAdvice.score).toBe(firstEval.normalizedScore);
    expect(comp.originalAdvice.rationale).toBe('Key risk proved from two files; enforce before launch.');
    expect(comp.originalAdvice.conditionNote).toBe('Verify remediation before go-live.');
    expect(comp.originalAdvice.clauses.length).toBeGreaterThan(0);

    // Shows pinned evidence sources and what was knowable at the time
    expect(comp.originalEvidence.findings).toHaveLength(1);
    expect(comp.originalEvidence.findings[0].title).toBe(targetFinding.title);
    expect(comp.originalEvidence.findings[0].sources.length).toBeGreaterThanOrEqual(2);
    expect(comp.knowableAtTheTime.sources.length).toBeGreaterThanOrEqual(2);
    expect(comp.knowableAtTheTime.inTheFiles).toContain(targetFinding.title);
    expect(comp.knowableAtTheTime.notKnowableThen).toMatch(/could not be known/i);

    // Explicit hindsight principle: never rescores
    expect(comp.hindsightNote).toContain(`${firstEval.normalizedScore} of 100`);
    expect(comp.hindsightNote).toMatch(/never rescored with hindsight/i);
    expect(comp.hindsightNote).toMatch(/unlucky/i);

    // Backup round-trips all new optional CaseResult fields cleanly
    const { file, complete } = createBackup({
      [CASE_RESULTS_STORAGE_KEY]: JSON.stringify({ [aftermathCase.id]: delivered }),
    });
    expect(complete).toBe(true);
    const parsed = parseBackup(file);
    expect(JSON.parse(parsed[CASE_RESULTS_STORAGE_KEY])[aftermathCase.id]).toEqual(delivered);
    window.localStorage.clear();
    restoreBackup(parsed);
    const restored = loadCaseResults()[aftermathCase.id];
    expect(restored.linkedIssueMissed).toBe(false);
    expect(buildHistoryComparison(aftermathCase, restored, readAftermath(summary, restored))).toEqual(comp);

    // The same mark and verdict can accompany different advice or evidence.
    const input = { solution: sol, evaluation: firstEval, submission: firstSub, findings: [firstFinding], firstResult: restored };
    expect(buildCommitteeNote(input).replayNote).toBeUndefined();
    expect(buildCommitteeNote({ ...input, submission: { ...firstSub, rationale: 'Different advice.' } }).replayNote)
      .toContain('first run');
    const changedPins = [{ ...firstFinding, pinIds: [...firstFinding.pinIds].reverse() }];
    const sameScore = evaluateCaseSubmission(aftermathCase, sol, changedPins, firstSub);
    expect(sameScore.normalizedScore).toBe(firstEval.normalizedScore);
    expect(buildCommitteeNote({ ...input, evaluation: sameScore, findings: changedPins }).replayNote).toContain('first run');
  });

  it('does not praise an empty rejection or infer an omission from unavailable evidence', () => {
    const summary = summariseCase(aftermathCase);
    const sol = decodeCaseSolution(aftermathCase.encodedSolution);
    const empty = { heldUp: 0, total: 0 };
    const result: CaseResult = {
      verdict: 'reject', score: 4, caught: 0, totalFindings: sol.findings.length, wronglyAccused: 0,
      confidence: { hunch: empty, likely: empty, certain: empty }, aftermathTold: true,
    };
    const comparison = buildHistoryComparison(aftermathCase, result, readAftermath(summary, result))!;
    expect(comparison.knowableAtTheTime.yourCoverage).toContain('does not say');
    expect(comparison.hindsightNote).not.toContain('judged the file soundly');
  });

  it('handles clean suppliers and old saves lacking firstFindings or rationale', () => {
    const summary = summariseCase(cleanCase);
    const oldSaveResult: CaseResult = {
      score: 100,
      caught: 0,
      totalFindings: 0,
      wronglyAccused: 0,
      confidence: {
        hunch: { heldUp: 0, total: 0 },
        likely: { heldUp: 0, total: 0 },
        certain: { heldUp: 0, total: 0 },
      },
      verdict: 'approve',
      aftermathTold: true,
    };
    const news = readAftermath(summary, oldSaveResult)!;
    const comp = buildHistoryComparison(cleanCase, oldSaveResult, news)!;
    expect(comp.originalAdvice.alignment).toBe('recommended');
    expect(comp.originalAdvice.rationale).toBeUndefined();
    expect(comp.originalEvidence.findings).toEqual([]);
    expect(comp.originalEvidence.summaryLine).toMatch(/no findings/i);
    expect(comp.knowableAtTheTime.inTheFiles).toMatch(/Nothing in the original papers/i);
    expect(comp.hindsightNote).toMatch(/soundly on what was knowable at the time/i);
    expect(comp.hindsightNote).toMatch(/never rescored with hindsight/i);
  });
});
