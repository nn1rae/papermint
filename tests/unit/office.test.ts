import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { LAST_CASE, MAIN_GAME } from '../../case/index';
import { CALLER_DAY, callerFor, deskKeepsDay, LAST_CASE_NEWS, newsFor } from '../../src/engine/office';
import { CALLERS } from '../../src/story/callers';

const full = CASE_POOL.filter((c) => !c.isShort);
const mainFull = CASE_POOL.slice(0, MAIN_GAME.length).filter((c) => !c.isShort);

describe('the news and the callers', () => {
  it('never tells the main game the same thing twice', () => {
    const heard = mainFull.flatMap((c) =>
      [1, 2, 3, 4].map((day) => newsFor(full.indexOf(c), day, callerFor(c, false)))
    ).concat([1, 2, 3, 4].map((day) => newsFor(-1, day)));
    expect(new Set(heard).size).toBe(heard.length);
  });

  it('keeps the four mornings that the last case needs', async () => {
    expect((await LAST_CASE()).schedule.days).toHaveLength(5);
    expect([1, 2, 3, 4].map((day) => newsFor(-1, day))).toEqual(LAST_CASE_NEWS);
  });

  it('sends each caller once, to a full case that starts on a Monday and has no visitors’ book of its own', () => {
    expect(new Set(CALLERS.map((c) => c.caseId)).size).toBe(CALLERS.length);
    for (const caller of CALLERS) {
      const caseDef = full.find((c) => c.id === caller.caseId)!;
      expect(caseDef.schedule.days.slice(0, CALLER_DAY + 2)).toEqual(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']);
      expect(JSON.stringify(caseDef.documents)).not.toMatch(/visitors[’'] book/i);
      expect(caller.rows.at(-1)!.out).toBe('');
    }
    // The first full case has enough to learn already.
    expect(callerFor(mainFull[0], false)).toBeUndefined();
  });

  it('tells how it ended on Friday, and lets Noor see to anybody who was left waiting', () => {
    for (const caller of CALLERS) {
      expect(newsFor(0, 1, caller)).toBe(caller.news);
      expect(newsFor(0, CALLER_DAY + 1, caller, 'up')).toBe(caller.after.up);
      expect(newsFor(0, CALLER_DAY + 1, caller)).toBe(caller.after.noor);
    }
  });

  it('says that the desk keeps on a morning that no caller needs', () => {
    expect(deskKeepsDay()).toBe(1);
    expect([1, CALLER_DAY, CALLER_DAY + 1]).not.toContain(deskKeepsDay(CALLERS[0]));
  });

  it('sends nobody to a case that was filed before, or to a fresh version', () => {
    const caseDef = full.find((c) => c.id === CALLERS[0].caseId)!;
    expect(callerFor(caseDef, false)).toBe(CALLERS[0]);
    expect(callerFor(caseDef, true)).toBeUndefined();
    expect(callerFor({ ...caseDef, replayVersion: 2 }, false)).toBeUndefined();
  });
});
