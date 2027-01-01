import { nextLine } from './followUps';
import { getDayIndex } from './storage';
import type { BoardPin, CasePerson, CaseSchedule, GameState } from './types';

const reactionKey = (personId: string, reactionId: string) => `${personId}:${reactionId}`;
const earlyKey = (personId: string, reactionId: string, documentId: string) =>
  `${reactionKey(personId, reactionId)}:early:${documentId}`;

export interface PinReply {
  /** Recorded in `triggeredReactionKeys`. */
  key: string;
  response: string;
  responsePinId?: string;
  responseContextLabel?: string;
}

/** Said by everybody when they have no new reply, so it never tells the player what matters. */
export const NOTHING_TO_ADD = 'I have nothing to add to that.';

/** What a person says when shown a pin, or null when they have nothing new to add. */
export function replyToPin(
  person: CasePerson,
  pin: Pick<BoardPin, 'pinId' | 'sourceId'>,
  state: Pick<GameState, 'askedQuestionIds' | 'triggeredReactionKeys' | 'transcripts'>,
  /** Every cell of the row, when the pin is a register row. */
  cellIds: readonly string[] = [pin.pinId]
): PinReply | null {
  const used = state.triggeredReactionKeys;
  const matches = person.pinReactions.filter((r) =>
    r.triggerPinIds.some((id) => cellIds.includes(id))
  );
  // A row can prompt a reaction per cell, so go on to the next once one is used.
  const isUsed = (id: string) =>
    used.includes(reactionKey(person.id, id)) || used.includes(earlyKey(person.id, id, pin.sourceId));
  const match = (cellIds.length > 1 && matches.find((r) => !isUsed(r.id))) || matches[0];
  if (!match) {
    const key = `${person.id}:default:${pin.pinId}`;
    if (used.includes(key)) return null;
    const isOwn = person.ownWork?.sourceOrPinIds.some(
      (id) => id === pin.sourceId || cellIds.includes(id)
    );
    const line = isOwn ? person.ownWork!.reaction : person.defaultPinReaction;
    return { key, response: nextLine(person, line, 'deadEnd', state) };
  }

  const key = reactionKey(person.id, match.id);
  const spentKey = earlyKey(person.id, match.id, pin.sourceId);
  if (used.includes(key) || used.includes(spentKey)) return null;

  const isEarly = match.early && !state.askedQuestionIds.includes(match.early.questionId);
  const reply = isEarly ? match.early! : match;
  return {
    key: isEarly ? spentKey : key,
    response: isEarly ? nextLine(person, reply.reaction, 'dodge', state) : reply.reaction,
    responsePinId: reply.reactionPinId,
    responseContextLabel: reply.reactionContextLabel,
  };
}

/** How many papers may lead nowhere before the tea is gone. The same for everybody, so it is no hint. */
export const TEA_SIPS = 5;

/**
 * What is left in a person's cup. A paper that brings out nothing new costs a sip, and every
 * morning brings a new cup. Undefined in cases started before there was tea.
 */
export function sipsLeft(
  schedule: CaseSchedule,
  state: Pick<GameState, 'hasTea' | 'slotsSpent' | 'transcripts'>,
  personId: string
): number | undefined {
  if (!state.hasTea) return undefined;
  const today = getDayIndex(schedule, state.slotsSpent);
  const sips = (state.transcripts[personId] ?? []).filter(
    (entry) =>
      entry.presentedPinId && !entry.responsePinId && getDayIndex(schedule, entry.slotIndex) === today
  );
  return Math.max(0, TEA_SIPS - sips.length);
}

/** Reactions where evidence was shown too early. For the debrief only. */
export function listEarlyShowings(people: CasePerson[], usedKeys: string[]) {
  return people.flatMap((person) =>
    person.pinReactions.flatMap((reaction) => {
      const prefix = earlyKey(person.id, reaction.id, '');
      const documentIds = usedKeys
        .filter((k) => k.startsWith(prefix))
        .map((k) => k.slice(prefix.length));
      const question = person.questions.find((q) => q.id === reaction.early?.questionId);
      if (documentIds.length === 0 || !question) return [];
      const recovered = usedKeys.includes(reactionKey(person.id, reaction.id));
      return [{ person, reaction, question, documentIds, recovered }];
    })
  );
}
