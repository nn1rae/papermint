import { describe, expect, it } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import { answers, answersLine, canAsk, inPieces, nearWords, searchDrawer } from '../../src/engine/drawerWords';
import { buildPinRegistry } from '../../src/engine/pinRegistry';

describe('Words that the drawer answers to', () => {
  it('knows a word in its other forms, but not a word that only contains it', () => {
    expect(answers('The box was closed.', 'closes')).toBe(true);
    expect(answers('Reminders stopped in May.', 'stop')).toBe(true);
    expect(answers('Two copies were kept.', 'copy')).toBe(true);
    expect(answers('The keeper’s record', 'Keepers')).toBe(true);
    expect(answers('A carpet was sold.', 'car')).toBe(false);
  });

  it('takes the start of a typed word, and every word when there are several', () => {
    expect(answers('The temperature rose.', 'temp')).toBe(true);
    expect(answers('The temperature rose.', 'tem')).toBe(false);
    expect(answers('The red box was closed.', 'box closed')).toBe(true);
    expect(answers('The red box was open.', 'box closed')).toBe(false);
  });

  it('gives nothing for a small word, so that no slip empties the drawer', () => {
    for (const word of ['the', 'The', 'supplier', 'says', 'a', '', '  ', '?']) {
      expect(answers('The supplier says that a box is open.', word), word).toBe(false);
    }
  });

  it('knows irregular forms, numbers, dates and everyday synonyms', () => {
    expect(answers('Kevin wrote it down.', 'write')).toBe(true);
    expect(answers('It failed three times.', '3')).toBe(true);
    expect(answers('Nobody came in March.', 'Mar')).toBe(true);
    expect(answers('The staff were not told.', 'employees')).toBe(true);
    expect(answers('The lorry was late.', 'trucks')).toBe(true);
    // One shared word does not join two groups.
    expect(answers('It will finish soon.', 'stop')).toBe(false);
  });

  it('answers to a whole line by any of its words, and to no line of small words', () => {
    expect(answersLine('The box was closed.', 'On Friday Moira closes up.')).toBe(true);
    expect(answersLine('The box was closed.', 'On Friday Moira went home.')).toBe(false);
    expect(answersLine('The box was closed.', 'It was the supplier.')).toBe(false);
  });

  it('puts distinctive words first without dropping weaker matches or rewarding repetition', () => {
    const strips = ['A log.', 'Logs, logs, logs.', 'One log.', 'The seal.', 'The seal broke.', 'Unrelated.']
      .map((text) => ({ text }));
    const found = searchDrawer(strips, 'The log, log, log, seal broke.', true);
    expect(found.map((part) => part.text)).toEqual([
      'The seal broke.', 'The seal.', 'A log.', 'One log.', 'Logs, logs, logs.',
    ]);
    expect(found.at(-1)?.matchedWords).toEqual(new Set(['Logs', 'logs']));
    expect(searchDrawer(strips, 'the supplier', true)).toEqual([]);
  });

  it('marks the actual words for typed prefixes and related forms, requiring every term', () => {
    const strips = ['The staffroom saw it.', 'The employees saw it.', 'The staff, still here.', 'The staff saw it.']
      .map((text) => ({ text }));
    const found = searchDrawer(strips, 'staff see', false);
    expect(found.map((part) => [...part.matchedWords])).toEqual([
      ['staff', 'saw'], ['employees', 'saw'], ['staffroom', 'saw'],
    ]);
  });

  it('offers only words that find something, and never more than three', () => {
    const strips = ['The gate was open.', 'The key was lost.', 'A dog barked.'];
    expect(nearWords(strips, 'doors')).toEqual(['gate', 'key']);
    expect(nearWords(strips, 'cake')).toEqual([]);
    expect(nearWords(['gate lock key'], 'door')).toHaveLength(3);
    expect(nearWords(['gate lock key door'], 'the')).toEqual([]);
  });

  it('can take a text apart without losing a letter', () => {
    const text = '“It’s 09:10,” Zoë wrote — twice.';
    expect(inPieces(text).join('')).toBe(text);
    expect(inPieces(text).filter((piece, i) => i % 2 && canAsk(piece))).toEqual(['09', '10', 'Zoë', 'wrote', 'twice']);
  });

  it('can reach the right strip of every problem by a word in its evidence', () => {
    for (const caseDef of [...CASE_POOL, FRIDAY]) {
      const registry = buildPinRegistry(caseDef);
      for (const finding of decodeCaseSolution(caseDef.encodedSolution).findings) {
        const strip = caseDef.statementParts.evidence.find((part) => part.id === finding.evidencePartId)!.text;
        const words = finding.evidenceGroups
          .flatMap((group) => group.pinIds)
          .flatMap((id) => inPieces(registry.get(id)!.text).filter((_, i) => i % 2));
        expect(words.some((word) => answers(strip, word)), `${caseDef.id}: ${finding.title}`).toBe(true);
      }
    }
  });
});
