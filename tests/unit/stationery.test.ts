import { describe, expect, it } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { LOOKS, stationery, stickerPlace } from '../../src/engine/stationery';

describe('The paper of a file', () => {
  it('stays the same, and differs from the file of that kind before it', () => {
    for (const c of CASE_POOL) {
      const last = new Map<string, string>();
      for (const doc of c.documents) {
        const paper = stationery(c, doc.id);
        expect(stationery(structuredClone(c), doc.id)).toBe(paper);
        expect(paper).not.toBe(last.get(doc.kind));
        last.set(doc.kind, paper);
      }
    }
  });

  it('uses every look of every kind across the cases, and moves the stickers', () => {
    const papers = new Set(CASE_POOL.flatMap((c) => c.documents.map((doc) => stationery(c, doc.id))));
    expect(papers.size).toBe(new Set(CASE_POOL.flatMap((c) => c.documents.map((doc) => doc.kind))).size * LOOKS);
    const places = new Set(CASE_POOL.map((c) => JSON.stringify(stickerPlace(c.id, 'doc-01'))));
    expect(places.size).toBeGreaterThan(CASE_POOL.length * 0.9);
  });

  it('gives an interview the plain paper of our own record', () => {
    expect(stationery(CASE_POOL[0], 'int-anyone')).toBe('kind--interview');
  });
});
