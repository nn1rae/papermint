import { describe, expect, it } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { CASE_10 } from '../../case/case10';
import { decodeCaseSolution } from '../../src/engine/codec';
import { answers, answersLine, canAsk, inPieces, nearWords, searchDrawer, statementDifferences } from '../../src/engine/drawerWords';
import { buildPinRegistry } from '../../src/engine/pinRegistry';

describe('Differences between statements', () => {
  const compare = (...lines: string[]) => statementDifferences(lines.map((text) => ({ text })));

  it('compares all alternatives, including the same word in different places', () => {
    expect(compare(
      'The gate opens at 8 and shuts at 8.',
      'The gate opens at 8 and shuts at 9.',
      'The gate opens at 8 and shuts at 10.',
    )).toEqual([new Set([8]), new Set([8]), new Set([8])]);
  });

  it('keeps a negation and realigns the words after it', () => {
    expect(compare(
      'Jo did sign for the parcel on Monday.',
      'Jo did not sign for the parcel on Tuesday.',
    )).toEqual([new Set([7]), new Set([2, 8])]);
  });

  it('leaves a single statement, identical copies and boilerplate alone', () => {
    const line = 'The supplier says that only Jo signs for parcels.';
    expect(compare(line)).toEqual([new Set()]);
    expect(compare(line, line, 'The supplier says that the back door stays locked.'))
      .toEqual([new Set(), new Set(), new Set()]);
  });
});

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

  it('keeps weak matches when there is little to go on, without rewarding repetition', () => {
    const strips = ['A log.', 'Logs, logs, logs.', 'One log.', 'The seal.', 'The seal broke.', 'Unrelated.']
      .map((text) => ({ text }));
    const found = searchDrawer(strips, 'The log log log. The seal.', true);
    expect(found.map((part) => part.text)).toEqual([
      'The seal.', 'The seal broke.', 'A log.', 'One log.', 'Logs, logs, logs.',
    ]);
    expect(found.at(-1)?.matchedWords).toEqual(new Set(['Logs', 'logs']));
    expect(searchDrawer(strips, 'The seal eventually broke. See the log.', true)).toHaveLength(5);
    expect(searchDrawer(strips, 'The log, log, log, seal broke.', true).map((part) => part.text))
      .toEqual(['The seal broke.']);
    expect(searchDrawer(strips, 'the supplier', true)).toEqual([]);
  });

  it('prefers a phrase in order, including other forms, over scattered words', () => {
    const strips = ['Four picture frames fell.', 'A picture. Four fell.', 'Photo 4 fell.']
      .map((text) => ({ text }));
    const found = searchDrawer(strips, 'Picture four', true);
    expect(found[0].text).toBe('Photo 4 fell.');
    expect(found[0].matchedWords).toEqual(new Set(['Photo', '4']));
  });

  it('keeps a weaker alternative with its group ahead of another strong phrase', () => {
    const strips = [
      'The red signal flashed once before dusk.',
      'The night watch went home.',
      'The red signal flashed twice before dawn.',
      'The sky flashed.',
    ].map((text) => ({ text }));
    const found = searchDrawer(strips, 'It flashed twice at dawn during the night watch.', true);
    expect(found.map((part) => part.text)).toEqual([strips[2].text, strips[0].text, strips[1].text]);
    expect(found[1].matchedWords).toEqual(new Set(['flashed']));
  });

  it('finds the glasshouse photograph alternatives without the other August strips', () => {
    const line = buildPinRegistry(CASE_10).get('d05-p05')!.text;
    const strips = CASE_10.statementParts.evidence;
    const found = searchDrawer(strips, line, true);
    const pictures = strips.filter((part) => /picture 4/i.test(part.text));
    expect(found.map((part) => part.text)).toEqual(pictures.map((part) => part.text));
    expect(found).toHaveLength(3);
    expect(searchDrawer(strips, 'August', false)).toHaveLength(strips.filter((part) => /August/.test(part.text)).length);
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
