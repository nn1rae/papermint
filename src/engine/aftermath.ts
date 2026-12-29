import { readCareer } from './career';
import { loadCaseResults, loadCompletedCaseIds, saveCaseResult, saveCaseResults, type CaseResult } from './caseSelector';
import { decodeCaseSolution } from './codec';
import type { CaseSummary } from './caseSummary';
import { REVIEW_CITATIONS, REVIEW_DECISIONS, type AftermathEnding, type Confidence, type EvidenceQuestion, type FollowUpLetters, type ReviewProgress, type VerdictChoice } from './types';

/** Slots spent on a case before news of an earlier one interrupts it. */
export const AFTERMATH_SLOT = 3;

/** The text is empty until the case file is read. See `withoutReviewText`. */
export interface ClientReview extends Pick<EvidenceQuestion, 'request' | 'claim' | 'evidence' | 'replies'> {
  actions?: EvidenceQuestion['actions'];
  conditions?: string[];
  conditionNote?: string;
  progress?: ReviewProgress;
}

export interface AftermathNews extends AftermathEnding {
  /** Whether the first report raised the problem that caused this. */
  raised?: boolean;
  /** Whether a chosen clause fixed it. Missing when no clauses were chosen from a list. */
  covered?: boolean;
  confidence?: Confidence;
  review?: ClientReview;
  /** A second letter delivered after further play once the review is filed. Body is empty until the case file is read. */
  later?: AftermathEnding;
  /** Without the case file, clause wording is fetched only when the report is unfolded. */
  originalTerms?: Pick<CaseResult, 'clauseIds' | 'conditionNote'>;
}

function followUpFor(later: FollowUpLetters | undefined, result: CaseResult): AftermathEnding | undefined {
  return result.review?.filed && result.review.decision ? later?.[result.review.decision] : undefined;
}

function resolveEmail(
  caseDef: CaseSummary,
  result?: CaseResult
): { news: AftermathNews; dueLater?: AftermathEnding } | null {
  // Results saved before aftermaths existed have no verdict.
  if (!result?.verdict || !caseDef.encodedAftermath) return null;
  const { aftermath, clauses, enquiry } = decodeCaseSolution(caseDef.encodedAftermath);
  const conditional = result.verdict === 'approve_with_conditions';
  const picks = conditional ? result.clauseIds : undefined;
  const originalTerms = conditional && (picks?.length || result.conditionNote)
    ? { clauseIds: picks, conditionNote: result.conditionNote } : undefined;
  const history = (options: EvidenceQuestion['conditions']) => ({
    conditions: options && picks?.flatMap((id) => options.find((c) => c.id === id)?.text ?? []),
    conditionNote: conditional ? result.conditionNote : undefined,
    progress: result.review,
  });
  if (enquiry) {
    const letter = enquiry[result.verdict];
    if (!letter) return null;
    const { question, ...ending } = letter;
    if (!question) return { news: { ...ending, originalTerms } };
    const { later, ...rest } = question;
    return {
      news: {
        ...ending,
        originalTerms: rest.conditions ? undefined : originalTerms,
        review: { ...rest, ...history(rest.conditions) },
      },
      dueLater: followUpFor(later, result),
    };
  }
  if (!aftermath) return null;
  const match = result.raised?.find((r) => r.findingId === aftermath.findingId);
  const covered = picks && Boolean(clauses?.some(
    (c) => c.findingId === aftermath.findingId && picks.includes(c.clauseId)
  ));
  const review = aftermath.review;
  // Earlier emails used the finding as a fallback. A review needs the actual terms.
  const route = result.verdict === 'approve_with_conditions'
    ? review && !picks?.length
      ? 'noTerms'
      : (covered ?? match) ? 'conditionsRaised' : 'conditionsMissed'
    : result.verdict;
  const ending = route === 'noTerms' ? review!.noTerms : aftermath[route];
  const news: AftermathNews = {
    ...ending,
    raised: result.raised && Boolean(match),
    covered,
    confidence: match?.confidence,
    originalTerms: review?.conditions ? undefined : originalTerms,
  };
  // Most rejections end with the letter. There is no supplier to sign off.
  const request = review?.requests[route];
  if (review && request !== undefined) {
    news.review = {
      request,
      claim: review.claim,
      evidence: review.evidence,
      replies: review.replies,
      actions: review.actions,
      ...history(review.conditions),
    };
    return { news, dueLater: followUpFor(review.later, result) };
  }
  return { news };
}

