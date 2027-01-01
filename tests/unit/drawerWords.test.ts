import { describe, expect, it } from 'vitest';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import { answers, canAsk, inPieces } from '../../src/engine/drawerWords';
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
