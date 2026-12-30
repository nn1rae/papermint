import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { CASE_04 } from '../../case/case04';
import { CASE_12 } from '../../case/case12';
import { CASE_13 } from '../../case/case13';
import { REAL_CASE } from '../../case/realCase';
import { SHORT_01 } from '../../case/short01';
import { SHORT_15 } from '../../case/short15';
import { SHORT_06 } from '../../case/short06';
import { SHORT_18 } from '../../case/short18';
import { DEMO_CASE } from '../../src/demoCase/demoCase';
import { claimAftermath, deliverOutstandingMail, markAftermathRead, readAftermath, readInbox, saveReview } from '../../src/engine/aftermath';
import { createBackup, parseBackup, restoreBackup } from '../../src/engine/backup';
import { readCareer, readCareerStep } from '../../src/engine/career';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY, loadCaseResults, loadCompletedCaseIds, markCaseCompleted, pickNextCase, recordFirstResult, saveCaseResult, type CaseResult } from '../../src/engine/caseSelector';
import { summariseCase, withoutReviewText } from '../../src/engine/caseSummary';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import { validateCase } from '../../src/engine/validator';
import type { PlayerSubmission, RemediationReview, ReviewProgress, VerdictChoice } from '../../src/engine/types';

const tally = { heldUp: 0, total: 0 };
const result: CaseResult = {
  score: 61, caught: 0, totalFindings: 1, wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  verdict: 'approve_with_conditions',
};
const cases = CASE_POOL.map(summariseCase);
const followUpCases = [CASE_13, SHORT_18, CASE_04, CASE_12, SHORT_06, REAL_CASE, SHORT_01, SHORT_15];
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
    expect(new Set(cases.map((c) => c.id)).size).toBe(CASE_POOL.length);
    expect(cases.length).toBeGreaterThanOrEqual(29);
    expect(cases.filter((c) => c.encodedAftermath).length).toBe(CASE_POOL.length);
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
        expect(parseBackup(createBackup().file)).toEqual(data);
        // A filed v1 review on a pilot with a follow-on delivers its later letter once, then stops.
        expect(claimAftermath([upgraded], 'another')).toBe(progress?.filed ? pilot.id : undefined);
        expect(claimAftermath([upgraded], 'another')).toBeUndefined();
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

