import { MAX_CLAUSES, tallyConfidence, type ConfidenceTally, type DebriefEvaluation } from './evaluator';
import { readRank } from './career';
import type { CaseSummary } from './caseSummary';
import { inOrder, loadPileOrder } from './playerOrder';
import { caseSlot, parseCaseSlot } from './storage';
import type { Confidence, PlayerSubmission, ReviewProgress, VerdictChoice } from './types';
import { listJudgements, type Judgement } from './weakSpots';

export const ACTIVE_CASE_STORAGE_KEY = 'papermint:active-case-id:v1';
export const COMPLETED_CASES_STORAGE_KEY = 'papermint:completed-case-ids:v1';
export const CASE_RESULTS_STORAGE_KEY = 'papermint:case-results:v1';

export interface FirstFindingSummary {
  /** Missing on a finding in brief. */
  claimPartId?: string;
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
  /** An arguable verdict that earned everything. */
  verdictStands?: boolean;
  /** Unused or weak contract clauses when conditional approval was scored. */
  clauseGaps?: number;
  /** Findings called likely where no line stated the fact, so that likely was the right word. */
  rightlyLikely?: number;
  /** Partly right findings backed by fewer than two independent sources. */
  incompleteProof?: number;
  /** True when the misaligned verdict cap lowered the score. */
  capped?: boolean;
  /** True when a clean supplier was called sound and nothing in the report showed that anybody looked. */
  untested?: boolean;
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
  /** The job after this report, so that a later change of cases never demotes anyone. Missing on older results. */
  rank?: number;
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
  const incompleteProof = evaluation.misjudged.filter((m) => !m.breakdown.proven).length;
  const clauseGaps =
    evaluation.scoring.strongClausesPicked !== undefined
      ? Math.max(0, MAX_CLAUSES - evaluation.scoring.strongClausesPicked)
      : undefined;
  const trimmedRationale = submission.rationale?.trim() || undefined;
  const result: CaseResult = {
    ...marksOf(evaluation),
    verdict: submission.verdict,
    verdictAlignment: evaluation.verdictAlignment,
    ...(evaluation.verdictStands && { verdictStands: true }),
    ...(clauseGaps !== undefined && { clauseGaps }),
    incompleteProof,
    ...(evaluation.isUntested && { untested: true }),
    ...(deliverNow && { aftermathTold: true }),
    clauseIds: submission.clauseIds,
    conditionNote: submission.verdict === 'approve_with_conditions'
      ? submission.conditions?.trim() || undefined
      : undefined,
    ...(trimmedRationale && { rationale: trimmedRationale }),
    strings,
    linkedIssueMissed,
  };
  const results = { ...loadCaseResults(), [caseId]: result };
  if (cases) result.rank = readRank(cases, results, completed);
  return saveCaseResults(results);
}

/** What an answer to the committee can change in a stored result. */
function marksOf(evaluation: DebriefEvaluation) {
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
  const rightlyLikely = evaluation.caught.filter((c) => c.isInference && c.playerFinding.confidence === 'likely').length;
  return {
    score: evaluation.normalizedScore,
    caught: evaluation.caught.length,
    totalFindings:
      evaluation.caught.length + evaluation.misjudged.length + evaluation.missed.length,
    wronglyAccused: evaluation.wronglyAccused.length,
    confidence: tallyConfidence(evaluation),
    ...(rightlyLikely > 0 && { rightlyLikely }),
    ...(evaluation.cappedFrom !== undefined && { capped: true }),
    firstFindings,
    raised: [...evaluation.caught, ...evaluation.misjudged].map((f) => ({
      findingId: f.solutionFinding.id,
      confidence: f.playerFinding.confidence,
    })),
    judgements: listJudgements(evaluation),
  };
}

/** An answer to the committee comes after the first result is stored, and can only raise its score. */
export function raiseFirstResult(caseId: string, evaluation: DebriefEvaluation): boolean {
  const result = loadCaseResults()[caseId];
  if (!result || result.score > evaluation.normalizedScore) return true;
  return saveCaseResult(caseId, { ...result, ...marksOf(evaluation) });
}

