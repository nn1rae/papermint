import { inPieces } from './drawerWords';
import type { Underline } from './types';

/** The first word and the last, counted from 0 */
type Run = readonly [from: number, to: number];

export const wordsIn = (text: string): string[] => text.trim().split(/\s+/);

export const underlineFrom = (text: string, a: number, b: number): Underline => {
  const from = Math.min(a, b);
  return { from, words: wordsIn(text).slice(from, Math.max(a, b) + 1).join(' ') };
};

/** Where the line is now. The papers of a case can be reworded, and then the words may have moved or gone. */
export function runOf(text: string, line?: Underline): Run | undefined {
  if (!line?.words) return undefined;
  const words = wordsIn(text);
  const wanted = wordsIn(line.words);
  const isAt = (from: number) => wanted.every((word, i) => words[from + i] === word);
  const from = isAt(line.from) ? line.from : words.findIndex((_, i) => isAt(i));
  return from < 0 ? undefined : [from, from + wanted.length - 1];
}

/** “E.” is a name, and no end. */
const endsSentence = (word: string) => /[.!?]["”’')\]]*$/.test(word) && !/^\W*\p{Lu}\.$/u.test(word);

export interface Cutting {
  /** The words to show */
  shown: Run;
  /** The words with the pen under them */
  pen: Run;
}

/**
 * What a card shows of a long pin: the words that the player underlined. Without those, it is the sentence with the
 * word that they asked the drawer for. Nothing, where the player has marked neither.
 */
export function cuttingOf(text: string, line?: Underline, askedWord?: string): Cutting | undefined {
  const own = runOf(text, line);
  if (own) return { shown: own, pen: own };
  if (!askedWord) return undefined;
  const words = wordsIn(text);
  const at = words.findIndex((word) => inPieces(word).includes(askedWord));
  if (at < 0) return undefined;
  let from = at;
  while (from > 0 && !endsSentence(words[from - 1])) from--;
  const end = words.findIndex((word, i) => i >= at && endsSentence(word));
  return { shown: [from, end < 0 ? words.length - 1 : end], pen: [at, at] };
}
