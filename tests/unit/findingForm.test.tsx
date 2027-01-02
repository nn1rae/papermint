import { act, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FindingsAndVerdict } from '../../src/components/FindingsAndVerdict';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type { BoardPin, FindingDraft, GameState, PlayerFinding } from '../../src/engine/types';

const pin = (pinId: string): BoardPin => ({
  pinId, sourceId: 's', sourceCode: 'S-1', sourceTitle: 'S', contextLabel: pinId, text: pinId,
  x: 0, y: 0, groupId: null, note: '', pinnedAtSlot: 0,
});
const finding: PlayerFinding = {
  id: 'pf-1', pinIds: ['a', 'b'], claimPartId: 'c-02', evidencePartId: 'e-02', impactPartId: 'm-02',
  likelihood: 'low', impact: 'high', csfFunction: 'DE', confidence: 'hunch',
};

const QUICK_CASE = { ...DEMO_CASE, isShort: true };
let root: Root;
let page: HTMLDivElement;
const onSave = vi.fn();
const onAskFirst = vi.fn();

const Form = ({ start, isShort, saveFailed }: { start: Partial<GameState>; isShort?: boolean; saveFailed?: boolean }) => {
  const [state, setState] = useState<GameState>({
    ...createInitialGameState(DEMO_CASE), pins: [pin('a'), pin('b')], ...start,
  });
  return (
    <FindingsAndVerdict
      caseDef={isShort ? QUICK_CASE : DEMO_CASE}
      state={state}
      saveFailed={saveFailed}
      onAskFirst={onAskFirst}
      onSaveFinding={onSave}
      onDeleteFinding={() => {}}
      onUpdateDraft={(patch) => setState((prev) => ({ ...prev, ...patch }))}
      onSubmitFinalReport={() => {}}
      onNeedPins={() => {}}
    />
  );
};
const open = (start: Partial<GameState> = {}, isShort?: boolean, saveFailed?: boolean) =>
  act(() => root.render(<Form start={start} isShort={isShort} saveFailed={saveFailed} />));
const click = (el: Element | null | undefined) =>
  act(() => (el as HTMLElement).dispatchEvent(new MouseEvent('click', { bubbles: true })));
const button = (text: string) =>
  [...page.querySelectorAll('button')].find((b) => b.textContent === text);
const gaps = () =>
  ['claim', 'evidence', 'impact'].map(
    (name) => page.querySelector(`#gap-${name} .strip`)?.textContent ?? ''
  );
const openGap = () => page.querySelector('.gap[aria-expanded="true"]')?.id;
const strips = () => [...page.querySelectorAll('.tray .strip__text')].map((s) => s.textContent);
const search = () => page.querySelector<HTMLInputElement>('.tray input')!;
const type = (words: string) => act(() => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(search(), words);
  search().dispatchEvent(new Event('input', { bubbles: true }));
});
const turnOut = () => click(button('Turn out the whole drawer'));
const submit = () => page.querySelector<HTMLButtonElement>('form [type="submit"]')!;
const { claims, evidence, impacts } = DEMO_CASE.statementParts;
const textOf = (parts: typeof claims, id: string) => parts.find((part) => part.id === id)!.text;

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.stubGlobal('CSS', { escape: (s: string) => s });
  // jsdom does not scroll.
  Element.prototype.scrollIntoView = () => {};
  window.scrollTo = () => {};
  window.scrollBy = () => {};
  onSave.mockClear();
  onAskFirst.mockClear();
  page = document.body.appendChild(document.createElement('div'));
  root = createRoot(page);
});
afterEach(() => {
  act(() => root.unmount());
  page.remove();
  vi.unstubAllGlobals();
});

