// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { SHORT_36 } from '../../case/short36';
import { REPLAY as SHORT_20_V1 } from '../../case/short20v1';
import { ARCHIVE, LAST_CASE, MAIN_GAME } from '../../case/index';
import { DebriefScreen } from '../../src/components/DebriefScreen';
import { buildHistoryComparison } from '../../src/engine/caseHistory';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { selectMemoryNote } from '../../src/engine/colleagueMemory';
import { buildCommitteeNote } from '../../src/engine/committeeNote';
import { decidingPinOf, evaluateCaseSubmission, exportInvestigationMarkdown } from '../../src/engine/evaluator';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type { BoardPin, CaseDefinition, FullFinding, PlayerSubmission, SolutionFinding, VerdictChoice } from '../../src/engine/types';
import { validateCase } from '../../src/engine/validator';
import { listJudgements } from '../../src/engine/weakSpots';

let main: CaseDefinition[] = [];
beforeAll(async () => {
  main = await Promise.all(MAIN_GAME.map((load) => load()));
});
beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true));
afterEach(() => vi.unstubAllGlobals());

const byTitle = (start: string) => main.find((c) => c.title.startsWith(start))!;
const right = (sf: SolutionFinding, patch: Partial<FullFinding> = {}): FullFinding => ({
  id: `pf-${sf.id}`,
  pinIds: [...sf.evidenceGroups.flatMap((g) => g.pinIds), ...(sf.proof ?? []).flatMap((p) => p.routes.flat(2))],
  claimPartId: sf.claimPartId,
  evidencePartId: sf.evidencePartId,
  impactPartId: sf.impactPartId,
  likelihood: sf.likelihood,
  impact: sf.impact,
  csfFunction: sf.csfFunction,
  confidence: 'certain',
  ...patch,
});
const submissionOf = (verdict: VerdictChoice, patch: Partial<PlayerSubmission> = {}): PlayerSubmission => ({
  verdict, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 8, ...patch,
});
/** Everything found and rated as the committee has it, so that only the verdict can cost anything. */
const file = (
  caseDef: CaseDefinition,
  verdict: VerdictChoice,
  patch: Partial<PlayerSubmission> = {},
  findings?: FullFinding[]
) => {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const filed = findings ?? solution.findings.map((sf) => right(sf));
  const submission = submissionOf(verdict, patch);
  const evaluation = evaluateCaseSubmission(caseDef, solution, filed, submission);
  return { solution, submission, findings: filed, evaluation, note: buildCommitteeNote({ solution, findings: filed, submission, evaluation }) };
};
const strongClauses = (caseDef: CaseDefinition) =>
  decodeCaseSolution(caseDef.encodedSolution).clauses!.filter((c) => c.findingId).slice(0, 3).map((c) => c.clauseId);
const pinned = (caseDef: CaseDefinition, pinId: string): BoardPin => ({
  ...buildPinRegistry(caseDef).get(pinId)!, pinId, x: 0, y: 0, groupId: null, note: '', pinnedAtSlot: 0,
});

