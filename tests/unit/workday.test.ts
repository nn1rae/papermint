import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { formatSlotTimestamp, getTotalSlots } from '../../src/engine/storage';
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

  it('keeps the clock, header and log together on a shorter last day', () => {
    const schedule = { ...WEEK, finalDayLabels: ['08:00 START', '10:00 TEA', '11:30 POST'] };
    expect(shortTime(schedule, 2)).toBe('Mon 16:30');
    expect(shortTime(schedule, 5)).toBe('Tue 11:30');
    expect(formatSlotTimestamp(schedule, 5)).toBe('TUESDAY · 11:30 POST');
    expect(clockAt(schedule, 5)).toEqual({ hours: 11, minutes: 30 });
    expect(clockAt(schedule, 6, 'Tuesday, 12:00 (6 slots)')).toEqual({ hours: 12, minutes: 0 });
  });

  it('starts every last-day slot before the advertised deadline, in order', () => {
    for (const { schedule, decisionDeadlineSummary: deadline, title } of CASE_POOL) {
      const end = getTotalSlots(schedule);
      let previous = -1;
      for (let slot = end - schedule.slotsPerDay; slot <= end; slot++) {
        const { hours, minutes } = clockAt(schedule, slot, deadline);
        const time = hours * 60 + minutes;
        expect(time, title).toBeGreaterThan(previous);
        previous = time;
      }
    }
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
