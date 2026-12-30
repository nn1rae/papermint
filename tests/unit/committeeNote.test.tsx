import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import type { CaseResult } from '../../src/engine/caseSelector';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { buildCommitteeNote, markId } from '../../src/engine/committeeNote';
import {
  evaluateCaseSubmission,
  followStrings,
  MISALIGNED_CAP,
  tallyConfidence,
} from '../../src/engine/evaluator';
import { createInitialGameState } from '../../src/engine/storage';
import type {
  CaseDefinition,
  CaseSolution,
  Confidence,
  NistCsfFunction,
  PlayerFinding,
  PlayerSubmission,
  RiskLevel,
  VerdictChoice,
} from '../../src/engine/types';

const demoSolution = decodeCaseSolution(DEMO_CASE.encodedSolution);
const [firstProblem, secondProblem] = demoSolution.findings;
const CLAUSES = Array.from({ length: 6 }, (_, i) => ({
  id: `k-0${i + 1}`,
  text: `Clause ${i + 1}`,
}));

const caseWithSolution = (solution: CaseSolution): CaseDefinition => ({
  ...DEMO_CASE,
  clauses: CLAUSES,
  encodedSolution: encodeCaseSolution(solution),
});

const singleProblemSolution: CaseSolution = {
  ...demoSolution,
  findings: [firstProblem],
  verdict: {
    ...demoSolution.verdict,
    recommended: 'approve_with_conditions',
    arguableAlternative: 'reject',
    caseForRecommended: 'Targeted conditions close the single gap.',
  },
  clauses: CLAUSES.map((c, i) => ({
    clauseId: c.id,
    explanation: `Detail for ${c.text}`,
    findingId: i < 3 ? firstProblem.id : undefined,
  })),
};

const twoProblemSolution: CaseSolution = {
  ...demoSolution,
  findings: [firstProblem, secondProblem],
  verdict: {
    ...demoSolution.verdict,
    recommended: 'reject',
    arguableAlternative: 'approve_with_conditions',
    caseForRecommended: 'Two serious gaps make the engagement unsafe.',
  },
  clauses: CLAUSES.map((c, i) => ({
    clauseId: c.id,
    explanation: `Detail for ${c.text}`,
    findingId: i < 3 ? firstProblem.id : undefined,
  })),
};

const cleanSolution: CaseSolution = {
  ...demoSolution,
  findings: [],
  aftermath: undefined,
  verdict: {
    ...demoSolution.verdict,
    recommended: 'approve',
    arguableAlternative: 'approve_with_conditions',
    expectedConditions: [],
    caseForRecommended: 'Controls hold up cleanly.',
  },
  clauses: CLAUSES.map((c) => ({ clauseId: c.id, explanation: `Not needed: ${c.text}` })),
};

const perfectFinding = (
  sf = firstProblem,
  patch: Partial<PlayerFinding> = {}
): PlayerFinding => ({
  id: `pf-${sf.id}`,
  pinIds: sf.evidenceGroups.map((g) => g.pinIds[0]),
  claimPartId: sf.claimPartId,
  evidencePartId: sf.evidencePartId,
  impactPartId: sf.impactPartId,
  likelihood: sf.likelihood,
  impact: sf.impact,
  csfFunction: sf.csfFunction,
  confidence: 'certain',
  ...patch,
});

const otherPartId = (list: { id: string }[], exclude: string[]) =>
  list.find((item) => !exclude.includes(item.id))!.id;

const otherCsf = (csf: NistCsfFunction): NistCsfFunction => (csf === 'PR' ? 'DE' : 'PR');

const stepOff = (level: RiskLevel, steps: 1 | 2): RiskLevel => {
  if (steps === 1) return level === 'medium' ? 'low' : 'medium';
  if (level === 'low') return 'high';
  return 'low';
};

const submissionOf = (
  verdict: VerdictChoice,
  patch: Partial<PlayerSubmission> = {}
): PlayerSubmission => ({
  verdict,
  conditions: '',
  rationale: '',
  submittedAtSlot: 0,
  scoringVersion: 5,
  ...patch,
});

