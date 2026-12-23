import type { CaseDefinition } from './types';

const ACTIVE_CASE_STORAGE_KEY = 'papermint:active-case-id:v1';
const COMPLETED_CASES_STORAGE_KEY = 'papermint:completed-case-ids:v1';
const LAST_CASE_STORAGE_KEY = 'papermint:last-case-id:v1';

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
    window.localStorage.setItem(LAST_CASE_STORAGE_KEY, caseId);
  } catch {
    // Ignore storage errors
  }
}

export function saveActiveCaseId(caseId: string): void {
  try {
    window.localStorage.setItem(ACTIVE_CASE_STORAGE_KEY, caseId);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Picks a random case from `pool`, strongly preferring uncompleted cases first,
 * and avoiding `excludeCaseId` whenever more than one candidate exists.
 */
export function pickRandomCase(
  pool: readonly CaseDefinition[],
  options?: {
    excludeCaseId?: string | null;
    completedIds?: readonly string[];
    rng?: () => number;
  }
): CaseDefinition {
  if (pool.length === 0) {
    throw new Error('CASE_POOL must contain at least one CaseDefinition.');
  }
  if (pool.length === 1) {
    return pool[0];
  }

  const rng = options?.rng ?? Math.random;
  const completedSet = new Set(options?.completedIds ?? []);
  const excludeId = options?.excludeCaseId ?? null;

  const uncompleted = pool.filter((c) => !completedSet.has(c.id) && c.id !== excludeId);
  const candidates =
    uncompleted.length > 0
      ? uncompleted
      : pool.filter((c) => c.id !== excludeId);

  const finalPool = candidates.length > 0 ? candidates : pool;
  const index = Math.min(finalPool.length - 1, Math.floor(rng() * finalPool.length));
  return finalPool[index];
}

/**
 * Resolves the active case on page load:
 * - Resumes the saved in-progress case from localStorage so reloads never lose work.
 * - On a fresh visit (or if saved ID no longer exists), randomly selects from `pool`
 *   and persists the selection.
 */
export function resolveInitialCase(pool: readonly CaseDefinition[]): CaseDefinition {
  if (pool.length === 0) {
    throw new Error('CASE_POOL must contain at least one CaseDefinition.');
  }
  try {
    const savedId = window.localStorage.getItem(ACTIVE_CASE_STORAGE_KEY);
    if (savedId) {
      const match = pool.find((c) => c.id === savedId);
      if (match) return match;
    }
    const lastId = window.localStorage.getItem(LAST_CASE_STORAGE_KEY);
    const chosen = pickRandomCase(pool, {
      excludeCaseId: lastId,
      completedIds: loadCompletedCaseIds(),
    });
    saveActiveCaseId(chosen.id);
    return chosen;
  } catch {
    return pool[0];
  }
}
