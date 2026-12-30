import { stableHash } from './caseSelector';
import { getDayIndex, getTotalSlots, slotLabelAt } from './storage';
import type { CaseSchedule, TimelineLogEntry } from './types';

export type Light = 'morning' | 'noon' | 'evening';

/** The last slot of a long day is worked by lamplight, and so is the deadline. */
export function lightAt(schedule: CaseSchedule, slotsSpent: number): Light {
  if (slotsSpent >= getTotalSlots(schedule)) return 'evening';
  const slot = slotsSpent % schedule.slotsPerDay;
  if (slot === 0) return 'morning';
  return schedule.slotsPerDay > 2 && slot === schedule.slotsPerDay - 1 ? 'evening' : 'noon';
}

/** Hours and minutes for the clock. Short cases have no times in their labels. */
export function clockAt(schedule: CaseSchedule, slotsSpent: number, deadline = ''): { hours: number; minutes: number } {
  const due = slotsSpent >= getTotalSlots(schedule);
  const time = due
    ? /\b(\d{1,2}):(\d{2})\b/.exec(deadline)
    : /^(\d+):(\d+)/.exec(slotLabelAt(schedule, slotsSpent));
  if (time) return { hours: Number(time[1]), minutes: Number(time[2]) };
  if (due) return { hours: 17, minutes: 0 };
  return slotsSpent % schedule.slotsPerDay === 0 ? { hours: 10, minutes: 0 } : { hours: 14, minutes: 30 };
}

/** "MONDAY" is how a case writes it, and "Monday" is how a page does. */
export const readable = (capitals: string) =>
  capitals.charAt(0).toUpperCase() + capitals.slice(1).toLowerCase();

/** "Wednesday, 13:00, midday", or "Friday, deadline". */
export const readableTime = (timestampLabel: string) =>
  readable(timestampLabel.replace(' · ', ', ').replace(/(\d\d:\d\d) /, '$1, '));

/** For the bar: "Wed 13:00", or "Fri morning" in a case without times. */
export function shortTime(schedule: CaseSchedule, slotsSpent: number): string {
  const day = readable(schedule.days[getDayIndex(schedule, slotsSpent)] ?? '');
  if (slotsSpent >= getTotalSlots(schedule)) return `${day}, deadline`;
  const label = slotLabelAt(schedule, slotsSpent);
  const time = /^\d+:\d+/.exec(label);
  return `${day.slice(0, 3)} ${time ? time[0] : label.toLowerCase()}`;
}

/**
 * The office cat crosses the planner on one night of a working week. This is the day that finds the prints,
 * or null while nobody has. The case alone picks the night, so it is no hint.
 */
export function pawDay(schedule: CaseSchedule, slotsSpent: number, caseId: string): number | null {
  if (schedule.days.length < 4) return null;
  const day = 1 + ((stableHash(`${caseId} paws`) >>> 8) % 2);
  return getDayIndex(schedule, slotsSpent) >= day ? day : null;
}

export interface PlannerColumn {
  name: string;
  slots: ('spent' | 'now' | 'free')[];
  entries: TimelineLogEntry[];
}

/** The week as a planner, with a box for every slot. A case of one day gets a column for each slot. */
export function planWeek(
  schedule: CaseSchedule,
  slotsSpent: number,
  log: readonly TimelineLogEntry[]
): PlannerColumn[] {
  const total = getTotalSlots(schedule);
  const isWeek = schedule.days.length > 1;
  const perColumn = isWeek ? schedule.slotsPerDay : 1;
  // An entry is dated when its work ends, but it belongs to the day on which the work began.
  let began = 0;
  const dated = log.map((entry) => {
    const slot = Math.min(began, entry.slotIndex, total - 1);
    began = entry.slotIndex;
    return { entry, column: Math.floor(slot / perColumn) };
  });
  return Array.from({ length: total / perColumn }, (_, column) => ({
    name: isWeek
      ? readable(schedule.days[column])
      : `${readable(schedule.days[0])} ${slotLabelAt(schedule, column).toLowerCase()}`,
    slots: Array.from({ length: perColumn }, (_, i) => {
      const slot = column * perColumn + i;
      return slot < slotsSpent ? 'spent' : slot === slotsSpent ? 'now' : 'free';
    }),
    entries: dated.filter((d) => d.column === column).map((d) => d.entry),
  }));
}
