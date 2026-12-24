import CASE_SUMMARIES from 'virtual:case-summaries';
import { CASE_LOADERS } from '../case/index';
import type { CaseSummary } from './engine/caseSummary';
import type { CaseDefinition } from './engine/types';

/**
 * Playable level pool. New AI-generated cases added to `case/index.ts` are
 * automatically listed on the case selection screen and included in automated validation.
 */
export const PLAYABLE_CASES: readonly CaseSummary[] = CASE_SUMMARIES;

/** Downloads a case in full. The summaries are in the same order as the loaders. */
export const loadCase = (caseId: string): Promise<CaseDefinition> =>
  CASE_LOADERS[PLAYABLE_CASES.findIndex((c) => c.id === caseId)]();
