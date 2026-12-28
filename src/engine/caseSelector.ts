import { MAX_CLAUSES, tallyConfidence, type ConfidenceTally, type DebriefEvaluation } from './evaluator';
import type { CaseSummary } from './caseSummary';
import type { Confidence, PlayerSubmission, ReviewProgress, VerdictChoice } from './types';
import { listJudgements, type Judgement } from './weakSpots';

export const ACTIVE_CASE_STORAGE_KEY = 'papermint:active-case-id:v1';
export const COMPLETED_CASES_STORAGE_KEY = 'papermint:completed-case-ids:v1';
export const CASE_RESULTS_STORAGE_KEY = 'papermint:case-results:v1';

export interface FirstFindingSummary {
  claimPartId: string;
  evidencePartId: string;
  pinIds: string[];
  status: 'caught' | 'misjudged' | 'wrong';
  findingId?: string;
  confidence?: Confidence;
}

export interface CaseResult {
  score: number;
  caught: number;
  totalFindings: number;
  wronglyAccused: number;
  confidence: ConfidenceTally;
  /** Missing on results saved before aftermath emails existed. */
  verdict?: VerdictChoice;
  /** Missing on results saved before colleague memories existed. */
  verdictAlignment?: 'recommended' | 'arguable' | 'misaligned';
  /** Unused or weak contract clauses when conditional approval was scored. */
  clauseGaps?: number;
  /** Partly right findings backed by fewer than two independent sources. */
  incompleteProof?: number;
  /** True when the misaligned verdict cap lowered the score. */
  capped?: boolean;
  raised?: { findingId: string; confidence?: Confidence }[];
  /** Missing on results saved before clauses were scored, and on other verdicts. */
  clauseIds?: string[];
  conditionNote?: string;
  /** First-run written rationale, kept for optional comparison in case history. */
  rationale?: string;
  /** Compact ID-only summary of first-run findings for case history comparison. */
  firstFindings?: FirstFindingSummary[];
  aftermathTold?: boolean;
  aftermathRead?: boolean;
  review?: ReviewProgress;
  laterTold?: boolean;
  laterRead?: boolean;
  /** Missing on results saved before weak spots existed. */
  judgements?: Judgement[];
  /** How many loose ends the strings on the board reached. Missing on results saved before strings were read. */
  strings?: number;
  /** Absent when no string linked evidence for a real issue, or on older reports. */
  linkedIssueMissed?: boolean;
}

