import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { FRIDAY_CASE, loadCase, PLAYABLE_CASES } from '../../src/activeCase';
import { TEA_NOTES } from '../../src/components/LastFriday';
import { readCareer } from '../../src/engine/career';
import { summariseCase } from '../../src/engine/caseSummary';
import { COMPLETED_CASES_STORAGE_KEY, type CaseResult } from '../../src/engine/caseSelector';
import { finishedMain, firstWord, haveTea, loadSaid, loadTeas, nextTea, say, SAID_KEY, teaWith, TEAS_KEY } from '../../src/engine/week';
import { INVITATIONS } from '../../src/story/invitations';
import { ownWords, TEAS } from '../../src/story/teas';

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

  it('has one invitation for each tea, and names whoever makes it', () => {
    expect(INVITATIONS).toHaveLength(TEAS.length);
    INVITATIONS.forEach(([scene], i) => expect(scene).toContain(TEAS[i].by.name.split(' ')[0]));
  });

  it('shows everybody the chair, the Christmas and the five cups before the last case', () => {
    const scenes = INVITATIONS.map(([scene]) => scene);
    expect(scenes[3]).toContain('his own chair');
    expect(scenes[6]).toContain('Christmas');
    expect(scenes[7]).toContain('Five cups');
  });

  it('earns a tea with the first report on a main case only', () => {
    expect(nextTea(PLAYABLE_CASES, main[4].id)).toBe(1);
    localStorage.setItem(COMPLETED_CASES_STORAGE_KEY, JSON.stringify([main[4].id, archived.id]));
    expect(nextTea(PLAYABLE_CASES, main[0].id)).toBe(2);
    for (const id of [main[4].id, archived.id, FRIDAY_CASE.id]) expect(nextTea(PLAYABLE_CASES, id)).toBe(0);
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

  it('keeps what the player said, one subject at a time, and survives a damaged save', () => {
    say({ mishap: 'peg' });
    say({ sugar: 'two' });
    expect(loadSaid()).toEqual({ mishap: 'peg', sugar: 'two' });
    for (const damaged of ['{broken', 'null', '3']) {
      localStorage.setItem(SAID_KEY, damaged);
      expect(loadSaid()).toEqual({});
    }
  });

  it('passes the first-day story from tea to tea, and only to somebody who told it', () => {
    const [monday, tuesday, wednesday, thursday] = [TEAS[0], TEAS[4], TEAS[8], TEAS[9]];
    const { about, answers } = monday.asksYou!({}, [])!;
    expect(answers).toHaveLength(3);
    for (const [key, words] of answers) {
      const said = { [about]: key };
      const told = [tuesday.remembers!(said), wednesday.remembers!(said), thursday.asksYou!(said, [])!.says];
      expect(new Set([words, ...told]).size).toBe(4);
      // Every version after the first has a coat in it, because they all come from Wilbur.
      for (const version of told) expect(version).toMatch(/\bcoats?\b/);
      expect(ownWords(said)).toBe(words);
    }
    for (const said of [{}, { mishap: 'not one of ours' }]) {
      expect(tuesday.remembers!(said)).toBeUndefined();
      expect(wednesday.remembers!(said)).toBeUndefined();
      expect(thursday.asksYou!(said, [])).toBeUndefined();
      expect(ownWords(said)).toBeUndefined();
    }
  });

  it('lets the player say to Wilbur what Selwyn always says to him', () => {
    const [, [, better]] = TEAS[9].asksYou!({ mishap: 'peg' }, [])!.answers;
    expect(TEAS[9].asks[2][1]).toContain(better);
  });

  it('puts the sugar in the cup, and asks about it once', () => {
    const [kettle, late] = [TEAS[1], TEAS[10]];
    for (const [key] of kettle.asksYou!({}, [])!.answers) expect(late.table!({ sugar: key })).toContain('cup');
    expect(late.table!({})).toBeUndefined();
    // Her answer about the committee ends with “Do you take sugar?”
    expect(kettle.asks[1][1]).toContain('Do you take sugar?');
    expect(kettle.asksYou!({}, [0, 1])!.says).not.toContain('Do you take sugar?');
  });

  it('writes the player’s own words on the notes from the teas', () => {
    expect(FRIDAY.documents.find((d) => d.id === TEA_NOTES)?.title).toBe('Told to You over Tea');
  });
});
