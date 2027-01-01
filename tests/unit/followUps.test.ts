import { describe, expect, it } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { FOLLOW_UPS, voiceOf } from '../../src/engine/followUps';
import { replyToPin, sipsLeft, TEA_SIPS } from '../../src/engine/interview';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { createInitialGameState } from '../../src/engine/storage';
import type { CaseDefinition, CasePerson, GameState } from '../../src/engine/types';

/** Puts each pin in front of the person, and gives what they said and the state after it. */
function showAll(caseDef: CaseDefinition, person: CasePerson, pinIds: string[]) {
  const registry = buildPinRegistry(caseDef);
  const state: GameState = createInitialGameState(caseDef);
  for (const [index, pinId] of pinIds.entries()) {
    const pin = registry.get(pinId)!;
    const reply = replyToPin(person, pin, state, pin.cellIds)!;
    state.triggeredReactionKeys = [...state.triggeredReactionKeys, reply.key];
    state.transcripts = {
      ...state.transcripts,
      [person.id]: [
        ...(state.transcripts[person.id] ?? []),
        { id: `${index}`, personId: person.id, speakerPrompt: '', presentedPinId: pinId, slotIndex: 0, ...reply },
      ],
    };
  }
  return { state, said: (state.transcripts[person.id] ?? []).map((e) => e.response) };
}

/** One pin from each document */
const onePerDocument = (caseDef: CaseDefinition, pinIds: string[]) => {
  const registry = buildPinRegistry(caseDef);
  return [...new Map(pinIds.map((id) => [registry.get(id)!.sourceId, id])).values()];
};

describe('follow-ups', () => {
  it('lets Kevin dodge in new words each time, at no cost in tea, until he is asked', () => {
    const caseDef = CASE_POOL.find((c) => c.id === 'kevin-thrupling-it-2027')!;
    const [kevin] = caseDef.people;
    const dodge = kevin.pinReactions[0];
    const pinIds = onePerDocument(caseDef, dodge.triggerPinIds);
    expect(pinIds.length).toBeGreaterThanOrEqual(3);
    const { state, said } = showAll(caseDef, kevin, pinIds.slice(0, 3));
    expect(said).toEqual([dodge.early!.reaction, ...FOLLOW_UPS.dodge.formalTalky.slice(0, 2)]);
    expect(sipsLeft(caseDef.schedule, { ...state, hasTea: true }, kevin.id)).toBe(TEA_SIPS);
  });

  it('never gives the same answer twice running, and only repeats once every line is used', () => {
    for (const caseDef of [...CASE_POOL, FRIDAY]) {
      for (const person of caseDef.people) {
        const triggers = new Set(person.pinReactions.flatMap((r) => r.triggerPinIds));
        const dull = [...new Set(buildPinRegistry(caseDef).values())]
          .filter((p) => !(p.cellIds ?? [p.pinId]).some((id) => triggers.has(id)))
          .map((p) => p.pinId)
          .slice(0, 12);
        const { said } = showAll(caseDef, person, dull);
        const fresh = FOLLOW_UPS.deadEnd[voiceOf(person)].length + 1;
        expect(new Set(said.slice(0, fresh)).size, `${caseDef.id} ${person.id}`).toBe(Math.min(fresh, said.length));
        expect(said.some((line, i) => i > 0 && line === said[i - 1])).toBe(false);

        for (const { early, triggerPinIds } of person.pinReactions.filter((r) => r.early)) {
          const dodges = showAll(caseDef, person, onePerDocument(caseDef, triggerPinIds).slice(0, 5)).said;
          expect(dodges[0]).toBe(early!.reaction);
          expect(new Set(dodges).size, `${caseDef.id} ${person.id}`).toBe(dodges.length);
        }
      }
    }
  });
});
