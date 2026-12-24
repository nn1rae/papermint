import { loadCaseResults, saveCaseResult, type CaseResult } from './caseSelector';
import { decodeCaseSolution } from './codec';
import type { CaseSummary } from './caseSummary';
import type { AftermathEnding, Confidence, VerdictChoice } from './types';

/** Slots spent on a case before news of an earlier one interrupts it. */
export const AFTERMATH_SLOT = 3;

export interface AftermathNews extends AftermathEnding {
  /** Whether the first report raised the problem that caused this. */
  raised: boolean;
  /** Whether a chosen clause fixed it. Missing when no clauses were chosen from a list. */
  covered?: boolean;
  confidence?: Confidence;
}

/** Picks the ending for a finished case, or null when there is none to tell. */
export function readAftermath(caseDef: CaseSummary, result?: CaseResult): AftermathNews | null {
  // Results saved before aftermaths existed have no verdict.
  if (!result?.verdict || !caseDef.encodedAftermath) return null;
  const { aftermath, clauses } = decodeCaseSolution(caseDef.encodedAftermath);
  if (!aftermath) return null;
  const match = result.raised?.find((r) => r.findingId === aftermath.findingId);
  const covered =
    result.clauseIds &&
    Boolean(
      clauses?.some(
        (c) => c.findingId === aftermath.findingId && result.clauseIds?.includes(c.clauseId)
      )
    );
  const ending =
    result.verdict === 'approve_with_conditions'
      ? (covered ?? match)
        ? aftermath.conditionsRaised
        : aftermath.conditionsMissed
      : aftermath[result.verdict];
  return { ...ending, raised: Boolean(match), covered, confidence: match?.confidence };
}

/**
 * Takes the oldest untold aftermath for delivery during `currentCaseId` and marks it as told,
 * so each one arrives once. Returns the case it is about.
 */
export function claimAftermath(
  cases: readonly CaseSummary[],
  currentCaseId: string
): string | undefined {
  for (const [caseId, result] of Object.entries(loadCaseResults())) {
    if (caseId === currentCaseId || result.aftermathTold) continue;
    const caseDef = cases.find((c) => c.id === caseId);
    if (!caseDef || !readAftermath(caseDef, result)) continue;
    saveCaseResult(caseId, { ...result, aftermathTold: true });
    return caseId;
  }
  return undefined;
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
        ? [{ caseDef, verdict: result.verdict, news, read: Boolean(result.aftermathRead) }]
        : [];
    })
    .reverse();
}

export function markAftermathRead(caseId: string): void {
  const result = loadCaseResults()[caseId];
  if (result) saveCaseResult(caseId, { ...result, aftermathRead: true });
}