export function loadCompletedCaseIds(): string[] {
  try {
    const raw = window.localStorage.getItem(COMPLETED_CASES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function markCaseCompleted(caseId: string): void {
  try {
    const existing = loadCompletedCaseIds();
    if (!existing.includes(caseId)) {
      window.localStorage.setItem(
        COMPLETED_CASES_STORAGE_KEY,
        JSON.stringify([...existing, caseId])
      );
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadCaseResults(): Record<string, CaseResult> {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CASE_RESULTS_STORAGE_KEY) ?? '{}');
    // One damaged result would otherwise leave the whole case list blank.
    return Object.fromEntries(
      Object.entries<CaseResult>(parsed ?? {}).filter(
        ([, r]) =>
          Number.isFinite(r?.score) &&
          r.confidence?.hunch &&
          r.confidence.likely &&
          r.confidence.certain
      )
    );
  } catch {
    return {};
  }
}

/** Returns false when the browser refuses to store the result. */
export function saveCaseResult(caseId: string, result: CaseResult): boolean {
  return saveCaseResults({ ...loadCaseResults(), [caseId]: result });
}

export function saveCaseResults(results: Record<string, CaseResult>): boolean {
  try {
    window.localStorage.setItem(CASE_RESULTS_STORAGE_KEY, JSON.stringify(results));
    return true;
  } catch {
    return false;
  }
}

/**
 * Stores the result of a first run. Replays are ignored, because the debrief has already
 * given the answers away. Call before `markCaseCompleted`, and only call that when this returns
 * true: it returns false when the browser refuses to store the result.
 */
export function recordFirstResult(
  caseId: string,
  evaluation: DebriefEvaluation,
  submission: PlayerSubmission,
  strings?: number,
  cases?: readonly CaseSummary[],
  linkedIssueMissed?: boolean
): boolean {
  const completed = loadCompletedCaseIds();
  if (completed.includes(caseId) || loadCaseResults()[caseId]) return true;
  // No later investigation can deliver the last client's email. File it unread with the report.
  const deliverNow = cases?.find((c) => c.id === caseId)?.encodedAftermath &&
    cases.every((c) => c.id === caseId || completed.includes(c.id));
  const incompleteProof = evaluation.misjudged.filter((m) => m.breakdown.matchedGroupCount < 2).length;
  const clauseGaps =
    evaluation.scoring.strongClausesPicked !== undefined
      ? Math.max(0, MAX_CLAUSES - evaluation.scoring.strongClausesPicked)
      : undefined;
  const trimmedRationale = submission.rationale?.trim() || undefined;
  const firstFindings: FirstFindingSummary[] = [
    ...evaluation.caught.map((c) => ({
      claimPartId: c.playerFinding.claimPartId,
      evidencePartId: c.playerFinding.evidencePartId,
      pinIds: c.playerFinding.pinIds,
      status: 'caught' as const,
      findingId: c.solutionFinding.id,
      ...(c.playerFinding.confidence && { confidence: c.playerFinding.confidence }),
    })),
    ...evaluation.misjudged.map((m) => ({
      claimPartId: m.playerFinding.claimPartId,
      evidencePartId: m.playerFinding.evidencePartId,
      pinIds: m.playerFinding.pinIds,
      status: 'misjudged' as const,
      findingId: m.solutionFinding.id,
      ...(m.playerFinding.confidence && { confidence: m.playerFinding.confidence }),
    })),
    ...evaluation.wronglyAccused.map((w) => ({
      claimPartId: w.playerFinding.claimPartId,
      evidencePartId: w.playerFinding.evidencePartId,
      pinIds: w.playerFinding.pinIds,
      status: 'wrong' as const,
      ...(w.playerFinding.confidence && { confidence: w.playerFinding.confidence }),
    })),
  ];

  const result: CaseResult = {
    score: evaluation.normalizedScore,
    caught: evaluation.caught.length,
    totalFindings:
      evaluation.caught.length + evaluation.misjudged.length + evaluation.missed.length,
    wronglyAccused: evaluation.wronglyAccused.length,
    confidence: tallyConfidence(evaluation),
    verdict: submission.verdict,
    verdictAlignment: evaluation.verdictAlignment,
    ...(clauseGaps !== undefined && { clauseGaps }),
    incompleteProof,
    ...(evaluation.cappedFrom !== undefined && { capped: true }),
    ...(deliverNow && { aftermathTold: true }),
    clauseIds: submission.clauseIds,
    conditionNote: submission.verdict === 'approve_with_conditions'
      ? submission.conditions?.trim() || undefined
      : undefined,
    ...(trimmedRationale && { rationale: trimmedRationale }),
    firstFindings,
    raised: [...evaluation.caught, ...evaluation.misjudged].map((f) => ({
      findingId: f.solutionFinding.id,
      confidence: f.playerFinding.confidence,
    })),
    judgements: listJudgements(evaluation),
    strings,
    linkedIssueMissed,
  };
  return saveCaseResult(caseId, result);
}

const FOLDER_COLOURS = ['mint', 'ultraviolet', 'amber', 'coral', 'white', 'slate'] as const;
export type FolderColour = (typeof FOLDER_COLOURS)[number];

/** The cases of the same length, which share a drawer. */
const caseDrawer = (cases: readonly CaseSummary[], caseDef: CaseSummary) =>
  cases.filter((c) => Boolean(c.isShort) === Boolean(caseDef.isShort));

/** A case's place in its drawer, from 0. The same case can be a summary or the full one, so ids decide. */
export const caseNumber = (cases: readonly CaseSummary[], caseDef: CaseSummary) =>
  caseDrawer(cases, caseDef).findIndex((c) => c.id === caseDef.id);

/** A case's folder has the same colour in its drawer and when its report is filed. */
export function folderColour(cases: readonly CaseSummary[], caseDef: CaseSummary): FolderColour {
  return FOLDER_COLOURS[caseNumber(cases, caseDef) % FOLDER_COLOURS.length];
}

export function saveActiveCaseId(caseId: string): void {
  try {
    window.localStorage.setItem(ACTIVE_CASE_STORAGE_KEY, caseId);
  } catch {
    // Ignore storage errors
  }
}

const STARTER_CASES = 3;

/**
 * Picks a random case from `pool`, strongly preferring uncompleted cases first,
 * and avoiding `excludeCaseId` whenever more than one candidate exists.
 * A new player gets short cases until `STARTER_CASES` are finished.
 */
export function pickRandomCase(
  pool: readonly CaseSummary[],
  options?: {
    excludeCaseId?: string | null;
    completedIds?: readonly string[];
    rng?: () => number;
  }
): CaseSummary {
  if (pool.length === 0) {
    throw new Error('CASE_POOL must contain at least one case.');
  }
  if (pool.length === 1) {
    return pool[0];
  }

  const rng = options?.rng ?? Math.random;
  const completedSet = new Set(options?.completedIds ?? []);
  const excludeId = options?.excludeCaseId ?? null;

  const uncompleted = pool.filter((c) => !completedSet.has(c.id) && c.id !== excludeId);
  const starters =
    completedSet.size < STARTER_CASES ? uncompleted.filter((c) => c.isShort) : [];
  const candidates =
    starters.length > 0
      ? starters
      : uncompleted.length > 0
      ? uncompleted
      : pool.filter((c) => c.id !== excludeId);

  const finalPool = candidates.length > 0 ? candidates : pool;
  const index = Math.min(finalPool.length - 1, Math.floor(rng() * finalPool.length));
  return finalPool[index];
}

/** The unfinished case to offer after `current`: the next one of the same length, if any is left. */
export function pickNextCase(
  pool: readonly CaseSummary[],
  current: CaseSummary,
  completedIds: readonly string[],
  /** Out of 100, for the case that just ended. */
  score = 100
): CaseSummary | null {
  const at = pool.findIndex((c) => c.id === current.id);
  const left = [...pool.slice(at + 1), ...pool.slice(0, at)].filter(
    (c) => !completedIds.includes(c.id)
  );
  // After a hard week, a short day.
  const short = Boolean(current.isShort) || score < 40;
  return left.find((c) => Boolean(c.isShort) === short) ?? left[0] ?? null;
}

/** The case to resume on page load, or null when the player should choose one. */
export function loadActiveCase(pool: readonly CaseSummary[]): CaseSummary | null {
  try {
    const savedId = window.localStorage.getItem(ACTIVE_CASE_STORAGE_KEY);
    return pool.find((c) => c.id === savedId) ?? null;
  } catch {
    return null;
  }
}

export function clearActiveCaseId(): void {
  try {
    window.localStorage.removeItem(ACTIVE_CASE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
