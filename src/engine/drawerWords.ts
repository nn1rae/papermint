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

/** Compare the words as printed, including “not”, dates and repeated words. Search drops or
 * combines some of these. Keep positions so that only the occurrence that changed gets ink. */
export function statementDifferences(statements: readonly { text: string }[]) {
  const lines = statements.map(({ text }) => {
    const words = inPieces(text).filter((_, i) => i % 2);
    return { words, vocabulary: new Set(words), changes: new Set<number>() };
  });
  for (const [index, left] of lines.entries()) {
    for (const right of lines.slice(index + 1)) {
      const a = left.words;
      const b = right.words;
      // Leave ordinary sentences with a common opening alone. At least two thirds must match.
      const length = Math.max(a.length, b.length);
      const minimum = Math.max(3, Math.ceil(length * 2 / 3), length - 5);
      if (b.length < minimum || a.filter((word) => right.vocabulary.has(word)).length < minimum) continue;

      // Longest common subsequence. An extra word must not throw off the rest of the line.
      const shared = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
      for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
          shared[i][j] = a[i - 1] === b[j - 1]
            ? shared[i - 1][j - 1] + 1
            : Math.max(shared[i - 1][j], shared[i][j - 1]);
        }
      }
      let i = a.length;
      let j = b.length;
      if (shared[i][j] < minimum) continue;
      while (i || j) {
        if (i && j && a[i - 1] === b[j - 1]) {
          i--;
          j--;
        } else if (i && (!j || shared[i - 1][j] >= shared[i][j - 1])) {
          left.changes.add(--i);
        } else {
          right.changes.add(--j);
        }
      }
    }
  }
  return lines.map(({ changes }) => changes);
}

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

/**
 * Words that stand for each other, so a strip with one of them answers to any other in its group. The list is
 * everyday English and the same for every case. Never add a word because one case needs it: that would be a hint.
 */
const FAMILIES =
  // Forms that the endings above cannot reach
  'went goes gone going|came come coming|take took taken taking|see saw seen|write wrote written|know knew known|tell told|send sent|' +
  'keep kept|hold held|pay paid payment|sell sold sale|buy bought purchase|leave left|lose lost loss|find found|make made|' +
  'give gave given|break broke broken|drive drove driven driver|wear wore worn|speak spoke spoken|run ran running|begin began begun|' +
  'stand stood|think thought|build built|choose chose chosen choice|teach taught|steal stole stolen theft|fall fell fallen|' +
  'hear heard|meet met meeting|bring brought|catch caught|feel felt|grow grew grown|ring rang rung|show shown|' +
  'sleep slept|spend spent|use used using|die died dying death|wake woke woken|win won|get got|eat ate eaten|throw threw thrown|' +
  'cancel cancelled cancelling cancellation|travel travelled travelling|child children|man men|woman women|person people|foot feet|' +
  'approve approval|arrive arrival|deliver delivery|inspect inspection inspector|maintain maintenance|renew renewal|remove removal|' +
  'expire expiry|encrypt encryption|sign signature|weigh weight|fail failure|agree agreement|insure insurance|' +
  'permit permission|replace replacement|install installation|connect connection|inform information|protect protection|' +
  'authorise authorisation|restore restoration|retain retention|dispose disposal|delete deletion|collect collection|' +
  // Numbers and dates
  'two 2 twice|three 3|four 4|five 5|six 6|seven 7|eight 8|nine 9|ten 10|eleven 11|twelve 12|thirteen 13|fourteen 14|fifteen 15|' +
  'sixteen 16|seventeen 17|eighteen 18|nineteen 19|twenty 20|thirty 30|forty 40|fifty 50|sixty 60|seventy 70|eighty 80|ninety 90|' +
  'january jan|february feb|march mar|april apr|june jun|july jul|august aug|september sep sept|october oct|november nov|' +
  'december dec|monday mon|tuesday tue|wednesday wed|thursday thu|friday fri|saturday sat|sunday sun|' +
  // Different words for the same thing
  'staff employee worker|customer client|password passcode|photo photograph picture|lorry truck|car vehicle|phone telephone|' +
  'start begin|stop cease|finish end|close shut|fix repair mend|buy purchase|bill invoice|error mistake|firm company|' +
  'delete erase wipe|check inspect|copy duplicate|evening night|minute min|email mail|boss manager|empty blank|same identical|' +
  'allow permit|yearly annual|monthly month|weekly week|daily day';

/** Near enough to be worth a try, and too far apart to count as the same word. The drawer only offers these. */
const NEIGHBOURS =
  'password login account access|door gate lock key|sign approve authorise agree|stop end expire lapse cancel|' +
  'check test review audit verify|broken fault fail error|record log register note book|change edit replace update|' +
  'time hour clock minute date|photo camera image video|phone call ring message|email letter message send|pay cost price bill money|' +
  'staff manager owner person team|customer guest visitor member|document paper file form sheet|copy backup restore|' +
  'device machine equipment unit|temperature reading sensor gauge|fire smoke alarm|water flood leak damp|delete keep store retain|' +
  'site building house address|lose miss missing steal|old former previous|new recent latest|number count total figure|' +
  'name person signature|weight heavy load|supplier vendor contractor|encrypt key secure|drive car van route|' +
  'day week month year|morning evening hour|train teach course|insure policy cover|sick ill health doctor';

const listed = (list: string): string[][] => list.split('|').map((group) => group.split(' '));