/** Notes the job on the last report, for saves from before jobs were kept and for a main game that got shorter. */
export function keepRank(cases: readonly CaseSummary[]): void {
  const results = loadCaseResults();
  const last = Object.keys(results).at(-1);
  if (!last) return;
  const rank = readRank(cases, results, loadCompletedCaseIds());
  if (Object.values(results).some((r) => r.rank === rank)) return;
  results[last] = { ...results[last], rank };
  saveCaseResults(results);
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
  return FOLDER_COLOURS[Math.max(0, caseNumber(cases, caseDef)) % FOLDER_COLOURS.length];
}

export function saveActiveCaseId(caseId: string, replayVersion?: number): void {
  try {
    window.localStorage.setItem(ACTIVE_CASE_STORAGE_KEY, caseSlot(caseId, replayVersion));
  } catch {
    // Ignore storage errors
  }
}

const STARTER_CASES = 3;
const DIFFICULT_REPORT_SCORE = 40;

const SETTING_GROUPS: readonly { group: string; pattern: RegExp }[] = [
  {
    group: 'animals',
    pattern: /\b(tortoise|tortoises|cat|cats|parrot|parrots|llama|pigeon|worm|zoo|vet|kennel|farm|flock)\b/i,
  },
  {
    group: 'transport',
    pattern: /\b(rail|railway|train|boat|ferry|shipping|harbour|port|aviation|airline|bus|tram|tidal island|cable)\b/i,
  },
  {
    group: 'heritage',
    pattern: /\b(museum|dictionary|theatre|band|orchestra|archive|library|gallery|cathedral|historic|historical)\b/i,
  },
  {
    group: 'gardens_food',
    pattern: /\b(garden|gnome|gnomes|glasshouse|vegetable|cheese|whisky|distill|distilling|bakery|brewery|tea room|grotto)\b/i,
  },
  {
    group: 'leisure',
    pattern: /\b(haunted|golf|pier|arcade|circus|festival|firework|model village|television|quiz|parade|promenade|amusement)\b/i,
  },
  {
    group: 'public_critical',
    pattern: /\b(nhs|hospital|health|pension|pensions|financial|water|utility|infrastructure|council|energy|power|bank|insurance)\b/i,
  },
];

const SETTING_STOP_WORDS = new Set([
  'with', 'from', 'since', 'that', 'this', 'once', 'year', 'open', 'first', 'held', 'long',
  'only', 'each', 'very', 'some', 'more', 'less', 'they', 'their', 'about', 'after', 'under',
  'over', 'into', 'have', 'been', 'present', 'founded', 'begun', 'owned', 'members', 'twenty',
]);

/** Coarse public setting derived solely from `clientSector`, never from hidden case data. */
export function publicSettingGroup(caseDef: Pick<CaseSummary, 'clientSector'>): string {
  const sector = (caseDef.clientSector ?? '').trim();
  for (const { group, pattern } of SETTING_GROUPS) {
    if (pattern.test(sector)) return group;
  }
  return sector.toLowerCase();
}

