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
import { clipTo, copyOf, FULL_PAGES, fullPages, inHand, namePage, nextLetter, openPages, pageWords, saveToReport, saySure, swapPages, takePage } from '../../src/engine/loosePages';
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

describe('Two findings that change places', () => {
  const findings = [...three, brief('4')];

  it('changes nothing in the report until the new full page is complete', () => {
    const asked = swapPages({ findings }, '4', '2');
    expect(asked.findings).toBe(findings);
    expect(asked.draftFinding).toMatchObject({ id: '4', evidencePartId: 'e-03', insteadOf: '2' });
    const done = saveToReport(asked, { ...full('4'), evidencePartId: 'e-03' });
    expect(done.findings.map((f) => Boolean(f.brief))).toEqual([false, true, false, false]);
    expect(done.draftFinding).toBeUndefined();
    // Back again at once, with every word it had.
    const back = swapPages(done, '2', '4');
    expect(back.findings[1]).toEqual(full('2'));
    expect(back.findings[3]).toMatchObject({ brief: true, kept: { claimPartId: 'c-02', likelihood: 'low' } });
  });

  it('leaves the other open pages alone, and keeps a change to the one that gives way', () => {
    const kept = saveToReport(swapPages({ findings }, '4', '2'), full('4')).findings;
    const page = { page: 'A', brief: true, pinIds: ['a'] };
    const swapped = swapPages({ findings: kept, draftFinding: page, loosePages: [{ ...full('4'), confidence: 'certain' }] }, '2', '4');
    expect(swapped.draftFinding).toEqual(page);
    expect(swapped.loosePages).toMatchObject([{ id: '4', brief: true, confidence: 'certain' }]);
    expect(fullPages(swapped)).toBe(3);
  });

  it('brings back what a finding said before it went in brief', () => {
    const [, second] = saveToReport(swapPages({ findings }, '4', '2'), full('4')).findings;
    expect(copyOf(second)).toEqual({ ...full('2'), brief: true });
  });

  it('changes how sure the player is on the open page too', () => {
    const said = saySure({ findings, loosePages: [full('2')] }, '2', 'certain');
    expect([said.findings[1].confidence, said.loosePages![0].confidence]).toEqual(['certain', 'certain']);
  });
});

describe('A name in pencil', () => {
  it('keeps a page that has nothing else, and is what the page is known by', () => {
    const state = { findings: [], draftFinding: { page: 'A', name: 'The missing E' } };
    expect(openPages(state)).toHaveLength(1);
    expect(nextLetter(state)).toBe('B');
    const next = namePage(clipTo(state, undefined, ['a']), 'B', 'Dear Marjorie');
    expect(openPages(next).map((page) => pageWords(DEMO_CASE, { pins: [] }, page))).toEqual(['The missing E', 'Dear Marjorie']);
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

  it('gets nothing for the words it kept from a full page', () => {
    const one = cases[0];
    const plain = mark(one, report(one.caseDef));
    const kept = mark(one, report(one.caseDef, (f): BriefFinding => ({ ...f, name: 'Mine', kept: { claimPartId: 'c-01', likelihood: 'low', impact: 'low' } })));
    expect(kept.normalizedScore).toBe(plain.normalizedScore);
    expect(kept.caught.map((c) => c.pointsAwarded)).toEqual(plain.caught.map((c) => c.pointsAwarded));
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
    const named = { ...brief('4'), name: 'The missing E', kept: { claimPartId: 'c-02', likelihood: 'low' } };
    expect(read({ ...state, findings: [named], draftFinding: { ...named, insteadOf: '1' }, faceDown: ['e-01'] }).complete).toBe(true);
    expect(read({ ...state, findings: [{ ...named, kept: { likelihood: 'huge' } }] }).complete).toBe(false);
    expect(read({ ...state, faceDown: [1] }).complete).toBe(false);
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
          setState((prev) => ({ ...prev, ...saveToReport(prev, finding) }))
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
    click(page.querySelector('#gap-evidence'));
    click(button('Turn out the whole drawer'));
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

  const strips = () => [...page.querySelectorAll('.tray .strip__text')].map((strip) => strip.textContent);

  it('turns a strip face down, finds it again by a word, and takes it back when it is chosen', () => {
    open({ findings: three });
    click(page.querySelector('#gap-evidence'));
    click(button('Turn out the whole drawer'));
    const [first, second] = strips();
    click(page.querySelector('.strip__turn'));
    expect(strips()[0]).toBe(second);
    expect(now.faceDown).toHaveLength(1);
    expect(button('1 face down. Look through the pile')).toBeTruthy();
    click(button('1 face down. Look through the pile'));
    expect(strips().at(-1)).toBe(first);
    click([...page.querySelectorAll('.tray .strip')].at(-1));
    expect(now.faceDown).toEqual([]);
    expect(now.draftFinding?.evidencePartId).toBe(DEMO_CASE.statementParts.evidence.find((part) => part.text === first)!.id);
    expect(page.querySelector('.tray__pile')).toBeNull();
  });

  it('shows the newest pin first when asked', () => {
    open({ findings: three, pins: ['b', 'a', 'c'].map(pin), draftFinding: { page: 'A', brief: true, evidencePartId: 'e-03' } });
    const filed = strips();
    click(button('Newest first'));
    expect(strips()).toEqual(['c', 'a', 'b']);
    click(button('Newest first'));
    expect(strips()).toEqual(filed);
  });

  it('lists the pages that are not in the report yet, and leads to them', () => {
    open({ findings: [full('1')], loosePages: [{ page: 'B', name: 'Dear Marjorie', pinIds: ['a'] }] });
    click(button('Verdict'));
    click([...page.querySelectorAll('.verdict__row')].find((row) => row.textContent === 'B Dear Marjorie'));
    expect(page.querySelector('h2')!.textContent).toBe('Page B');
  });

  it('changes places and how sure the player is on the front sheet', () => {
    const named: BriefFinding = {
      ...brief('4'), name: 'The missing E',
      kept: { claimPartId: 'c-02', impactPartId: 'm-02', likelihood: 'low', impact: 'high', csfFunction: 'DE' },
    };
    open({ findings: [...three, named] });
    click(button('Verdict'));
    click([...page.querySelectorAll('.verdict__row')].find((row) => row.textContent!.includes('The missing E')));
    click([...page.querySelectorAll('.verdict__open .choice')].find((c) => c.textContent!.startsWith('Certain')));
    expect(now.findings[3].confidence).toBe('certain');
    click(button('Give it a full page'));
    click([...page.querySelectorAll('.verdict__swap button')].find((b) => b.textContent!.startsWith('2.')));
    expect(now.findings.map((f) => Boolean(f.brief))).toEqual([false, true, false, false]);
    expect(page.querySelector('[role="status"]')!.textContent).toContain('The missing E has the full page now');
  });

  it('never happens in a quick case', () => {
    open({ findings: three }, true);
    expect(page.querySelector('h2')!.textContent).toBe('Finding 4');
    expect(page.querySelector('.matrix')).not.toBeNull();
    expect(page.textContent).not.toContain('in brief');
  });
});
