import { describe, expect, it } from 'vitest';
import { CASE_13 } from '../../case/case13';
import { CASE_15 } from '../../case/case15';
import { hasCatSlept, pushedAside } from '../../src/engine/catNight';
import { deskKeepsDay } from '../../src/engine/office';
import { getDayIndex, getTotalSlots } from '../../src/engine/storage';
import { pawDay } from '../../src/engine/workday';

describe('The night that the cat slept on the desk', () => {
  it('comes with the paw prints, after Noor has said that nobody touches a desk', () => {
    const { schedule, id } = CASE_13;
    const slots = Array.from({ length: getTotalSlots(schedule) }, (_, i) => i);
    for (const slot of slots) {
      expect(hasCatSlept(CASE_13, slot)).toBe(pawDay(schedule, slot, id) !== null);
      expect(hasCatSlept(CASE_15, slot)).toBe(false);
    }
    const first = slots.find((slot) => hasCatSlept(CASE_13, slot))!;
    expect(getDayIndex(schedule, first)).toBeGreaterThan(deskKeepsDay());
  });

  it.each([[1, [1, 2]], [2, [0, 1, 2, 3]], [3, [1, 2, 4, 5]], [5, [1, 2, 6, 7]]])(
    'pushes the files around one place, with %i in a row',
    (columns, around) => {
      const pushed = Array.from({ length: 24 }, (_, i) => i).filter((i) => pushedAside(i, columns));
      expect(pushed).toEqual(around);
      // All of them are among the files that lie there from the start, so a new file moves nothing.
      expect(Math.max(...pushed)).toBeLessThan(CASE_13.initialDocumentIds.length);
    }
  );
});
