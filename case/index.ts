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
import { CASE_13 } from './case13';
import { CASE_14 } from './case14';
import { CASE_15 } from './case15';
import { CASE_16 } from './case16';
import { SHORT_01 } from './short01';
import { SHORT_02 } from './short02';
import { SHORT_03 } from './short03';
import { SHORT_04 } from './short04';
import { SHORT_05 } from './short05';
import { SHORT_06 } from './short06';
import { SHORT_07 } from './short07';
import { SHORT_08 } from './short08';
import { SHORT_09 } from './short09';
import { SHORT_10 } from './short10';
import { SHORT_11 } from './short11';
import { SHORT_12 } from './short12';
import { SHORT_13 } from './short13';
import { SHORT_14 } from './short14';
import { SHORT_15 } from './short15';
import { SHORT_16 } from './short16';
import { SHORT_17 } from './short17';
import { SHORT_18 } from './short18';

/**
 * Central registry of all playable PaperMint levels.
 * Add future AI-generated cases here — they appear on the
 * case selection screen in this order, and unit tests automatically validate every entry.
 */
export const CASE_POOL: readonly CaseDefinition[] = [REAL_CASE, CASE_02, CASE_03, CASE_04, CASE_05, CASE_06, CASE_07, CASE_08, CASE_09, CASE_10, CASE_11, CASE_12, CASE_13, CASE_14, CASE_15, CASE_16, SHORT_01, SHORT_02, SHORT_03, SHORT_04, SHORT_05, SHORT_06, SHORT_07, SHORT_08, SHORT_09, SHORT_10, SHORT_11, SHORT_12, SHORT_13, SHORT_14, SHORT_15, SHORT_16, SHORT_17, SHORT_18];
