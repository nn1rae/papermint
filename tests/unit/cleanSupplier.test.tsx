import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { CommitteeReview } from '../../src/components/CommitteeReview';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { claimAftermath, readAftermath, readInbox, saveReview } from '../../src/engine/aftermath';
import { summariseCase } from '../../src/engine/caseSummary';
import { noteAbout } from '../../src/engine/career';
import { loadCaseResults, recordFirstResult, saveCaseResult, type CaseResult } from '../../src/engine/caseSelector';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { buildCommitteeNote } from '../../src/engine/committeeNote';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type {
  CaseDefinition,
  CaseSolution,
  ClientEnquiry,
  PlayerFinding,
  PlayerSubmission,
  VerdictChoice,
} from '../../src/engine/types';
import { validateCase } from '../../src/engine/validator';

/** The demo case with nothing wrong in it. It exists only here and is not playable. */
const CLAUSES = Array.from({ length: 6 }, (_, i) => ({ id: `k-0${i + 1}`, text: `Clause ${i + 1}` }));
const demo = decodeCaseSolution(DEMO_CASE.encodedSolution);
const solution: CaseSolution = {
  ...demo,
  findings: [],
  aftermath: undefined,
  verdict: {
    ...demo.verdict,
    recommended: 'approve',
    arguableAlternative: 'approve_with_conditions',
    expectedConditions: [],
  },
  clauses: CLAUSES.map((c) => ({ clauseId: c.id, explanation: `Not needed: ${c.text}` })),
};
const withSolution = (patch: Partial<CaseSolution>): CaseDefinition => ({
  ...DEMO_CASE,
  clauses: CLAUSES,
  encodedSolution: encodeCaseSolution({ ...solution, ...patch }),
});
const CLEAN_CASE = withSolution({});

const accusation: PlayerFinding = {
  id: 'pf-1',
  pinIds: ['d02-r02-a', 'd04-e03'],
  claimPartId: 'c-02',
  evidencePartId: 'e-02',
  impactPartId: 'm-02',
  likelihood: 'medium',
  impact: 'high',
  csfFunction: 'PR',
  confidence: 'hunch',
};
const file = (verdict: VerdictChoice, clauseIds?: string[]): PlayerSubmission => ({
  verdict, clauseIds, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 4,
});
const now = (verdict: VerdictChoice): PlayerSubmission => ({ ...file(verdict), scoringVersion: 12 });
/** Every line that shows a control at work, as a player who checked them all would have it on the board. */
const checked = solution.workingControls.flatMap((c) => c.relatedPinIds);
const today = (verdict: VerdictChoice, boardPinIds: string[] = checked): PlayerSubmission => ({
  ...file(verdict), scoringVersion: 14, boardPinIds,
});
const grade = (submission: PlayerSubmission, findings: PlayerFinding[] = []) =>
  evaluateCaseSubmission(CLEAN_CASE, solution, findings, submission);

// Structural placeholders only. No published evidence or outcomes.
const letter = { subject: 'Subject', body: ['Paragraph'] };
const record = (id: string) => ({ source: id, text: id, feedback: id });
const question = {
  request: 'Request', claim: 'Claim',
  evidence: { A: record('A'), B: record('B'), C: record('C') },
  actions: { close: 'Action 1', more: 'Action 2' },
  replies: { close: 'Reply 1', more: 'Reply 2' },
};
const enquiry: ClientEnquiry = {
  approve: { ...letter, question },
  approve_with_conditions: letter,
  reject: letter,
};

