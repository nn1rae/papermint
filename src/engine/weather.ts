import { stableHash } from './caseSelector';
import { getDayIndex, getTotalSlots } from './storage';
import type { CaseSchedule } from './types';

/** Someone draws on the glass at night. These cases hold the drawing, in the order of the main game. */
const MISTED_CASES = [
  'whoseley-gorilla-2028',
  'dapplemere-beckon-2028',
  'glimhurst-peeper-2029',
  'tattlesea-evensheet-2030',
  'nowthwaite-everstile-2031',
];
const MISTED_DAYS = [1, 4];

/** The last case has a window of its own. */
const NO_WEATHER = 'friday-june-2031';

/** Squares in the order in which they were drawn, crosses first. The ninth square stays empty. */
export const MARKS = [4, 0, 2, 6, 3, 1, 7, 8] as const;

export type WindowWeather = { kind: 'rain' } | { kind: 'mist'; marks: number };

/**
 * What the window throws on the desk. A lamp in the street shows the rain on some evenings, and a low sun
 * shows the mist on some mornings. The case alone picks the days, so it is no hint and a reload keeps it.
 */
export function weatherAt(caseId: string, schedule: CaseSchedule, slotsSpent: number): WindowWeather | null {
  if (caseId === NO_WEATHER || schedule.slotsPerDay < 3) return null;
  const days = schedule.days.length;
  const day = getDayIndex(schedule, slotsSpent);
  const slot = slotsSpent >= getTotalSlots(schedule) ? schedule.slotsPerDay - 1 : slotsSpent % schedule.slotsPerDay;

  if (slot === 0) {
    const visit = MISTED_DAYS.indexOf(day);
    const place = MISTED_CASES.indexOf(caseId);
    if (visit < 0 || place < 0) return null;
    return { kind: 'mist', marks: Math.min(MARKS.length, place * MISTED_DAYS.length + visit + 1) };
  }
  if (slot < schedule.slotsPerDay - 1) return null;
  const wet = (stableHash(`${caseId} rain`) >>> 8) % days;
  return day === wet || day === (wet + 2) % days ? { kind: 'rain' } : null;
}
