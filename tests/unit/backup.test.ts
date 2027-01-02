// @vitest-environment jsdom
import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { createBackup, isGameKey, parseBackup, restoreBackup } from '../../src/engine/backup';
import { downloadFile } from '../../src/engine/download';
import { createInitialGameState } from '../../src/engine/storage';

vi.mock('../../src/engine/download', () => ({ downloadFile: vi.fn() }));

const [first, second] = CASE_POOL;
const stateKey = (id: string) => `due-diligence:state:v1:${id}`;
const tally = { heldUp: 1, total: 2 };
const result = {
  score: 80,
  caught: 2,
  totalFindings: 3,
  wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  strings: 1,
};
const FULL: Record<string, string> = {
  [stateKey(first.id)]: JSON.stringify({
    ...createInitialGameState(first),
    draftFinding: { pinIds: ['a'], likelihood: 'low', claimPartId: '' },
    loosePages: [{ page: 'B', pinIds: ['b'] }],
  }),
  [stateKey(second.id)]: JSON.stringify(createInitialGameState(second)),
  'papermint:case-results:v1': JSON.stringify({ [first.id]: result }),
  'papermint:completed-case-ids:v1': JSON.stringify([first.id]),
  [`papermint:places:v1:${first.id}`]: JSON.stringify({ desk: { top: 40 }, sources: { a: { spot: { top: 9, line: 'a', offset: -2 }, touched: 'a' } }, board: { zoom: 1, canvas: { top: 1, left: 2 } }, report: { page: 'new', tops: { new: 5 } } }),
  'papermint:active-case-id:v1': second.id,
  'papermint:friends:v1': '["light"]',
  'papermint:shelf-display:v1': JSON.stringify([first.id]),
  'papermint:pile-order:v1': JSON.stringify([second.id, first.id]),
  'papermint:secrets:v1': '["cat"]',
  'papermint:key:v1': 'true',
  'papermint:teas:v1': '[1,4]',
  'papermint:said:v1': '{"mishap":"peg","sugar":"bad"}',
  'papermint:stamp:v1': '{"letters":"JT","after":1,"answered":true,"counted":true}',
  'papermint:intake-best:v1': '12',
  'papermint:intake-shift:v1': '{"seed":42,"score":6,"mistakes":0,"bestBefore":12}',
  'papermint:last-seen:v1': '1766500000000',
  'papermint:settings:v1':
    '{"soundOn":false,"volume":0.4,"deskVolume":0.7,"ambienceVolume":0.5,"outsideSounds":"no-thunder","voiceVolume":0.8,"softerPeaks":true,"lowGraphics":true,"noorStamps":true}',
  'due-diligence:sound:v1': 'false',
};
const OTHER = {
  'papermint:intake-best:v1': '3',
  'papermint:secrets:v1': '["pound"]',
  [stateKey('gone')]: JSON.stringify({ ...createInitialGameState(first), caseId: 'gone' }),
};

/** Node has no localStorage of its own. */
class FakeStorage {
  items = new Map<string, string>();
  get length() {
    return this.items.size;
  }
  key(index: number) {
    return [...this.items.keys()][index] ?? null;
  }
  getItem(key: string) {
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.items.set(key, value);
  }
  removeItem(key: string) {
    this.items.delete(key);
  }
}
let storage: FakeStorage;

const fill = (data: Record<string, string>) => {
  storage.items = new Map(Object.entries(data));
};
const stored = () => Object.fromEntries(storage.items);
const fileWith = (data: unknown, extra = {}) =>
  JSON.stringify({ app: 'papermint', version: 1, data, ...extra });

