import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { claimAftermath, readAftermath, readInbox, saveReview } from '../../src/engine/aftermath';
import { createBackup, parseBackup, restoreBackup } from '../../src/engine/backup';
import { readCareer } from '../../src/engine/career';
import { loadCaseResults, saveCaseResult, type CaseResult } from '../../src/engine/caseSelector';
import { summariseCase } from '../../src/engine/caseSummary';
import { decodeCaseSolution } from '../../src/engine/codec';

const tally = { heldUp: 0, total: 0 };
const result: CaseResult = {
  score: 61, caught: 0, totalFindings: 1, wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  verdict: 'approve_with_conditions',
};
const cases = CASE_POOL.map(summariseCase);
const reviews = CASE_POOL.filter((c) => decodeCaseSolution(c.encodedSolution).aftermath?.review);

beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    get length() { return data.size; },
    key: (i: number) => [...data.keys()][i],
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    clear: () => data.clear(),
  });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe('Supplier reviews', () => {
  it('offers the two reviews only with the original emails, even when every review is skipped', () => {
    expect(reviews.map((c) => c.title).sort()).toEqual([
      'The Cat Is on the Payroll', 'The Gorilla Has Until Friday',
    ]);
    for (const c of cases) saveCaseResult(c.id, { ...result, verdict: 'approve' });
    expect(readInbox(cases)).toEqual([]);
    const career = readCareer(cases, loadCaseResults());
    for (const c of cases.filter((c) => c.encodedAftermath)) {
      expect(claimAftermath(cases, 'another')).toBe(c.id);
    }
    expect(claimAftermath(cases, 'another')).toBeUndefined();
    expect(readInbox(cases).filter((m) => m.news.review)).toHaveLength(2);
    expect(readCareer(cases, loadCaseResults())).toEqual(career);
  });

  for (const c of reviews) {
    it(`${c.title} follows the first verdict and the actual clauses, even when findings disagree`, () => {
      const summary = summariseCase(c);
      const { aftermath, clauses } = decodeCaseSolution(c.encodedSolution);
      const review = aftermath!.review!;
      const news = (patch: Partial<CaseResult>) => readAftermath(summary, { ...result, ...patch });
      expect(news({ verdict: undefined })).toBeNull();
      expect(news({ verdict: 'reject' })).toMatchObject(aftermath!.reject);
      expect(news({ verdict: 'reject' })?.review).toBeUndefined();
      expect(news({ verdict: 'approve' })?.review?.request).toBe(review.requests.approve);
      const raised = [{ findingId: aftermath!.findingId }];
      expect(news({ raised })).toMatchObject(review.noTerms);
      expect(news({ clauseIds: [] })).toMatchObject(review.noTerms);
      for (const clause of c.clauses!) {
        const covers = clauses!.some((x) => x.clauseId === clause.id && x.findingId === aftermath!.findingId);
        const route = covers ? 'conditionsRaised' : 'conditionsMissed';
        const email = news({ raised: covers ? [] : raised, clauseIds: [clause.id] });
        expect(email).toMatchObject(aftermath![route]);
        expect(email?.review).toMatchObject({ request: review.requests[route], conditions: [clause.text] });
      }
      expect(new Set(Object.values(review.requests)).size).toBe(4);
      expect(review.replies.close).not.toBe(review.replies.more);
      expect(new Set(Object.values(review.evidence).map((e) => e.feedback)).size).toBe(3);
    });
  }

  it('saves a draft, requires proof and advice, and never replaces a filed review', () => {
    const { id } = reviews[0];
    saveCaseResult(id, result);
    expect(saveReview(id, { decision: 'more' })).toBeNull();
    claimAftermath(cases, 'another');
    expect(saveReview(id, { decision: 'more', filed: true })).toBeNull();
    expect(saveReview(id, { citation: 'C', filed: true })).toBeNull();
    const draft = { citation: 'B' } as const;
    const filed = { ...draft, decision: 'close', filed: true } as const;
    const restore = () => {
      const { file, complete } = createBackup();
      expect(complete).toBe(true);
      window.localStorage.clear();
      restoreBackup(parseBackup(file));
      return readInbox(cases)[0].news.review?.progress;
    };
    saveReview(id, draft);
    expect(restore()).toEqual(draft);
    const career = readCareer(cases, loadCaseResults());
    saveReview(id, filed);
    expect(saveReview(id, { decision: 'more' })).toEqual(filed);
    expect(restore()).toEqual(filed);
    expect(loadCaseResults()[id]).toEqual({ ...result, aftermathTold: true, aftermathRead: true, review: filed });
    expect(readCareer(cases, loadCaseResults())).toEqual(career);
  });
});
