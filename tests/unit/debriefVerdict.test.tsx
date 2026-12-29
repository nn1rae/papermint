import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { CSF_FUNCTION_NAMES, CSF_GUIDE } from '../../src/engine/frameworks';
import { createInitialGameState } from '../../src/engine/storage';
import { buildPinRegistry, pinLabel } from '../../src/engine/pinRegistry';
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
  findings = [caught],
  tied: string[] = [],
  scoringVersion: 5 | 6 = 5
) => {
  const connections = tied.length > 0 ? [{ id: 's', fromPinId: tied[0], toPinId: tied[1], label: '' }] : [];
  const page = document.createElement('div');
  const root = createRoot(page);
  const submission: PlayerSubmission = {
    verdict, clauseIds, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion,
  };
  act(() =>
    root.render(
      <DebriefScreen
        cases={[caseDef]}
        caseDef={caseDef}
        state={{ ...createInitialGameState(caseDef), findings, connections, submission }}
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
    stamps: [...page.querySelectorAll('.marked__stamp')].map((s) => s.firstChild!.textContent),
    cover: page.querySelector('.cover__count')!.textContent,
    career: page.querySelector('[data-testid="debrief-career"]')?.textContent,
    text: page.textContent,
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

  it('says what was on a string and never written down, and which cards it joined', () => {
    const gap = problem.evidenceGroups.slice(0, 2).map((g) => g.pinIds[0]);
    const label = (pinId: string) => pinLabel(buildPinRegistry(DEMO_CASE).get(pinId)!);
    const note = `Good eye. You tied ${label(gap[0])} to ${label(gap[1])}, and both belong to this problem.`;
    const reject = caseWith('reject');

    const seen = debrief(reject, 'reject', undefined, [], gap);
    expect(seen.stamps.filter((s) => s === 'Spotted')).toHaveLength(1);
    expect(seen.stamps.filter((s) => s === 'Missed')).toHaveLength(demo.findings.length - 1);
    expect(seen.cover).toContain('You spotted 1 more, but it never reached your report.');
    expect(seen.text).toContain(`${note} Next time, put it in the report.`);

    const partly = debrief(reject, 'reject', undefined, [{ ...caught, evidencePartId: 'none' }], gap);
    expect(partly.stamps).toContain('Not quite');
    expect(partly.text).toContain(note);
    expect(partly.cover).not.toContain('You spotted');

    for (const plain of [debrief(reject, 'reject', undefined, []), debrief(reject, 'reject', undefined, [caught], gap)]) {
      expect(plain.stamps).not.toContain('Spotted');
      expect(plain.text).not.toContain('You tied');
      expect(plain.cover).not.toContain('You spotted');
    }
  });

  it('does not make one close problem sound like two', () => {
    const close = { ...caught, evidencePartId: 'none' };
    const single = caseWith('reject');
    single.encodedSolution = encodeCaseSolution({
      ...decodeCaseSolution(single.encodedSolution),
      findings: [problem],
    });
    expect(debrief(single, 'reject', undefined, [close]).cover).toBe('You were close on the only problem. ');
    expect(debrief(caseWith('reject'), 'reject', undefined, [close]).cover).toContain(
      `You caught 0 of ${demo.findings.length} problems, and were close on 1 more.`
    );
  });

  it('gives the reason for the function that the player chose, then the other view, from version 6 on', () => {
    const accepts = caseWith('reject');
    const other: PlayerFinding['csfFunction'] = problem.csfFunction === 'DE' ? 'PR' : 'DE';
    accepts.encodedSolution = encodeCaseSolution({
      ...decodeCaseSolution(accepts.encodedSolution),
      findings: [{ ...problem, csfReason: 'FIRST.', acceptedCsf: [{ csfFunction: other, reason: 'SECOND.' }] }],
    });
    const shown = (csfFunction: PlayerFinding['csfFunction'], version: 5 | 6) =>
      debrief(accepts, 'reject', undefined, [{ ...caught, csfFunction }], [], version).text!;
    const [main, second] = [problem.csfFunction, other].map((code) => CSF_FUNCTION_NAMES[code]);

    expect(shown(other, 6)).toMatch(new RegExp(`Why ${second}SECOND\\..*Also accepted: ${main}FIRST\\.`));
    expect(shown(problem.csfFunction, 6)).toMatch(new RegExp(`Why ${main}FIRST\\..*Also accepted: ${second}SECOND\\.`));
    expect(shown('RC', 6)).toContain(`${main} or ${second} fits better.`);
    const old = shown(other, 5);
    expect(old).toContain(`${main} fits better.`);
    expect(old).toContain(`Why ${main}${CSF_GUIDE[problem.csfSubcategoryId].why}`);
    expect(old).not.toMatch(/FIRST|SECOND|Also accepted/);
  });

  it('explains the money for string only when there is some', () => {
    const none = { heldUp: 0, total: 0 };
    const payslip = (strings?: number) => {
      const first = {
        score: 0, caught: 0, totalFindings: 1, wronglyAccused: 0, strings,
        confidence: { hunch: none, likely: none, certain: none },
      };
      vi.stubGlobal('localStorage', {
        getItem: (key: string) => (key.includes('case-results') ? JSON.stringify({ [DEMO_CASE.id]: first }) : null),
      });
      return debrief(caseWith('reject'), 'reject').career;
    };
    expect(payslip(2)).toContain('(+£100 for this case)');
    expect(payslip(2)).toContain('£100 of that is for string.');
    expect(payslip(0)).not.toContain('string');
    expect(payslip()).not.toContain('string');
  });

  it('puts the next case after everything about this one', () => {
    expect(debrief(caseWith('reject'), 'reject').lastSection).toBe('next-case');
  });
});
