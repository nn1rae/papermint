import type { CaseDefinition, GameState, TranscriptEntry } from './types';

type Shown = Pick<GameState, 'transcripts'>;

const entryId = (objectId: string) => `tr-o-${objectId}`;

/** Whether the object has been put in front of this person. */
export const hasSeenObject = (caseDef: CaseDefinition, state: Shown, personId: string): boolean =>
  (state.transcripts[personId] ?? []).some((e) => e.id === entryId(caseDef.deskObject?.id ?? ''));

/** The object, unless its owner has kept it. The interview record is what remembers that. */
export const objectOnDesk = (caseDef: CaseDefinition, state: Shown) => {
  const object = caseDef.deskObject;
  return object?.keptBy && hasSeenObject(caseDef, state, object.keptBy) ? undefined : object;
};

/** What goes in the record. It is no paper, so it costs no tea. */
export function showObject(
  caseDef: CaseDefinition,
  state: Shown & Pick<GameState, 'slotsSpent'>,
  personId: string
): TranscriptEntry | undefined {
  const object = objectOnDesk(caseDef, state);
  const person = caseDef.people.find((p) => p.id === personId);
  if (!object?.replies || !person || hasSeenObject(caseDef, state, personId)) return undefined;
  return {
    id: entryId(object.id),
    personId,
    speakerPrompt: `Put the ${object.name} on the table.`,
    response: object.replies[personId] ?? person.defaultPinReaction,
    slotIndex: state.slotsSpent,
  };
}
