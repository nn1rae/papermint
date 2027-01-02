import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { FOILS, lieOf, LOOKS, stationery, stickerPlace } from '../../src/engine/stationery';

describe('The paper of a file', () => {
  it('stays the same, and differs from the file of that kind before it', () => {
    for (const c of CASE_POOL) {
      const last = new Map<string, string>();
      for (const doc of c.documents) {
        const paper = stationery(c, doc.id);
        expect(stationery(structuredClone(c), doc.id)).toBe(paper);
        for (const part of paper.split(' ').slice(1)) {
          const key = `${doc.kind} ${part.split('--')[0]}`;
          expect(part).not.toBe(last.get(key));
          last.set(key, part);
        }
      }
    }
  });

  it('uses every look and every foil of every kind across the cases, and moves the stickers', () => {
    const papers = CASE_POOL.flatMap((c) => c.documents.map((doc) => stationery(c, doc.id).split(' ')));
    const kinds = new Set(papers.map(([kind]) => kind)).size;
    expect(new Set(papers.map(([kind, look]) => kind + look)).size).toBe(kinds * LOOKS);
    expect(new Set(papers.map(([kind, , foil]) => kind + foil)).size).toBe(kinds * FOILS);
    const places = new Set(CASE_POOL.map((c) => JSON.stringify(stickerPlace(c.id, 'doc-01'))));
    expect(places.size).toBeGreaterThan(CASE_POOL.length * 0.9);
  });

  it('gives each file a turn of its own, and another one once it has been read', () => {
    for (const c of CASE_POOL) {
      for (const { id } of c.documents) {
        const [before, after] = [lieOf(c.id, id, false), lieOf(c.id, id, true)];
        expect(lieOf(c.id, id, false)).toEqual(before);
        const [a, b] = [before, after].map((lie) => parseFloat(Object(lie)['--lies']));
        expect(Math.abs(a)).toBeLessThanOrEqual(0.8);
        expect(Math.abs(b)).toBeLessThanOrEqual(1.3);
        expect(Math.abs(a - b)).toBeGreaterThan(0.65);
        // The player's own marks stay as they were made.
        expect({ ...after, '--lies': 0 }).toEqual({ ...before, '--lies': 0 });
      }
    }
  });

  it('gives an interview the plain paper of our own record', () => {
    expect(stationery(CASE_POOL[0], 'int-anyone')).toBe('kind--interview');
  });
});
