import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { freshPage, isPlaces, loadPlaces, openPlaces, PLACES_PREFIX, savePlaces } from '../../src/engine/places';
import { STORAGE_PREFIX } from '../../src/engine/storage';

beforeEach(() => {
  const entries = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => entries.set(key, value),
    removeItem: (key: string) => entries.delete(key),
  });
});
afterEach(() => vi.unstubAllGlobals());

it('keeps bookmarks with the open edition and out of the investigation itself', () => {
  const key = STORAGE_PREFIX + 'case@2';
  window.localStorage.setItem(key, '{}');
  const places = loadPlaces('case', 2);
  places.tab = 'findings';
  places.board = { filter: 'search', hideUsed: true, inPile: false, selection: ['pin'] };
  places.report.finding = freshPage();
  places.report.finding.gap = 'gap-evidence';
  places.report.finding.trays['gap-pins'] = { hideUsed: true, inPile: true };
  places.report.finding.trays['gap-evidence'] = { word: 'paper', top: 106 };
  savePlaces(places, 'case', 2);
  expect(loadPlaces('case', 2)).toEqual(places);
  expect(window.localStorage.getItem(key)).toBe('{}');
  const blank = loadPlaces('case');
  expect(blank.tab).toBeUndefined();
  expect(openPlaces('case', 2, false)).toEqual(blank);
  expect(loadPlaces('other', 2)).toEqual(blank);
  savePlaces(null, 'case', 2);
  expect(loadPlaces('case', 2)).toEqual(blank);
});

it('reads old scroll positions and falls back safely for malformed searches and tabs', () => {
  const old = { board: {}, sources: {}, report: { page: 'new', tops: { new: 82 } } };
  const key = PLACES_PREFIX + 'case';
  window.localStorage.setItem(key, JSON.stringify(old));
  expect(loadPlaces('case')).toMatchObject(old);
  for (const bad of [
    { tab: 'missing' },
    { board: { filter: 12 } },
    { board: { hideUsed: 'yes' } },
    { board: { inPile: 1 } },
    { report: { ...old.report, finding: { trays: {} } } },
    { report: { ...old.report, finding: { ...freshPage(), turnedOut: true } } },
    { report: { ...old.report, finding: { trays: { ...freshPage().trays, 'gap-pins': { hideUsed: 'yes' } } } } },
  ]) {
    const broken = { ...old, ...bad };
    expect(isPlaces(broken)).toBe(false);
    window.localStorage.setItem(key, JSON.stringify(broken));
    expect(loadPlaces('case')).toEqual(loadPlaces('blank'));
  }
});
