import { CALLERS, type Caller, type CallerAnswer } from '../story/callers';
import type { CaseDefinition } from './types';

/**
 * What the office was up to overnight. Never about a case, so it can never be a hint. The main game takes
 * a new line every morning, in this order: the pigeon gets its file in the third full case.
 */
export const NEWS = [
  'Selwyn found his glasses. They were on Selwyn.',
  'Wilbur has labelled the light switches. One of them says “Ask Noor”.',
  'The kettle has a new label: “Not a toy”. Nobody will say why.',
  'Selwyn has posted a letter to himself, to see how long it takes.',
  'Wilbur has tested the new umbrella stand. It is also a very good bin.',
  'Selwyn has bought a second stapler, in case the first one gets ideas.',
  'Noor has counted the teaspoons. She has not said anything yet.',
  'Ledger sat by the window all night. It is said to be for the view.',
  'Somebody came to look at the radiator. The radiator won.',
  'Wilbur has asked to see the pigeon’s file. Noor has asked for his reason for access.',
  'The pigeon’s file has a second page. Nobody will say who wrote it.',
  'The hole punch is back. Nobody asks where it has been.',
  'The doormat is the wrong way round. It is pleased to see us leave.',
  'There are two pigeons. The file has been reopened.',
  'Selwyn has sharpened every pencil in the building, and gone home with a plaster on.',
  'We have moved the mint into the sun. It was easier to move the desk.',
  'Wilbur has tidied his desk. He would like somebody to look at it before lunch.',
  'There is an egg on the window ledge. Noor has recorded it as a change of scope.',
  'Ledger is asleep on the outgoing post. It will go out when Ledger does.',
  'Selwyn has corrected the fire notice. It now has one more comma, and the same number of fires.',
] as const;

/** These belong to the last case, which needs them word for word. No other case tells them. */
export const LAST_CASE_NEWS = [
  'The clock in the hall is four minutes slow. It has been since 1988.',
  'Noor has hidden the good pens. This is a test.',
  'Wilbur says he has never lost a file. We are looking for the file that proves it.',
  'Wilbur has written his name on the good biscuits. The tin was full yesterday.',
] as const;

/** Told once, during the first full case. Nothing else says that the game keeps a half-finished case. */
export const DESK_KEEPS =
  'Noor put the lights out, and left your desk as it was. “Go home when you like. Nobody touches a desk in here. I have seen to that.”';

/** The first new morning, unless a caller needs that one: the news is how the player judges them. */
export const deskKeepsDay = (caller?: Caller) => (caller ? 2 : 1);

export const DEADLINE_NEWS = 'The committee has sat down, and has brought its own biscuits.';

/** Thursday. The midweek email comes on the day before. */
export const CALLER_DAY = 3;

/** Nobody calls in a fresh version, or in a case that the player has filed before. */
export const callerFor = (caseDef: CaseDefinition, isFiled: boolean): Caller | undefined =>
  isFiled || caseDef.replayVersion ? undefined : CALLERS.find((c) => c.caseId === caseDef.id);

/** Noor sees to anybody that the player leaves on the stairs. */
export const afterCaller = (caller: Caller, answer: CallerAnswer = 'noor') => caller.after[answer];

/**
 * The same line for the same morning, so that a reload does not change the past.
 * `place` is the case's place among the full cases, or -1 for the last case, which is in no list.
 */
export function newsFor(place: number, day: number, caller?: Caller, answer?: CallerAnswer): string {
  if (caller && day === 1) return caller.news;
  if (caller && day === CALLER_DAY + 1) return afterCaller(caller, answer);
  return place < 0 ? LAST_CASE_NEWS[day - 1] : NEWS[(place * 4 + day - 1) % NEWS.length];
}
