import { describe, expect, it } from 'vitest';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import {
  clipTo, inHand, onPages, openPages, pageKey, pageWords, takeOff, takePage, withoutFinding, type OpenPages,
} from '../../src/engine/loosePages';
import type { BoardPin, PlayerFinding } from '../../src/engine/types';

const keys = (state: OpenPages) => openPages(state).map(pageKey);
const finding = { id: 'pf-1', pinIds: ['a'], claimPartId: 'c-02' } as PlayerFinding;

describe('Loose pages', () => {
  it('makes the unfinished finding of an old save page A', () => {
    const old = { draftFinding: { pinIds: ['a'] } };
    expect(openPages(old)).toEqual([{ pinIds: ['a'], page: 'A' }]);
    expect(takePage(old).loosePages).toEqual([{ pinIds: ['a'], page: 'A' }]);
  });

  it('keeps each page and its letter while the player turns between them', () => {
    let state: OpenPages = clipTo({}, undefined, ['a']);
    state = clipTo(state, undefined, ['b']);
    expect(state).toEqual({ draftFinding: { page: 'A', pinIds: ['a'] }, loosePages: [{ page: 'B', pinIds: ['b'] }] });
    state = takePage(state, 'B');
    expect(state).toEqual({ draftFinding: { page: 'B', pinIds: ['b'] }, loosePages: [{ page: 'A', pinIds: ['a'] }] });
    expect(keys(state)).toEqual(['A', 'B']);
    expect(takePage(state, 'B')).toEqual(state);
  });

  it('does not keep a blank page, and gives its letter to the next one', () => {
    const blank = takePage(clipTo({}, undefined, ['a']));
    expect(inHand(blank)).toEqual({ page: 'B' });
    expect(keys(takePage(blank, 'A'))).toEqual(['A']);
    expect(takePage(blank)).toEqual(blank);
    // A page that is filed leaves its letter free, and the others keep theirs.
    const filed: OpenPages = { loosePages: [{ page: 'B', pinIds: ['b'] }] };
    expect(inHand(filed).page).toBe('A');
    expect(keys(clipTo(filed, undefined, ['c']))).toEqual(['A', 'B']);
  });

  it('puts one line on two pages, once on each, and takes it off one or all of them', () => {
    let state = clipTo(clipTo({}, undefined, ['a']), undefined, ['b']);
    state = clipTo(clipTo(state, 'B', ['a']), 'B', ['a']);
    expect(openPages(state).map((page) => page.pinIds)).toEqual([['a'], ['b', 'a']]);
    expect(openPages(takeOff(state, 'a', 'B')).map((page) => page.pinIds)).toEqual([['a'], ['b']]);
    expect(openPages(takeOff(state, 'a')).map((page) => page.pinIds)).toEqual([['b']]);
    expect(onPages(openPages(state), (page) => Boolean(page.pinIds?.includes('a')))).toBe('On page A, B');
  });

  it('keeps a change to a finding beside the pages, and gives it a letter when the finding is taken out', () => {
    const state = takePage(clipTo({}, undefined, ['b']), finding);
    expect(keys(state)).toEqual(['A', 'pf-1']);
    // The change that is open already wins over a fresh copy.
    const changed = takePage({ ...state, draftFinding: { ...finding, pinIds: ['z'] } });
    expect(takePage(changed, finding).draftFinding?.pinIds).toEqual(['z']);
    expect(keys(withoutFinding(state, 'pf-1'))).toEqual(['A', 'B']);
    expect(keys(withoutFinding(changed, 'pf-1'))).toEqual(['A', 'C']);
  });

  it('names a page by its sentence, or else by the words of its first pin', () => {
    const pins = [
      { pinId: 'q', text: '[OWN-01] Supplier Notes: They like eyes.' },
      { pinId: 'row', text: 'Day: Fri 5 Oct | Remark: Aubrey sneezed.' },
    ] as BoardPin[];
    const words = (page: object) => pageWords(DEMO_CASE, { pins }, page);
    const { evidence } = DEMO_CASE.statementParts;
    expect(words({ pinIds: ['q'] })).toBe('They like eyes.');
    expect(words({ pinIds: ['row'] })).toBe('Fri 5 Oct, Aubrey sneezed.');
    expect(words({ pinIds: ['q'], evidencePartId: evidence[0].id })).toBe(evidence[0].text);
    expect(words({ page: 'B' })).toBe('Blank page');
    expect(words({ likelihood: 'low' })).toBe('No words yet');
  });
});
