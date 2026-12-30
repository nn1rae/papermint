import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { addHoles, MAX_HOLES } from '../../src/engine/board';
import { readCareer } from '../../src/engine/career';
import { extractDocumentPins, pinnedPlaces } from '../../src/engine/pinRegistry';
import { getTotalSlots } from '../../src/engine/storage';
import { pawDay } from '../../src/engine/workday';

describe('Marks that tell a story', () => {
  it('keeps the newest pin holes, and never the same one twice', () => {
    const many = Array.from({ length: MAX_HOLES + 3 }, (_, x) => ({ x, y: 0 }));
    const holes = addHoles(undefined, many);
    expect(holes).toHaveLength(MAX_HOLES);
    expect(holes.at(-1)).toEqual({ x: MAX_HOLES + 2, y: 0 });
    expect(addHoles([{ x: 1, y: 1 }, { x: 2, y: 2 }], [{ x: 1, y: 1 }])).toEqual([{ x: 2, y: 2 }, { x: 1, y: 1 }]);
  });

  it('sends the cat over a working week once, at night, and never over a short case', () => {
    const nights = new Set<number>();
    for (const { id, schedule } of CASE_POOL) {
      const seen = Array.from({ length: getTotalSlots(schedule) + 1 }, (_, slot) => pawDay(schedule, slot, id));
      expect(seen[0]).toBeNull();
      const found = [...new Set(seen.filter((day) => day !== null))];
      expect(found).toHaveLength(schedule.days.length < 4 ? 0 : 1);
      for (const day of found) {
        nights.add(day);
        expect(seen.indexOf(day)).toBe(day * schedule.slotsPerDay);
      }
    }
    expect(nights.size).toBe(2);
  });

  it('puts a flag where the line is in the file', () => {
    const doc = CASE_POOL[0].documents[0];
    const lines = extractDocumentPins(doc);
    expect(pinnedPlaces(doc, new Set())).toEqual([]);
    expect(pinnedPlaces(doc, new Set([lines[0].pinId, lines.at(-1)!.pinId]))).toEqual([0, 1]);
  });

  it('wears down the pencil with each case, and sharpens it with each promotion', async () => {
    const main = await Promise.all(MAIN_GAME.map((load) => load()));
    const after = (done: number) => {
      const { sharpened, blunt } = readCareer(main, {}, main.slice(0, done).map((c) => c.id));
      return `${sharpened}${blunt ? ' blunt' : ''}`;
    };
    expect([0, 1, 2, 3, 4].map(after)).toEqual(['0', '0 blunt', '1', '1 blunt', '2']);
    expect([main.length - 1, main.length].map(after)).toEqual(['5 blunt', '7']);
  });
});
