import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import {
  filedReports, hasGap, LENT_AFTER, loadOwnStamp, OWN_STAMP_KEY, readLetters, saveOwnStamp, stampedReports, swapsReports, TWICE, withDots,
} from '../../src/engine/ownStamp';

const ids = PLAYABLE_CASES.map((c) => c.id);
const finish = (...done: string[]) => localStorage.setItem(COMPLETED_CASES_STORAGE_KEY, JSON.stringify(done));

describe('The player’s own stamp', () => {
  beforeEach(() => {
    // Node has no localStorage of its own.
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
  });

  it('takes two letters that nobody in the house has', () => {
    expect(readLetters(' j.t. ')).toEqual({ letters: 'JT' });
    expect(readLetters('éß')).toHaveProperty('refusal');
    expect(readLetters('ñø')).toEqual({ letters: 'ÑØ' });
    for (const typed of ['', 'J', 'J1', 'JTT']) expect(readLetters(typed)).toHaveProperty('refusal');
    expect(readLetters('h.l.')).toEqual({ refusal: 'That one is taken.' });
    expect(withDots('JT')).toBe('J.T.');
  });

  it('is kept, and survives a damaged save', () => {
    saveOwnStamp({ letters: 'JT', after: 1 });
    expect(loadOwnStamp()).toEqual({ letters: 'JT', after: 1 });
    for (const damaged of ['{broken', 'null', '3', '{"letters":"JTT","after":1}', '{"letters":"JT","after":-1}', '{"letters":"JT"}']) {
      localStorage.setItem(OWN_STAMP_KEY, damaged);
      expect(loadOwnStamp()).toBeUndefined();
    }
  });

  it('counts the reports filed since the player had it, in their order, and leaves out the last case', () => {
    finish(ids[3], 'not-a-case', ids[0], ids[20], ids[1]);
    expect(filedReports(PLAYABLE_CASES).map((c) => c.id)).toEqual([ids[3], ids[0], ids[20], ids[1]]);
    expect(stampedReports(PLAYABLE_CASES, { letters: 'JT', after: 1 }).map((c) => c.id)).toEqual([ids[0], ids[20], ids[1]]);
  });

  it('has its gap before the report that comes back, and is whole before it was lent', () => {
    expect(hasGap(LENT_AFTER)).toBe(false);
    expect(hasGap(LENT_AFTER + 1)).toBe(true);
    expect(TWICE).toBeGreaterThan(LENT_AFTER);
  });

  it('puts our report on either side, by the letters', () => {
    const sides = ['AB', 'JT', 'KM', 'PQ', 'ZZ', 'EO', 'IA', 'CD'].map((letters) => swapsReports({ letters, after: 1 }));
    expect(new Set(sides).size).toBe(2);
  });
});