/** Picks the ending for a finished case, or null when there is none to tell. */
export function readAftermath(caseDef: CaseSummary, result?: CaseResult): AftermathNews | null {
  const resolved = resolveEmail(caseDef, result);
  if (!resolved) return null;
  return result?.laterTold && resolved.dueLater
    ? { ...resolved.news, later: resolved.dueLater }
    : resolved.news;
}

/** Read the latest copy so a stale tab cannot replace a filed reply or undo a read receipt. */
export function saveReview(caseDef: CaseSummary, progress: ReviewProgress): ReviewProgress | null {
  const caseId = caseDef.id;
  const results = loadCaseResults();
  const result = results[caseId];
  if (!result?.aftermathTold || !readAftermath(caseDef, result)?.review) return null;
  if (result.review?.filed) return result.review;
  const { citation, decision, filed } = progress;
  if (citation !== undefined && !REVIEW_CITATIONS.includes(citation)) return null;
  if (decision !== undefined && !REVIEW_DECISIONS.includes(decision)) return null;
  if (filed && !(citation && decision)) return null;
  results[caseId] = { ...result, aftermathRead: true, review: progress };
  return saveCaseResults(results) ? progress : null;
}

/**
 * Takes the oldest untold aftermath or due follow-up for delivery during `currentCaseId` and marks
 * it as told, so each one arrives once. Returns the case it is about.
 */
export function claimAftermath(
  cases: readonly CaseSummary[],
  currentCaseId: string
): string | undefined {
  for (const [caseId, result] of Object.entries(loadCaseResults())) {
    if (caseId === currentCaseId) continue;
    const caseDef = cases.find((c) => c.id === caseId);
    const resolved = caseDef && resolveEmail(caseDef, result);
    if (!resolved) continue;
    // A failed write leaves this letter first in line for the next paid action.
    if (!result.aftermathTold) {
      return saveCaseResult(caseId, { ...result, aftermathTold: true }) ? caseId : undefined;
    }
    if (!result.laterTold && resolved.dueLater) {
      return saveCaseResult(caseId, { ...result, laterTold: true }) ? caseId : undefined;
    }
  }
  return undefined;
}

/**
 * Once the main game or every case is finished, no other case has to follow. Then this delivers any
 * stranded letters or due follow-ups in one write.
 */
export function deliverOutstandingMail(cases: readonly CaseSummary[]): boolean {
  const completed = loadCompletedCaseIds();
  const results = loadCaseResults();
  if (!readCareer(cases, results, completed).archiveOpen && !cases.every((c) => completed.includes(c.id))) return false;

  let changed = false;
  for (const c of cases) {
    const result = results[c.id];
    const resolved = result && resolveEmail(c, result);
    if (!resolved) continue;
    if (!result.aftermathTold) {
      result.aftermathTold = true;
      changed = true;
    } else if (!result.laterTold && resolved.dueLater) {
      result.laterTold = true;
      changed = true;
    }
  }
  return changed && saveCaseResults(results);
}

export interface InboxEmail {
  caseDef: CaseSummary;
  verdict: VerdictChoice;
  news: AftermathNews;
  read: boolean;
}

/** Every email that past clients have sent, newest case first. */
export function readInbox(cases: readonly CaseSummary[]): InboxEmail[] {
  return Object.entries(loadCaseResults())
    .flatMap(([caseId, result]) => {
      const caseDef = cases.find((c) => c.id === caseId);
      const news = caseDef && result.aftermathTold && readAftermath(caseDef, result);
      return news && result.verdict
        ? [{
            caseDef,
            verdict: result.verdict,
            news,
            read: Boolean(result.aftermathRead && (!news.later || result.laterRead)),
          }]
        : [];
    })
    .reverse();
}

export function markAftermathRead(caseId: string): void {
  const result = loadCaseResults()[caseId];
  if (!result) return;
  saveCaseResult(caseId, {
    ...result,
    aftermathRead: true,
    ...(result.laterTold && { laterRead: true }),
  });
}
