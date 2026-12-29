import { describe, expect, it } from 'vitest';
import { PLAYABLE_CASES } from '../../src/activeCase';
import { souvenirName } from '../../src/components/Souvenirs';
import type { CaseResult } from '../../src/engine/caseSelector';
import {
  noteAbout,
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

    // Managing Partner arrives at 29 finished cases so completing the active pool reaches the top title,
    // and nobody who was a Partner at 24 loses the title.
    const twentyNinth = PLAYABLE_CASES[28];
    expect(readCareerStep(PLAYABLE_CASES, all, twentyNinth.id)?.promotedTo).toBe('Managing Partner');
    const first29 = Object.fromEntries(Object.entries(all).slice(0, 29));
    expect(readCareer(PLAYABLE_CASES, first29)).toMatchObject({
      title: 'Managing Partner',
      salary: expectedAllSalary,
    });
    const first24 = Object.fromEntries(Object.entries(all).slice(0, 24));
    expect(readCareer(PLAYABLE_CASES, first24).title).toBe('Partner');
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
});