const groupsByWord = (groups: string[][]): Map<string, string[][]> => {
  const byWord = new Map<string, string[][]>();
  for (const group of groups) {
    for (const key of new Set(group.map(plain))) byWord.set(key, [...(byWord.get(key) ?? []), group]);
  }
  return byWord;
};

const families = groupsByWord(listed(FAMILIES));
const neighbours = groupsByWord(listed(NEIGHBOURS));

/** Every plain form that stands for this word, with its own */
const formsOf = (word: string): Set<string> =>
  new Set([plain(word), ...(families.get(plain(word)) ?? []).flat().map(plain)]);

/** Keep the order for phrases. A skipped word or a sentence break ends a phrase. */
const tokens = (text: string) => inPieces(text).flatMap((word, i, pieces) => {
  if (!(i % 2) || !canAsk(word)) return [];
  const follows = i > 1 && canAsk(pieces[i - 2]) && /^[\s-]+$/.test(pieces[i - 1]);
  return [{ word, lower: word.toLowerCase(), stem: plain(word), follows }];
});

const queryWords = (asked: string) => tokens(asked).map((token) => ({ ...token, forms: formsOf(token.word) }));

/** Keep the original spellings for the highlighter. Repetition counts only once, at the closest match. */
function matchStrip(text: string, wanted: ReturnType<typeof queryWords>, wholeLine: boolean) {
  const held = tokens(text);
  const matchedWords = new Set<string>();
  const strengths = new Map<string, number>();
  for (const [i, { lower, stem, forms, follows }] of wanted.entries()) {
    let best = 0;
    for (const [j, other] of held.entries()) {
      // From four letters on, the start of a word is enough.
      const strength = lower === other.lower ? 3
        : forms.has(other.stem) ? 2
        : lower.length > 3 && other.lower.startsWith(lower) ? 1 : 0;
      if (!strength) continue;
      matchedWords.add(other.word);
      best = Math.max(best, strength);
      // Count an ordered pair as one more term, never for a prefix or a repeated word.
      if (wholeLine && strength >= 2 && follows && other.follows) {
        const previous = wanted[i - 1];
        if (previous.stem !== stem && previous.forms.has(held[j - 1].stem)) {
          strengths.set(`${previous.stem} ${stem}`, 3);
        }
      }
    }
    if (!best && !wholeLine) return;
    if (best) strengths.set(stem, Math.max(best, strengths.get(stem) ?? 0));
  }
  if (strengths.size) return { matchedWords, strengths, held };
}

/** Whether a strip has every word that was asked for, or one that stands for it. */
export const answers = (strip: string, asked: string): boolean =>
  Boolean(matchStrip(strip, queryWords(asked), false));

/** Whether a strip has any word of a whole line, by the same rule. */
export const answersLine = (strip: string, line: string): boolean =>
  Boolean(matchStrip(strip, queryWords(line), true));

/** Alternatives often change a date, a name or a quantity in otherwise identical wording. */
function sharedWording(a: Set<string>, b: Set<string>): boolean {
  let shared = 0;
  for (const pair of a) if (b.has(pair)) shared++;
  return shared >= 2 && shared * 2 >= Math.max(a.size, b.size);
}

/** A whole line can have many incidental hits. Keep close alternatives beside their strongest match. */
export function searchDrawer<T extends { text: string }>(strips: readonly T[], asked: string, wholeLine: boolean) {
  const wanted = queryWords(asked);
  const counts = new Map<string, number>();
  const matches = strips.flatMap((strip) => {
    const match = matchStrip(strip.text, wanted, wholeLine);
    if (!match) return [];
    for (const term of match.strengths.keys()) counts.set(term, (counts.get(term) ?? 0) + 1);
    return [{ strip, ...match }];
  });
  const ranked = matches
    .map(({ strip, matchedWords, strengths, held }) => {
      let weight = 0;
      for (const [term, strength] of strengths) {
        const count = counts.get(term)!;
        // On long lines a lone rare word shouldn't outweigh several words shared by alternatives.
        weight += wholeLine ? strength * (1 + Math.log((strips.length + 1) / (count + 1))) : strength / count;
      }
      return { result: { ...strip, matchedWords }, weight, terms: strengths.size, held };
    })
    .sort((a, b) => b.weight - a.weight);
  if (!wholeLine || !ranked.length || ranked[0].terms < 2) return ranked.map(({ result }) => result);

  // Narrow the drawer only with a phrase (two words plus their pair) or three distinct words.
  const minimum = ranked[0].terms >= 3 ? ranked[0].weight / 2 : 0;
  const groups: { pairs: Set<string>; results: (T & { matchedWords: Set<string> })[] }[] = [];
  for (const { held, result, weight } of ranked) {
    // Compare only with each group's leader so a chain of looser matches can't fill the drawer.
    const pairs = new Set(held.slice(1).map(({ stem }, i) => `${held[i].stem} ${stem}`));
    const group = groups.find((entry) => sharedWording(entry.pairs, pairs));
    if (group) group.results.push(result);
    else if (weight >= minimum) groups.push({ pairs, results: [result] });
  }
  return groups.flatMap(({ results }) => results);
}

/** Up to three words near one that found nothing. Each of them does find a strip. */
export const nearWords = (strips: readonly string[], asked: string): string[] => {
  const near = wordsOf(asked).flatMap((word) =>
    [...formsOf(word)].flatMap((form) => neighbours.get(form) ?? []).flat()
  );
  return [...new Set(near)].filter((word) => strips.some((strip) => answers(strip, word))).slice(0, 3);
};