describe('Follow-on client threads', () => {

  it('covers at least five original cases across both lengths with unique follow-on subjects', () => {
    const withLater = CASE_POOL.filter((c) => {
      const { aftermath, enquiry } = decodeCaseSolution(c.encodedSolution);
      return Boolean(
        aftermath?.review?.later ||
        (enquiry && Object.values(enquiry).some((letter) => letter.question?.later))
      );
    });
    expect(withLater.map((c) => c.id).sort()).toEqual(followUpCases.map((c) => c.id).sort());
    expect(withLater.length).toBeGreaterThanOrEqual(5);
    expect(withLater.filter((c) => c.isShort).length).toBeGreaterThanOrEqual(2);
    expect(withLater.filter((c) => !c.isShort).length).toBeGreaterThanOrEqual(3);
    const subjects = withLater.flatMap((c) => {
      const { aftermath, enquiry } = decodeCaseSolution(c.encodedSolution);
      if (aftermath?.review?.later) return [aftermath.review.later.close.subject, aftermath.review.later.more.subject];
      return [...new Set(
        Object.values(enquiry ?? {}).flatMap((l) => l.question?.later ? [l.question.later.close.subject, l.question.later.more.subject] : [])
      )];
    });
    expect(new Set(subjects).size).toBe(subjects.length);
  });

  it('validates follow-on letters on both reviews and enquiries', () => {
    const checkReview = (change: (review: RemediationReview) => void) => {
      const solution = decodeCaseSolution(SHORT_18.encodedSolution);
      change(solution.aftermath!.review!);
      return validateCase({ ...SHORT_18, encodedSolution: encodeCaseSolution(solution) }).errors;
    };
    expect(checkReview(() => {})).toEqual([]);
    for (const change of [
      (r: RemediationReview) => { r.later!.close.subject = ' '; },
      (r: RemediationReview) => { r.later!.more.body = []; },
      (r: RemediationReview) => { r.later!.more = { ...r.later!.close }; },
    ]) expect(checkReview(change)).toContain('AFTERMATH_REVIEW_INVALID');

    const demoSol = decodeCaseSolution(DEMO_CASE.encodedSolution);
    const rec = (id: string) => ({ source: id, text: id, feedback: id });
    const enquiryCase = {
      ...DEMO_CASE,
      encodedSolution: encodeCaseSolution({
        ...demoSol,
        aftermath: undefined,
        enquiry: {
          approve: {
            subject: 'Approved',
            body: ['Paragraph'],
            question: {
              request: 'Check',
              claim: 'Claim',
              evidence: { A: rec('A'), B: rec('B'), C: rec('C') },
              actions: { close: 'Close', more: 'More' },
              replies: { close: 'Closed', more: 'Asked' },
              later: {
                close: { subject: 'Later close', body: [' '] },
                more: { subject: 'Later more', body: ['More body'] },
              },
            },
          },
          approve_with_conditions: { subject: 'Cond', body: ['Body'] },
          reject: { subject: 'Rej', body: ['Body'] },
        },
      }),
    };
    expect(validateCase(enquiryCase).errors).toContain('CLIENT_ENQUIRY_INVALID');
  });

  it('keeps follow-on body text out of the drawer summary while keeping subjects for inbox and bar', () => {
    for (const source of followUpCases) {
      const full = summariseCase(source);
      const light = withoutReviewText(full);
      const raw = JSON.stringify(decodeCaseSolution(light.encodedAftermath!));
      for (const decision of ['close', 'more'] as const) {
        const saved: CaseResult = {
          ...result, verdict: 'approve', aftermathTold: true, aftermathRead: true,
          review: { citation: 'B', decision, filed: true }, laterTold: true,
        };
        const before = readAftermath(full, saved)!;
        const after = readAftermath(light, saved)!;
        expect(before.later).toBeDefined();
        expect(after.later).toEqual({ subject: before.later!.subject, body: [] });
        for (const p of before.later!.body) {
          expect(raw).not.toContain(JSON.stringify(p).slice(1, -1));
        }
      }
    }
  });

  for (const source of followUpCases) {
    it(`${source.title} delivers distinct follow-on letters once per decision without affecting career`, () => {
      const summary = summariseCase(source);
      const light = withoutReviewText(summary);
      const { aftermath, enquiry } = decodeCaseSolution(source.encodedSolution);
      const verdicts = enquiry || aftermath?.review?.requests.reject
        ? (['approve', 'approve_with_conditions', 'reject'] as const)
        : (['approve', 'approve_with_conditions'] as const);
      for (const verdict of verdicts) {
        const seen: Record<'close' | 'more', { subject: string; body: string[] }> = {} as never;
        for (const decision of ['close', 'more'] as const) {
          window.localStorage.clear();
          saveCaseResult(source.id, { ...result, verdict, aftermathTold: true, aftermathRead: true });
          const career = readCareer(cases, loadCaseResults());
          // Unfiled review never triggers a follow-on.
          expect(claimAftermath([light], 'another')).toBeUndefined();
          expect(readAftermath(summary, loadCaseResults()[source.id])?.later).toBeUndefined();
          expect(saveReview(light, { citation: 'A', decision, filed: true })).toEqual({ citation: 'A', decision, filed: true });
          // Replaying the same case cannot deliver its own follow-on.
          expect(claimAftermath([light], source.id)).toBeUndefined();
          // Failed write leaves the follow-on queued.
          const write = vi.spyOn(localStorage, 'setItem').mockImplementationOnce(() => {
            throw new DOMException('full', 'QuotaExceededError');
          });
          expect(claimAftermath([light], 'another')).toBeUndefined();
          write.mockRestore();
          // Delivered exactly once during another case.
          expect(claimAftermath([light], 'another')).toBe(source.id);
          expect(claimAftermath([light], 'another')).toBeUndefined();
          const unread = readInbox([summary])[0];
          expect(unread.read).toBe(false);
          expect(unread.news.later).toBeDefined();
          seen[decision] = unread.news.later!;
          markAftermathRead(source.id);
          expect(readInbox([summary])[0].read).toBe(true);
          // Survives backup and restore without redelivering.
          const { file, complete } = createBackup();
          expect(complete).toBe(true);
          window.localStorage.clear();
          restoreBackup(parseBackup(file));
          expect(claimAftermath([light], 'another')).toBeUndefined();
          expect(readInbox([summary])[0].read).toBe(true);
          expect(readInbox([summary])[0].news.later).toEqual(seen[decision]);
          expect(readCareer(cases, loadCaseResults())).toEqual(career);
        }
        expect(seen.close.subject).not.toBe(seen.more.subject);
        expect(seen.close.body).not.toEqual(seen.more.body);
      }
      if (aftermath && !aftermath.review?.requests.reject) {
        window.localStorage.clear();
        saveCaseResult(source.id, { ...result, verdict: 'reject', aftermathTold: true, aftermathRead: true });
        expect(claimAftermath([light], 'another')).toBeUndefined();
      }
    });
  }

  it('delivers due follow-ons at the end of a career exactly once and never early', () => {
    const summary = summariseCase(SHORT_18);
    const pool = cases.map(withoutReviewText);
    saveCaseResult(summary.id, {
      ...result, verdict: 'approve', aftermathTold: true, aftermathRead: true,
      review: { citation: 'B', decision: 'close', filed: true },
    });
    // Mid-career: does not deliver early.
    window.localStorage.setItem(COMPLETED_CASES_STORAGE_KEY, JSON.stringify([summary.id]));
    expect(deliverOutstandingMail(pool)).toBe(false);
    expect(readInbox([summary])[0].news.later).toBeUndefined();
    // End of career: delivers once as unread, then stops.
    window.localStorage.setItem(COMPLETED_CASES_STORAGE_KEY, JSON.stringify(pool.map(c => c.id)));
    expect(deliverOutstandingMail(pool)).toBe(true);
    expect(deliverOutstandingMail(pool)).toBe(false);
    expect(readInbox([summary])[0].read).toBe(false);
    expect(readInbox([summary])[0].news.later?.subject).toBe('Wickersedge: the snow in December');
  });
});

