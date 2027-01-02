import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_10 } from '../../case/case10';
import { SHORT_32 } from '../../case/short32';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import type { CaseSummary } from '../../src/engine/caseSummary';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { CSF_FUNCTION_NAMES, CSF_GUIDE } from '../../src/engine/frameworks';
import { createInitialGameState } from '../../src/engine/storage';
import { buildPinRegistry, pinLabel, pinPlace } from '../../src/engine/pinRegistry';
import type { CaseDefinition, FullFinding, PlayerSubmission, VerdictChoice } from '../../src/engine/types';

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
const caught: FullFinding = {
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
  scoringVersion: 5 | 6 | 7 = 5,
  pinned: string[] = [],
  cases: CaseSummary[] = [caseDef]
) => {
  const registry = buildPinRegistry(caseDef);
  const pins = pinned.map((pinId) => ({ ...registry.get(pinId)!, pinId, x: 0, y: 0, groupId: '', note: '', pinnedAtSlot: 0 }));
  const connections = tied.length > 0 ? [{ id: 's', fromPinId: tied[0], toPinId: tied[1], label: '' }] : [];
  const page = document.createElement('div');
  const root = createRoot(page);
  const submission: PlayerSubmission = {
    verdict, clauseIds, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion,
  };
  act(() =>
    root.render(
      <DebriefScreen
        cases={cases}
        caseDef={caseDef}
        state={{ ...createInitialGameState(caseDef), findings, connections, pins, submission }}
        onExportMarkdown={() => {}}
        onShowTerms={() => {}}
        onRestartCase={() => {}}
        onShowCases={() => {}}
        onOpenArchive={() => {}}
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
    others: [...page.querySelectorAll<HTMLDetailsElement>('.marked__others')].map((d) => [d.open, d.textContent]),
    career: page.querySelector('[data-testid="debrief-career"]')?.textContent,
    score: Number(page.querySelector('[data-testid="debrief-score"]')!.textContent!.match(/Score: (\d+)/)![1]),
    careerCard: page.querySelector('[data-testid="debrief-career"]'),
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
    const other: FullFinding['csfFunction'] = problem.csfFunction === 'DE' ? 'PR' : 'DE';
    accepts.encodedSolution = encodeCaseSolution({
      ...decodeCaseSolution(accepts.encodedSolution),
      findings: [{ ...problem, csfReason: 'FIRST.', acceptedCsf: [{ csfFunction: other, reason: 'SECOND.' }] }],
    });
    const shown = (csfFunction: FullFinding['csfFunction'], version: 5 | 6) =>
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

  it('names the pins that held up and folds the others, from version 6 on', () => {
    const reject = caseWith('reject');
    const registry = buildPinRegistry(DEMO_CASE);
    const ours = problem.evidenceGroups.flatMap((g) => g.pinIds);
    const extra = [...registry.keys()].find((id) => !(registry.get(id)!.cellIds ?? [id]).some((c) => ours.includes(c)))!;
    const place = (id: string) => `${registry.get(id)!.sourceCode}, ${pinPlace(registry.get(id)!)}`;
    const finding = { ...caught, pinIds: [...caught.pinIds, extra] };

    for (const f of [finding, { ...finding, evidencePartId: 'none' }]) {
      const now = debrief(reject, 'reject', undefined, [f], [], 6);
      expect(now.text).toContain(`What held up: ${caught.pinIds.map(place).join('; ')}.`);
      expect(now.others).toEqual([[false, `Your other pins (1)They cost you nothing: ${place(extra)}.`]]);
    }
    const old = debrief(reject, 'reject', undefined, [finding], [], 5);
    expect(old.text).not.toContain('What held up');
    expect(old.others).toEqual([]);
  });

  it('says which facts the pins showed and which were inferred, and names a whole proof, from version 7 on', () => {
    const cooling = decodeCaseSolution(CASE_10.encodedSolution).findings.find((f) => f.id === 'F5')!;
    const filed: FullFinding = {
      ...caught, ...cooling, id: 'pf-5', csfFunction: cooling.csfFunction,
      pinIds: ['d12-p10', 'd22-p05', 'd08-p11', 'd04-p14'],
    };
    const gate = ['d18-p10', 'd07-p05'];
    const shown = debrief(CASE_10, 'reject', undefined, [filed], [], 7, ['d11-p20', 'd11-p23', 'd16-p08', ...gate]);
    expect(shown.text).toContain('Your pins show that the supplier’s owner chose to cool the house.');
    expect(shown.text).toContain('They do not yet show that the supplier was paid for it');
    expect(shown.text).toContain('5 of 20');
    expect(shown.others[0]).toEqual([false, expect.stringMatching(
      /^Your other pins \(1\)They cost you nothing: RULE-04, /
    )]);
    expect(shown.text).toMatch(/Backs it up: WHO-08, .* This supports your finding that the supplier’s owner chose to cool the house/);
    const registry = buildPinRegistry(CASE_10);
    const [a, b, c] = ['d11-p20', 'd11-p23', 'd16-p08'].map((id) => pinLabel(registry.get(id)!));
    expect(shown.text).toContain(`You pinned enough to prove this, including ${a}, ${b} and ${c}, but`);
  });

  it('credits a till line that backs up the hatch book, without calling it proof or useless', () => {
    const order = decodeCaseSolution(SHORT_32.encodedSolution).findings[0];
    const filed: FullFinding = {
      ...caught, ...order, id: 'pf-1', csfFunction: order.csfFunction,
      pinIds: ['d06-s22', 'd04-n5-1', 'd02-w01-c3', 'd05-e04', 'd04-n3-1', 'd04-n8-1'],
    };
    const shown = debrief(SHORT_32, 'approve_with_conditions', undefined, [filed], [], 7);
    const registry = buildPinRegistry(SHORT_32);
    const place = (id: string) => `${registry.get(id)!.sourceCode}, ${pinPlace(registry.get(id)!)}`;
    expect(shown.text).toContain(
      `Backs it up: ${place('d05-e04')}. This supports your finding that it was the order that brought the kitchen out, but would not prove it alone.`
    );
    expect(shown.others[0]).toEqual([false,
      `Your other pins (2)These fit the problem, but your proof does not rest on them: ${place('d04-n3-1')}.` +
      `They cost you nothing: ${place('d04-n8-1')}.`,
    ]);
  });

  it('says when a missed problem was proved on the board, unless a string already did', () => {
    const reject = caseWith('reject');
    const proof = problem.evidenceGroups.slice(0, 2).map((g) => g.pinIds[0]);
    const count = (text: string | null, words: string) => text!.split(words).length - 1;
    const shown = (version: 5 | 6, pinned: string[], tied: string[] = [], findings: FullFinding[] = []) =>
      debrief(reject, 'reject', undefined, findings, tied, version, pinned);

    const seen = shown(6, proof);
    const [a, b] = proof.map((id) => pinLabel(buildPinRegistry(DEMO_CASE).get(id)!));
    expect(seen.text).toContain(`You pinned enough to prove this, including ${a} and ${b}, but it never reached your report.`);
    expect(count(seen.text, 'You had this.')).toBe(1);
    expect(seen.stamps).not.toContain('Spotted');
    expect(seen.text).toContain('0 of 20');

    const string = shown(6, proof, proof);
    expect(string.text).toContain('Good eye.');
    // One source is not enough. Pins in any finding did reach the report. Older reports stay as they were.
    const filed = { ...caught, id: 'pf-2', pinIds: proof, claimPartId: 'none', evidencePartId: 'none' };
    const plain = [shown(6, proof.slice(0, 1)), shown(6, proof, [], [filed]), shown(5, proof), string];
    for (const { text } of plain) {
      expect(text).not.toContain('You pinned enough');
      expect(text).not.toContain('You had this.');
    }
  });

  it('shows no salary or string payment on the career card, even on older saves with strings', () => {
    const none = { heldUp: 0, total: 0 };
    const card = (strings?: number) => {
      const first = {
        score: 0, caught: 0, totalFindings: 1, wronglyAccused: 0, strings,
        confidence: { hunch: none, likely: none, certain: none },
      };
      vi.stubGlobal('localStorage', {
        getItem: (key: string) => (key.includes('case-results') ? JSON.stringify({ [DEMO_CASE.id]: first }) : null),
      });
      return debrief(caseWith('reject'), 'reject').career;
    };
    for (const strings of [2, 0, undefined]) {
      const text = card(strings);
      expect(text).not.toContain('£');
      expect(text).not.toContain('Salary');
      expect(text).not.toContain('string');
    }
  });

  it('dates the rank card to the first report, but only on a replay that differs', () => {
    const none = { heldUp: 0, total: 0 };
    const caseDef = caseWith('reject');
    const { score } = debrief(caseDef, 'reject');
    const card = (deed: boolean, patch = {}) => {
      const first = {
        score, caught: 1, totalFindings: 1, wronglyAccused: 0, verdict: 'reject',
        confidence: { hunch: none, likely: none, certain: none }, ...patch,
      };
      // The last of eleven main cases brings the deed, if there is an archive to open.
      const earlier = deed ? Array.from({ length: 10 }, (_, i) => ({ ...caseDef, id: `main-${i}` })) : [];
      const cases = deed ? [...earlier, caseDef, { ...caseDef, id: 'lent', archived: true }] : [caseDef];
      const results = Object.fromEntries([...earlier, caseDef].map(({ id }) => [id, { ...first, rank: 0 }]));
      vi.stubGlobal('localStorage', {
        getItem: (key: string) => (key.includes('case-results') ? JSON.stringify(results) : null),
      });
      return debrief(caseDef, 'reject', undefined, [caught], [], 5, [], cases).careerCard!;
    };
    for (const deed of [false, true]) {
      const box = deed ? '.key-deed' : '.payslip';
      const replay = card(deed, { score: score - 1 });
      expect(replay.querySelector(box)!.firstElementChild!.textContent).toBe('From your first report');
      expect(replay.getAttribute('aria-labelledby')).toBe('career-as-of career-heading');
      const first = card(deed);
      expect(first.querySelector(box)).not.toBeNull();
      expect(first.textContent).not.toContain('first report');
      expect(first.getAttribute('aria-labelledby')).toBe('career-heading');
    }
  });

  it('puts the next case after everything about this one', () => {
    expect(debrief(caseWith('reject'), 'reject').lastSection).toBe('next-case');
  });
});
