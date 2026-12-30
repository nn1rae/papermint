import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { NOOR, SELWYN, WILBUR } from '../../src/engine/career';
import { nextPress, pressFor, sealedBy, STAMPS_PER_INKING, strike, SURE_PRESS } from '../../src/engine/inkPad';

describe('The ink pad', () => {
  it('starts too wet, runs dry, and is inked again', () => {
    for (let inking = 0; inking < 3; inking++) {
      const run = Array.from({ length: STAMPS_PER_INKING }, nextPress);
      expect(run[0]).toBe('wet');
      expect(run.slice(-2)).toEqual(['dry', 'dryer']);
      for (const press of run.slice(1, -2)) expect(press).not.toMatch(/wet|dry/);
    }
  });

  it('keeps the shape of a mark, uses every shape, and has a mask for each', () => {
    const names = Array.from({ length: 200 }, (_, i) => `doc-${i} 1`);
    const marks = names.map(pressFor);
    expect(names.map(pressFor)).toEqual(marks);
    expect(new Set(marks).size).toBe(5);
    const css = readFileSync('src/styles/stamps.css', 'utf8');
    for (const press of [...marks, ...['wet', 'dry', ...Object.values(SURE_PRESS)].map((p) => `press--${p}`)]) {
      expect(css).toContain(`.${press}`);
    }
  });

  it('has one hand for the brief and the report of a case, and gives everybody some work', () => {
    const hands = CASE_POOL.map(sealedBy);
    expect(CASE_POOL.map(sealedBy)).toEqual(hands);
    expect(new Set(hands).size).toBe(3);
  });

  it.each([[NOOR, -1, 1], [WILBUR, 7, 21], [SELWYN, 164, 187]])('strikes differently each time, but always in the hand of $name', ({ name }, from, to) => {
    const papers = Array.from({ length: 200 }, (_, i) => `note ${i}`);
    const strikes = papers.map((paper) => strike(name, paper));
    expect(papers.map((paper) => strike(name, paper))).toEqual(strikes);
    const turns = strikes.map(({ turn }) => turn);
    expect([Math.min(...turns), Math.max(...turns)]).toEqual([from, to]);
    expect(new Set(strikes.map(({ press }) => press)).size).toBeGreaterThan(2);
    expect(new Set(strikes.map(({ cross }) => cross % 4)).size).toBe(4);
    const css = readFileSync('src/styles/stamps.css', 'utf8');
    for (const { press } of strikes) expect(css).toContain(`.press--${press}`);
  });
});