const evaluateAndNote = (
  solution: CaseSolution,
  findings: PlayerFinding[],
  submission: PlayerSubmission,
  options?: {
    connections?: { id: string; fromPinId: string; toPinId: string; label: string }[];
    firstResult?: CaseResult;
  }
) => {
  const caseDef = caseWithSolution(solution);
  const evaluation = evaluateCaseSubmission(caseDef, solution, findings, submission);
  const strings = followStrings(caseDef, solution, evaluation, options?.connections ?? []);
  const note = buildCommitteeNote({
    solution,
    findings,
    submission,
    evaluation,
    strings,
    firstResult: options?.firstResult,
  });
  return { caseDef, evaluation, note };
};

describe('buildCommitteeNote', () => {
  it('explains a 94/100 single-finding report cleanly for each distinct 2-point deduction', () => {
    const strongClauses = ['k-01', 'k-02', 'k-03'];

    // 1. Confidence = likely (-2 -> 33/35 = 94)
    const byConfidence = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { confidence: 'likely' })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(byConfidence.evaluation.normalizedScore).toBe(94);
    expect(byConfidence.note.reasonCodes).toEqual(['confidence_stakes']);
    expect(byConfidence.note.sentences).toHaveLength(3);
    expect(byConfidence.note.sentences.join(' ')).toContain('likely');
    expect(byConfidence.note.sentences.join(' ')).toContain('certain');
    expect(byConfidence.note.jumps[0].targetId).toBe(markId.caught(`pf-${firstProblem.id}`));

    // 2. Control classification = wrong NIST CSF (-2 -> 33/35 = 94)
    const byCsf = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { csfFunction: otherCsf(firstProblem.csfFunction) })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(byCsf.evaluation.normalizedScore).toBe(94);
    expect(byCsf.note.reasonCodes).toEqual(['control_classification']);
    expect(byCsf.note.sentences.join(' ')).toContain('NIST CSF');
    expect(byCsf.note.jumps[0].openDetails).toBe(true);

    // 3. Impact wording ("It matters because") mismatch (-2 -> 33/35 = 94)
    const wrongImpactPart = otherPartId(DEMO_CASE.statementParts.impacts, [
      firstProblem.impactPartId,
      ...(firstProblem.acceptableAltImpactPartIds ?? []),
    ]);
    const byImpactWord = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { impactPartId: wrongImpactPart })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(byImpactWord.evaluation.normalizedScore).toBe(94);
    expect(byImpactWord.note.reasonCodes).toEqual(['impact_statement']);
    expect(byImpactWord.note.sentences.join(' ')).toContain('It matters because');

    // 4. One weak condition (-2 -> 33/35 = 94)
    const byWeakClause = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem)],
      submissionOf('approve_with_conditions', { clauseIds: ['k-01', 'k-02', 'k-04'] })
    );
    expect(byWeakClause.evaluation.normalizedScore).toBe(94);
    expect(byWeakClause.note.reasonCodes).toEqual(['missing_or_weak_conditions']);
    expect(byWeakClause.note.sentences.join(' ')).toContain('too weak');
    expect(byWeakClause.note.jumps[0].targetId).toBe(markId.verdict());

    // 5. One missing condition (-2 -> 33/35 = 94)
    const byMissingClause = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem)],
      submissionOf('approve_with_conditions', { clauseIds: ['k-01', 'k-02'] })
    );
    expect(byMissingClause.evaluation.normalizedScore).toBe(94);
    expect(byMissingClause.note.reasonCodes).toEqual(['missing_or_weak_conditions']);
    expect(byMissingClause.note.sentences.join(' ')).toContain('unused');
  });

  it('distinguishes missed issues (including board-spotted ones), incomplete proof and misstated findings', () => {
    const gap = secondProblem.evidenceGroups.slice(0, 2).map((g) => g.pinIds[0]);

    const missedPlain = evaluateAndNote(
      twoProblemSolution,
      [perfectFinding(firstProblem)],
      submissionOf('reject')
    );
    expect(missedPlain.note.reasonCodes).toEqual(['missed_issues']);
    expect(missedPlain.note.sentences.join(' ')).toContain(secondProblem.title);
    expect(missedPlain.note.jumps[0]).toMatchObject({
      targetId: markId.missed(secondProblem.id),
      openDetails: true,
    });

    const missedSpotted = evaluateAndNote(
      twoProblemSolution,
      [perfectFinding(firstProblem)],
      submissionOf('reject'),
      { connections: [{ id: 's1', fromPinId: gap[0], toPinId: gap[1], label: '' }] }
    );
    expect(missedSpotted.note.reasonCodes).toEqual(['missed_issues']);
    expect(missedSpotted.note.sentences.join(' ')).toContain('linked its papers on the board');
    expect(missedSpotted.note.jumps[0].label).toContain('spotted');

    // Incomplete proof (only 1 source instead of 2) + confidence cut
    const oneSource = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { pinIds: [firstProblem.evidenceGroups[0].pinIds[0]], confidence: 'certain' })],
      submissionOf('approve_with_conditions', { clauseIds: ['k-01', 'k-02', 'k-03'] })
    );
    expect(oneSource.note.reasonCodes[0]).toBe('incomplete_proof');
    expect(oneSource.note.reasonCodes).toContain('confidence_stakes');
    expect(oneSource.note.sentences.join(' ')).toContain('one supporting source instead of two');
    expect(oneSource.note.jumps[0].targetId).toBe(markId.misjudged(`pf-${firstProblem.id}`));

    // Misstated evidence with 2 valid sources
    const wrongEvidence = otherPartId(DEMO_CASE.statementParts.evidence, [
      firstProblem.evidencePartId,
      ...(firstProblem.acceptableAltEvidencePartIds ?? []),
    ]);
    const misstated = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { evidencePartId: wrongEvidence, confidence: 'hunch' })],
      submissionOf('approve_with_conditions', { clauseIds: ['k-01', 'k-02', 'k-03'] })
    );
    expect(misstated.note.reasonCodes).toEqual(['misstated_finding']);
    expect(misstated.note.sentences.join(' ')).toContain('wording did not match');
  });

  it('distinguishes likelihood, impact, false alarms, working controls, arguable verdicts, unsupported verdicts and caps', () => {
    const strongClauses = ['k-01', 'k-02', 'k-03'];

    // Likelihood 1 step off
    const byLikelihood = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { likelihood: stepOff(firstProblem.likelihood, 1) })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(byLikelihood.note.reasonCodes).toEqual(['likelihood_rating']);
    expect(byLikelihood.note.sentences.join(' ')).toContain('likelihood');

    // Impact 1 step off
    const byImpact = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { impact: stepOff(firstProblem.impact, 1) })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(byImpact.note.reasonCodes).toEqual(['impact_rating']);
    expect(byImpact.note.sentences.join(' ')).toContain('impact');

    // Likelihood 2 steps off (demotes finding to misjudged)
    const extremeProblem = { ...firstProblem, likelihood: 'high' as const, impact: 'high' as const };
    const extremeSol = { ...singleProblemSolution, findings: [extremeProblem] };
    const twoStepsOff = evaluateAndNote(
      extremeSol,
      [perfectFinding(extremeProblem, { likelihood: 'low', confidence: 'hunch' })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(twoStepsOff.note.reasonCodes).toEqual(['likelihood_rating']);
    expect(twoStepsOff.note.sentences.join(' ')).toContain('two steps off');

    // False alarm vs working control accusation
    const [alarm] = demoSolution.falseAlarms;
    const control = demoSolution.workingControls.find(
      (wc) => !demoSolution.falseAlarms.some((fa) => fa.relatedPinIds.includes(wc.relatedPinIds[0]))
    )!;
    const wrongFinding = (id: string, pinId: string, confidence: Confidence): PlayerFinding => ({
      id,
      pinIds: [pinId],
      claimPartId: 'none',
      evidencePartId: 'none',
      impactPartId: 'none',
      likelihood: 'low',
      impact: 'low',
      csfFunction: 'GV',
      confidence,
    });
    const falseAlarmNote = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem), wrongFinding('pf-fa', alarm.relatedPinIds[0], 'certain')],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(falseAlarmNote.note.reasonCodes).toEqual(['wrongly_accused']);
    expect(falseAlarmNote.note.sentences.join(' ')).toContain(alarm.title);
    expect(falseAlarmNote.note.sentences.join(' ')).toContain('certain');
    expect(falseAlarmNote.note.jumps[0].targetId).toBe(markId.wrong('pf-fa'));

    const workingControlNote = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem), wrongFinding('pf-wc', control.relatedPinIds[0], 'hunch')],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(workingControlNote.note.reasonCodes).toEqual(['wrongly_accused']);
    expect(workingControlNote.note.sentences.join(' ')).toContain('working control');
    expect(workingControlNote.note.sentences.join(' ')).toContain(control.title);

    const unsupported = evaluateAndNote(singleProblemSolution, [
      perfectFinding(), { ...wrongFinding('extra', '', 'likely'), pinIds: [] },
    ], submissionOf('approve_with_conditions', { clauseIds: strongClauses }));
    expect(unsupported.evaluation.wronglyAccused[0]).toMatchObject({ kind: 'unsupported', penaltyPoints: 14 });
    expect(unsupported.evaluation.normalizedScore).toBe(60);
    expect(unsupported.note.reasonCodes).toEqual(['wrongly_accused']);
    expect(unsupported.note.sentences[1]).toContain('unsupported accusation');
    expect(unsupported.note.jumps[0].targetId).toBe(markId.wrong('extra'));

    // Arguable verdict
    const arguable = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem)],
      submissionOf('reject')
    );
    expect(arguable.note.reasonCodes).toEqual(['arguable_verdict']);
    expect(arguable.note.sentences.join(' ')).toContain('arguable alternative');

    // Unsupported verdict credit (0 findings + recommended verdict)
    const unsupportedVerdict = evaluateAndNote(
      twoProblemSolution,
      [],
      submissionOf('reject')
    );
    expect(unsupportedVerdict.note.reasonCodes).toEqual(['missed_issues', 'unsupported_verdict']);
    expect(unsupportedVerdict.note.sentences.join(' ')).toContain('unsupported verdict credit');

    // Misaligned verdict cap (v4+ capped at 60)
    const capped = evaluateAndNote(
      twoProblemSolution,
      [perfectFinding(firstProblem), perfectFinding(secondProblem)],
      submissionOf('approve', { scoringVersion: 5 })
    );
    expect(capped.evaluation.normalizedScore).toBe(MISALIGNED_CAP);
    expect(capped.evaluation.cappedFrom).toBe(73);
    expect(capped.note.reasonCodes).toEqual(['cap_applied']);
    expect(capped.note.sentences.join(' ')).toContain('capped at 60');
    expect(capped.note.sentences.join(' ')).toContain('73');
  });

  it('handles cost-free duplicates, clean suppliers, perfect scores, zero floors, ties, rounding and older scoring versions', () => {
    const strongClauses = ['k-01', 'k-02', 'k-03'];

    // Perfect clean supplier (justified empty report)
    const cleanPerfect = evaluateAndNote(cleanSolution, [], submissionOf('approve'));
    expect(cleanPerfect.evaluation.normalizedScore).toBe(100);
    expect(cleanPerfect.note.reasonCodes).toEqual([]);
    expect(cleanPerfect.note.sentences).toHaveLength(2);
    expect(cleanPerfect.note.sentences.join(' ')).toContain('Nothing in the file was broken');

    // Clean supplier with arguable conditions (clauses cost nothing)
    const cleanArguable = evaluateAndNote(
      cleanSolution,
      [],
      submissionOf('approve_with_conditions', { clauseIds: ['k-01'] })
    );
    expect(cleanArguable.evaluation.normalizedScore).toBe(60);
    expect(cleanArguable.note.reasonCodes).toEqual(['arguable_verdict']);

    // Clean supplier rejected -> 0/100 without zero-floor overflow
    const cleanRejected = evaluateAndNote(cleanSolution, [], submissionOf('reject'));
    expect(cleanRejected.evaluation.normalizedScore).toBe(0);
    expect(cleanRejected.evaluation.scoring.flooredAtZero).toBe(false);
    expect(cleanRejected.note.reasonCodes).toEqual(['wrong_verdict']);

    // Zero floor (rawPoints < 0)
    const [alarm] = demoSolution.falseAlarms;
    const floored = evaluateAndNote(
      cleanSolution,
      [
        {
          id: 'pf-alarm',
          pinIds: [alarm.relatedPinIds[0]],
          claimPartId: 'none',
          evidencePartId: 'none',
          impactPartId: 'none',
          likelihood: 'high',
          impact: 'high',
          csfFunction: 'PR',
          confidence: 'certain',
        },
      ],
      submissionOf('approve')
    );
    expect(floored.evaluation.normalizedScore).toBe(0);
    expect(floored.evaluation.scoring.flooredAtZero).toBe(true);
    expect(floored.note.sentences.join(' ')).toContain('below zero');

    // Cost-free duplicate on a 100/100 report (v2+)
    const duplicate = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { id: 'pf-a' }), perfectFinding(firstProblem, { id: 'pf-b' })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses, scoringVersion: 5 })
    );
    expect(duplicate.evaluation.normalizedScore).toBe(100);
    expect(duplicate.evaluation.duplicates).toHaveLength(1);
    expect(duplicate.note.reasonCodes).toEqual([]);
    expect(duplicate.note.sentences.join(' ')).toContain('repeated finding neither earned nor cost points');

    // Unscored treatment plan + optional note never count as a lost mark
    const withTreatment = evaluateAndNote(
      singleProblemSolution,
      [
        perfectFinding(firstProblem, {
          treatment: 'mitigate',
          owner: 'supplier',
          due: 'review',
          residual: 'high',
        }),
      ],
      submissionOf('approve_with_conditions', {
        clauseIds: strongClauses,
        conditions: 'Optional note left rough.',
        rationale: '',
      })
    );
    expect(withTreatment.evaluation.normalizedScore).toBe(100);
    expect(withTreatment.note.reasonCodes).toEqual([]);
    expect(withTreatment.note.sentences).toHaveLength(2);
    expect(withTreatment.note.sentences.join(' ')).not.toContain('treatment');
    expect(withTreatment.note.sentences.join(' ')).not.toContain('plan');

    // Tie between two 2-point deductions (confidence vs CSF)
    const tied = evaluateAndNote(
      singleProblemSolution,
      [
        perfectFinding(firstProblem, {
          confidence: 'likely',
          csfFunction: otherCsf(firstProblem.csfFunction),
        }),
      ],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    expect(tied.note.reasonCodes).toEqual(['confidence_stakes', 'control_classification']);
    expect(tied.note.sentences.join(' ')).toContain('confidence');
    expect(tied.note.sentences.join(' ')).toContain('control classification');

    // Older scoring versions: v1 unrated + both L & I 1 step off -> single -1 rating_distance, no cap
    const v1DualRating = evaluateAndNote(
      twoProblemSolution,
      [
        perfectFinding(firstProblem, {
          confidence: undefined,
          likelihood: stepOff(firstProblem.likelihood, 1),
          impact: stepOff(firstProblem.impact, 1),
        }),
        perfectFinding(secondProblem, { confidence: undefined }),
      ],
      submissionOf('approve', { scoringVersion: undefined })
    );
    expect(v1DualRating.evaluation.cappedFrom).toBeUndefined();
    expect(v1DualRating.evaluation.normalizedScore).toBe(71);
    expect(v1DualRating.note.reasonCodes).toEqual(['wrong_verdict', 'rating_distance']);
    expect(v1DualRating.note.sentences.join(' ')).not.toContain('capped');

    // v2 duplicate forgiven, no misaligned cap
    const v2Dup = evaluateAndNote(
      twoProblemSolution,
      [
        perfectFinding(firstProblem, { id: 'pf-1' }),
        perfectFinding(firstProblem, { id: 'pf-1b' }),
        perfectFinding(secondProblem, { id: 'pf-2' }),
      ],
      submissionOf('approve', { scoringVersion: 2 })
    );
    expect(v2Dup.evaluation.cappedFrom).toBeUndefined();
    expect(v2Dup.evaluation.duplicates).toHaveLength(1);
    expect(v2Dup.note.reasonCodes).toEqual(['wrong_verdict']);
    expect(v2Dup.note.sentences.join(' ')).toContain('repeated finding cost nothing');

    // Rounding edge case: tiny raw loss on a very large synthetic case that still rounds to 100
    const tenFindings = Array.from({ length: 10 }, (_, idx) => ({
      ...firstProblem,
      id: `f-${idx}`,
      claimPartId: `c-syn-${idx}`,
      evidencePartId: `e-syn-${idx}`,
    }));
    const largeSol: CaseSolution = { ...singleProblemSolution, findings: tenFindings };
    const largeCase: CaseDefinition = {
      ...DEMO_CASE,
      clauses: CLAUSES,
      statementParts: {
        claims: [
          ...DEMO_CASE.statementParts.claims,
          ...tenFindings.map((f) => ({ id: f.claimPartId, text: `Claim ${f.id}` })),
        ],
        evidence: [
          ...DEMO_CASE.statementParts.evidence,
          ...tenFindings.map((f) => ({ id: f.evidencePartId, text: `Evidence ${f.id}` })),
        ],
        impacts: DEMO_CASE.statementParts.impacts,
      },
      encodedSolution: encodeCaseSolution(largeSol),
    };
    const largePlayer = tenFindings.map((f, idx) =>
      perfectFinding(f, idx === 0 ? { likelihood: stepOff(f.likelihood, 1) } : {})
    );
    const largeSub = submissionOf('approve_with_conditions', {
      clauseIds: strongClauses,
      scoringVersion: 3, // -1 raw point -> 214/215 = 99.53% -> rounds to 100
    });
    const largeEval = evaluateCaseSubmission(largeCase, largeSol, largePlayer, largeSub);
    expect(largeEval.totalScore).toBe(214);
    expect(largeEval.maxPossibleScore).toBe(215);
    expect(largeEval.normalizedScore).toBe(100);
    const largeNote = buildCommitteeNote({
      solution: largeSol,
      findings: largePlayer,
      submission: largeSub,
      evaluation: largeEval,
    });
    expect(largeNote.reasonCodes).toEqual(['likelihood_rating']);
    expect(largeNote.sentences.join(' ')).toContain('rounded to 100');
  });

  it.each([
    // Saved version, one-source points, score, dual one-step deduction, wrong-verdict score.
    [undefined, 11, 74, 1, 73],
    [2, 0, 43, 1, 73],
    [3, 0, 43, 1, 73],
    [4, 0, 43, 6, 60],
    [5, 3, 51, 6, 60],
  ] as const)('explains the actual partial credit, ratings and cap for version %s', (
    scoringVersion, points, score, deduction, verdictScore
  ) => {
    const submission = submissionOf('approve_with_conditions', { scoringVersion });
    const partial = evaluateAndNote(singleProblemSolution, [
      perfectFinding(firstProblem, { pinIds: [firstProblem.evidenceGroups[0].pinIds[0]] }),
    ], submission);
    expect(partial.evaluation.scoring.version).toBe(scoringVersion ?? 1);
    expect(partial.evaluation.misjudged[0].pointsAwarded).toBe(points);
    expect(partial.evaluation.normalizedScore).toBe(score);
    expect(partial.note.reasonCodes).toEqual(scoringVersion
      ? ['incomplete_proof', 'confidence_stakes'] : ['incomplete_proof']);
    if (!points) expect(partial.note.sentences.join(' ')).not.toContain('earned only partial credit');

    const ratings = evaluateAndNote(singleProblemSolution, [perfectFinding(firstProblem, {
      likelihood: stepOff(firstProblem.likelihood, 1), impact: stepOff(firstProblem.impact, 1),
    })], submission);
    expect(ratings.evaluation.totalScore).toBe(35 - deduction);
    expect(ratings.note.reasonCodes).toEqual(deduction === 1
      ? ['rating_distance'] : ['likelihood_rating', 'impact_rating']);
    expect(ratings.note.jumps).toHaveLength(1);

    const wrong = evaluateAndNote(twoProblemSolution, [perfectFinding(), perfectFinding(secondProblem)],
      submissionOf('approve', { scoringVersion }));
    expect(wrong.evaluation.normalizedScore).toBe(verdictScore);
    expect(wrong.note.reasonCodes).toEqual([verdictScore === 60 ? 'cap_applied' : 'wrong_verdict']);
  });

  it('separates actual verdict cuts from an inactive ceiling and recognises three equal losses', () => {
    const empty = submissionOf('approve_with_conditions', { clauseIds: [] });
    const limited = evaluateAndNote(singleProblemSolution, [], empty);
    const atLimit = evaluateAndNote(twoProblemSolution, [], empty);
    expect(limited.evaluation.verdictPoints).toBe(3);
    expect(limited.note.reasonCodes).toEqual(['missed_issues', 'unsupported_verdict', 'missing_or_weak_conditions']);
    expect(atLimit.evaluation.verdictPoints).toBe(3);
    expect(atLimit.evaluation.scoring.unsupportedVerdictCut).toBe(0);
    expect(atLimit.note.reasonCodes).toEqual(['missed_issues', 'arguable_verdict', 'missing_or_weak_conditions']);

    const tied = evaluateAndNote(singleProblemSolution, [
      perfectFinding(firstProblem, { confidence: 'likely', csfFunction: otherCsf(firstProblem.csfFunction) }),
    ], submissionOf('approve_with_conditions', { clauseIds: ['k-01', 'k-02'] }));
    expect(tied.evaluation.totalScore).toBe(29);
    expect(tied.note.reasonCodes).toEqual(['missing_or_weak_conditions', 'confidence_stakes', 'control_classification']);
    expect(tied.note.sentences[1]).toContain('contract conditions, confidence and control classification');
    expect(tied.note.jumps.map((j) => j.kind)).toEqual(['verdict', 'caught']);
  });

  it('flags when a replay result differs from the recorded first run', () => {
    const strongClauses = ['k-01', 'k-02', 'k-03'];
    const firstEval = evaluateCaseSubmission(
      caseWithSolution(singleProblemSolution),
      singleProblemSolution,
      [perfectFinding(firstProblem, { confidence: 'likely' })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses })
    );
    const firstResult: CaseResult = {
      score: firstEval.normalizedScore,
      caught: firstEval.caught.length,
      totalFindings: 1,
      wronglyAccused: 0,
      verdict: 'approve_with_conditions',
      confidence: tallyConfidence(firstEval),
    };

    const sameRun = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { confidence: 'likely' })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses }),
      { firstResult }
    );
    expect(sameRun.note.replayNote).toBeUndefined();

    const betterReplay = evaluateAndNote(
      singleProblemSolution,
      [perfectFinding(firstProblem, { confidence: 'certain' })],
      submissionOf('approve_with_conditions', { clauseIds: strongClauses }),
      { firstResult }
    );
    expect(betterReplay.evaluation.normalizedScore).toBe(100);
    expect(betterReplay.note.replayNote).toContain('94 of 100');
    expect(betterReplay.note.sentences.join(' ')).toContain('held up in full');
  });
});

