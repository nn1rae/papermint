// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { CASE_POOL } from '../../case/all';
import {
  latestNote,
  NOOR,
  noteAbout,
  readCareerStep,
  SELWYN,
  WILBUR,
} from '../../src/engine/career';
import { detectHabits } from '../../src/engine/colleagueMemory';
import {
  CASE_RESULTS_STORAGE_KEY,
  COMPLETED_CASES_STORAGE_KEY,
  loadCaseResults,
  markCaseCompleted,
  recordFirstResult,
  type CaseResult,
} from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import type { PlayerSubmission } from '../../src/engine/types';
import { listWeakSpots, listWeakSpotTopics, type Judgement } from '../../src/engine/weakSpots';

const zero = { heldUp: 0, total: 0 };

const makeResult = (patch: Partial<CaseResult> = {}): CaseResult => ({
  score: 85,
  caught: 1,
  totalFindings: 1,
  wronglyAccused: 0,
  confidence: { hunch: zero, likely: zero, certain: { heldUp: 1, total: 1 } },
  verdict: 'reject',
  verdictAlignment: 'recommended',
  judgements: [{ csf: 'PR', rated: { likelihood: 0, impact: 0, csf: 'PR' } }],
  ...patch,
});

const cleanSupplierResult = (patch: Partial<CaseResult> = {}): CaseResult => ({
  score: 100,
  caught: 0,
  totalFindings: 0,
  wronglyAccused: 0,
  confidence: { hunch: zero, likely: zero, certain: zero },
  verdict: 'approve',
  verdictAlignment: 'recommended',
  judgements: [],
  ...patch,
});

const impactLow = (delta = -1): Judgement => ({
  csf: 'PR',
  rated: { likelihood: 0, impact: delta, csf: 'PR' },
});

const accurateJudgement = (): Judgement => ({
  csf: 'PR',
  rated: { likelihood: 0, impact: 0, csf: 'PR' },
});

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