describe('The line that decides it', () => {
  it('is asked for in every main case, and nowhere else', async () => {
    expect(main.filter((c) => !c.asksForLine)).toEqual([]);
    expect(SHORT_20_V1.asksForLine).toBe(true);
    const others = await Promise.all([...ARCHIVE, LAST_CASE].map((load) => load()));
    expect(others.filter((c) => c.asksForLine)).toEqual([]);
  });

  it('pays in full for each of its lines, and 6 less without one', () => {
    for (const caseDef of [...main, SHORT_20_V1]) {
      const { lines } = decodeCaseSolution(caseDef.encodedSolution).verdict;
      for (const [verdict, own] of Object.entries(lines!) as [VerdictChoice, { pinIds: string[]; why: string }[]][]) {
        const label = `${caseDef.title} ${verdict}`;
        for (const line of own) {
          for (const decidingPinId of line.pinIds) {
            const { evaluation } = file(caseDef, verdict, { decidingPinId });
            expect(evaluation.normalizedScore, `${label} ${decidingPinId}`).toBe(100);
            expect(evaluation.decidingLine, `${label} ${decidingPinId}`).toEqual(line);
          }
        }
        const { evaluation, note } = file(caseDef, verdict);
        expect([evaluation.verdictPoints, evaluation.lineCut], label).toEqual([9, 6]);
        expect(note.reasonCodes, label).toEqual(['no_deciding_line']);
      }
    }
  });

  it('counts the plainest proof too, and not only the cleverest line', () => {
    // A confession, a discovery or a harm that is done. A fair player reaches for these first.
    const plain = { Kevin: ['p01-r01-pin', 'd03-e06'], 'The Cat': ['p01-r01-pin'], 'Please Stop': ['d04-e13'], 'Leave the Books': ['d03-m03-p01'], 'Nobody Has': ['d11-p18'] };
    for (const [title, pinIds] of Object.entries(plain)) {
      for (const decidingPinId of pinIds) {
        expect(file(byTitle(title), 'reject', { decidingPinId }).evaluation.lineCut, `${title} ${decidingPinId}`).toBe(0);
      }
    }
  });

  it('gives each line one reason, so that the debrief can only say one thing about it', () => {
    for (const caseDef of [...main, SHORT_20_V1]) {
      for (const own of Object.values(decodeCaseSolution(caseDef.encodedSolution).verdict.lines!)) {
        const ids = own.flatMap((line) => line.pinIds);
        expect(new Set(ids).size, caseDef.title).toBe(ids.length);
      }
    }
  });

  it('lets a careful Reject stand in the gorilla case, and leaves older reports as they were', () => {
    const gorilla = byTitle('The Gorilla');
    const now = file(gorilla, 'reject', { decidingPinId: 'i07-p03' });
    expect(now.evaluation).toMatchObject({ normalizedScore: 100, verdictAlignment: 'arguable', verdictStands: true });
    expect(now.note.sentences[0]).toContain('your verdict stands');

    const without = file(gorilla, 'reject');
    expect(without.evaluation).toMatchObject({ verdictPoints: 9, verdictStands: false, cappedFrom: undefined });

    const before = file(gorilla, 'reject', { scoringVersion: 7, decidingPinId: 'i07-p03' });
    expect(before.evaluation).toMatchObject({ normalizedScore: 60, verdictAlignment: 'misaligned', verdictStands: false });
    expect(before.evaluation.decidingLine).toBeUndefined();

    // Approving as it is was never defensible, whatever line it comes with.
    expect(file(gorilla, 'approve', { decidingPinId: 'i07-p03' }).evaluation).toMatchObject({
      normalizedScore: 60, verdictPoints: 0, lineCut: 0, decidingLine: undefined,
    });
  });

  it('never makes Approve right for the greenhouse, and pays no line without a real finding', () => {
    const greenhouse = byTitle('Leave the Books');
    expect(file(greenhouse, 'approve_with_conditions', { clauseIds: strongClauses(greenhouse) }).evaluation.verdictPoints).toBe(0);
    expect(file(greenhouse, 'reject', { decidingPinId: 'd05-n02' }, []).evaluation).toMatchObject({ verdictPoints: 3, verdictStands: false });
  });

  it('tests arguable conditions by their clauses, and leaves them at 9 where there is nothing to fix', () => {
    const ghost = byTitle('The Third Ghost');
    const strong = strongClauses(ghost);
    expect(file(ghost, 'approve_with_conditions', { clauseIds: strong }).evaluation).toMatchObject({
      normalizedScore: 100, verdictStands: true, lineCut: 0,
    });
    const two = file(ghost, 'approve_with_conditions', { clauseIds: strong.slice(0, 2) });
    expect(two.evaluation).toMatchObject({ verdictPoints: 13, verdictStands: false });
    expect(two.note.reasonCodes).toEqual(['missing_or_weak_conditions']);
    expect(file(byTitle('The Tuba'), 'approve_with_conditions', { clauseIds: [] }).evaluation).toMatchObject({
      verdictPoints: 9, verdictStands: false,
    });
  });

  it('counts a second rating only when the finding carries it', () => {
    const rated = (title: string, id: string, patch: Partial<FullFinding>, extra: string[] = [], scoringVersion: 7 | 8 = 8) => {
      const caseDef = byTitle(title);
      const sf = decodeCaseSolution(caseDef.encodedSolution).findings.find((f) => f.id === id)!;
      const plain = (sf.alsoStands?.pinIds ?? []).filter((pin) => !extra.includes(pin));
      const base = right(sf);
      const pinIds = [...base.pinIds.filter((pin) => !plain.includes(pin)), ...extra];
      const { evaluation } = file(caseDef, 'reject', { scoringVersion }, [{ ...base, pinIds, ...patch }]);
      return { ...evaluation.caught[0], judged: listJudgements(evaluation)[0].rated };
    };
    const without = rated('The Gorilla', 'F8', { impact: 'high' });
    expect([without.pointsAwarded, without.judged?.impact]).toEqual([17, 1]);
    const carried = rated('The Gorilla', 'F8', { impact: 'high' }, ['d03-p16']);
    expect([carried.pointsAwarded, carried.judged?.impact, carried.deductions.impactDistance]).toEqual([20, 0, 0]);
    expect(carried.notes).toEqual([expect.stringMatching(/^Your high impact stands because of \[.*\] .*\. The committee had medium\./)]);
    expect(rated('The Gorilla', 'F8', { impact: 'high' }, ['d03-p16'], 7).pointsAwarded).toBe(17);
    // The reason that the player gave can carry it too.
    expect(rated('The Gorilla', 'F7', { impact: 'medium' }).pointsAwarded).toBe(20);
    expect(rated('The Gorilla', 'F7', { impact: 'medium', impactPartId: 'm-07' }).pointsAwarded).toBe(17);
  });

  it('knows the line only while it is pinned and the verdict asks for one', () => {
    const kevin = byTitle('Kevin');
    const draft = { ...createInitialGameState(kevin), pins: [pinned(kevin, 'd04-s01')], draftDecidingPinId: 'd04-s01' };
    expect(decidingPinOf(kevin, { ...draft, draftVerdict: 'reject' })).toBe('d04-s01');
    expect(decidingPinOf(kevin, { ...draft, draftVerdict: 'approve_with_conditions' })).toBeUndefined();
    expect(decidingPinOf(kevin, { ...draft, draftVerdict: 'reject', pins: [] })).toBeUndefined();
    expect(decidingPinOf(SHORT_36, { ...draft, draftVerdict: 'reject' })).toBeUndefined();
    expect(exportInvestigationMarkdown(kevin, { ...draft, draftVerdict: 'reject' })).toContain('## The Line That Decides It');
  });

  it('keeps the first mark in the history, and does not tease about a verdict that stood', () => {
    const gorilla = byTitle('The Gorilla');
    const saved = {
      score: 60, caught: 8, totalFindings: 8, wronglyAccused: 0, aftermathTold: true, verdict: 'reject' as const,
      confidence: { hunch: { heldUp: 0, total: 0 }, likely: { heldUp: 0, total: 0 }, certain: { heldUp: 0, total: 0 } },
    };
    const news = { subject: '', body: [] } as never;
    const alignment = (verdictAlignment?: 'arguable') =>
      buildHistoryComparison(gorilla, { ...saved, verdictAlignment }, news)!.originalAdvice.alignment;
    expect([alignment(), alignment('arguable')]).toEqual(['misaligned', 'arguable']);

    const cast = { selwyn: {}, noor: {}, wilbur: {} } as never;
    const argued = { ...saved, verdictAlignment: 'arguable' as const };
    expect(selectMemoryNote([argued], cast)?.kind).toBe('disagreement');
    expect(selectMemoryNote([{ ...argued, verdictStands: true }], cast)).toBeNull();
  });

  it('refuses a case whose lines cannot work', () => {
    const kevin = byTitle('Kevin');
    const solution = decodeCaseSolution(kevin.encodedSolution);
    const errors = (verdict: Partial<typeof solution.verdict>, stands?: SolutionFinding['alsoStands'], patch: Partial<CaseDefinition> = {}) =>
      validateCase({
        ...kevin, ...patch,
        encodedSolution: encodeCaseSolution({
          ...solution,
          verdict: { ...solution.verdict, ...verdict },
          findings: solution.findings.map((f) => ({ ...f, ...(stands && { alsoStands: stands }) })),
        }),
      }).errors;
    expect(errors({})).toEqual([]);
    expect(errors({}, undefined, { asksForLine: undefined })).toEqual(['DECIDING_LINE_FLAG_MISMATCH']);
    expect(errors({ lines: { reject: [{ pinIds: ['gone'], why: 'x' }] } })).toContain('DECIDING_LINES_reject:MISSING_PIN');
    expect(errors({ lines: { reject: [{ pinIds: ['d04-s01'], why: ' ' }] } })).toEqual(['DECIDING_LINES_reject:NO_REASON']);
    expect(errors({ lines: { ...solution.verdict.lines, approve: solution.verdict.lines!.reject } })).toEqual(['DECIDING_LINES_approve:WRONG_VERDICT']);
    expect(errors({ alsoArguable: 'reject' })).toEqual(['ALSO_ARGUABLE_INVALID']);
    expect(errors({}, { impact: 'low', pinIds: ['d03-e06'], why: 'x', likelihood: 'medium' })).toEqual(['FINDING_F1:SECOND_RATING_INVALID']);
    expect(errors({}, { impact: 'high', pinIds: ['gone'], why: 'x' })).toEqual(['FINDING_F1:SECOND_RATING_UNPROVABLE']);
  });
});

