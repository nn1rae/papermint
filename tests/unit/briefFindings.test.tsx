// @vitest-environment jsdom
import { act, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { FindingsAndVerdict } from '../../src/components/FindingsAndVerdict';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { createBackup } from '../../src/engine/backup';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission, exportInvestigationMarkdown } from '../../src/engine/evaluator';
import { clipTo, FULL_PAGES, fullPages, inHand, takePage } from '../../src/engine/loosePages';
import { createInitialGameState } from '../../src/engine/storage';
import type {
  BoardPin, BriefFinding, CaseDefinition, FullFinding, GameState, PlayerFinding, PlayerSubmission,
} from '../../src/engine/types';
import { listJudgements, listWeakSpots } from '../../src/engine/weakSpots';

const full = (id: string): FullFinding => ({
  id, pinIds: ['a', 'b'], claimPartId: 'c-02', evidencePartId: 'e-02', impactPartId: 'm-02',
  likelihood: 'low', impact: 'high', csfFunction: 'DE', confidence: 'hunch',
});
const brief = (id: string): BriefFinding => ({
  id, brief: true, pinIds: ['a', 'b'], evidencePartId: 'e-03', confidence: 'likely',
});
const three = ['1', '2', '3'].map(full);

describe('Which findings go in brief', () => {
  it('gives the first three a full page, in the report or still open, and settles it when a page starts', () => {
    expect(inHand({ findings: three.slice(0, 2) })).toEqual({ page: 'A' });
    expect(inHand({ findings: three })).toEqual({ page: 'A', brief: true });

    let state: Pick<GameState, 'draftFinding' | 'loosePages' | 'findings'> = { findings: [full('1')] };
    for (const pin of ['a', 'b', 'c']) state = { ...state, ...clipTo(state, undefined, [pin]) };
    expect([state.draftFinding, ...state.loosePages!].map((page) => Boolean(page!.brief))).toEqual([false, false, true]);
    // A page that is free again changes nothing that lies open.
    state = { ...state, findings: [] };
    expect(takePage(state, 'C').draftFinding).toEqual({ page: 'C', pinIds: ['c'], brief: true });
  });

  it('counts a finding that is being changed once, and never the one in question', () => {
    const changing = { ...full('2'), likelihood: 'high' as const };
    expect(fullPages({ findings: three, draftFinding: changing })).toBe(3);
    expect(fullPages({ findings: three, draftFinding: changing }, changing)).toBe(2);
    expect(fullPages({ findings: three, draftFinding: { ...changing, brief: true } })).toBe(2);
    expect(fullPages({ findings: [...three, brief('4')] })).toBe(3);
  });
});

