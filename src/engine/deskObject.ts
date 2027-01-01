import { nextLine } from './followUps';
import type { CaseDefinition, GameState, TranscriptEntry } from './types';

type Shown = Pick<GameState, 'transcripts'>;

const entryId = (objectId: string) => `tr-o-${objectId}`;

/** Whether the object has been put in front of this person. */
export const hasSeenObject = (caseDef: CaseDefinition, state: Shown, personId: string): boolean =>
  (state.transcripts[personId] ?? []).some((e) => e.id === entryId(caseDef.deskObject?.id ?? ''));

/** Whether it is on the desk yet. One that somebody leaves behind comes with their first answer. */
export const hasArrived = ({ deskObject }: CaseDefinition, state: Shown): boolean =>
  Boolean(deskObject && (!deskObject.leftBy || state.transcripts[deskObject.leftBy]?.length));

/** The object, unless its owner has kept it. The interview record is what remembers that. */
export const objectOnDesk = (caseDef: CaseDefinition, state: Shown) => {
  const object = hasArrived(caseDef, state) ? caseDef.deskObject : undefined;
  return object?.keptBy && hasSeenObject(caseDef, state, object.keptBy) ? undefined : object;
};

/** What the player can put in front of people. Something left behind has to be found on the desk and picked up first. */
export const objectToShow = (caseDef: CaseDefinition, state: Shown & Pick<GameState, 'objectLeft'>) => {
  const object = objectOnDesk(caseDef, state);
  return object?.leftBy && state.objectLeft === undefined ? undefined : object;
};

/** What goes in the record. It is no paper, so it costs no tea. */
export function showObject(
  caseDef: CaseDefinition,
  state: Shown & Pick<GameState, 'slotsSpent' | 'objectLeft'>,
  personId: string
): TranscriptEntry | undefined {
  const object = objectToShow(caseDef, state);
  const person = caseDef.people.find((p) => p.id === personId);
  if (!object?.replies || !person || hasSeenObject(caseDef, state, personId)) return undefined;
  return {
    id: entryId(object.id),
    personId,
    speakerPrompt: `Put the ${object.name} on the table.`,
    response: object.replies[personId] ?? nextLine(person, person.defaultPinReaction, 'deadEnd', state),
    slotIndex: state.slotsSpent,
  };
}

/** Where the hand of the barometer stood when it was lent, in metres. */
export const LENT_AT = 460;

/** What its owner writes when it is home again. Missing for an object that was a gift, or that somebody kept. */
export function noteFromHome(caseDef: CaseDefinition, state: Shown & Pick<GameState, 'objectLeft'>) {
  const object = objectOnDesk(caseDef, state);
  // Reports filed before this was saved do not say how it was left.
  if (!object?.home || state.objectLeft === undefined) return undefined;
  const { owner, asLent, changed } = object.home;
  const left = state.objectLeft;
  const isAsLent = left === null || (object.art === 'barometer' && left === LENT_AT);
  return { object, owner, text: isAsLent || !changed ? asLent : changed.replace('{left}', left.toLocaleString('en-GB')) };
}
