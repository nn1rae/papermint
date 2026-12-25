import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { createInitialGameState } from '../../src/engine/storage';
import type { CaseDefinition, PlayerFinding, PlayerSubmission, VerdictChoice } from '../../src/engine/types';

const demo = decodeCaseSolution(DEMO_CASE.encodedSolution);
const [problem] = demo.findings;
const CLAUSES = Array.from({ length: 6 }, (_, i) => ({ id: `k-0${i + 1}`, text: `Clause ${i + 1}` }));
/** The demo case with three strong clauses and three weak ones, and a verdict of our choice. */
const caseWith = (recommended: VerdictChoice, arguableAlternative?: VerdictChoice): CaseDefinition => ({
  ...DEMO_CASE,
  clauses: CLAUSES,
  encodedSolution: encodeCaseSolution({
    ...demo,
    verdict: { ...demo.verdict, recommended, arguableAlternative, caseForRecommended: 'BECAUSE.' },
    clauses: CLAUSES.map((c, i) => ({
      clauseId: c.id,
      explanation: c.text,
      findingId: i < 3 ? problem.id : undefined,
    })),
  }),
});
const caught: PlayerFinding = {
  id: 'pf-1',
  pinIds: problem.evidenceGroups.map((g) => g.pinIds[0]),
  claimPartId: problem.claimPartId,
  evidencePartId: problem.evidencePartId,
  impactPartId: problem.impactPartId,
  likelihood: problem.likelihood,
  impact: problem.impact,
  csfFunction: problem.csfFunction,
  confidence: 'certain',
};

beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true));
afterEach(() => vi.unstubAllGlobals());

/** The verdict's place in the marked report, and the last section of the page. */
const debrief = (
  caseDef: CaseDefinition,
  verdict: VerdictChoice,
  clauseIds?: string[],
  findings = [caught]
) => {
  const page = document.createElement('div');
  const root = createRoot(page);
  const submission: PlayerSubmission = {
    verdict, clauseIds, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 5,
  };
  act(() =>
    root.render(
      <DebriefScreen
        cases={[caseDef]}
        caseDef={caseDef}
        state={{ ...createInitialGameState(caseDef), findings, submission }}
        onExportMarkdown={() => {}}
        onShowTerms={() => {}}
        onRestartCase={() => {}}
        onShowCases={() => {}}
        onChooseCase={() => {}}
        onOpenIntake={() => {}}
      />
    )
  );
  const lines = page.querySelectorAll('[data-testid="debrief-points"] .marks > li');
  const line = lines[lines.length - 2];
  const result = {
    points: line.querySelector('.marked__points')!.textContent,
    notes: [...line.querySelectorAll('.marked__note')].map((n) => n.textContent),
    lastSection: page.querySelector('main')!.lastElementChild!.id,
  };
  act(() => root.unmount());
  return result;
};

describe('Verdict line in the debrief', () => {
  it('gives a reason for each deduction, and none when nothing was lost', () => {
    const reject = caseWith('reject', 'approve_with_conditions');
    expect(debrief(reject, 'reject')).toMatchObject({ points: '15 of 15', notes: [] });
    expect(debrief(reject, 'approve')).toMatchObject({
      points: '0 of 15',
      notes: ['The strongest case for “Reject”: BECAUSE.'],
    });
    expect(debrief(reject, 'approve_with_conditions', ['k-01', 'k-02', 'k-04'])).toMatchObject({
      points: '7 of 15',
      notes: ['The strongest case for “Reject”: BECAUSE.', 'Strong conditions you left out: “Clause 3”'],
    });
  });

  it('never argues against a verdict that was right', () => {
    const conditions = caseWith('approve_with_conditions');
    const all = ['k-01', 'k-02', 'k-03'];
    expect(debrief(conditions, 'approve_with_conditions', all)).toMatchObject({
      points: '15 of 15',
      notes: [],
    });
    expect(debrief(conditions, 'approve_with_conditions', ['k-01'])).toMatchObject({
      points: '11 of 15',
      notes: ['Strong conditions you left out: “Clause 2” “Clause 3”'],
    });
    expect(debrief(conditions, 'approve_with_conditions', all, [])).toMatchObject({
      points: '3 of 15',
      notes: ['With no real problem in your findings, 3 is the most that a verdict can earn.'],
    });
  });

  it('puts the next case after everything about this one', () => {
    expect(debrief(caseWith('reject'), 'reject').lastSection).toBe('next-case');
  });
});
