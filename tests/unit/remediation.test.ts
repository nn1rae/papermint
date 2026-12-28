import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { CASE_13 } from '../../case/case13';
import { SHORT_18 } from '../../case/short18';
import { claimAftermath, markAftermathRead, readAftermath, readInbox, saveReview } from '../../src/engine/aftermath';
import { createBackup, parseBackup, restoreBackup } from '../../src/engine/backup';
import { readCareer } from '../../src/engine/career';
import { CASE_RESULTS_STORAGE_KEY, loadCaseResults, saveCaseResult, type CaseResult } from '../../src/engine/caseSelector';
import { summariseCase, withoutReviewText } from '../../src/engine/caseSummary';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { validateCase } from '../../src/engine/validator';
import type { RemediationReview, ReviewProgress } from '../../src/engine/types';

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

describe('Client email routes', () => {
  it('leaves the oldest letter queued when its delivery cannot be saved', () => {
    const [first, second] = reviews;
    for (const c of [first, second]) saveCaseResult(c.id, result);
    const write = vi.spyOn(localStorage, 'setItem').mockImplementationOnce(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    expect(claimAftermath(cases, 'another')).toBeUndefined();
    write.mockRestore();
    expect(readInbox(cases)).toEqual([]);
    expect(claimAftermath(cases, 'another')).toBe(first.id);
    expect(claimAftermath(cases, 'another')).toBe(second.id);
  });

  it('keeps every original ending reachable through the drawer summaries', () => {
    expect(new Set(cases.map((c) => c.id)).size).toBeGreaterThanOrEqual(34);
    expect(cases.filter((c) => c.encodedAftermath).length).toBeGreaterThanOrEqual(33);
    for (const source of CASE_POOL) {
      const summary = cases.find((c) => c.id === source.id)!;
      const { aftermath, clauses, enquiry } = decodeCaseSolution(source.encodedSolution);
      const read = (patch: Partial<CaseResult>) => readAftermath(summary, { ...result, ...patch });
      expect(readAftermath(summary)).toBeNull();
      expect(read({ verdict: undefined })).toBeNull();
      if (enquiry) {
        for (const verdict of ['approve', 'reject', 'approve_with_conditions'] as const) {
          const { subject, body } = enquiry[verdict];
          expect(read({ verdict })).toMatchObject({ subject, body });
        }
        continue;
      }
      if (!aftermath) {
        expect(summary.encodedAftermath).toBeUndefined();
        for (const verdict of ['approve', 'reject', 'approve_with_conditions'] as const) {
          expect(read({ verdict })).toBeNull();
        }
        continue;
      }
      expect(read({ verdict: 'approve' })).toMatchObject(aftermath.approve);
      expect(read({ verdict: 'reject' })).toMatchObject(aftermath.reject);
      const matching = clauses?.find((c) => c.findingId === aftermath.findingId);
      const other = source.clauses?.find((option) => !clauses?.some(
        (c) => c.clauseId === option.id && c.findingId === aftermath.findingId
      ));
      expect(matching).toBeDefined();
      expect(other).toBeDefined();
      expect(read({ clauseIds: [matching!.clauseId], raised: [] })).toMatchObject(aftermath.conditionsRaised);
      expect(read({ clauseIds: [other!.id], raised: [{ findingId: aftermath.findingId }] }))
        .toMatchObject(aftermath.conditionsMissed);
      expect(read({ clauseIds: [] })).toMatchObject(aftermath.review?.noTerms ?? aftermath.conditionsMissed);
    }
  });
});

describe('Supplier reviews', () => {
  for (const verdict of ['approve', 'approve_with_conditions', 'reject'] as const) {
    it(`keeps every skipped review available exactly once after ${verdict}`, () => {
      const expected = CASE_POOL.filter(c => {
        const { aftermath, enquiry } = decodeCaseSolution(c.encodedSolution);
        return enquiry?.[verdict].question || (aftermath?.review && (verdict !== 'reject' || aftermath.review.requests.reject));
      }).map(c => c.id);
      if (verdict !== 'reject') expect(expected).toEqual(expect.arrayContaining([SHORT_18.id, CASE_13.id]));
      for (const c of cases) saveCaseResult(c.id, { ...result, verdict });
      expect(readInbox(cases)).toEqual([]);
      const career = readCareer(cases, loadCaseResults());
      for (const c of cases.filter(c => c.encodedAftermath)) {
        expect(claimAftermath(cases, 'another')).toBe(c.id);
      }
      const available = () => readInbox(cases).filter(m => m.news.review).map(m => m.caseDef.id);
      expect(available()).toEqual([...expected].reverse());
      for (const id of expected) markAftermathRead(id);
      const { file, complete } = createBackup();
      expect(complete).toBe(true);
      window.localStorage.clear();
      restoreBackup(parseBackup(file));
      expect(claimAftermath(cases, 'another')).toBeUndefined();
      expect(available()).toEqual([...expected].reverse());
      for (const { read, news } of readInbox(cases)) {
        if (!news.review) continue;
        expect(read).toBe(true);
        expect(news.review.progress).toBeUndefined();
        expect(Object.keys(news.review.evidence).sort()).toEqual(['A', 'B', 'C']);
      }
      expect(readCareer(cases, loadCaseResults())).toEqual(career);
    });
  }

  for (const pilot of [SHORT_18, CASE_13]) {
    it(`${pilot.title} keeps version 1 letters and citations when evidence moves`, () => {
      const summary = summariseCase(pilot);
      const encoded = decodeCaseSolution(summary.encodedAftermath!);
      const review = encoded.aftermath!.review!;
      const { A, B, C } = review.evidence;
      review.evidence = { C, A, B };
      const upgraded = { ...summary, encodedAftermath: encodeCaseSolution(encoded) };
      const original = {
        ...result, aftermathTold: true, aftermathRead: true,
        clauseIds: [pilot.clauses![0].id], conditionNote: 'Please confirm.',
      };
      const versions: ReviewProgress[] = [
        { citation: 'A' }, { decision: 'more' }, { citation: 'B', decision: 'close' },
        { citation: 'C', decision: 'more', filed: true },
      ];
      for (const progress of [undefined, ...versions]) {
        const saved = progress ? { ...original, review: progress } : original;
        const data = { [CASE_RESULTS_STORAGE_KEY]: JSON.stringify({ [pilot.id]: saved }) };
        restoreBackup(parseBackup(JSON.stringify({ app: 'papermint', version: 1, data })));
        const [mail] = readInbox([upgraded]);
        expect(mail.news).toEqual(readAftermath(summary, saved));
        expect(mail.news.review?.progress).toEqual(progress);
        if (progress?.citation) {
          expect(mail.news.review!.evidence[progress.citation]).toEqual({ A, B, C }[progress.citation]);
        }
        expect(claimAftermath([upgraded], 'another')).toBeUndefined();
        expect(parseBackup(createBackup().file)).toEqual(data);
      }
    });
  }

  it('rejects incompatible evidence keys before publication or restore', () => {
    const solution = decodeCaseSolution(SHORT_18.encodedSolution);
    const review = solution.aftermath!.review!;
    const { A, B, C } = review.evidence;
    Object.assign(review, { evidence: { A, B, D: C } });
    expect(validateCase({ ...SHORT_18, encodedSolution: encodeCaseSolution(solution) }).errors)
      .toContain('AFTERMATH_REVIEW_INVALID');
    const summary = summariseCase(SHORT_18);
    const original = { ...result, aftermathTold: true };
    saveCaseResult(summary.id, original);
    for (const invalid of [{ citation: 'D' }, { decision: 'later' }, { citation: 'A', filed: true }]) {
      const data = { [CASE_RESULTS_STORAGE_KEY]: JSON.stringify({ [summary.id]: { ...original, review: invalid } }) };
      expect(() => parseBackup(JSON.stringify({ app: 'papermint', version: 1, data }))).toThrow();
      expect(saveReview(summary, invalid as ReviewProgress)).toBeNull();
    }
    expect(loadCaseResults()[summary.id]).toEqual(original);
  });

  for (const c of reviews) {
    it(`${c.title} follows the first verdict and the actual clauses, even when findings disagree`, () => {
      const summary = summariseCase(c);
      const { aftermath, clauses } = decodeCaseSolution(c.encodedSolution);
      const review = aftermath!.review!;
      const news = (patch: Partial<CaseResult>) => readAftermath(summary, { ...result, ...patch });
      expect(news({ verdict: undefined })).toBeNull();
      expect(news({ verdict: 'reject' })).toMatchObject(aftermath!.reject);
      expect(news({ verdict: 'reject' })?.review?.request).toBe(review.requests.reject);
      expect(news({ verdict: 'reject' })?.review?.conditions).toBeUndefined();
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
      expect(new Set(Object.values(review.requests)).size).toBe(review.requests.reject ? 5 : 4);
      expect(review.replies.close).not.toBe(review.replies.more);
      expect(new Set(Object.values(review.evidence).map((e) => e.feedback)).size).toBe(3);
    });
  }

  it('validates every request, and the client’s own actions after a rejection', () => {
    const errors = (change: (review: RemediationReview) => void) => {
      const solution = decodeCaseSolution(SHORT_18.encodedSolution);
      change(solution.aftermath!.review!);
      return validateCase({ ...SHORT_18, encodedSolution: encodeCaseSolution(solution) }).errors;
    };
    const actions = { close: 'One', more: 'Two' };
    expect(errors(() => {})).toEqual([]);
    expect(errors(r => { r.requests.reject = 'Question'; r.actions = actions; })).toEqual([]);
    for (const change of [
      (r: RemediationReview) => { r.requests.noTerms = ' '; },
      (r: RemediationReview) => { r.noTerms.body = []; },
      (r: RemediationReview) => { r.requests.reject = 'Question'; },
      (r: RemediationReview) => { r.actions = { ...actions, more: 'One' }; },
    ]) expect(errors(change)).toContain('AFTERMATH_REVIEW_INVALID');
  });

  it('keeps review text out of the drawer without changing a letter, its status or what can be saved', () => {
    for (const source of CASE_POOL) {
      const full = summariseCase(source);
      const light = withoutReviewText(full);
      for (const route of [
        { verdict: 'approve' }, { verdict: 'reject' }, { clauseIds: [] }, { conditionNote: 'Please confirm.' },
        ...source.clauses!.map(({ id }) => ({ clauseIds: [id] })),
      ] as Partial<CaseResult>[]) {
        const saved = { ...result, ...route, aftermathTold: true, review: { citation: 'B' } as const };
        const before = readAftermath(full, saved);
        const after = readAftermath(light, saved);
        expect(after?.subject).toBe(before?.subject);
        expect(after?.body).toEqual(before?.body);
        expect(after?.review?.actions).toEqual(before?.review?.actions);
        expect(after?.review?.progress).toEqual(before?.review?.progress);
        expect(after?.review?.request).toBe(before?.review && '');
        if (!before?.review) continue;
        // The original terms stay reachable even if the case file cannot be loaded.
        expect(after!.originalTerms?.clauseIds?.length ?? 0).toBe(before.review.conditions?.length ?? 0);
        const text = JSON.stringify(decodeCaseSolution(light.encodedAftermath!));
        for (const hidden of [before.review.request, before.review.claim, ...Object.values(before.review.replies)]) {
          expect(text).not.toContain(JSON.stringify(hidden).slice(1, -1));
        }
        saveCaseResult(source.id, saved);
        expect(saveReview(light, { citation: 'C' })).toEqual({ citation: 'C' });
      }
    }
  });

  it('files every decision with every record on every route that asks a question', () => {
    const routes = (c: (typeof CASE_POOL)[number]): Partial<CaseResult>[] => [
      { verdict: 'approve' }, { verdict: 'reject' }, {}, { clauseIds: [] },
      ...(c.clauses ?? []).map(({ id }) => ({ clauseIds: [id] })),
    ];
    for (const source of CASE_POOL) {
      const summary = summariseCase(source);
      const { aftermath, enquiry } = decodeCaseSolution(source.encodedSolution);
      if (!aftermath?.review && !enquiry) continue;
      for (const route of routes(source)) {
        const original = { ...result, ...route, aftermathTold: true };
        const review = readAftermath(summary, original)?.review;
        if (!review) continue;
        for (const citation of ['A', 'B', 'C'] as const) {
          for (const decision of ['close', 'more'] as const) {
            const filed = { citation, decision, filed: true };
            saveCaseResult(source.id, original);
            expect(saveReview(summary, filed)).toEqual(filed);
            expect(readInbox([summary])[0].news.review).toEqual({ ...review, progress: filed });
          }
        }
        expect(new Set(Object.values(review.evidence).map(e => e.feedback)).size).toBe(3);
        expect(review.replies.close).not.toBe(review.replies.more);
      }
    }
  });

  it('saves a draft, requires proof and advice, and never replaces a filed review', () => {
    const summary = summariseCase(SHORT_18);
    const { id } = summary;
    saveCaseResult(id, { ...result, verdict: 'reject', aftermathTold: true });
    expect(saveReview(summary, { decision: 'more' })).toBeNull();
    saveCaseResult(id, result);
    expect(saveReview(summary, { decision: 'more' })).toBeNull();
    claimAftermath(cases, 'another');
    expect(saveReview(summary, { decision: 'more', filed: true })).toBeNull();
    expect(saveReview(summary, { citation: 'C', filed: true })).toBeNull();
    const draft = { citation: 'B' } as const;
    const filed = { ...draft, decision: 'close', filed: true } as const;
    const restore = () => {
      const { file, complete } = createBackup();
      expect(complete).toBe(true);
      window.localStorage.clear();
      restoreBackup(parseBackup(file));
      return readInbox(cases)[0].news.review?.progress;
    };
    saveReview(summary, draft);
    expect(restore()).toEqual(draft);
    const career = readCareer(cases, loadCaseResults());
    saveReview(summary, filed);
    expect(saveReview(summary, { decision: 'more' })).toEqual(filed);
    expect(restore()).toEqual(filed);
    expect(loadCaseResults()[id]).toEqual({ ...result, aftermathTold: true, aftermathRead: true, review: filed });
    expect(readCareer(cases, loadCaseResults())).toEqual(career);
  });
});