function publicSettingWords(caseDef: Pick<CaseSummary, 'clientSector'>): Set<string> {
  const words = (caseDef.clientSector ?? '').toLowerCase().match(/[a-z]{4,}/g) ?? [];
  return new Set(words.filter((w) => !SETTING_STOP_WORDS.has(w)));
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

/** Deterministic non-sequential step across a drawer of size `n`, coprime to `n` when possible. */
function drawerStride(n: number): number {
  if (n <= 2) return 1;
  const ideal = Math.max(2, Math.round(n * 0.381966));
  for (let offset = 0; offset < n; offset++) {
    for (const candidate of offset === 0 ? [ideal] : [ideal + offset, ideal - offset]) {
      if (candidate >= 2 && candidate < n - 1 && gcd(candidate, n) === 1) {
        return candidate;
      }
    }
  }
  return Math.min(2, n - 1);
}

function circularDistance(a: number, b: number, n: number): number {
  if (n <= 1) return 0;
  const diff = Math.abs(a - b) % n;
  return Math.min(diff, n - diff);
}

export function stableHash(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function resolveRecentCases(
  pool: readonly CaseSummary[],
  ids: readonly (string | null | undefined)[]
): CaseSummary[] {
  const byId = new Map(pool.map((c) => [c.id, c]));
  const trail: CaseSummary[] = [];
  for (const id of ids) {
    if (!id) continue;
    const found = byId.get(id);
    if (found && trail.at(-1)?.id !== found.id) trail.push(found);
  }
  return trail;
}

/**
 * Picks a case from `pool` using public traits (unfinished status, length, setting and recent play),
 * avoiding `excludeCaseId` whenever another candidate exists. A new player gets short cases until
 * `STARTER_CASES` are finished. After that the length alternates, so a full case never follows another while
 * a short one is left, and a difficult report steers towards a shorter case.
 */
export function pickRandomCase(
  pool: readonly CaseSummary[],
  options?: {
    excludeCaseId?: string | null;
    completedIds?: readonly string[];
    /** Recent cases played or opened (oldest to newest), defaults to `completedIds`. */
    recentIds?: readonly string[];
    /** Score out of 100 from the most recent report, used to prefer a gentler case after a hard week. */
    lastScore?: number;
    /** Case IDs currently in progress on the desk, avoided when untouched folders remain. */
    inProgressIds?: readonly string[];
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
  const completedIds = options?.completedIds ?? [];
  const completedSet = new Set(completedIds);
  const excludeId = options?.excludeCaseId ?? null;
  const inProgressSet = new Set(options?.inProgressIds ?? []);
  const recentTrail = resolveRecentCases(pool, [
    ...(options?.recentIds ?? completedIds),
    excludeId,
  ]);
  const lastCase = recentTrail.at(-1);

  const uncompleted = pool.filter((c) => !completedSet.has(c.id) && c.id !== excludeId);
  const untouched = uncompleted.filter((c) => !inProgressSet.has(c.id));
  let candidates = untouched.length > 0 ? untouched : uncompleted;

  // Keep the closing file for last on a main-game draw. It can still be opened by hand.
  if (candidates.length > 1 && pool.every(c => !c.archived)) {
    candidates = candidates.filter(c => c !== pool.at(-1));
  }

  if (candidates.length === 0) {
    const anyUncompleted = pool.filter((c) => !completedSet.has(c.id));
    if (anyUncompleted.length > 0) {
      candidates = anyUncompleted;
    } else {
      const avoidId = excludeId ?? lastCase?.id ?? null;
      const nonRepeating = pool.filter((c) => c.id !== avoidId);
      candidates = nonRepeating.length > 0 ? nonRepeating : [...pool];
    }
  }

  if (candidates.length === 1) {
    return candidates[0];
  }

  let wantShort: boolean | null = null;
  if (completedSet.size < STARTER_CASES && uncompleted.length > 0) {
    wantShort = true;
  } else if (options?.lastScore !== undefined && options.lastScore < DIFFICULT_REPORT_SCORE) {
    wantShort = true;
  } else if (lastCase) {
    wantShort = !lastCase.isShort;
  }

  if (wantShort !== null) {
    const byLength = candidates.filter((c) => Boolean(c.isShort) === wantShort);
    if (byLength.length > 0) candidates = byLength;
  }

  if (candidates.length > 1 && lastCase) {
    const recentGroups = new Set(recentTrail.slice(-2).map(publicSettingGroup));
    const freshTwo = candidates.filter((c) => !recentGroups.has(publicSettingGroup(c)));
    if (freshTwo.length > 0) {
      candidates = freshTwo;
    } else {
      const lastGroup = publicSettingGroup(lastCase);
      const freshOne = candidates.filter((c) => publicSettingGroup(c) !== lastGroup);
      if (freshOne.length > 0) candidates = freshOne;
    }
  }

  const index = Math.min(candidates.length - 1, Math.floor(rng() * candidates.length));
  return candidates[index];
}

/**
 * Follow the order of the pile, which is the recommended one unless the player changed it, until the archive opens, then vary length, setting and
 * folder colour across the larger pool. A direct pick never skips an unfinished file.
 */
export function pickNextCase(
  pool: readonly CaseSummary[],
  current: CaseSummary,
  completedIds: readonly string[],
  /** Out of 100, for the case that just ended. */
  score = 100
): CaseSummary | null {
  const completedSet = new Set(completedIds);
  const unfinished = pool.filter((c) => c.id !== current.id && !completedSet.has(c.id));
  if (unfinished.length === 0) return null;
  if (unfinished.length === 1 || pool.every(c => !c.archived)) return inOrder(unfinished, loadPileOrder(), (c) => c.id)[0];

  const recentTrail = resolveRecentCases(pool, [...completedIds, current.id]);
  const completedCount = completedSet.size;

  // After a hard week, a short day. New players also stay on short cases for their first three.
  // Once settled, the length alternates.
  const wantShort = score < DIFFICULT_REPORT_SCORE || completedCount < STARTER_CASES || !current.isShort;

  const byLength = unfinished.filter((c) => Boolean(c.isShort) === wantShort);
  const candidates = byLength.length > 0 ? byLength : unfinished;
  if (candidates.length === 1) return candidates[0];

  const recentWindow = recentTrail.slice(-3);
  const currentSector = (current.clientSector ?? '').trim().toLowerCase();
  const currentWords = publicSettingWords(current);
  const currentInPool = caseNumber(pool, current) >= 0;
  const currentColour = currentInPool ? folderColour(pool, current) : null;
  const prevColour =
    recentTrail.length >= 2 ? folderColour(pool, recentTrail[recentTrail.length - 2]) : null;

  const drawer = caseDrawer(pool, candidates[0]);
  const drawerSize = drawer.length;
  const recentSameLength = recentTrail.filter(
    (c) => Boolean(c.isShort) === Boolean(candidates[0].isShort)
  );
  const lastSameLength = recentSameLength.at(-1);
  const anchorPos =
    lastSameLength !== undefined
      ? caseNumber(pool, lastSameLength)
      : drawerSize > 0
        ? stableHash(current.id) % drawerSize
        : 0;
  const targetPos = drawerSize > 0 ? (anchorPos + drawerStride(drawerSize)) % drawerSize : 0;
  const recentSamePositions = recentSameLength.slice(-3).map((c) => caseNumber(pool, c));

  let best = candidates[0];
  let bestScore = Number.NEGATIVE_INFINITY;

  for (const cand of candidates) {
    let rank = 0;

    // 1. Public setting novelty.
    const candGroup = publicSettingGroup(cand);
    const candSector = (cand.clientSector ?? '').trim().toLowerCase();
    for (let back = 0; back < recentWindow.length; back++) {
      const prior = recentWindow[recentWindow.length - 1 - back];
      if (publicSettingGroup(prior) === candGroup) {
        rank -= back === 0 ? 60 : back === 1 ? 30 : 15;
        break;
      }
    }
    if (candSector && candSector === currentSector) rank -= 20;
    if (currentWords.size > 0) {
      let shared = 0;
      for (const word of publicSettingWords(cand)) {
        if (currentWords.has(word)) shared++;
      }
      rank -= shared * 10;
    }

    // 2. Folder colour variety.
    const candColour = folderColour(pool, cand);
    if (currentColour && candColour === currentColour) rank -= 12;
    else if (prevColour && candColour === prevColour) rank -= 4;

    // 3. Non-sequential spread across the drawer.
    if (drawerSize > 2) {
      const pos = caseNumber(pool, cand);
      if (recentSamePositions.length > 0) {
        const minDist = Math.min(
          ...recentSamePositions.map((p) => circularDistance(pos, p, drawerSize))
        );
        rank += (minDist / (drawerSize / 2)) * 18;
        if (pos === (anchorPos + 1) % drawerSize) rank -= 10;
      }
      const distToTarget = circularDistance(pos, targetPos, drawerSize);
      rank += 12 - (distToTarget / Math.max(1, drawerSize / 2)) * 12;
    }

    if (rank > bestScore) {
      bestScore = rank;
      best = cand;
    }
  }

  return best;
}

/** The case to resume on page load, or null when the player should choose one. */
export function loadActiveCase(pool: readonly CaseSummary[]): CaseSummary | null {
  try {
    const slot = parseCaseSlot(window.localStorage.getItem(ACTIVE_CASE_STORAGE_KEY) ?? '');
    if (!slot) return null;
    const original = pool.find((c) => c.id === slot.caseId);
    if (!original || !slot.replayVersion) return original ?? null;
    // An unavailable edition must reach the load error, never the original board.
    return { ...original, replayVersion: slot.replayVersion };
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
