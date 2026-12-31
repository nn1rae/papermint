import { describe, expect, it } from 'vitest';
import { CASE_15 } from '../../case/case15';
import { CASE_20 } from '../../case/case20';
import { CASE_24 } from '../../case/case24';
import type { CaseDefinition } from '../../src/engine/types';

/** Everything that somebody can say in an interview, by its pin. */
function linesOf(caseDef: CaseDefinition, name: string) {
  const person = caseDef.people.find((p) => p.name === name)!;
  return new Map<string | undefined, string>([
    ...person.questions.map((q) => [q.responsePinId, q.response] as const),
    ...person.pinReactions.flatMap((r) => [
      [r.reactionPinId, r.reaction] as const,
      ...(r.early ? [[r.early.reactionPinId, r.early.reaction] as const] : []),
    ]),
  ]);
}

describe('How people talk', () => {
  // These lines are proof, so a manner of speaking may go around the facts and never replace them.
  it.each([
    [CASE_15, 'Milena Tovey', 'i06-p01', ['turns the button green', 'into the list of cues, with the other doors', 'always in order']],
    [CASE_15, 'Milena Tovey', 'i06-p03', ['Twelve complete shows', 'House Out played and zone 4 woke up']],
    [CASE_15, 'Milena Tovey', 'i06-p07', ['the list is thrown away, and House Out is in the list', 'zone 4 rests until the next full evening ends']],
    [CASE_20, 'Hesper Gimlett', 'i01-p09', ['a man whose landlord wants our customers']],
    [CASE_20, 'Ronke Thistleby', 'i07-p01', ['Under 80, it takes the first recipe in the book and carries on', 'a switch that makes it stop']],
    [CASE_20, 'Ronke Thistleby', 'i07-p02', ['A recipe has been attached', 'A guess gets the same word']],
    [CASE_20, 'Ronke Thistleby', 'i07-p03', ['whatever is in the holder at 08:45']],
    [CASE_20, 'Ronke Thistleby', 'i07-p04', ['the first recipe in the book', '38 per cent', 'it’s off everywhere']],
    [CASE_20, 'Ronke Thistleby', 'i07-p06', ['coat buttons, three millimetres thick', 'eight hours? Ten?', 'put you on hold']],
    [CASE_20, 'Ronke Thistleby', 'i07-p08', ['That page belongs to the group', 'I asked in April']],
    [CASE_24, 'Peregrine Nunwick', 'i07-p02', ['copy Fothergale’s, by way of mine', '2004', 'all the chapels']],
  ])('keeps the facts, line %#', (caseDef, name, pinId, facts) => {
    const line = linesOf(caseDef, name).get(pinId);
    for (const fact of facts) expect(line, pinId).toContain(fact);
  });

  it('lets Hesper say “I” only where the apprentice is her own doing', () => {
    const alone = [...linesOf(CASE_20, 'Hesper Gimlett')].filter(([, line]) => /\bI\b/.test(line)).map(([id]) => id);
    expect(alone).toEqual(['i01-p04', 'i01-p06']);
  });
});