describe('Colleague memories and repeat-habit detection (3B)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  it('requires at least two comparable prior opportunities before naming a repeat habit', () => {
    const lowImpact = makeResult({ score: 75, judgements: [impactLow(-1)] });

    // 0 prior cases: no habit
    expect(detectHabits([lowImpact])).toEqual([]);
    expect(noteAbout([lowImpact]).kind).toBe('note');

    // 1 prior case: still only 1 prior opportunity -> no habit
    expect(detectHabits([lowImpact, lowImpact])).toEqual([]);
    expect(noteAbout([lowImpact, lowImpact]).kind).toBe('note');

    // 2 comparable prior opportunities + repeat on 3rd case -> habit fires
    const thirdSignals = detectHabits([lowImpact, lowImpact, lowImpact]);
    expect(thirdSignals).toEqual([
      expect.objectContaining({ habitId: 'impact_low', status: 'repeat', priorSlipCases: 2 }),
    ]);
    const thirdNote = noteAbout([lowImpact, lowImpact, lowImpact]);
    expect(thirdNote.kind).toBe('habit');
    expect(thirdNote.topic).toBe('impact_low');
    expect(thirdNote.from).toBe(NOOR);
    expect(thirdNote.text).toMatch(/harm|client|Tuesday/i);

    // 4th case rotates to a second voice/delivery rather than repeating verbatim
    const fourthNote = noteAbout([lowImpact, lowImpact, lowImpact, lowImpact]);
    expect(fourthNote.kind).toBe('habit');
    expect(fourthNote.text).not.toBe(thirdNote.text);
    expect(fourthNote.from).toBe(SELWYN);
  });

  it('requires sufficient subsequent evidence for improvement and ignores unrelated reports', () => {
    const slip = makeResult({ score: 75, judgements: [impactLow(-1)] });
    const clean = makeResult({ score: 100, judgements: [accurateJudgement()] });
    const unrelatedCleanSupplier = cleanSupplierResult();
    const emptyNoRatings = makeResult({
      score: 10,
      caught: 0,
      totalFindings: 2,
      judgements: [{ csf: 'PR' }, { csf: 'DE' }],
    });

    // Established pattern: 2 prior slips
    // An unrelated clean supplier report (0 rated findings) supplies NO evidence of improvement.
    expect(detectHabits([slip, slip, unrelatedCleanSupplier])).toEqual([]);

    // One clean relevant report is NOT enough subsequent evidence yet.
    expect(detectHabits([slip, slip, clean])).toEqual([]);

    // One clean relevant report + an unrelated clean supplier STILL does not trigger improvement.
    expect(detectHabits([slip, slip, clean, unrelatedCleanSupplier])).toEqual([]);

    // One clean relevant report + an empty report with no rated findings does NOT trigger improvement.
    expect(detectHabits([slip, slip, clean, emptyNoRatings]).filter((s) => s.status === 'improved')).toEqual([]);

    // Two relevant clean reports (even with an unrelated case in between!) confirm improvement.
    const improvedSignals = detectHabits([slip, slip, unrelatedCleanSupplier, clean, clean]);
    expect(improvedSignals).toEqual([
      expect.objectContaining({ habitId: 'impact_low', status: 'improved', cleanStreakCases: 2 }),
    ]);
    const improvedNote = noteAbout([slip, slip, unrelatedCleanSupplier, clean, clean]);
    expect(improvedNote.kind).toBe('improvement');
    expect(improvedNote.topic).toBe('impact_low');
    expect(improvedNote.from).toBe(NOOR);
    expect(improvedNote.text).toMatch(/last two cases|impact ratings/i);

    // Does not re-fire improvement on a later unrelated case or endlessly on the 3rd clean case.
    expect(detectHabits([slip, slip, clean, clean, unrelatedCleanSupplier])).toEqual([]);
    expect(detectHabits([slip, slip, clean, clean, clean])).toEqual([]);
  });

  it.each(['impact', 'likelihood'] as const)('requires accurate %s ratings after an overcorrection', (axis) => {
    const rated = (delta: number) => makeResult({
      judgements: [{ csf: 'PR', rated: { likelihood: 0, impact: 0, csf: 'PR', [axis]: delta } }],
    });
    for (const sign of [-1, 1]) {
      const prior = [rated(sign), rated(sign)];
      const opposite = rated(-sign);
      const right = rated(0);
      expect(detectHabits([...prior, right, opposite])).toEqual([]);
      expect(detectHabits([...prior, opposite, right])).toEqual([]);
      expect(detectHabits([...prior, opposite, right, cleanSupplierResult(), right])).toMatchObject([
        { status: 'improved', habitId: sign < 0 ? `${axis}_low` : `${axis}_high` },
      ]);
    }
  });

  it('requires linked issues for board feedback and never infers missed issues from partial old scores', () => {
    const old = makeResult({ caught: 0, judgements: undefined, strings: 1 });
    expect(detectHabits([old, old, old])).toEqual([]);
    const missed = makeResult({ linkedIssueMissed: true });
    const filed = makeResult({ linkedIssueMissed: false });
    const noLinks = makeResult({ strings: 0 });
    expect(detectHabits([missed, missed, missed])).toMatchObject([{ habitId: 'board_unfiled', status: 'repeat' }]);
    expect(detectHabits([missed, missed, noLinks, filed])).toEqual([]);
    expect(detectHabits([missed, missed, filed, noLinks, filed])).toMatchObject([
      { habitId: 'board_unfiled', status: 'improved' },
    ]);
  });

  it('does not treat an empty failing report as restraint against false alarms', () => {
    const falseAlarm = makeResult({ score: 45, wronglyAccused: 1 });
    const emptyFailure = makeResult({ score: 0, caught: 0, totalFindings: 2, wronglyAccused: 0, raised: [] });
    const soundCatch = makeResult({ score: 95, caught: 1, totalFindings: 1, wronglyAccused: 0 });

    // Empty reports on broken suppliers supply zero evidence of overcoming false alarms.
    expect(detectHabits([falseAlarm, falseAlarm, emptyFailure, emptyFailure]).filter((s) => s.habitId === 'false_alarms')).toEqual([]);

    // Sound reports (or clean supplier restraint) DO count as genuine evidence.
    const improved = detectHabits([falseAlarm, falseAlarm, soundCatch, cleanSupplierResult()]);
    expect(improved.some((s) => s.habitId === 'false_alarms' && s.status === 'improved')).toBe(true);
    const note = noteAbout([falseAlarm, falseAlarm, soundCatch, cleanSupplierResult()]);
    expect(note.kind).toBe('improvement');
    expect(note.topic).toBe('false_alarms');
  });

  it('gives Selwyn, Noor and Wilbur distinct roles and allows respectful disagreement on arguable verdicts', () => {
    // Selwyn asks what the report proves (incomplete proof / overconfidence)
    const oneSource = makeResult({ score: 65, caught: 0, raised: [{ findingId: 'f1' }], incompleteProof: 1 });
    const selwynProof = noteAbout([oneSource, oneSource, oneSource]);
    expect(selwynProof.from).toBe(SELWYN);
    expect(selwynProof.text).toMatch(/proves|one piece of paper/i);

    // Noor asks what the client can practically do (weak conditions)
    const weakTerms = makeResult({
      score: 80,
      verdict: 'approve_with_conditions',
      clauseGaps: 2,
    });
    const noorTerms = noteAbout([weakTerms, weakTerms, weakTerms]);
    expect(noorTerms.from).toBe(NOOR);
    expect(noorTerms.text).toMatch(/client|Monday morning|conditions/i);

    // Wilbur talks about what he once got wrong himself (false alarms / missed issues / CSF)
    const misfiled = makeResult({
      score: 85,
      judgements: [{ csf: 'DE', rated: { likelihood: 0, impact: 0, csf: 'PR' } }],
    });
    const wilburCsf = noteAbout([misfiled, misfiled, misfiled]);
    expect(wilburCsf.from).toBe(WILBUR);
    expect(wilburCsf.text).toMatch(/I kept filing|NIST CSF/i);

    // Professional disagreement on arguable verdicts respects the committee's mark without contradicting it
    const arguable = makeResult({ score: 82, verdictAlignment: 'arguable' });
    const d1 = noteAbout([arguable]);
    const d2 = noteAbout([arguable, arguable]);
    const d3 = noteAbout([arguable, arguable, arguable]);
    expect([d1.kind, d2.kind, d3.kind]).toEqual(['disagreement', 'disagreement', 'disagreement']);
    expect(new Set([d1.from.name, d2.from.name, d3.from.name]).size).toBe(3);
    for (const d of [d1, d2, d3]) {
      expect(d.text).toMatch(/mark stands|mark is fair|credited it/i);
    }
  });

  it('avoids repeating the same habit on CaseSelect when What to work on already lists it', () => {
    const cases = PLAYABLE_CASES.slice(0, 4);
    const lowImpact = makeResult({ score: 75, judgements: [impactLow(-1)] });
    const results: Record<string, CaseResult> = {
      [cases[0].id]: lowImpact,
      [cases[1].id]: lowImpact,
      [cases[2].id]: lowImpact,
    };

    const weakSpots = listWeakSpots(Object.values(results).flatMap((r) => r.judgements ?? []));
    const weakTopics = listWeakSpotTopics(Object.values(results).flatMap((r) => r.judgements ?? []));
    expect(weakSpots.some((s) => s.includes('impact too low'))).toBe(true);
    expect(weakTopics.has('impact_low')).toBe(true);

    // Debrief for case 3 gets Noor's impact_low habit memory.
    const debriefNote = readCareerStep(PLAYABLE_CASES, results, cases[2].id)!.note;
    expect(debriefNote.kind).toBe('habit');
    expect(debriefNote.topic).toBe('impact_low');

    // Home screen (CaseSelect) already shows "What to work on" for impact_low, so latestNote avoids duplicating it.
    const homeNote = latestNote(PLAYABLE_CASES, results)!;
    expect(homeNote.topic).not.toBe('impact_low');
    expect(homeNote.text).not.toBe(debriefNote.text);
  });

  it('keeps past feedback stable when later results arrive and handles changed case order', () => {
    const [c1, c2, c3, c4, c5] = PLAYABLE_CASES;
    const slip = makeResult({ score: 75, judgements: [impactLow(-1)] });
    const clean = makeResult({ score: 100, judgements: [accurateJudgement()] });

    // Order A: c3 -> c1 -> c2 (changed case order vs PLAYABLE_CASES)
    const threeDone: Record<string, CaseResult> = {
      [c3.id]: slip,
      [c1.id]: slip,
      [c2.id]: slip,
    };
    const noteOnC3 = readCareerStep(PLAYABLE_CASES, threeDone, c3.id)!.note;
    const noteOnC2 = readCareerStep(PLAYABLE_CASES, threeDone, c2.id)!.note;
    expect(noteOnC3.kind).toBe('note');
    expect(noteOnC2.kind).toBe('habit');
    expect(noteOnC2.topic).toBe('impact_low');

    // Later cases arrive (c4 clean, c5 clean -> improvement on c5).
    const fiveDone: Record<string, CaseResult> = {
      ...threeDone,
      [c4.id]: clean,
      [c5.id]: clean,
    };
    // Past feedback for c3 and c2 is completely unchanged!
    expect(readCareerStep(PLAYABLE_CASES, fiveDone, c3.id)!.note).toEqual(noteOnC3);
    expect(readCareerStep(PLAYABLE_CASES, fiveDone, c2.id)!.note).toEqual(noteOnC2);
    // And c5 gets the improvement note.
    expect(readCareerStep(PLAYABLE_CASES, fiveDone, c5.id)!.note).toMatchObject({
      kind: 'improvement',
      topic: 'impact_low',
    });
  });

  it('handles sparse old saves without judgements/verdict and ignores replays', () => {
    // Old saves lack judgements, verdict, verdictAlignment, raised, clauseGaps, incompleteProof
    const oldSave = (wronglyAccused = 0): CaseResult => ({
      score: wronglyAccused ? 40 : 88,
      caught: 1,
      totalFindings: 1,
      wronglyAccused,
      confidence: { hunch: zero, likely: zero, certain: zero },
    });

    // Old saves without judgements never fabricate rating/CSF habits or improvements
    expect(detectHabits([oldSave(0), oldSave(0), oldSave(0)])).toEqual([]);
    // False-alarm history still works on old saves
    expect(detectHabits([oldSave(1), oldSave(1), oldSave(1)])).toEqual([
      expect.objectContaining({ habitId: 'false_alarms', status: 'repeat' }),
    ]);

    // Replays never overwrite first-run CaseResult or alter colleague history
    stubStorage();
    const target = CASE_POOL.find((c) => c.isShort && decodeCaseSolution(c.encodedSolution).findings.length === 1)!;
    const sol = decodeCaseSolution(target.encodedSolution);
    const wrongVerdict = (['approve', 'approve_with_conditions', 'reject'] as const).find(
      (v) => v !== sol.verdict.recommended && v !== sol.verdict.arguableAlternative
    )!;
    const badSub: PlayerSubmission = {
      verdict: wrongVerdict,
      conditions: '',
      rationale: 'First run guess.',
      submittedAtSlot: 0,
      scoringVersion: 5,
    };
    const firstEval = evaluateCaseSubmission(target, sol, [], badSub);
    expect(recordFirstResult(target.id, firstEval, badSub, 0, PLAYABLE_CASES)).toBe(true);
    markCaseCompleted(target.id);
    const savedFirst = loadCaseResults()[target.id];
    expect(savedFirst.score).toBe(0);
    expect(savedFirst.rationale).toBe('First run guess.');

    // Replay with a perfect report does NOT replace the stored first result
    const sf = sol.findings[0];
    const goodFinding = {
      id: 'f-replay',
      pinIds: sf.evidenceGroups.slice(0, 2).map((g) => g.pinIds[0]),
      claimPartId: sf.claimPartId,
      evidencePartId: sf.evidencePartId,
      impactPartId: sf.impactPartId,
      likelihood: sf.likelihood,
      impact: sf.impact,
      csfFunction: sf.csfFunction,
      confidence: 'certain' as const,
    };
    const goodSub: PlayerSubmission = {
      verdict: sol.verdict.recommended,
      conditions: '',
      clauseIds:
        sol.verdict.recommended === 'approve_with_conditions'
          ? (sol.clauses ?? []).filter((c) => c.findingId).slice(0, 3).map((c) => c.clauseId)
          : undefined,
      rationale: 'Replay rationale.',
      submittedAtSlot: 1,
      scoringVersion: 5,
    };
    const replayEval = evaluateCaseSubmission(target, sol, [goodFinding], goodSub);
    expect(replayEval.normalizedScore).toBe(100);
    recordFirstResult(target.id, replayEval, goodSub, 0, PLAYABLE_CASES);

    expect(loadCaseResults()[target.id]).toEqual(savedFirst);
    expect(JSON.parse(window.localStorage.getItem(COMPLETED_CASES_STORAGE_KEY)!)).toEqual([target.id]);
    expect(JSON.parse(window.localStorage.getItem(CASE_RESULTS_STORAGE_KEY)!)[target.id].rationale).toBe('First run guess.');
  });
});