describe('Marking a finding in brief', () => {
  const cases = [...CASE_POOL, FRIDAY]
    .map((caseDef) => ({ caseDef, solution: decodeCaseSolution(caseDef.encodedSolution) }))
    .filter(({ solution }) => solution.findings.length > FULL_PAGES);
  const report = (caseDef: CaseDefinition, change: (f: BriefFinding, i: number) => PlayerFinding = (f) => f) =>
    decodeCaseSolution(caseDef.encodedSolution).findings.map((sf, i): PlayerFinding => {
      const pinIds = [
        ...sf.evidenceGroups.map((g) => g.pinIds[0]),
        ...(sf.proof ?? []).flatMap((part) => part.routes[0].map((line) => line[0])),
      ];
      const { evidencePartId, claimPartId, impactPartId, likelihood, impact, csfFunction } = sf;
      return i < FULL_PAGES
        ? { id: sf.id, pinIds, evidencePartId, claimPartId, impactPartId, likelihood, impact, csfFunction, confidence: 'certain' }
        : change({ id: sf.id, brief: true, pinIds, evidencePartId, confidence: 'certain' }, i);
    });
  const mark = ({ caseDef, solution }: (typeof cases)[number], findings: PlayerFinding[]) => {
    const submission: PlayerSubmission = {
      verdict: solution.verdict.recommended, conditions: '', rationale: '', submittedAtSlot: 0, scoringVersion: 11,
    };
    return evaluateCaseSubmission(caseDef, solution, findings, submission);
  };

  it('pays in full in every case, and only for the right sentence with the whole proof', () => {
    expect(cases.length).toBeGreaterThan(15);
    for (const one of cases) {
      const { caseDef, solution } = one;
      const perfect = mark(one, report(caseDef));
      expect(perfect.caught, caseDef.id).toHaveLength(solution.findings.length);
      expect(perfect.caught.every((c) => c.pointsAwarded === 20), caseDef.id).toBe(true);
      expect(perfect.caught.filter((c) => c.playerFinding.brief).flatMap((c) => c.notes)).toEqual([]);

      const last = solution.findings.length - 1;
      const short = mark(one, report(caseDef, (f, i) => (i === last ? { ...f, pinIds: f.pinIds.slice(0, 1) } : f)));
      expect(short.caught, caseDef.id).toHaveLength(last);
    }
  });

  it('says only what is wrong with the sentence, not with the parts that it never asked for', () => {
    const one = cases[0];
    const { evidence } = one.caseDef.statementParts;
    const right = new Set(one.solution.findings.flatMap((f) => [f.evidencePartId, ...(f.acceptableAltEvidencePartIds ?? [])]));
    const wrong = evidence.find((part) => !right.has(part.id))!.id;
    const last = one.solution.findings.length - 1;
    const marked = mark(one, report(one.caseDef, (f, i) => (i === last ? { ...f, evidencePartId: wrong } : f)));
    const partly = marked.misjudged.find((m) => m.playerFinding.brief)!;
    expect(partly.breakdown).toMatchObject({ claimMatch: true, impactPartMatch: true, evidencePartMatch: false, csfExact: true, ratingCost: 0 });
    expect(partly.issues.join()).toContain('“The evidence shows” does not fit');
    expect(partly.issues.join()).not.toMatch(/They told us|It matters because|NIST|undefined/);
  });

  it('is neither missed nor misfiled in the player’s habits', () => {
    const one = cases[0];
    const judged = listJudgements(mark(one, report(one.caseDef)));
    expect(judged.filter((j) => j.brief)).toHaveLength(one.solution.findings.length - FULL_PAGES);
    expect(listWeakSpots([...judged, ...judged])).toEqual([]);
  });

  it('has no empty lines in the exported notes', () => {
    const notes = exportInvestigationMarkdown(DEMO_CASE, { ...createInitialGameState(DEMO_CASE), findings: [full('1'), brief('2')] });
    expect(notes).toContain('### Finding 2, in brief');
    expect(notes.match(/They told us/g)).toHaveLength(1);
    expect(notes).not.toContain('undefined');
  });

  it('survives a backup, which refuses one without its proof', () => {
    const key = `due-diligence:state:v1:${DEMO_CASE.id}`;
    const state = {
      ...createInitialGameState(DEMO_CASE), findings: [...three, brief('4')], draftFinding: { page: 'A', pinIds: ['a'], brief: true },
    };
    const read = (value: object) => createBackup({ [key]: JSON.stringify(value) });
    expect(read(state).complete).toBe(true);
    expect(read({ ...state, findings: [{ ...brief('4'), pinIds: undefined }] }).complete).toBe(false);
  });
});

