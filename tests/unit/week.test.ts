import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { FRIDAY_CASE, loadCase, PLAYABLE_CASES } from '../../src/activeCase';
import { readCareer } from '../../src/engine/career';
import { summariseCase } from '../../src/engine/caseSummary';
import type { CaseResult } from '../../src/engine/caseSelector';
import { finishedMain, firstWord, haveTea, loadTeas, teaWith, TEAS_KEY } from '../../src/engine/week';
import { TEAS } from '../../src/story/teas';

const main = PLAYABLE_CASES.filter((c) => !c.archived);
const archived = PLAYABLE_CASES.find((c) => c.archived)!;
const result = (verdict?: CaseResult['verdict']) => ({ score: 80, verdict }) as CaseResult;

describe('The week and its Friday', () => {
  beforeEach(() => {
    // Node has no localStorage of its own.
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
  });

  it('has one tea for each main case, taken in turns, with three things to ask', () => {
    expect(TEAS).toHaveLength(MAIN_GAME.length);
    TEAS.forEach((tea, i) => {
      expect(tea.by).toBe(teaWith(i + 1));
      expect(tea.asks).toHaveLength(3);
    });
  });

  it('counts main cases in the order of finishing, and never the archive or the last case', () => {
    const results = { [main[2].id]: result(), [archived.id]: result(), [FRIDAY_CASE.id]: result() };
    expect(finishedMain(PLAYABLE_CASES, results, [main[5].id, main[2].id, FRIDAY_CASE.id]).map((c) => c.id)).toEqual([
      main[5].id,
      main[2].id,
    ]);
  });

  it('keeps the last case out of every list, and still opens it', async () => {
    expect(PLAYABLE_CASES.some((c) => c.id === FRIDAY.id)).toBe(false);
    expect(FRIDAY_CASE).toEqual(JSON.parse(JSON.stringify(summariseCase(FRIDAY))));
    expect(await loadCase(FRIDAY.id)).toBe(FRIDAY);
    const done = main.map((c) => c.id);
    expect(readCareer(PLAYABLE_CASES, {}, [...done, FRIDAY.id])).toEqual(readCareer(PLAYABLE_CASES, {}, done));
  });

  it('asks about the first report, or else the first one that kept its verdict', () => {
    expect(firstWord(main, { [main[0].id]: result('reject'), [main[1].id]: result('approve') })).toMatchObject({ isFirst: true, verdict: 'reject' });
    expect(firstWord(main, { [main[0].id]: result(), [main[1].id]: result('approve') })).toMatchObject({ caseDef: main[1], isFirst: false, verdict: 'approve' });
    expect(firstWord(main, {})).toBeUndefined();
  });

  it('remembers a tea once, and survives a damaged save', () => {
    haveTea(3);
    haveTea(3);
    expect(loadTeas()).toEqual([3]);
    localStorage.setItem(TEAS_KEY, '{broken');
    expect(loadTeas()).toEqual([]);
  });
});