describe('Clean supplier', () => {
  it('delivers the original verdict’s enquiry without inferring a fault or signed terms', () => {
    const summary = summariseCase(withSolution({ enquiry: {
      ...enquiry,
      approve_with_conditions: { ...letter, subject: 'Conditional', question },
      reject: { ...letter, subject: 'Rejected' },
    } }));
    expect(summary.encodedAftermath).toMatch(/^dd1:/);
    expect(decodeCaseSolution(summary.encodedAftermath!).findings).toBeUndefined();
    const tally = { heldUp: 0, total: 0 };
    const result: CaseResult = {
      score: 0, caught: 0, totalFindings: 0, wronglyAccused: 0, raised: [],
      confidence: { hunch: tally, likely: tally, certain: tally },
    };
    const read = (patch: Partial<CaseResult>) => readAftermath(summary, { ...result, ...patch });
    expect(read({})).toBeNull();
    expect(read({ verdict: 'reject' })).toEqual({ ...letter, subject: 'Rejected' });
    const approved = read({ verdict: 'approve', clauseIds: [CLAUSES[0].id], conditionNote: 'Note' });
    expect(approved?.review?.actions).toEqual(question.actions);
    expect(approved?.review?.conditions).toBeUndefined();
    expect(approved?.review?.conditionNote).toBeUndefined();
    const conditional = { verdict: 'approve_with_conditions' as const, conditionNote: 'Note' };
    expect(read(conditional)?.review?.conditions).toBeUndefined();
    expect(read({ ...conditional, clauseIds: [] })?.review?.conditions).toEqual([]);

    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
    try {
      saveCaseResult(summary.id, { ...result, ...conditional, clauseIds: ['unknown', CLAUSES[1].id] });
      expect(claimAftermath([summary], 'another')).toBe(summary.id);
      const [mail] = readInbox([summary]);
      expect(mail.news).toMatchObject({
        subject: 'Conditional',
        review: { ...question, conditions: [CLAUSES[1].text], conditionNote: 'Note' },
      });
      expect(mail.news.raised).toBeUndefined();
      expect(mail.news.covered).toBeUndefined();
      expect(saveReview(summary, { citation: 'A' })).toEqual({ citation: 'A' });
      saveCaseResult(summary.id, { ...result, aftermathTold: true, verdict: 'reject' });
      expect(saveReview(summary, { citation: 'A' })).toBeNull();

      const handover = summariseCase(withSolution({ enquiry: {
        ...enquiry, reject: { ...letter, question },
      } }));
      for (const citation of ['A', 'B', 'C'] as const) {
        for (const decision of ['close', 'more'] as const) {
          const original = { ...result, aftermathTold: true, verdict: 'reject' as const };
          saveCaseResult(handover.id, original);
          expect(saveReview(handover, { citation })).toEqual({ citation });
          const filed = { citation, decision, filed: true };
          expect(saveReview(handover, filed)).toEqual(filed);
          expect(readInbox([handover])[0].news.review).toMatchObject({ ...question, progress: filed });
          expect(loadCaseResults()[handover.id]).toEqual({ ...original, aftermathRead: true, review: filed });
        }
      }
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('validates an independent evidence question without weakening finding-based checks', () => {
    expect(validateCase(withSolution({ enquiry })).errors).toEqual([]);
    const invalid = (patch: Partial<ClientEnquiry>) =>
      expect(validateCase(withSolution({ enquiry: { ...enquiry, ...patch } })).errors)
        .toContain('CLIENT_ENQUIRY_INVALID');
    invalid({ reject: undefined });
    invalid({ approve_with_conditions: { ...letter, body: [] } });
    invalid({ approve: letter });
    for (const change of [
      { request: '  ' },
      { evidence: { ...question.evidence, B: { ...record('B'), feedback: '' } } },
      { actions: { ...question.actions, more: question.actions.close } },
      { replies: { ...question.replies, close: '' } },
    ]) invalid({ approve: { ...letter, question: { ...question, ...change } } });

    const aftermath = {
      findingId: 'missing', approve: letter, conditionsRaised: letter, conditionsMissed: letter, reject: letter,
    };
    expect(validateCase(withSolution({ enquiry, aftermath })).errors).toEqual(expect.arrayContaining([
      'CLIENT_MAIL_AMBIGUOUS', 'AFTERMATH_FINDING_UNKNOWN', 'AFTERMATH_WITHOUT_CLAUSE',
    ]));
  });

  it('pays in full for approving with no findings, and most of it for conditions', () => {
    expect(grade(file('approve'))).toMatchObject({ normalizedScore: 100, missed: [] });
    // Neither the limit for catching nothing nor the unneeded clauses punish an arguable verdict.
    for (const clauseIds of [undefined, [], ['k-01', 'k-02', 'k-03']]) {
      expect(grade(file('approve_with_conditions', clauseIds))).toMatchObject({
        normalizedScore: 60,
        verdictPoints: 9,
        verdictAlignment: 'arguable',
      });
    }
    expect(grade(file('reject')).normalizedScore).toBe(0);
  });

  it('takes points for false accusations, more for surer ones', () => {
    const score = (confidence: PlayerFinding['confidence']) => {
      const ev = grade(file('approve'), [{ ...accusation, confidence }]);
      expect(ev.wronglyAccused).toHaveLength(1);
      return ev.normalizedScore;
    };
    expect(score('hunch')).toBeLessThan(100);
    expect(score('likely')).toBeLessThan(score('hunch'));
    expect(score('certain')).toBe(0);
  });

  it('pays for the blank page, so a false alarm costs what it does beside one problem', () => {
    const score = (verdict: VerdictChoice, confidence?: PlayerFinding['confidence']) =>
      grade(now(verdict), confidence ? [{ ...accusation, confidence }] : []).normalizedScore;
    const sure = ['hunch', 'likely', 'certain'] as const;
    expect([score('approve'), ...sure.map((c) => score('approve', c))]).toEqual([100, 71, 60, 37]);
    expect([score('approve_with_conditions'), ...sure.map((c) => score('approve_with_conditions', c))]).toEqual([60, 31, 20, 0]);
    expect([score('reject'), ...sure.map((c) => score('reject', c))]).toEqual([0, 0, 0, 0]);
    expect(grade(now('approve'))).toMatchObject({ blankPagePoints: 20, totalScore: 35, maxPossibleScore: 35 });
    // A report that was filed before keeps the score that it had.
    expect(grade({ ...file('approve'), scoringVersion: 11 }, [accusation])).toMatchObject({
      blankPagePoints: undefined, normalizedScore: 33, maxPossibleScore: 15,
    });
  });

  it('pays for the blank page only as far as the board shows the controls at work', () => {
    const score = (verdict: VerdictChoice, pins?: string[]) => grade(today(verdict, pins)).normalizedScore;
    expect([score('approve'), score('approve_with_conditions'), score('reject')]).toEqual([100, 60, 0]);
    // Blind trust, with or without conditions. A report from before the board counted has none to miss.
    expect([score('approve', []), score('approve_with_conditions', []), score('reject', [])]).toEqual([9, 9, 0]);
    expect(grade({ ...today('approve'), boardPinIds: undefined }).normalizedScore).toBe(9);
    expect(grade(now('approve')).normalizedScore).toBe(100);
    expect(grade({ ...now('approve'), scoringVersion: 13 }).normalizedScore).toBe(100);
    // One source is only somebody's word for it.
    const registry = buildPinRegistry(CLEAN_CASE);
    const [first] = solution.workingControls;
    const oneSource = first.relatedPinIds.filter(
      (id) => registry.get(id)!.sourceId === registry.get(first.relatedPinIds[0])!.sourceId
    );
    expect(grade(today('approve', oneSource)).testedControls).toEqual([]);
    const one = grade(today('approve', first.relatedPinIds));
    expect(one).toMatchObject({ isUntested: false, verdictPoints: 15 });
    expect(one.testedControls).toContain(first);
  });

  it('does not take a report that nobody checked for restraint', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
    const blind = grade(today('approve', []));
    recordFirstResult(CLEAN_CASE.id, blind, today('approve', []));
    expect(loadCaseResults()[CLEAN_CASE.id]).toMatchObject({ score: 9, untested: true });
    vi.unstubAllGlobals();
    const note = (submission: PlayerSubmission) =>
      buildCommitteeNote({ solution, findings: [], submission, evaluation: grade(submission) });
    expect(note(today('approve', [])).reasonCodes).toEqual(['untested_controls']);
    expect(note(today('approve', [])).sentences[0]).toContain('took their word for it');
    expect(note(today('approve')).reasonCodes).toEqual([]);
    expect(note(today('reject', [])).reasonCodes).toEqual(['wrong_verdict']);
  });

  it('needs every clean case to have controls that two sources show', () => {
    const [control] = solution.workingControls;
    for (const workingControls of [[], [{ ...control, relatedPinIds: control.relatedPinIds.slice(0, 1) }]]) {
      expect(validateCase(withSolution({ workingControls })).errors).toContain('CLEAN_CASE_CONTROL_UNPROVABLE');
    }
  });

  it('says on the committee card why a false alarm or a working control is not a problem', () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('scrollTo', () => {});
    const [alarm] = solution.falseAlarms;
    const control = solution.workingControls.find(
      (c) => !solution.falseAlarms.some((fa) => fa.relatedPinIds.includes(c.relatedPinIds[0]))
    )!;
    for (const { relatedPinIds, explanation } of [alarm, control]) {
      const finding = { ...accusation, claimPartId: 'none', pinIds: [relatedPinIds[0]] };
      const container = document.createElement('div');
      const root = createRoot(container);
      act(() =>
        root.render(
          <CommitteeReview
            caseDef={CLEAN_CASE}
            state={{ ...createInitialGameState(CLEAN_CASE), findings: [finding] }}
            submission={file('approve')}
            onAnswer={() => {}}
            onDone={() => {}}
          />
        )
      );
      const stamp = [...container.querySelectorAll('button')].find((b) => b.textContent === 'Stamp it');
      act(() => stamp?.click());
      expect(container.querySelector('.review__notes')?.textContent).toContain(explanation);
      act(() => root.unmount());
    }
    vi.unstubAllGlobals();
  });

  it('passes the validator, which still insists on the right verdicts and enough clauses', () => {
    expect(validateCase(CLEAN_CASE).errors).toEqual([]);
    const errors = (patch: Partial<CaseSolution>, caseDef = withSolution(patch)) =>
      validateCase(caseDef).errors;
    expect(errors({ verdict: { ...solution.verdict, recommended: 'reject' } })).toContain(
      'CLEAN_CASE_VERDICT_INVALID'
    );
    expect(
      errors({ verdict: { ...solution.verdict, arguableAlternative: 'reject' } })
    ).toContain('CLEAN_CASE_VERDICT_INVALID');
    expect(
      errors({}, {
        ...withSolution({ clauses: solution.clauses!.slice(0, 5) }),
        clauses: CLAUSES.slice(0, 5),
      })
    ).toContain('TOO_FEW_STRONG_OR_WEAK_CLAUSES');
    // The size rules for real cases allow it at both lengths.
    for (const isShort of [true, false]) {
      const found = errors({}, { ...CLEAN_CASE, isDemo: undefined, isShort }).join();
      expect(found).not.toContain('FINDING_COUNT_OUT_OF_RANGE');
      expect(found).not.toContain('INSUFFICIENT_NIST_1326_AREAS');
    }
  });

  it('is explained in the debrief, and is a good result in the track record', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    const [a, b] = solution.falseAlarms.find((fa) => fa.relatedPinIds.length > 1)!.relatedPinIds;
    const debrief = (submission: PlayerSubmission, isTied = false, findings: PlayerFinding[] = []) => {
      const container = document.createElement('div');
      const root = createRoot(container);
      act(() =>
        root.render(
          <DebriefScreen
            cases={[CLEAN_CASE]}
            caseDef={CLEAN_CASE}
            state={{
              ...createInitialGameState(CLEAN_CASE),
              submission,
              findings,
              connections: isTied ? [{ id: 's', fromPinId: a, toPinId: b, label: '' }] : [],
            }}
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
      const text = container.textContent;
      const isOpen = container.querySelector('details[open]') !== null;
      act(() => root.unmount());
      return { text, isOpen };
    };
    const restraint = 'then left it out of the report';
    expect(debrief(file('approve'), true).text).toContain(restraint);
    expect(debrief(file('approve'), true).text).not.toContain('You spotted');
    expect(debrief(file('approve'), true).isOpen).toBe(true);
    expect(debrief(file('approve')).isOpen).toBe(false);
    expect(debrief(file('approve'), true, [{ ...accusation, pinIds: [a], claimPartId: 'none' }]).text).not.toContain(restraint);

    expect(debrief(file('approve')).text).toContain('There was nothing to find.');
    const conditional = debrief(file('approve_with_conditions', ['k-01'])).text;
    expect(conditional).toContain('it made no difference what you picked');
    expect(conditional).not.toContain('3 is the most that they can earn');

    // Each verdict has its own words for the blank page, and an older report has none.
    expect(debrief(now('approve')).text).toContain('The page you left blankNothing missed 20 of 20');
    expect(debrief(now('approve_with_conditions')).text).toContain('−8: you asked for conditions');
    expect(debrief(now('reject')).text).toContain('−20: you turned the supplier down');
    const alarmed = debrief(now('approve'), false, [accusation]).text;
    expect(alarmed).toContain('Nothing was wrong here');
    expect(alarmed).not.toContain('The page you left blank');
    expect(debrief(file('approve')).text).not.toContain('The page you left blank');
    // Without a look at the controls the page is worth nothing, and the debrief names what was there to pin.
    const blind = debrief(today('approve', [])).text;
    expect(blind).toContain('Yours does not show that you checked.');
    expect(blind).toContain(`−20: your board showed none of the ${solution.workingControls.length} controls at work`);
    expect(blind).toContain('3 is the most that a verdict can earn');
    for (const { title } of solution.workingControls) expect(blind).toContain(title);
    expect(debrief(today('approve')).text).toContain('The page you left blankNothing missed 20 of 20');
    expect(debrief(today('approve')).text).not.toContain('What your board did not show');

    recordFirstResult(CLEAN_CASE.id, grade(file('approve')), file('approve'));
    const result = loadCaseResults()[CLEAN_CASE.id];
    expect(result).toMatchObject({ score: 100, totalFindings: 0, wronglyAccused: 0 });
    expect(noteAbout([result]).text).toContain('I read your report twice');
    vi.unstubAllGlobals();
  });
});