describe('The report page', () => {
  const pin = (pinId: string): BoardPin => ({
    pinId, sourceId: 's', sourceCode: 'S-1', sourceTitle: 'S', contextLabel: pinId, text: pinId,
    x: 0, y: 0, groupId: null, note: '', pinnedAtSlot: 0,
  });
  let root: Root;
  let page: HTMLDivElement;
  let now: GameState;
  const Report = ({ start, isShort }: { start: Partial<GameState>; isShort?: true }) => {
    const [state, setState] = useState<GameState>({
      ...createInitialGameState(DEMO_CASE), pins: [pin('a'), pin('b')], ...start,
    });
    now = state;
    return (
      <FindingsAndVerdict
        caseDef={{ ...DEMO_CASE, isShort }}
        state={state}
        onAskFirst={({ onConfirm }) => onConfirm()}
        onSaveFinding={(finding) =>
          setState((prev) => ({
            ...prev,
            draftFinding: undefined,
            findings: prev.findings.some((f) => f.id === finding.id)
              ? prev.findings.map((f) => (f.id === finding.id ? finding : f))
              : [...prev.findings, finding],
          }))
        }
        onDeleteFinding={(id) => setState((prev) => ({ ...prev, findings: prev.findings.filter((f) => f.id !== id) }))}
        onUpdateDraft={(patch) => setState((prev) => ({ ...prev, ...patch }))}
        onSubmitFinalReport={() => {}}
        onNeedPins={() => {}}
      />
    );
  };
  const open = (start: Partial<GameState>, isShort?: true) => act(() => root.render(<Report start={start} isShort={isShort} />));
  const button = (text: string) => [...page.querySelectorAll('button')].find((b) => b.textContent === text);
  const click = (el: Element | null | undefined) =>
    act(() => (el as HTMLElement).dispatchEvent(new MouseEvent('click', { bubbles: true })));
  const tabs = () => [...page.querySelectorAll('.report__tab')].map((tab) => tab.textContent);
  const submit = () => page.querySelector<HTMLButtonElement>('form [type="submit"]')!;

  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('CSS', { escape: (id: string) => id });
    Element.prototype.scrollIntoView = () => {};
    window.scrollTo = () => {};
    window.scrollBy = () => {};
    page = document.body.appendChild(document.createElement('div'));
    root = createRoot(page);
  });
  afterEach(() => {
    act(() => root.unmount());
    page.remove();
    vi.unstubAllGlobals();
  });

  it('asks the fourth finding for three things, and puts it on the sheet with the others', () => {
    open({ findings: three });
    expect(page.querySelector('h2')!.textContent).toBe('Page A, in brief');
    expect(page.querySelectorAll('.gap-row__lead')).toHaveLength(2);
    expect(page.querySelector('.matrix, #csf-label, #treatment-select')).toBeNull();
    click(page.querySelector('.tray .strip'));
    for (let i = 0; i < 2; i++) click(page.querySelector('.tray .strip[aria-pressed="false"]'));
    expect(page.textContent).toContain('Still needed: how sure you are.');
    click([...page.querySelectorAll('.choice')].find((c) => c.textContent!.startsWith('Certain')));
    act(() => submit().click());
    expect(Object.keys(now.findings[3]).sort()).toEqual(['brief', 'confidence', 'evidencePartId', 'id', 'pinIds']);
    expect(tabs()).toEqual(['Finding 1', 'Finding 2', 'Finding 3', 'In brief', 'New page', 'Verdict']);
    expect(page.querySelector('[role="status"]')!.textContent).toBe('Finding 4 is in the report, in brief.');
    expect(document.activeElement).toBe(page.querySelector('[role="status"]'));
    click(button('Take out'));
    expect(tabs()).not.toContain('In brief');
  });

  it('waits for three full pages, so that a report cannot be all in brief', () => {
    open({ findings: three.slice(0, 2), draftFinding: { ...brief('x'), id: undefined, page: 'A' } });
    expect(submit().disabled).toBe(true);
    expect(page.textContent).toContain('Still needed: three full pages in the report first.');
    click(button('Give it a full page'));
    expect(page.querySelector('.matrix')).not.toBeNull();
    // What was there stays.
    expect(page.querySelectorAll('.clip')).toHaveLength(2);
  });

  it('lets two findings change places without losing either', () => {
    open({ findings: [...three, brief('4')] });
    click(button('Finding 2'));
    click(button('Change'));
    click(button('Put it in brief'));
    expect(submit().disabled).toBe(true);
    click(button('In brief'));
    click(button('Change'));
    click(button('Give it a full page'));
    expect(now.draftFinding).toMatchObject({ id: '4', brief: false, evidencePartId: 'e-03' });
    expect(now.loosePages).toMatchObject([{ id: '2', brief: true, claimPartId: 'c-02' }]);
  });

  it('keeps a finding in brief that is only being corrected', () => {
    open({ findings: [...three.slice(0, 2), brief('4')] });
    click(button('In brief'));
    click(button('Change'));
    expect(submit().disabled).toBe(false);
    act(() => submit().click());
    expect(now.findings[2]).toEqual(brief('4'));
  });

  it('never happens in a quick case', () => {
    open({ findings: three }, true);
    expect(page.querySelector('h2')!.textContent).toBe('Finding 4');
    expect(page.querySelector('.matrix')).not.toBeNull();
    expect(page.textContent).not.toContain('in brief');
  });
});
