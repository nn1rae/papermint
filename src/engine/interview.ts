import type { BoardPin, CasePerson, GameState } from './types';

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

/** What a person says when shown a pin, or null when they have nothing new to add. */
export function replyToPin(
  person: CasePerson,
  pin: Pick<BoardPin, 'pinId' | 'sourceId'>,
  state: Pick<GameState, 'askedQuestionIds' | 'triggeredReactionKeys'>
): PinReply | null {
  const used = state.triggeredReactionKeys;
  const match = person.pinReactions.find((r) => r.triggerPinIds.includes(pin.pinId));
  if (!match) {
    const key = `${person.id}:default:${pin.pinId}`;
    return used.includes(key) ? null : { key, response: person.defaultPinReaction };
  }

  const key = reactionKey(person.id, match.id);
  const spentKey = earlyKey(person.id, match.id, pin.sourceId);
  if (used.includes(key) || used.includes(spentKey)) return null;

  const isEarly = match.early && !state.askedQuestionIds.includes(match.early.questionId);
  const reply = isEarly ? match.early! : match;
  return {
    key: isEarly ? spentKey : key,
    response: reply.reaction,
    responsePinId: reply.reactionPinId,
    responseContextLabel: reply.reactionContextLabel,
  };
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
