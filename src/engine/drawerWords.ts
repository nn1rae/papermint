/** Words that say nothing about a case. They are the same everywhere, so that leaving them out is no hint. */
const SMALL_WORDS = new Set(
  ('about after again all also and any anybody are because been before being both but can could did does each else ever every ' +
    'for from had has have her here him his how into its just like may more most much must nobody not nothing now off once one only ' +
    'other our out over own said same say says she should some somebody something still such supplier than that the their them then ' +
    'there these they thing things this those too under until upon very was were what when where which while who whom whose why ' +
    'will with without would yet you your').split(' ')
);

const WORD = /([\p{L}\p{N}]+(?:[’'][\p{L}]+)*)/u;

/** The text in pieces. Every second piece is a word, and the rest is what stands between them. */
export const inPieces = (text: string): string[] => text.split(WORD);

/** “George’s” is “george”. */
const bare = (word: string): string => word.toLowerCase().replace(/[’']\p{L}+$/u, '');

export const canAsk = (word: string): boolean =>
  /\d/.test(word) || (bare(word).length > 2 && !SMALL_WORDS.has(bare(word)) && !/n[’']t$/i.test(word));

/** One form for “closes”, “closed” and “closing”. */
const plain = (word: string): string => {
  const whole = bare(word);
  const stem = whole
    .replace(/(?<=\p{L}{2})(ies|ied)$/u, 'y')
    .replace(/(?<=\p{L}{3})(ing|ed|es|s|e)$/u, '');
  // “stopped” is “stop”, and “bell” stays “bell”.
  return stem !== whole ? stem.replace(/([bdgmnprt])\1$/, '$1') : stem;
};

const wordsOf = (text: string): string[] => inPieces(text).filter((piece, i) => i % 2 === 1 && canAsk(piece));

/** Whether a strip has every word that was asked for. From four letters on, the start of a word is enough. */
export const answers = (strip: string, asked: string): boolean => {
  const wanted = wordsOf(asked);
  const held = wordsOf(strip);
  return (
    wanted.length > 0 &&
    wanted.every((word) =>
      held.some((other) => plain(other) === plain(word) || (word.length > 3 && other.toLowerCase().startsWith(word.toLowerCase())))
    )
  );
};
