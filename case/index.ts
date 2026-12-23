import type { CaseDefinition } from '../src/engine/types';
import { REAL_CASE } from './realCase';
import { CASE_02 } from './case02';
import { CASE_03 } from './case03';
import { CASE_04 } from './case04';
import { CASE_05 } from './case05';
import { CASE_06 } from './case06';
import { CASE_07 } from './case07';
import { CASE_08 } from './case08';
import { CASE_09 } from './case09';
import { CASE_10 } from './case10';
import { CASE_11 } from './case11';
import { CASE_12 } from './case12';

/**
 * Central registry of all playable PaperMint levels.
 * Add future AI-generated cases here — the engine randomly selects from
 * this pool on fresh runs, and unit tests automatically validate every entry.
 */
export const CASE_POOL: readonly CaseDefinition[] = [REAL_CASE, CASE_02, CASE_03, CASE_04, CASE_05, CASE_06, CASE_07, CASE_08, CASE_09, CASE_10, CASE_11, CASE_12];