describe('DebriefScreen committee note and jump-return interaction', () => {
  beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true));
  afterEach(() => vi.unstubAllGlobals());

  it('renders the committee note before Next case and lets the player jump to a marked item and return', () => {
    const caseDef = caseWithSolution(singleProblemSolution);
    const finding = perfectFinding(firstProblem, {
      csfFunction: otherCsf(firstProblem.csfFunction),
    });
    const submission = submissionOf('approve_with_conditions', {
      clauseIds: ['k-01', 'k-02', 'k-03'],
    });
    const nextCase = { ...caseDef, id: 'next-case-id', title: 'Next case title' };
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;

    act(() => {
      root.render(
        <DebriefScreen
          cases={[caseDef, nextCase]}
          caseDef={caseDef}
          state={{ ...createInitialGameState(caseDef), findings: [finding], submission }}
          onExportMarkdown={() => {}}
          onShowTerms={() => {}}
          onRestartCase={() => {}}
          onShowCases={() => {}}
          onOpenArchive={() => {}}
          onChooseCase={() => {}}
          onOpenIntake={() => {}}
        />
      );
    });

    const noteEl = host.querySelector('[data-testid="committee-note"]')!;
    const nextBtn = host.querySelector('button.cover__next')!;
    expect(nextBtn.textContent).toContain(nextCase.title);
    expect(noteEl).not.toBeNull();
    expect(noteEl.textContent).toContain('NIST CSF');
    // Committee note appears before Next case in DOM order
    expect(noteEl.compareDocumentPosition(nextBtn) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const jumpBtn = noteEl.querySelector<HTMLButtonElement>('.committee-note__jump')!;
    expect(jumpBtn.textContent).toContain(firstProblem.title);

    act(() => jumpBtn.click());

    const markedItem = host.querySelector<HTMLLIElement>(`#${markId.caught(finding.id)}`)!;
    expect(markedItem.classList.contains('is-jump-target')).toBe(true);
    expect(markedItem.querySelector<HTMLDetailsElement>('details.fold')?.open).toBe(true);
    expect(document.activeElement).toBe(markedItem);
    expect(scrollIntoView).toHaveBeenCalled();

    const returnBtn = markedItem.querySelector<HTMLButtonElement>('.marked__return')!;
    expect(returnBtn.textContent).toContain('Back to score summary');

    act(() => returnBtn.click());

    expect(markedItem.classList.contains('is-jump-target')).toBe(false);
    expect(document.activeElement).toBe(jumpBtn);

    act(() => root.unmount());
    host.remove();
  });
});
