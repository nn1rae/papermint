import { describe, expect, it } from 'vitest';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { pickRandomCase } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import {
  evaluateCaseSubmission,
  exportInvestigationMarkdown,
  tallyConfidence,
} from '../../src/engine/evaluator';
import { createInitialGameState } from '../../src/engine/storage';
import type { Confidence } from '../../src/engine/types';
import { validateCase } from '../../src/engine/validator';

describe('Case codec, validator, evaluator, and exporter', () => {
  it('encodes solution data so raw finding text does not appear in encodedSolution', () => {
    expect(DEMO_CASE.encodedSolution.startsWith('dd1:')).toBe(true);
    expect(DEMO_CASE.encodedSolution).not.toContain('PR.AA-03');
    expect(DEMO_CASE.encodedSolution).not.toContain('RC.RP-03');
    expect(DEMO_CASE.encodedSolution).not.toContain('jump-legacy-01');
  });

  it('passes structural and 5-day time-budget validation on the demo case', () => {
    const result = validateCase(DEMO_CASE);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(result.totalSlots).toBe(10);
    expect(result.totalOptionalActionCost).toBeGreaterThan(result.totalSlots);
    expect(result.spareSlotsOnOptimalRoute).toBeGreaterThanOrEqual(2);
    for (const check of result.findingChecks) {
      expect(check.passed, `Finding ${check.findingId} failed`).toBe(true);
    }
  });

  it('scores a careful run clearly higher than both a lazy run and an accuse-everything run', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);

    const carefulEval = evaluateCaseSubmission(
      DEMO_CASE,
      solution,
      [
        {
          id: 'pf-1',
          pinIds: ['d02-r02-a', 'd04-e03'],
          claimPartId: 'c-02',
          evidencePartId: 'e-02',
          impactPartId: 'm-02',
          likelihood: 'medium',
          impact: 'high',
          csfFunction: 'PR',
        },
        {
          id: 'pf-2',
          pinIds: ['d02-r04-c', 'd04-e05'],
          claimPartId: 'c-04',
          evidencePartId: 'e-04',
          impactPartId: 'm-04',
          likelihood: 'medium',
          impact: 'high',
          csfFunction: 'RC',
        },
      ],
      {
        verdict: 'approve_with_conditions',
        conditions: 'Enforce MFA on jumpbox and pass DR restore drill prior to data transfer.',
        rationale: 'Sound core encryption, two remediable operational gaps.',
        submittedAtSlot: 4,
      }
    );

    const lazyEval = evaluateCaseSubmission(DEMO_CASE, solution, [], {
      verdict: 'approve',
      conditions: '',
      rationale: 'Everything looks fine.',
      submittedAtSlot: 0,
    });

    const spamFindings = DEMO_CASE.statementParts.claims.map((c, idx) => ({
      id: `spam-${idx}`,
      pinIds: ['d02-r01-a', 'd04-e04'],
      claimPartId: c.id,
      evidencePartId:
        DEMO_CASE.statementParts.evidence[idx % DEMO_CASE.statementParts.evidence.length].id,
      impactPartId:
        DEMO_CASE.statementParts.impacts[idx % DEMO_CASE.statementParts.impacts.length].id,
      likelihood: 'high' as const,
      impact: 'high' as const,
      csfFunction: 'PR' as const,
    }));

    const accuseAllEval = evaluateCaseSubmission(DEMO_CASE, solution, spamFindings, {
      verdict: 'reject',
      conditions: '',
      rationale: 'Rejecting everything.',
      submittedAtSlot: 8,
    });

    expect(carefulEval.caught.length).toBe(2);
    expect(carefulEval.wronglyAccused.length).toBe(0);
    expect(carefulEval.totalScore).toBeGreaterThan(lazyEval.totalScore + 30);
    expect(carefulEval.totalScore).toBeGreaterThan(accuseAllEval.totalScore + 25);
  });

  it('raises the stakes with confidence, and scores unrated findings from old saves as before', () => {
    const solution = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const sf = solution.findings[0];
    const run = (confidence?: Confidence) =>
      evaluateCaseSubmission(
        DEMO_CASE,
        solution,
        [
          {
            id: 'right',
            pinIds: sf.evidenceGroups.map((g) => g.pinIds[0]),
            claimPartId: sf.claimPartId,
            evidencePartId: sf.evidencePartId,
            impactPartId: sf.impactPartId,
            likelihood: sf.likelihood,
            impact: sf.impact,
            csfFunction: sf.csfFunction,
            confidence,
          },
          {
            id: 'wrong',
            pinIds: [],
            claimPartId: 'none',
            evidencePartId: 'none',
            impactPartId: 'none',
            likelihood: 'low',
            impact: 'low',
            csfFunction: 'GV',
            confidence,
          },
        ],
        { verdict: 'reject', conditions: '', rationale: '', submittedAtSlot: 0 }
      );
    const points = (confidence?: Confidence) => {
      const ev = run(confidence);
      return [ev.caught[0].pointsAwarded, ev.wronglyAccused[0].penaltyPoints];
    };

    expect(points('hunch')).toEqual([14, 10]);
    expect(points('likely')).toEqual([18, 14]);
    expect(points('certain')).toEqual([20, 22]);
    expect(points(undefined)).toEqual([20, 14]);
    expect(tallyConfidence(run('certain')).certain).toEqual({ heldUp: 1, total: 2 });
  });

  it('exports Markdown with training disclaimer at top and without model answers', () => {
    const state = createInitialGameState(DEMO_CASE);
    state.draftRationale = 'My analyst notes on Kestrel.';
    const md = exportInvestigationMarkdown(DEMO_CASE, state);
    expect(md.startsWith('Fictional company, created for a training game\n')).toBe(true);
    expect(md).toContain('My analyst notes on Kestrel.');
    expect(md).not.toContain('Recommend Approve with Conditions prior to data transfer');
  });

  it('randomly selects from a multi-case pool while preferring uncompleted and non-repeating cases', () => {
    const c1 = { ...DEMO_CASE, id: 'case-alpha' };
    const c2 = { ...DEMO_CASE, id: 'case-beta' };
    const c3 = { ...DEMO_CASE, id: 'case-gamma' };
    const pool = [c1, c2, c3];

    // Prefers uncompleted cases over already completed ones
    const picked = pickRandomCase(pool, {
      excludeCaseId: 'case-alpha',
      completedIds: ['case-alpha', 'case-beta'],
      rng: () => 0.1,
    });
    expect(picked.id).toBe('case-gamma');

    // When all are completed, avoids repeating the last played case
    const replay = pickRandomCase(pool, {
      excludeCaseId: 'case-gamma',
      completedIds: ['case-alpha', 'case-beta', 'case-gamma'],
      rng: () => 0.9,
    });
    expect(replay.id).toBe('case-beta');
  });
});