describe('Finding page', () => {
  it('returns from the strips to the filter with Up or Escape', () => {
    open();
    const search = page.querySelector<HTMLInputElement>('.tray input')!;
    expect(openGap()).toBe('gap-pins');
    const first = page.querySelector<HTMLButtonElement>('.tray .strip')!;
    const press = (key: string) => act(() => {
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    });
    search.focus();
    press('ArrowDown');
    expect(document.activeElement).toBe(first);
    press('ArrowUp');
    expect(document.activeElement).toBe(search);
    press('ArrowDown');
    press('ArrowDown');
    expect(document.activeElement).toBe(page.querySelectorAll('.tray .strip')[1]);
    press('Escape');
    expect(document.activeElement).toBe(search);
  });

  it('lists pins by source and line, whatever order they were pinned in', () => {
    const ids = [...buildPinRegistry(DEMO_CASE).keys()].slice(0, 12);
    open({ pins: [...ids].reverse().map(pin) });
    click(page.querySelector('#gap-pins'));
    expect(strips()).toEqual(ids);
  });

  it('offers source jumps in file order and keeps each search until the page is cleared', () => {
    const pins = ['a', 'b', 'c'].map(pin);
    pins[2].sourceCode = 'S-2';
    pins[2].sourceTitle = 'Correspondence';
    open({ pins, draftFinding: { pinIds: ['c'] } });
    click(page.querySelector('#gap-pins'));
    expect([...page.querySelectorAll('.source-jump option')].map((o) => o.textContent))
      .toEqual(['Jump to a source…', 'S-1 · S', 'S-2 · Correspondence']);
    type('CORRESPONDENCE');
    expect(strips()).toEqual(['c']);
    expect(page.querySelector('.source-jump')).toBeNull();
    click(page.querySelector('#gap-evidence'));
    expect(search().value).toBe('');
    click(page.querySelector('#gap-pins'));
    expect(search().value).toBe('CORRESPONDENCE');
    click(button('Clear the page'));
    expect(openGap()).toBe('gap-pins');
    expect(strips()).toEqual(['a', 'b', 'c']);
  });

  it('keeps one copy of the full proof on the page across wording drawers', () => {
    const long = 'The page was left blank by a committee of twelve. '.repeat(12).trim();
    open({ pins: [{ ...pin('a'), text: long }, pin('b')], draftFinding: { pinIds: ['a'], evidencePartId: 'e-02' } });
    click(page.querySelector('#gap-evidence'));
    const card = page.querySelector('.clip')!;
    expect(card.querySelector('.clip__search')!.textContent).toBe(long);
    expect(page.querySelector('.tray')!.textContent).not.toContain(long);
    turnOut();
    for (const gap of ['claim', 'evidence', 'impact']) {
      click(page.querySelector(`#gap-${gap}`));
      expect(page.querySelector('.clip')).toBe(card);
      expect(card.querySelector('.clip__text')!.textContent).toBe(long);
      expect(page.querySelector('.tray')!.textContent).not.toContain(long);
    }
    click(card.querySelector('.clip__remove'));
    expect(page.querySelector('.clip')).toBeNull();
    expect(document.activeElement?.id).toBe('gap-pins');
  });

  it('asks directly from a clipped pin and keeps the quoted passage separate from the search', () => {
    const words = { ...pin('a'), text: 'The replication ran at night.' };
    open({ pins: [words, pin('b')], draftFinding: { pinIds: ['a'] } });
    expect(openGap()).toBe('gap-pins');
    const card = page.querySelector('.clip')!;
    click(card.querySelector('.clip__tools button'));
    const quote = card.querySelectorAll('.clip__word');
    click(quote[3]);
    click(quote[4]);
    click(card.querySelector('.clip__tools button'));
    const word = card.querySelector('.word')!;
    click(word);
    expect(openGap()).toBe('gap-evidence');
    expect(word.getAttribute('aria-pressed')).toBe('true');
    expect(strips().length).toBeGreaterThan(0);
    type('different');
    expect(word.getAttribute('aria-pressed')).toBe('false');
    click(word);
    expect(search().value).toBe('');
    click(page.querySelector('.tray .strip'));
    expect(card.querySelector('u')!.textContent).toBe('at night.');
  });

  it('starts blank, cannot be saved, and names every missing part', () => {
    open();
    expect(gaps()).toEqual(['', '', '']);
    expect(page.querySelectorAll('form [aria-pressed="true"]:not(.page-row__page)')).toHaveLength(0);
    expect(submit().disabled).toBe(true);
    expect(page.querySelector('form')!.textContent).toContain(
      'Still needed: 2 more pins, “The evidence shows”, “They told us”, “It matters because”, the risk, the kind of control, how sure you are.'
    );
  });

  it('keeps what a saved draft holds, opens its first empty gap and asks only for the rest', () => {
    // An older version could save an impact without a likelihood.
    const draftFinding: FindingDraft = { pinIds: ['a'], claimPartId: 'c-02', impact: 'high' };
    open({ draftFinding });
    expect(gaps()).toEqual([textOf(claims, 'c-02'), '', '']);
    expect(openGap()).toBe('gap-pins');
    expect(submit().disabled).toBe(true);
    expect(page.querySelector('form')!.textContent).toContain(
      'Still needed: 1 more pin, “The evidence shows”, “It matters because”, the risk, the kind of control, how sure you are.'
    );
  });

  it('shows every strip in the alphabet’s order, filters by word, fills the gap and opens the next', () => {
    open({ findings: [finding], draftFinding: { pinIds: ['a', 'b'], evidencePartId: 'e-01' } });
    expect(openGap()).toBe('gap-claim');
    const all = claims.map((c) => c.text).sort((a, b) => a.localeCompare(b, 'en'));
    expect(strips()).toEqual(all);
    expect(page.querySelectorAll('.strip__used')).toHaveLength(1);
    const target = claims.find((c) => c.id !== 'c-02')!;
    type(target.text.toUpperCase());
    expect(strips()).toEqual([target.text]);
    click(page.querySelector('.tray .strip'));
    expect(gaps()).toEqual([target.text, textOf(evidence, 'e-01'), '']);
    expect(openGap()).toBe('gap-impact');
    expect(strips()).toHaveLength(impacts.length);
    // The last gap stays open. There is nowhere else to go.
    click(page.querySelector('.tray .strip'));
    expect(openGap()).toBe('gap-impact');
  });

  it('shows no statement that the player did not ask for, until they turn out the drawer', () => {
    const words = { ...pin('a'), text: 'The replication ran at night.' };
    open({ pins: [words, pin('b')], draftFinding: { page: 'A', pinIds: ['a', 'b'] } });
    const nowhere = (list: typeof claims) => list.every((part) => !page.textContent!.includes(part.text));
    const key = () => page.querySelector('.gap-row__key')?.textContent;
    expect(key()).toBe('Ask the drawer with a word');
    expect(openGap()).toBe('gap-evidence');
    expect(strips()).toEqual([]);
    for (const gap of ['claim', 'impact']) {
      click(page.querySelector(`#gap-${gap}`));
      expect(page.querySelector('.tray')!.textContent).toContain('This drawer opens when');
      expect(nowhere([...claims, ...evidence, ...impacts])).toBe(true);
    }
    click(page.querySelector('#gap-evidence'));
    const asked = [...page.querySelectorAll<HTMLElement>('.word')];
    expect(asked.map((el) => el.textContent)).toEqual(['replication', 'ran', 'night']);
    expect(asked.map((el) => el.tabIndex)).toEqual([0, -1, -1]);
    click(asked[0]);
    const some = evidence.filter((part) => /replication/i.test(part.text)).map((part) => part.text);
    expect(some.length).toBeGreaterThan(0);
    expect(some.length).toBeLessThan(evidence.length);
    expect([...strips()].sort()).toEqual([...some].sort());
    type('the');
    expect(strips()).toEqual([]);
    expect(page.querySelector('.tray__none')!.textContent).toBe('Nothing here has that word, or one like it.');
    type('');
    expect(strips()).toHaveLength(some.length);
    turnOut();
    expect(strips()).toHaveLength(evidence.length);
    expect(document.activeElement).toBe(search());
    // The cards have nothing to ask an open drawer.
    expect(key()).toBeUndefined();
    // The next page starts with a shut drawer again.
    click(page.querySelector('.tray .strip'));
    click(page.querySelector('#gap-evidence'));
    click(button('New page'));
    click(page.querySelector('#gap-evidence'));
    expect(strips()).toEqual([]);
  });

  it('shows why the closest strips came out, leaving the choice to the player', () => {
    const proof = { ...pin('a'), text: 'The records show replication.' };
    open({ pins: [proof, pin('b')], draftFinding: { pinIds: ['a', 'b'] } });
    click(page.querySelector('.clip button[aria-label^="Ask with the whole line"]'));
    const marks = () => [...page.querySelectorAll('.tray .strip__text')].map((strip) =>
      [...strip.querySelectorAll('mark')].map((mark) => mark.textContent)
    );
    expect(strips()).toEqual(['e-02', 'e-03'].map((id) => textOf(evidence, id)));
    expect(marks()).toEqual([['records', 'show'], ['show', 'replication']]);
    expect(gaps()[1]).toBe('');
    click(page.querySelector('.strip__turn'));
    expect(strips().at(-1)).toBe(textOf(evidence, 'e-02'));
    expect(marks().at(-1)).toEqual(['records', 'show']);
    type('show repl');
    expect(marks()).toEqual([['show', 'replication']]);
    type('');
    expect(strips()).toHaveLength(2);
    turnOut();
    expect(strips()).toHaveLength(evidence.length - 1);
    click(page.querySelector('.tray__pile'));
    expect(strips()).toHaveLength(evidence.length);
    expect(page.querySelector('.tray mark')).toBeNull();
  });

  it('gives a whole line of proof when a word in it finds nothing', () => {
    const words = { ...pin('a'), text: 'Marmalade stopped the replication.' };
    open({ pins: [words, pin('b')], draftFinding: { page: 'A', pinIds: ['a', 'b'] } });
    const word = (text: string) => [...page.querySelectorAll<HTMLElement>('.word')].find((el) => el.textContent === text)!;
    const line = () => page.querySelector<HTMLElement>('.clip button[aria-label^="Ask with the whole line"]')!;
    click(word('Marmalade'));
    expect(strips()).toEqual([]);
    click(button('Ask with its whole line'));
    const some = strips();
    expect(some.length).toBeGreaterThan(0);
    expect(some.length).toBeLessThan(evidence.length);
    expect(line().getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(search());
    // A word takes over from the line, and the line from the word.
    click(word('Marmalade'));
    expect(line().getAttribute('aria-pressed')).toBe('false');
    expect(strips()).toEqual([]);
    click(line());
    expect(word('Marmalade').getAttribute('aria-pressed')).toBe('false');
    expect(strips()).toEqual(some);
    // A typed word comes first, and the line is still there after it.
    type('marmalade');
    expect(strips()).toEqual([]);
    type('');
    expect(strips()).toEqual(some);
    click(line());
    expect(strips()).toEqual([]);
  });

  it('opens a saved finding, changes it and saves it under the same id', () => {
    open({ findings: [finding] });
    click(button('Finding 1'));
    expect(page.querySelector('form')).toBeNull();
    click(button('Change'));
    expect(gaps()).toEqual([textOf(claims, 'c-02'), textOf(evidence, 'e-02'), textOf(impacts, 'm-02')]);
    expect(page.textContent).not.toContain('Still needed');
    click(page.querySelector('[aria-label="Likelihood high, impact medium"]'));
    act(() => submit().click());
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ ...finding, likelihood: 'high', impact: 'medium' })
    );
  });

  it('asks in a quick case before a new finding takes the place of a change that is not saved', () => {
    open({ findings: [finding], draftFinding: finding }, true);
    expect(page.querySelector('.page-row')).toBeNull();
    expect(gaps()[0]).toBe(textOf(claims, 'c-02'));
    click(button('New finding'));
    expect(gaps()).toEqual(['', '', '']);
    click(page.querySelector('.tray .strip'));
    expect(onAskFirst).toHaveBeenCalledTimes(1);
    expect(gaps()).toEqual(['', '', '']);
  });

  it('tells a saved draft from a finding that is in the report', () => {
    const status = () => page.querySelector('.finding__head .mono-timestamp')?.textContent;
    const tab = () => page.querySelector('.report__tab[aria-current]')!.textContent;
    open({}, true);
    expect([tab(), status()]).toEqual(['New finding', 'Not in the report yet']);
    act(() => root.render(null));
    open({ draftFinding: { pinIds: ['a'] } }, true);
    expect([tab(), status()]).toEqual(['New finding (draft saved)', 'Draft saved. Not in the report yet']);
    // The same page, once the browser has no room left
    open({}, true, true);
    expect([tab(), status()]).toEqual(['New finding (draft not saved)', 'Draft not saved. Not in the report yet']);
    act(() => root.render(null));
    open({ findings: [finding] }, true);
    click(button('Finding 1'));
    expect(page.querySelector('.finding__stamp')!.textContent).toBe('Added to report');
    click(button('Change'));
    expect([tab(), status()]).toEqual(['Finding 1 (draft saved)', 'Draft saved. The report keeps the last version']);
  });

  it('goes through one drawer for several pages, and files one without touching the others', () => {
    open({ draftFinding: { pinIds: ['a'] }, loosePages: [{ page: 'B', pinIds: ['b'] }] });
    const turn = (letter: string) => click(page.querySelector(`.page-row [aria-label^="Page ${letter}:"]`));
    const heading = () => page.querySelector('.finding__head h2')!.textContent;
    const pick = (i: number) => click(page.querySelectorAll('.tray .strip')[i]);
    click(page.querySelector('#gap-evidence'));
    const drawer = page.querySelector('.tray__strips');
    turnOut();
    const texts = strips();
    pick(1);
    turn('B');
    expect(heading()).toBe('Page B');
    turnOut();
    pick(2);
    // The same drawer, not a new one at its top
    expect(page.querySelector('.tray__strips')).toBe(drawer);
    expect(openGap()).toBe('gap-evidence');
    expect(gaps()[1]).toBe(texts[2]);
    expect([...page.querySelectorAll('.strip__used')].map((el) => el.textContent)).toEqual(['On page A']);
    turn('A');
    expect(gaps()[1]).toBe(texts[1]);
    click(button('New page'));
    expect(heading()).toBe('Page C');
    expect(onAskFirst).not.toHaveBeenCalled();
    // Nothing was put on it, so it is not kept.
    turn('B');
    expect([...page.querySelectorAll('.report__tab')].map((tab) => tab.textContent)).toEqual([
      'Page A', 'Page B', 'New page', 'Verdict',
    ]);
  });

  it('keeps an open page while a finding is changed, and says what stays out of the report', () => {
    open({ findings: [finding], draftFinding: { pinIds: ['a'] }, draftVerdict: 'reject' });
    click(button('Finding 1'));
    click(button('Change'));
    expect(onAskFirst).not.toHaveBeenCalled();
    expect(gaps()[0]).toBe(textOf(claims, 'c-02'));
    click(button('Verdict'));
    click(button('File the report'));
    expect(page.querySelector('.verdict__confirm')!.textContent).toContain('The 2 pages that are not in the report yet stay out.');
    click(button('Page A'));
    expect(page.querySelectorAll('.clip')).toHaveLength(1);
    click(page.querySelector('.report__tab'));
    expect(gaps()[0]).toBe(textOf(claims, 'c-02'));
    click(button('Cancel the change'));
    expect(page.querySelector('form')).toBeNull();
    expect(button('Go on with page A')).toBeDefined();
  });

  it('keeps the note on conditions open when its text is cleared', () => {
    open({ draftVerdict: 'approve_with_conditions', draftConditions: 'x' });
    click(button('Verdict'));
    const note = page.querySelector<HTMLTextAreaElement>('#conditions-textarea')!;
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(note, '');
      note.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(note.value).toBe('');
    expect(note.closest('details')!.open).toBe(true);
  });

  it('tucks pins already in other findings into a pile while keeping search and clipped pins reachable', () => {
    // No findings yet -> no toggle button.
    open({ pins: [pin('a'), pin('b'), pin('c')] });
    expect(button('Not in findings')).toBeUndefined();

    // Finding 1 uses pins a and b; pin c is unused.
    const usedA = { ...pin('a'), text: 'Alpha backup rule' };
    const usedB = { ...pin('b'), text: 'Beta logging rule' };
    const freeC = { ...pin('c'), text: 'Gamma access note' };
    act(() => root.render(null));
    open({ pins: [usedA, usedB, freeC], findings: [finding] });
    const toggle = button('Not in findings')!;
    expect(toggle).toBeDefined();
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(strips()).toEqual(['Alpha backup rule', 'Beta logging rule', 'Gamma access note']);

    // Turn on Not in findings -> only unused pin c shows, and 2 pins sit in the pile below.
    click(toggle);
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(strips()).toEqual(['Gamma access note']);
    const pileBtn = page.querySelector<HTMLButtonElement>('.tray__pile')!;
    expect(pileBtn.textContent).toBe('2 in findings. Look through the pile');
    expect(pileBtn.getAttribute('aria-expanded')).toBe('false');

    // Word search automatically peeks inside the pile so shared pins are never silently lost.
    type('alpha');
    expect(strips()).toEqual(['Alpha backup rule']);
    expect(page.querySelector('.is-in-pile')).not.toBeNull();
    type('');
    expect(strips()).toEqual(['Gamma access note']);

    // Opening the pile shows used pins below unused ones; clipping a used pin keeps it in the main list.
    const pileBtnAfter = page.querySelector<HTMLButtonElement>('.tray__pile')!;
    click(pileBtnAfter);
    expect(pileBtnAfter.textContent).toBe('2 in findings. Put the pile away');
    expect(strips()).toEqual(['Gamma access note', 'Alpha backup rule', 'Beta logging rule']);
    click(page.querySelectorAll('.tray .strip')[1]);
    click(pileBtnAfter);
    expect(strips()).toEqual(['Alpha backup rule', 'Gamma access note']);
    expect(page.querySelector('.tray__pile')!.textContent).toBe('1 in findings. Look through the pile');

    // When editing Finding 1 itself, its own pins are not treated as used in *other* findings.
    click(button('Finding 1'));
    click(button('Change'));
    click(page.querySelector('#gap-pins'));
    expect(button('Not in findings')).toBeUndefined();
  });

  it('says when every pin is already in a finding and still lets the player open the pile', () => {
    open({ pins: [pin('a'), pin('b')], findings: [finding] });
    click(button('Not in findings'));
    expect(strips()).toEqual([]);
    expect(page.querySelector('.tray__none')!.textContent).toBe('Every pin is already in a finding.');
    const pileBtn = page.querySelector<HTMLButtonElement>('.tray__pile')!;
    expect(pileBtn.textContent).toBe('2 in findings. Look through the pile');
    click(pileBtn);
    expect(strips()).toEqual(['a', 'b']);
  });
});