describe('The line in the debrief', () => {
  const read = (caseDef: CaseDefinition, verdict: VerdictChoice, patch: Partial<PlayerSubmission> = {}, pins: string[] = []) => {
    const { findings, submission } = file(caseDef, verdict, patch);
    const page = document.createElement('div');
    const root = createRoot(page);
    const state = { ...createInitialGameState(caseDef), findings, submission, pins: pins.map((id) => pinned(caseDef, id)) };
    const none = () => {};
    act(() => root.render(
      <DebriefScreen cases={[caseDef]} caseDef={caseDef} state={state} onExportMarkdown={none} onShowTerms={none}
        onRestartCase={none} onShowCases={none} onOpenArchive={none} onChooseCase={none} onOpenIntake={none} />
    ));
    const marks = page.querySelectorAll('[data-testid="debrief-points"] .marks > li');
    const mark = marks[marks.length - 2];
    const result = {
      stamp: mark.querySelector('.marked__stamp')!.firstChild!.textContent,
      pencil: mark.querySelector('.in-pencil')?.textContent,
      line: mark.querySelector('[data-testid="debrief-line"]')?.textContent,
      better: mark.querySelector('[data-testid="debrief-better-line"]')?.textContent,
      notes: [...mark.querySelectorAll('.marked__note')].map((n) => n.textContent),
      fold: mark.querySelector('details')?.textContent,
    };
    act(() => root.unmount());
    return result;
  };

  it('has the committee let a carried verdict stand, in pencil', () => {
    const stood = read(byTitle('The Gorilla'), 'reject', { decidingPinId: 'i07-p03' });
    expect(stood).toMatchObject({ stamp: 'It stands', pencil: 'Not what I’d have put. Leave it in.', better: undefined, notes: [] });
    expect(stood.line).toContain('A condition is only as good as whoever checks it.');
    expect(stood.fold).toContain('What the committee would have said');
  });

  it('asks why when nothing carries it, and shows a line that was already on the board', () => {
    const gorilla = byTitle('The Gorilla');
    const asked = read(gorilla, 'reject', { decidingPinId: 'd01-p09' }, ['d01-p09', 'i06-p06']);
    expect(asked).toMatchObject({ stamp: 'Arguable', pencil: 'Why, though?', fold: undefined });
    expect(asked.notes[0]).toBe('−6: the line that you clipped does not carry this advice.');
    expect(asked.line).toContain('somebody could still ask for conditions');
    expect(asked.better).toContain('You had one on your board');
    expect(asked.better).toContain('I did not ask her where');
    expect(read(gorilla, 'reject').better).toContain('One that would have carried it');
  });

  it('costs a clean supplier the same share as a case with one problem', () => {
    const tuba = byTitle('The Tuba');
    const score = (verdict: 'approve' | 'approve_with_conditions', patch = {}) =>
      file(tuba, verdict, { scoringVersion: 12, ...patch }).evaluation.normalizedScore;
    expect(score('approve', { decidingPinId: 'd05-e01' })).toBe(100);
    expect(score('approve')).toBe(83);
    expect(score('approve_with_conditions')).toBe(60);
    expect(file(tuba, 'approve', { scoringVersion: 11 }).evaluation.normalizedScore).toBe(60);
  });

  it('pays nobody for approving the tubas unseen', () => {
    const tuba = byTitle('The Tuba');
    const score = (decidingPinId: string | undefined, ...boardPinIds: string[]) =>
      file(tuba, 'approve', { scoringVersion: 13, decidingPinId, boardPinIds }).evaluation.normalizedScore;
    expect(score(undefined)).toBe(9);
    // The right line carries the verdict alone. Each control then adds its share of the page.
    expect(score('d05-e01', 'd05-e01')).toBe(43);
    expect(score('d05-e01', 'd05-e01', 'p01-r02-pin')).toBe(63);
    expect(score('d05-e01', 'd05-e01', 'p01-r02-pin', 'd03-m06-p01')).toBe(80);
    expect(score('d05-e01', 'd05-e01', 'p01-r02-pin', 'd03-m06-p01', 'd05-e08', 'd03-m01-p02')).toBe(100);
    expect(score(undefined, 'd05-e01', 'p01-r02-pin', 'd03-m06-p01', 'd05-e08', 'd03-m01-p02')).toBe(83);
  });

  it('writes nothing in pencil on a verdict that the committee shares, and nothing at all on an older report', () => {
    const tuba = byTitle('The Tuba');
    expect(read(tuba, 'approve', { decidingPinId: 'd05-e01' })).toMatchObject({ stamp: 'Right call', pencil: undefined, notes: [] });
    expect(read(tuba, 'approve').notes).toEqual(['−6: you clipped no line for this advice to rest on.']);
    expect(read(tuba, 'approve', { scoringVersion: 7 })).toMatchObject({ stamp: 'Right call', line: undefined, better: undefined, notes: [] });
  });
});
