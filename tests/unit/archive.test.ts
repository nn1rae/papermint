import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { ARCHIVE_INDEX } from '../../case/archiveIndex';
import { ARCHIVE, MAIN_GAME, MAIN_GAME_SIZE } from '../../case/index';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { deliverOutstandingMail, readInbox } from '../../src/engine/aftermath';
import { createBackup, parseBackup } from '../../src/engine/backup';
import { dealtCases, latestNote, readCareer, readCareerStep, readRank } from '../../src/engine/career';
import {
  CASE_RESULTS_STORAGE_KEY, keepRank, loadCaseResults, markCaseCompleted, pickNextCase, pickRandomCase,
  saveCaseResults, type CaseResult,
} from '../../src/engine/caseSelector';
import type { CaseSummary } from '../../src/engine/caseSummary';
import { readingMinutes } from '../../src/engine/pinRegistry';

const none = { heldUp: 0, total: 0 };
const result = (patch: Partial<CaseResult> = {}): CaseResult => ({
  score: 80, caught: 1, totalFindings: 1, wronglyAccused: 0,
  confidence: { hunch: none, likely: none, certain: none },
  ...patch,
});
const finish = (cases: readonly CaseSummary[], patch?: Partial<CaseResult>) =>
  Object.fromEntries(cases.map((c) => [c.id, result(patch)]));

const planned = PLAYABLE_CASES;
const main = planned.filter((c) => !c.archived);
const archive = planned.filter((c) => c.archived);

/** How the jobs worked when every case was in one drawer */
const OLD_JOBS: [cases: number, title: string][] = [
  [0, 'Trainee Analyst'], [2, 'Junior Analyst'], [5, 'Risk Analyst'], [10, 'Senior Analyst'],
  [16, 'Principal Analyst'], [24, 'Partner'], [26, 'Senior Partner'], [29, 'Managing Partner'],
];

beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    get length() { return data.size; },
    key: (i: number) => [...data.keys()][i],
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe('Main game and archive', () => {
  it('holds the main game to its exact size, with every case in one list', () => {
    const inMain = CASE_POOL.slice(0, MAIN_GAME.length);
    expect({
      short: inMain.filter((c) => c.isShort).length,
      full: inMain.filter((c) => !c.isShort).length,
    }).toEqual(MAIN_GAME_SIZE);
    expect(CASE_POOL).toHaveLength(MAIN_GAME.length + ARCHIVE.length);
    expect(new Set(CASE_POOL.map((c) => c.id)).size).toBe(CASE_POOL.length);
    expect(PLAYABLE_CASES.filter((c) => c.archived).map((c) => c.id)).toEqual(
      CASE_POOL.slice(MAIN_GAME.length).map((c) => c.id)
    );
  });

  it('follows the published route at any score and picks up skipped files after a detour', () => {
    expect(main[0].id).toBe('kevin-thrupling-it-2027');
    expect(main.at(-1)?.id).toBe('nowthwaite-everstile-2031');
    const done: string[] = [];
    for (const [i, current] of main.entries()) {
      done.push(current.id);
      for (const score of [0, 100]) {
        expect(pickNextCase(main, current, done, score)).toBe(main[i + 1] ?? null);
      }
      if (i < main.length - 2) {
        expect(pickRandomCase(main, { completedIds: done, rng: () => 0.999 })).not.toBe(main.at(-1));
      }
    }
    expect(pickNextCase(main, main[5], [main[0].id, main[5].id])).toBe(main[1]);
  });

  it('never deals two full cases in a row in the main game, on the route or on a draw', () => {
    const pairs = (route: typeof main) => route.filter((c, i) => i > 0 && !c.isShort && !route[i - 1].isShort);
    expect(pairs(main)).toEqual([]);
    for (const roll of [0, 0.3, 0.6, 0.999]) {
      const route: typeof main = [];
      while (route.length < main.length) {
        route.push(pickRandomCase(main, { completedIds: route.map((c) => c.id), excludeCaseId: route.at(-1)?.id, lastScore: 80, rng: () => roll }));
      }
      expect(pairs(route)).toEqual([]);
    }
  });

  it('shelves every archive box under a stamp and offers both lengths for every filter', () => {
    expect(Object.keys(ARCHIVE_INDEX).sort()).toEqual(archive.map(c => c.id).sort());
    const stamps = ['biscuits', 'laugh', 'flask', 'headache', 'record'] as const;
    const primary = archive.map(c => ARCHIVE_INDEX[c.id]!.stamps[0]);
    expect([...new Set(primary)]).toEqual(stamps);
    expect(primary).toEqual([...primary].sort((a, b) => stamps.indexOf(a) - stamps.indexOf(b)));
    for (const stamp of stamps) {
      const boxes = archive.filter(c => ARCHIVE_INDEX[c.id]!.stamps.includes(stamp));
      expect(new Set(boxes.map(c => Boolean(c.isShort))), stamp).toEqual(new Set([true, false]));
    }
  });

  it('marks extra paperwork using the desk estimates for each format, including requestable files', () => {
    for (const c of CASE_POOL.slice(MAIN_GAME.length)) {
      const minutes = c.documents.reduce((total, doc) => total + readingMinutes(doc), 0);
      expect(ARCHIVE_INDEX[c.id]!.stamps.includes('flask'), c.title).toBe(minutes >= (c.isShort ? 8 : 30));
    }
  });

  it('promotes every two cases of a twelve-case main game, and brings each tool in the first half', () => {
    const results = finish(main);
    const steps = main.map((c) => readCareerStep(planned, results, c.id)!);
    expect(steps.map((s) => s.promotedTo)).toEqual([
      undefined, 'Junior Analyst', undefined, 'Risk Analyst', undefined, 'Senior Analyst',
      undefined, 'Principal Analyst', undefined, 'Partner', undefined, 'Managing Partner',
    ]);
    expect(steps.flatMap((s, i) => (s.newTool ? [[i + 1, s.newTool]] : []))).toEqual([
      [2, 'search'], [4, 'compare'], [6, 'timeline'],
    ]);
    expect(steps.map((s) => s.opensArchive)).toEqual(main.map((_, i) => i === 11));
    expect(Math.max(...steps.map((s) => s.raise))).toBe(steps[11].raise);
    expect(readCareer(planned, finish(main.slice(1))).next).toEqual({
      title: 'Managing Partner', casesLeft: 1, tool: undefined, opensArchive: true,
    });
  });

  it('pays for a case on loan, but does not promote for it', () => {
    const lent = finish(archive, { rank: 0 });
    expect(readCareer(planned, lent)).toMatchObject({ title: 'Trainee Analyst', archiveOpen: false, mainLeft: 12 });
    expect(readCareer(planned, lent).salary).toBeGreaterThan(readCareer(planned, {}).salary);
  });

  it('never gives an older save a lower job, whichever cases it holds', () => {
    for (const order of [planned, [...planned].reverse()]) {
      for (let n = 0; n <= order.length; n++) {
        const old = OLD_JOBS.filter(([cases]) => n >= cases).length - 1;
        expect(readRank(planned, finish(order.slice(0, n))), `${n} cases`).toBeGreaterThanOrEqual(old);
      }
    }
  });

  it('keeps the job and the key when the cases change places later', () => {
    saveCaseResults(finish(main));
    keepRank(planned);
    const swapped = planned.map((c) => ({ ...c, archived: !c.archived }));
    expect(readCareer(swapped, loadCaseResults())).toMatchObject({ title: 'Managing Partner', archiveOpen: true });
    // A new case joins the main game, and is the only one left.
    const newer = [{ ...main[0], id: 'brand-new' }, ...planned];
    expect(readCareer(newer, loadCaseResults())).toMatchObject({ archiveOpen: true, mainLeft: 1 });

    const saved = localStorage.getItem(CASE_RESULTS_STORAGE_KEY);
    keepRank(planned);
    expect(localStorage.getItem(CASE_RESULTS_STORAGE_KEY)).toBe(saved);
    const { file, complete } = createBackup();
    expect(complete).toBe(true);
    expect(JSON.parse(parseBackup(file)[CASE_RESULTS_STORAGE_KEY])).toEqual(loadCaseResults());
  });

  it('opens for a very old save that lists a finished case without its result', () => {
    const [first, ...rest] = main;
    expect(readCareer(planned, finish(rest)).archiveOpen).toBe(false);
    expect(readCareer(planned, finish(rest), [first.id])).toMatchObject({ archiveOpen: true, mainLeft: 0 });
    expect(readCareerStep(planned, finish(rest), rest.at(-1)!.id, [first.id])?.opensArchive).toBe(true);
  });

  it('deals only main cases until the archive opens', () => {
    const inMain = new Set(main.map((c) => c.id));
    for (let n = 0; n < main.length; n++) {
      const done = main.slice(0, n);
      const pool = dealtCases(planned, readCareer(planned, finish(done)));
      const ids = done.map((c) => c.id);
      for (const roll of [0, 0.5, 0.99]) {
        const picked = pickRandomCase(pool, { completedIds: ids, rng: () => roll });
        expect(inMain.has(picked.id) && !ids.includes(picked.id)).toBe(true);
      }
      // Also after a case from the archive, which a link can open.
      expect(inMain.has(pickNextCase(pool, archive[0], ids)!.id)).toBe(true);
    }
    const open = dealtCases(planned, readCareer(planned, finish(main)));
    expect(inMain.has(pickNextCase(open, main[11], main.map((c) => c.id))!.id)).toBe(false);
    expect(pickNextCase(open, archive[0], planned.map((c) => c.id))).toBeNull();
  });

  it('brings the last post home once the main game is done, and no sooner', () => {
    const file = (cases: readonly CaseSummary[]) => {
      saveCaseResults(finish(cases, { verdict: 'reject' }));
      cases.forEach((c) => markCaseCompleted(c.id));
    };
    file(main.slice(1));
    expect(deliverOutstandingMail(planned)).toBe(false);
    expect(readInbox(planned)).toHaveLength(0);
    file(main);
    expect(deliverOutstandingMail(planned)).toBe(true);
    expect(readInbox(planned)).toHaveLength(main.length);
    // Nobody has to open another case to hear about one from the archive.
    saveCaseResults({ ...loadCaseResults(), ...finish([archive[0]], { verdict: 'reject' }) });
    expect(deliverOutstandingMail(planned)).toBe(true);
    expect(readInbox(planned)).toHaveLength(main.length + 1);
  });

  it('saves the joke about the last folder for the very last one', () => {
    expect(latestNote(planned, finish(main))?.text).toContain('The key sticks');
    const later = latestNote(planned, finish([...main, archive[0]]))?.text;
    expect(later).not.toContain('The key sticks');
    expect(later).not.toContain('last folder in the cabinet');
    expect(latestNote(planned, finish(planned))?.text).toContain('last folder in the cabinet');
  });
});
