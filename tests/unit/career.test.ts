import { describe, expect, it } from 'vitest';
import { MAIN_GAME_SIZE } from '../../case';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { souvenirName } from '../../src/components/Souvenirs';
import type { CaseResult } from '../../src/engine/caseSelector';
import {
  latestNote,
  noteAbout,
  PRAISE,
  raiseFor,
  readCareer,
  readCareerStep,
} from '../../src/engine/career';

const none = { heldUp: 0, total: 0 };
const result = (score: number, patch: Partial<CaseResult> = {}): CaseResult => ({
  score,
  caught: 1,
  totalFindings: 1,
  wronglyAccused: 0,
  confidence: { hunch: none, likely: none, certain: none },
  ...patch,
});
const full = PLAYABLE_CASES.filter((c) => !c.isShort);
const short = PLAYABLE_CASES.filter((c) => c.isShort);
const main = PLAYABLE_CASES.filter((c) => !c.archived);

describe('Career', () => {
  it('gives every case its own souvenir', () => {
    for (const c of PLAYABLE_CASES) {
      expect(souvenirName(c.id), c.id).toBeTruthy();
    }
    expect(new Set(PLAYABLE_CASES.map((c) => souvenirName(c.id))).size).toBe(PLAYABLE_CASES.length);
  });

  it('pays more for better reports and longer cases, and promotes by cases finished', () => {
    expect(raiseFor(full[0], result(100))).toBeGreaterThan(raiseFor(full[0], result(40)));
    expect(raiseFor(full[0], result(100))).toBeGreaterThan(raiseFor(short[0], result(100)));
    expect(raiseFor(full[0], result(80, { strings: 2 }))).toBe(raiseFor(full[0], result(80)) + 100);
    expect(readCareer(PLAYABLE_CASES, {})).toMatchObject({
      title: 'Trainee Analyst',
      salary: 26_000,
      next: { title: 'Junior Analyst', casesLeft: 2 },
    });

    const results = { [full[1].id]: result(100), 'no-longer-exists': result(100), [short[0].id]: result(0) };
    expect(readCareerStep(PLAYABLE_CASES, results, full[1].id)).toMatchObject({ raise: 1_500, promotedTo: undefined });
    // The second case earns nothing by itself, but it brings the promotion.
    expect(readCareerStep(PLAYABLE_CASES, results, short[0].id)).toMatchObject({
      raise: 2_000,
      promotedTo: 'Junior Analyst',
    });
    expect(readCareerStep(PLAYABLE_CASES, results, full[0].id)).toBeNull();

    const all = Object.fromEntries(PLAYABLE_CASES.map((c) => [c.id, result(100)]));
    const expectedAllSalary =
      26_000 + 2_000 + 2_500 + 3_000 + 4_000 + 5_000 + 6_500 + 8_000 +
      full.length * 1_500 + short.length * 500;
    expect(readCareer(PLAYABLE_CASES, all)).toMatchObject({
      title: 'Managing Partner',
      salary: expectedAllSalary,
      next: undefined,
    });

    expect(readCareerStep(PLAYABLE_CASES, all, main.at(-1)!.id)?.promotedTo).toBe('Managing Partner');
  });

  it('matches a colleague’s note to the report, and uses every note of a kind before one comes back', () => {
    const text = (...finished: CaseResult[]) => noteAbout(finished).text;
    const [good, fair, accused] = [result(95), result(50), result(95, { wronglyAccused: 1 })];
    expect(text(good)).not.toBe(text(accused));
    expect(text(fair)).not.toBe(text(result(9, { caught: 0 })));
    expect(text(good, good)).not.toBe(text(good));
    // Another kind of result in between does not bring the same note back.
    expect(text(good, fair, good)).not.toBe(text(good));
  });

  describe('praise', () => {
    const wins = (n: number, score = 95) => Array.from({ length: n }, () => result(score));

    it('has a line for every case of the main game, in both kinds', () => {
      const size = MAIN_GAME_SIZE.short + MAIN_GAME_SIZE.full;
      for (const score of [95, 80]) {
        const heard = wins(size, score).map((_, i, all) => noteAbout(all.slice(0, i + 1)).text);
        expect(new Set(heard).size).toBe(size);
      }
    });

    it('is down to three short forms after the story', () => {
      const heard = [13, 14, 15, 16].map((n) => noteAbout(wins(n)).text);
      expect(heard).toEqual(['Stet.', 'No bet.', 'Filed.', 'Stet.']);
    });

    it('never says a line of praise twice in the main game, on the debrief or on the case list', () => {
      const praise = new Set(Object.values(PRAISE).flatMap(({ story }) => story.flatMap((n) => [n.text, n.ifClean, n.ifMissed])));
      // A fixed little generator, so that a failure can be run again.
      let seed = 7;
      const roll = (n: number) => (seed = (seed * 16807) % 2147483647) % n;
      for (let career = 0; career < 150; career++) {
        const results: Record<string, CaseResult> = {};
        const heard: string[] = [];
        for (const c of main) {
          const judgements = Array.from({ length: 4 }, () => ({
            csf: 'PR' as const,
            rated: { likelihood: 0, impact: roll(2) ? -1 : 0, csf: roll(3) ? ('PR' as const) : ('DE' as const) },
          }));
          results[c.id] = result([95, 95, 80, 80, 50][roll(5)], { judgements });
          const said = new Set([readCareerStep(PLAYABLE_CASES, results, c.id)!.note.text, latestNote(PLAYABLE_CASES, results)!.text]);
          heard.push(...[...said].filter((text) => praise.has(text)));
        }
        expect(heard.filter((text, i) => heard.indexOf(text) !== i)).toEqual([]);
      }
    });

    it('lets Wilbur tell the truth about his bet', () => {
      const bet = (extra: Partial<CaseResult>) => noteAbout([result(95), result(95, extra)]).text;
      expect(bet({ totalFindings: 0, caught: 0, raised: [] })).toContain('nothing to find');
      expect(bet({ totalFindings: 9, caught: 8, raised: undefined })).toContain('and I won');
    });
  });
});
