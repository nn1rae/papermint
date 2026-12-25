import { describe, expect, it } from 'vitest';
import { clockAt, lightAt, planWeek, readableTime, shortTime } from '../../src/engine/workday';
import type { TimelineLogEntry } from '../../src/engine/types';

const WEEK = {
  days: ['MONDAY', 'TUESDAY'],
  slotsPerDay: 3,
  slotLabels: ['09:00 MORNING', '13:00 MIDDAY', '16:30 LATE'],
};
const SHORT = { days: ['FRIDAY'], slotsPerDay: 2, slotLabels: ['MORNING', 'AFTERNOON'] };
const entry = (id: string, slotIndex: number) => ({ id, slotIndex }) as TimelineLogEntry;

describe('the working day', () => {
  it('lights the lamp for the last slot of a long day and for the deadline', () => {
    expect([0, 1, 2, 3, 6].map((n) => lightAt(WEEK, n))).toEqual([
      'morning',
      'noon',
      'evening',
      'morning',
      'evening',
    ]);
    expect([0, 1, 2].map((n) => lightAt(SHORT, n))).toEqual(['morning', 'noon', 'evening']);
  });

  it('reads the clock from the label, and copes without a time', () => {
    expect(clockAt(WEEK, 5)).toEqual({ hours: 16, minutes: 30 });
    expect(clockAt(WEEK, 6)).toEqual({ hours: 17, minutes: 0 });
    expect(clockAt(SHORT, 1)).toEqual({ hours: 14, minutes: 30 });
    expect(readableTime('MONDAY · 09:00 TEA URN')).toBe('Monday, 09:00, tea urn');
    expect(readableTime('FRIDAY · DEADLINE')).toBe('Friday, deadline');
    expect([shortTime(WEEK, 4), shortTime(WEEK, 6), shortTime(SHORT, 1)]).toEqual([
      'Tue 13:00',
      'Tuesday, deadline',
      'Fri afternoon',
    ]);
  });

  it('files each piece of work under the day on which it began', () => {
    const log = [entry('open', 0), entry('a', 2), entry('b', 4), entry('mail', 4), entry('c', 5)];
    const [monday, tuesday] = planWeek(WEEK, 5, log);
    expect(monday.slots).toEqual(['spent', 'spent', 'spent']);
    expect(tuesday.slots).toEqual(['spent', 'spent', 'now']);
    expect(monday.entries.map((e) => e.id)).toEqual(['open', 'a', 'b']);
    expect(tuesday.entries.map((e) => e.id)).toEqual(['mail', 'c']);
  });

  it('plans a case of one day by the slot', () => {
    const plan = planWeek(SHORT, 2, [entry('a', 1), entry('b', 2), entry('filed', 2)]);
    expect(plan.map((c) => [c.name, c.slots.join(), c.entries.map((e) => e.id).join()])).toEqual([
      ['Friday morning', 'spent', 'a'],
      ['Friday afternoon', 'spent', 'b,filed'],
    ]);
  });
});