describe('Whole-career audit and equivalence', () => {
  it('requires every case in the full registry to pass validation with a unique, reachable interactive review', () => {
    expect(CASE_POOL.length).toBeGreaterThanOrEqual(29);
    expect(CASE_POOL.filter((c) => c.isShort).length).toBeGreaterThanOrEqual(16);
    expect(CASE_POOL.filter((c) => !c.isShort).length).toBeGreaterThanOrEqual(13);

    const seenSubjects = new Map<string, string>();
    const seenClaims = new Map<string, string>();
    const seenRequests = new Map<string, string>();
    const seenSources = new Map<string, string>();
    const assertUniqueAcrossCases = (map: Map<string, string>, value: string, caseId: string, label: string) => {
      const key = value.trim().toLowerCase();
      const prior = map.get(key);
      if (prior && prior !== caseId) {
        throw new Error(`Duplicate ${label} between ${prior} and ${caseId}: ${value}`);
      }
      map.set(key, caseId);
    };

    for (const source of CASE_POOL) {
      const check = validateCase(source);
      expect(check.valid, `${source.id}: ${check.errors.join(', ')}`).toBe(true);
      const summary = summariseCase(source);
      expect(summary.encodedAftermath, `${source.id} missing encodedAftermath`).toBeDefined();

      const { aftermath, enquiry } = decodeCaseSolution(source.encodedSolution);
      expect(Boolean(aftermath?.review || enquiry), `${source.id} missing interactive review`).toBe(true);

      // Every verdict must produce a letter, and at least one verdict must reach an interactive review.
      let reachableReviews = 0;
      for (const verdict of ['approve', 'approve_with_conditions', 'reject'] as const) {
        const news = readAftermath(summary, { ...result, verdict, clauseIds: [] });
        expect(news, `${source.id} missing letter on ${verdict}`).not.toBeNull();
        expect(news!.subject.trim().length).toBeGreaterThan(0);
        expect(news!.body.length).toBeGreaterThan(0);
        if (news!.review) reachableReviews++;
      }
      expect(reachableReviews, `${source.id} has no reachable interactive review`).toBeGreaterThanOrEqual(1);

      if (aftermath?.review) {
        const r = aftermath.review;
        for (const ending of [aftermath.approve, aftermath.conditionsRaised, aftermath.conditionsMissed, aftermath.reject, r.noTerms]) {
          assertUniqueAcrossCases(seenSubjects, ending.subject, source.id, 'subject');
        }
        assertUniqueAcrossCases(seenClaims, r.claim, source.id, 'claim');
        for (const req of Object.values(r.requests)) {
          if (req) assertUniqueAcrossCases(seenRequests, req, source.id, 'request');
        }
        for (const ev of Object.values(r.evidence)) {
          assertUniqueAcrossCases(seenSources, ev.source, source.id, 'evidence source');
        }
        if (r.later) {
          assertUniqueAcrossCases(seenSubjects, r.later.close.subject, source.id, 'follow-on subject');
          assertUniqueAcrossCases(seenSubjects, r.later.more.subject, source.id, 'follow-on subject');
        }
      } else if (enquiry) {
        for (const letter of Object.values(enquiry)) {
          assertUniqueAcrossCases(seenSubjects, letter.subject, source.id, 'subject');
          if (!letter.question) continue;
          assertUniqueAcrossCases(seenClaims, letter.question.claim, source.id, 'claim');
          assertUniqueAcrossCases(seenRequests, letter.question.request, source.id, 'request');
          for (const ev of Object.values(letter.question.evidence)) {
            assertUniqueAcrossCases(seenSources, ev.source, source.id, 'evidence source');
          }
          if (letter.question.later) {
            assertUniqueAcrossCases(seenSubjects, letter.question.later.close.subject, source.id, 'follow-on subject');
            assertUniqueAcrossCases(seenSubjects, letter.question.later.more.subject, source.id, 'follow-on subject');
          }
        }
      }
    }
  });

  it('lets clients write as themselves, and never about themselves by name', () => {
    for (const { id, managerName, encodedSolution } of CASE_POOL) {
      const { aftermath, enquiry } = decodeCaseSolution(encodedSolution);
      const questions = aftermath?.review ? [aftermath.review] : Object.values(enquiry ?? {}).flatMap((l) => l.question ?? []);
      const [firstName] = managerName.split(' ');
      for (const { replies, evidence, later } of questions) {
        const own = [
          ...Object.values(replies),
          ...Object.values(evidence).map((e) => e.feedback),
          ...Object.values(later ?? {}).flatMap((l) => l.body),
        ].map((text) => text.replace(/“[^”]*”/g, ''));
        for (const text of own) expect(text.split(/[^\p{L}]+/u), `${id}: ${text}`).not.toContain(firstName);
      }
    }
  });

  it('produces identical scores, career, tools, souvenirs and availability between a skip-all career and a mixed career with no orphaned threads', () => {
    const pool = cases.map(withoutReviewText);
    const submissions = CASE_POOL.map((source, idx): PlayerSubmission => {
      const verdicts: VerdictChoice[] = ['approve', 'approve_with_conditions', 'reject'];
      const verdict = verdicts[idx % verdicts.length];
      const clauseIds = verdict === 'approve_with_conditions'
        ? idx % 6 === 1 ? [] : source.clauses?.slice(0, 1).map((c) => c.id) ?? []
        : [];
      return {
        verdict,
        clauseIds,
        conditions: verdict === 'approve_with_conditions' && idx % 4 === 1 ? 'Confirm before Friday.' : '',
        rationale: 'Filed during career audit.',
        submittedAtSlot: 1,
        scoringVersion: 2,
      };
    });

    const runCareer = (mode: 'skip-all' | 'mixed') => {
      window.localStorage.clear();
      const followOnIds = new Set(followUpCases.map((c) => c.id));
      const steps: ReturnType<typeof readCareerStep>[] = [];

      for (const [i, source] of CASE_POOL.entries()) {
        // Simulate mid-case mail delivery before filing a subsequent case.
        if (i > 0) claimAftermath(pool, source.id);

        const solution = decodeCaseSolution(source.encodedSolution);
        const submission = submissions[i];
        const evaluation = evaluateCaseSubmission(source, solution, [], submission);
        expect(recordFirstResult(source.id, evaluation, submission, i % 3, pool)).toBe(true);
        markCaseCompleted(source.id);
        steps.push(readCareerStep(pool, loadCaseResults(), source.id));

        if (mode === 'mixed') {
          const inbox = readInbox(cases);
          for (const [j, mail] of inbox.entries()) {
            if (!mail.news.review || mail.news.review.progress?.filed) continue;
            const summary = pool.find((c) => c.id === mail.caseDef.id)!;
            if (followOnIds.has(mail.caseDef.id)) {
              // File half as 'close' and half as 'more', leaving the last follow-on until end of career.
              if (i < CASE_POOL.length - 1 || mail.caseDef.id !== SHORT_06.id) {
                const decision = j % 2 === 0 ? 'close' : 'more';
                expect(saveReview(summary, { citation: 'B', decision, filed: true })).toEqual({
                  citation: 'B', decision, filed: true,
                });
              }
            } else if (j % 4 === 0) {
              // Leave unopened
            } else if (j % 4 === 1) {
              // Open without starting review
              markAftermathRead(mail.caseDef.id);
            } else if (j % 4 === 2) {
              // Leave unfinished draft
              expect(saveReview(summary, { citation: 'A' })).toEqual({ citation: 'A' });
            } else {
              // File a completed review
              expect(saveReview(summary, { citation: 'C', decision: 'more', filed: true })).toEqual({
                citation: 'C', decision: 'more', filed: true,
              });
            }
          }
        }
      }

      // End of career: deliver any remaining initial letters or due follow-ons.
      deliverOutstandingMail(pool);

      if (mode === 'mixed') {
        // File any remaining follow-on after the last case and ensure end-of-career delivery picks it up.
        const remainingFollowOn = readInbox(cases).filter(
          (m) => followOnIds.has(m.caseDef.id) && m.news.review && !m.news.review.progress?.filed
        );
        for (const mail of remainingFollowOn) {
          const summary = pool.find((c) => c.id === mail.caseDef.id)!;
          expect(saveReview(summary, { citation: 'B', decision: 'close', filed: true })).toEqual({
            citation: 'B', decision: 'close', filed: true,
          });
        }
        deliverOutstandingMail(pool);
      }

      // Confirm zero orphaned threads: neither claimAftermath nor deliverOutstandingMail has anything left.
      expect(deliverOutstandingMail(pool)).toBe(false);
      expect(claimAftermath(pool, 'none')).toBeUndefined();

      const results = loadCaseResults();
      const completed = loadCompletedCaseIds();
      const inbox = readInbox(cases);
      expect(completed).toHaveLength(CASE_POOL.length);
      expect(inbox).toHaveLength(CASE_POOL.length);
      for (const mail of inbox) {
        const saved = results[mail.caseDef.id];
        expect(saved.aftermathTold).toBe(true);
        const fullSolution = decodeCaseSolution(CASE_POOL.find((c) => c.id === mail.caseDef.id)!.encodedSolution);
        const hasLater = Boolean(
          mail.news.review?.progress?.filed && (
            fullSolution.aftermath?.review?.later ||
            fullSolution.enquiry?.[mail.verdict]?.question?.later
          )
        );
        expect(Boolean(mail.news.later)).toBe(hasLater);
        expect(Boolean(saved.laterTold)).toBe(hasLater);
      }

      const normalizedScores = Object.fromEntries(
        Object.entries(results).map(([id, r]) => [id, {
          score: r.score,
          caught: r.caught,
          totalFindings: r.totalFindings,
          wronglyAccused: r.wronglyAccused,
          confidence: r.confidence,
          judgements: r.judgements,
          strings: r.strings,
        }])
      );
      return {
        career: readCareer(pool, results),
        steps,
        completed,
        nextCase: pickNextCase(pool, pool[pool.length - 1], completed, 80),
        normalizedScores,
        inbox,
      };
    };

    const skipAll = runCareer('skip-all');
    const mixed = runCareer('mixed');

    expect(mixed.normalizedScores).toEqual(skipAll.normalizedScores);
    expect(mixed.career).toEqual(skipAll.career);
    expect(mixed.career.title).toBe('Managing Partner');
    expect(mixed.career.solved).toBe(CASE_POOL.length);
    expect(mixed.career.tools).toEqual(['search', 'compare', 'timeline']);
    expect(mixed.career.next).toBeUndefined();
    expect(mixed.steps).toEqual(skipAll.steps);
    expect(mixed.completed).toEqual(skipAll.completed);
    expect(mixed.nextCase).toBeNull();
    expect(skipAll.nextCase).toBeNull();

    // Mixed career actually contains drafts, answered letters, unread mail and follow-ons.
    expect(mixed.inbox.some((m) => !m.read)).toBe(true);
    expect(mixed.inbox.some((m) => m.news.review?.progress && !m.news.review.progress.filed)).toBe(true);
    expect(mixed.inbox.some((m) => m.news.review?.progress?.filed)).toBe(true);
    expect(mixed.inbox.filter((m) => m.news.later).length).toBeGreaterThanOrEqual(4);
    expect(skipAll.inbox.every((m) => !m.news.review?.progress && !m.news.later)).toBe(true);
  });

  it('restores a pre-review save, a pilot-era save, and a current mixed backup cleanly', () => {
    const pool = cases.map(withoutReviewText);
    const makeBackup = (results: Record<string, CaseResult>, completed: string[]) => JSON.stringify({
      app: 'papermint',
      version: 1,
      data: {
        [CASE_RESULTS_STORAGE_KEY]: JSON.stringify(results),
        [COMPLETED_CASES_STORAGE_KEY]: JSON.stringify(completed),
      },
    });

    // 1. Pre-review save: legacy results with no review/later fields, plus one ultra-old entry without verdict.
    const preReviewResults: Record<string, CaseResult> = {
      [CASE_04.id]: {
        score: 75, caught: 2, totalFindings: 3, wronglyAccused: 0,
        confidence: { hunch: tally, likely: tally, certain: tally },
      },
      [SHORT_18.id]: {
        score: 82, caught: 1, totalFindings: 1, wronglyAccused: 0,
        confidence: { hunch: tally, likely: tally, certain: tally },
        verdict: 'approve', aftermathTold: true, aftermathRead: true,
      },
      [CASE_12.id]: {
        score: 68, caught: 2, totalFindings: 3, wronglyAccused: 0,
        confidence: { hunch: tally, likely: tally, certain: tally },
        verdict: 'approve_with_conditions', clauseIds: [CASE_12.clauses![0].id],
        aftermathTold: true, aftermathRead: false,
      },
      [SHORT_06.id]: {
        score: 90, caught: 1, totalFindings: 1, wronglyAccused: 0,
        confidence: { hunch: tally, likely: tally, certain: tally },
        verdict: 'approve',
      },
    };
    window.localStorage.clear();
    restoreBackup(parseBackup(makeBackup(preReviewResults, Object.keys(preReviewResults))));
    const preInbox = readInbox(cases);
    expect(preInbox.map((m) => m.caseDef.id)).toEqual([CASE_12.id, SHORT_18.id]);
    expect(preInbox.find((m) => m.caseDef.id === SHORT_18.id)?.read).toBe(true);
    expect(preInbox.find((m) => m.caseDef.id === SHORT_18.id)?.news.review?.progress).toBeUndefined();
    expect(preInbox.find((m) => m.caseDef.id === CASE_12.id)?.read).toBe(false);
    // Untold legacy entry still delivers once during another case.
    expect(claimAftermath(pool, 'another')).toBe(SHORT_06.id);
    expect(claimAftermath(pool, 'another')).toBeUndefined();

    // 2. Pilot-era save: SHORT_18 filed, CASE_13 draft, other cases pre-review without review/later fields.
    const pilotResults: Record<string, CaseResult> = {
      [SHORT_18.id]: {
        ...result, verdict: 'approve', aftermathTold: true, aftermathRead: true,
        review: { citation: 'B', decision: 'close', filed: true },
      },
      [CASE_13.id]: {
        ...result, verdict: 'approve', aftermathTold: true, aftermathRead: true,
        review: { citation: 'A' },
      },
      [SHORT_06.id]: {
        ...result, verdict: 'approve', aftermathTold: true, aftermathRead: true,
      },
    };
    window.localStorage.clear();
    restoreBackup(parseBackup(makeBackup(pilotResults, Object.keys(pilotResults))));
    const pilotInbox = readInbox(cases);
    expect(pilotInbox.find((m) => m.caseDef.id === SHORT_18.id)?.news.review?.progress).toEqual({
      citation: 'B', decision: 'close', filed: true,
    });
    expect(pilotInbox.find((m) => m.caseDef.id === CASE_13.id)?.news.review?.progress).toEqual({ citation: 'A' });
    expect(pilotInbox.find((m) => m.caseDef.id === SHORT_06.id)?.news.review).toBeDefined();
    // Newly-added follow-on for filed pilot SHORT_18 delivers once, and draft CASE_13 does not.
    expect(claimAftermath(pool, 'another')).toBe(SHORT_18.id);
    expect(claimAftermath(pool, 'another')).toBeUndefined();
    expect(readInbox(cases).find((m) => m.caseDef.id === SHORT_18.id)?.news.later?.subject)
      .toBe('Wickersedge: the snow in December');

    // 3. Current mixed-career backup round-trip across all 34 cases.
    const currentResults: Record<string, CaseResult> = Object.fromEntries(CASE_POOL.map((c, idx) => [
      c.id,
      {
        ...result,
        verdict: 'approve',
        aftermathTold: true,
        aftermathRead: idx % 3 !== 0,
        ...(c.id === SHORT_18.id && {
          aftermathRead: true,
          review: { citation: 'B', decision: 'close', filed: true },
          laterTold: true,
          laterRead: true,
        }),
        ...(c.id === CASE_13.id && {
          review: { citation: 'A', decision: 'more', filed: true },
          laterTold: true,
          laterRead: false,
        }),
        ...(c.id === CASE_04.id && { review: { citation: 'C' } }),
      },
    ]));
    window.localStorage.clear();
    restoreBackup(parseBackup(makeBackup(currentResults, CASE_POOL.map((c) => c.id))));
    const expectedCareer = readCareer(pool, loadCaseResults());
    const { file, complete } = createBackup();
    expect(complete).toBe(true);
    window.localStorage.clear();
    restoreBackup(parseBackup(file));
    expect(readCareer(pool, loadCaseResults())).toEqual(expectedCareer);
    const restoredInbox = readInbox(cases);
    expect(restoredInbox).toHaveLength(CASE_POOL.length);
    expect(restoredInbox.find((m) => m.caseDef.id === SHORT_18.id)?.read).toBe(true);
    expect(restoredInbox.find((m) => m.caseDef.id === SHORT_18.id)?.news.later).toBeDefined();
    expect(restoredInbox.find((m) => m.caseDef.id === CASE_13.id)?.read).toBe(false);
    expect(restoredInbox.find((m) => m.caseDef.id === CASE_13.id)?.news.later).toBeDefined();
    expect(restoredInbox.find((m) => m.caseDef.id === CASE_04.id)?.news.review?.progress).toEqual({ citation: 'C' });
    expect(deliverOutstandingMail(pool)).toBe(false);
    expect(claimAftermath(pool, 'another')).toBeUndefined();
  });
});
