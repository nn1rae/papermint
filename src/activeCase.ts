import { CASE_POOL } from '../case/index';
import type { CaseDefinition } from './engine/types';

/**
 * Playable level pool. New AI-generated cases added to `case/index.ts` are
 * automatically listed on the case selection screen and included in automated validation.
 */
export const PLAYABLE_CASES: readonly CaseDefinition[] = CASE_POOL;

/**
 * Default primary case reference (used by single-case helpers and tests).
 */
export const ACTIVE_CASE: CaseDefinition = CASE_POOL[0];
