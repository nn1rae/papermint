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

let root: Root;
let page: HTMLDivElement;
const onSave = vi.fn();

const Form = ({ start }: { start: Partial<GameState> }) => {
  const [state, setState] = useState<GameState>({
    ...createInitialGameState(DEMO_CASE), pins: [pin('a'), pin('b')], ...start,
  });
  return (
    <FindingsAndVerdict
      caseDef={DEMO_CASE}
      state={state}
      onAskFirst={() => {}}
      onSaveFinding={onSave}
      onDeleteFinding={() => {}}
      onUpdateDraft={(patch) => setState((prev) => ({ ...prev, ...patch }))}
      onSubmitFinalReport={() => {}}
      onGoToBoard={() => {}}
    />
  );
};
const open = (start: Partial<GameState> = {}) => act(() => root.render(<Form start={start} />));
const selects = () =>
  ['claim-part-select', 'evidence-part-select', 'impact-part-select', 'csf-function-select'].map(
    (id) => page.querySelector<HTMLSelectElement>(`#${id}`)!.value
  );
const pressed = () =>
  [...page.querySelectorAll('form [aria-pressed="true"]')].map((b) => b.textContent);
const submit = () => page.querySelector<HTMLButtonElement>('form [type="submit"]')!;

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  // jsdom does not scroll.
  Element.prototype.scrollIntoView = () => {};
  onSave.mockClear();
  page = document.body.appendChild(document.createElement('div'));
  root = createRoot(page);
});
afterEach(() => {
  act(() => root.unmount());
  page.remove();
  vi.unstubAllGlobals();
});

describe('Finding form', () => {
  it('lists pins by source and line, whatever order they were pinned in', () => {
    const ids = [...buildPinRegistry(DEMO_CASE).keys()].slice(0, 12);
    open({ pins: [...ids].reverse().map(pin) });
    const list = page.querySelectorAll('[aria-labelledby="attach-pins-label"] button');
    expect([...list].map((b) => b.lastElementChild!.textContent)).toEqual(ids);
  });

  it('starts blank, cannot be saved, and names every missing part', () => {
    open();
    expect(selects()).toEqual(['', '', '', '']);
    expect(pressed()).toEqual([]);
    expect(submit().disabled).toBe(true);
    expect(page.querySelector('form')!.textContent).toContain(
      'Still needed: 2 more pins (1), what was claimed (2A), what the evidence shows (2B), why it matters (2C), likelihood (3A), impact (3B), NIST CSF function (3C), how sure you are (4).'
    );
  });

  it('keeps what a saved draft holds and asks only for the rest', () => {
    const draftFinding: FindingDraft = { pinIds: ['a'], claimPartId: 'c-02', impact: 'high' };
    open({ draftFinding });
    expect(selects()).toEqual(['c-02', '', '', '']);
    expect(pressed()).toHaveLength(2);
    expect(submit().disabled).toBe(true);
    expect(page.querySelector('form')!.textContent).toContain(
      'Still needed: 1 more pin (1), what the evidence shows (2B), why it matters (2C), likelihood (3A), NIST CSF function (3C), how sure you are (4).'
    );
  });

  it('filters a long list by word, keeps the current choice, and clears after a new one', () => {
    open({ draftFinding: { claimPartId: 'c-02' } });
    const select = page.querySelector<HTMLSelectElement>('#claim-part-select')!;
    const box = page.querySelector<HTMLInputElement>('input[aria-label^="Filter by word: 2A"]')!;
    const ids = () => [...select.options].map((o) => o.value).filter(Boolean);
    const all = ids();
    const set = (el: HTMLInputElement | HTMLSelectElement, value: string, event: string) =>
      act(() => {
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')!.set!.call(el, value);
        el.dispatchEvent(new Event(event, { bubbles: true }));
      });
    const { claims } = DEMO_CASE.statementParts;
    const target = claims.find((c) => c.id !== 'c-02')!;
    set(box, target.text.toUpperCase(), 'input');
    expect(ids().sort()).toEqual(['c-02', target.id].sort());
    set(select, target.id, 'change');
    expect(select.value).toBe(target.id);
    expect(box.value).toBe('');
    expect(ids()).toEqual(all);
  });

  it('loads a saved finding for editing and saves it under the same id', () => {
    open({ findings: [finding] });
    const edit = [...page.querySelectorAll('button')].find((b) => b.textContent === 'EDIT')!;
    act(() => edit.click());
    expect(selects()).toEqual(['c-02', 'e-02', 'm-02', 'DE']);
    expect(page.textContent).not.toContain('Still needed');
    expect(submit().disabled).toBe(false);
    act(() => submit().click());
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining(finding));
  });

  it('keeps the note on conditions open when its text is cleared', () => {
    open({ draftVerdict: 'approve_with_conditions', draftConditions: 'x' });
    act(() => [...page.querySelectorAll('button')].find((b) => b.textContent === '2. VERDICT')!.click());
    const note = page.querySelector<HTMLTextAreaElement>('#conditions-textarea')!;
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(note, '');
      note.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(note.value).toBe('');
    expect(note.closest('details')!.open).toBe(true);
  });
});
