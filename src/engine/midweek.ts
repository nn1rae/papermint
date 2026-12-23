import type { CaseDefinition, CaseSchedule, GameState } from './types';

/** The event arrives with the work that reaches the third morning. */
export function getMidweekSlot(schedule: CaseSchedule): number {
  return 2 * schedule.slotsPerDay;
}

/** A person who is leaving can be booked until the third day ends. */
export function getDepartureSlot(schedule: CaseSchedule): number {
  return 3 * schedule.slotsPerDay;
}

/** The new event state after spending slots, or undefined when nothing changes. */
export function advanceMidweek(
  caseDef: CaseDefinition,
  state: GameState,
  nextSlots: number,
  bookedPersonId?: string
): GameState['midweek'] {
  const event = caseDef.midweek;
  if (!event || state.midweek !== 'pending' || nextSlots < getMidweekSlot(caseDef.schedule)) {
    return undefined;
  }
  // Someone already booked stays available, so there is nothing to announce.
  const booked =
    event.kind === 'departure' &&
    (event.personId === bookedPersonId || state.unlockedPersonIds.includes(event.personId));
  return booked ? 'read' : 'unread';
}

/** False only for a late file before its email. Saves from before events list every file. */
export function isRequestListed(
  caseDef: CaseDefinition,
  state: GameState,
  requestId: string
): boolean {
  const event = caseDef.midweek;
  return !(event?.kind === 'late_file' && event.requestId === requestId && state.midweek === 'pending');
}

/** Whether an unbooked person has announced they are leaving, or has already left. */
export function getDeparture(
  caseDef: CaseDefinition,
  state: GameState,
  personId: string
): 'leaving' | 'left' | null {
  const event = caseDef.midweek;
  if (event?.kind !== 'departure' || event.personId !== personId) return null;
  if (!state.midweek || state.midweek === 'pending') return null;
  if (state.unlockedPersonIds.includes(personId)) return null;
  return state.slotsSpent < getDepartureSlot(caseDef.schedule) ? 'leaving' : 'left';
}