describe('Backup', () => {
  beforeEach(() => {
    storage = new FakeStorage();
    vi.stubGlobal('localStorage', storage);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.mocked(downloadFile).mockClear();
  });

  it('brings everything back, replaces the rest and leaves other sites alone', () => {
    fill({ ...FULL, 'another-site': 'private' });
    const { file, complete } = createBackup();
    expect(complete).toBe(true);
    expect(file).not.toContain('private');

    fill({ ...OTHER, 'another-site': 'keep' });
    restoreBackup(parseBackup(file));
    expect(stored()).toEqual({ ...FULL, 'another-site': 'keep' });
  });

  it('knows every key that the game saves', () => {
    const source = readdirSync('src', { recursive: true, encoding: 'utf8' })
      .filter((path) => /\.tsx?$/.test(path))
      .map((path) => readFileSync(`src/${path}`, 'utf8'))
      .join('\n');
    const keys = [...source.matchAll(/'((?:papermint|due-diligence):[\w-]+:v\d+:?)'/g)];
    expect(keys.length).toBeGreaterThanOrEqual(10);
    for (const [, key] of keys) expect(isGameKey(key.endsWith(':') ? `${key}x` : key), key).toBe(true);
  });

  it('refuses files that are damaged or not from the game', () => {
    const bad: [string, RegExp][] = [
      ['', /damaged/],
      [fileWith(FULL).slice(0, -40), /damaged/],
      ['[]', /not a PaperMint backup/],
      ['{"name":"something else"}', /not a PaperMint backup/],
      [fileWith(FULL, { version: 2 }), /different version/],
      [fileWith({}), /damaged/],
      [fileWith({ ...FULL, 'another-site': 'x' }), /not from PaperMint/],
      [fileWith({ ...FULL, 'papermint:unknown:v1': 'x' }), /not from PaperMint/],
      [`{"app":"papermint","version":1,"data":{"__proto__":"x"}}`, /not from PaperMint/],
      [
        fileWith({ 'papermint:case-results:v1': JSON.stringify({ [first.id]: { ...result, strings: 'x' } }) }),
        /damaged/,
      ],
    ];
    const badValues: Record<string, unknown> = {
      'papermint:intake-best:v1': 12,
      'papermint:intake-shift:v1': '{"seed":42,"score":6,"mistakes":3,"bestBefore":12}',
      'papermint:settings:v1': '{"volume":"loud"}',
      'papermint:completed-case-ids:v1': '{',
      'papermint:case-results:v1': JSON.stringify({ [first.id]: null }),
      [stateKey(first.id)]: FULL[stateKey(second.id)],
      [stateKey(second.id)]: JSON.stringify({ caseId: second.id, pins: [] }),
    };
    for (const [key, value] of Object.entries(badValues)) {
      bad.push([fileWith({ ...FULL, [key]: value }), /damaged/]);
    }
    for (const badSettings of [
      '{"deskVolume":2}',
      '{"ambienceVolume":-0.1}',
      '{"outsideSounds":"storm"}',
      '{"voiceVolume":"quiet"}',
      '{"softerPeaks":"yes"}',
      '{"noorStamps":"always"}',
    ]) {
      bad.push([fileWith({ ...FULL, 'papermint:settings:v1': badSettings }), /damaged/]);
    }
    for (const [file, message] of bad) expect(() => parseBackup(file), file.slice(0, 80)).toThrow(message);
  });

  it('leaves out damaged saves, so the backup can still be restored', () => {
    fill({ ...FULL, 'papermint:friends:v1': '{' });
    const { file, complete } = createBackup();
    expect(complete).toBe(false);
    expect(Object.keys(parseBackup(file))).toHaveLength(Object.keys(FULL).length - 1);
  });

  it('puts everything back when the storage fills up at any point', () => {
    const real = FakeStorage.prototype.setItem;
    for (let fits = 0; fits < Object.keys(FULL).length; fits++) {
      fill(OTHER);
      let writes = 0;
      const spy = vi.spyOn(FakeStorage.prototype, 'setItem').mockImplementation(function (this: FakeStorage, k, v) {
        if (writes++ === fits) throw new DOMException('full', 'QuotaExceededError');
        real.call(this, k, v);
      });
      expect(() => restoreBackup(FULL)).toThrow(/has not changed/);
      spy.mockRestore();
      expect(stored()).toEqual(OTHER);
    }
    expect(downloadFile).not.toHaveBeenCalled();
  });

  it('hands over the earlier progress as a file when it cannot be put back', () => {
    fill(OTHER);
    const real = FakeStorage.prototype.setItem;
    let writes = 0;
    vi.spyOn(FakeStorage.prototype, 'setItem').mockImplementation(function (this: FakeStorage, k, v) {
      if (writes++ > 9) throw new DOMException('broken');
      real.call(this, k, v);
    });
    expect(() => restoreBackup(FULL)).toThrow(/downloaded as a backup/);
    expect(parseBackup(vi.mocked(downloadFile).mock.calls[0][1])).toEqual(OTHER);
  });
});
