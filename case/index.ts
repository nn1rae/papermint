import type { CaseDefinition } from '../src/engine/types';

/**
 * Central registry of all playable PaperMint levels. Each case is a separate download.
 * Add future AI-generated cases here: they appear on the case selection screen in this order,
 * the build makes their summaries, and unit tests automatically validate every entry.
 * The titles that most make people want to click come first. A new player starts with the first short case,
 * and Welcome.tsx says in one line what it is about.
 * The share picture shows case03, case02 and realCase, because they show best what the game is about.
 */
export const CASE_LOADERS: readonly (() => Promise<CaseDefinition>)[] = [
  () => import('./case15').then((m) => m.CASE_15),
  () => import('./case13').then((m) => m.CASE_13),
  () => import('./case14').then((m) => m.CASE_14),
  () => import('./case06').then((m) => m.CASE_06),
  () => import('./case09').then((m) => m.CASE_09),
  () => import('./case05').then((m) => m.CASE_05),
  () => import('./case07').then((m) => m.CASE_07),
  () => import('./case16').then((m) => m.CASE_16),
  () => import('./case08').then((m) => m.CASE_08),
  () => import('./case10').then((m) => m.CASE_10),
  () => import('./case04').then((m) => m.CASE_04),
  () => import('./case03').then((m) => m.CASE_03),
  () => import('./case12').then((m) => m.CASE_12),
  () => import('./realCase').then((m) => m.REAL_CASE),
  () => import('./case02').then((m) => m.CASE_02),
  () => import('./case11').then((m) => m.CASE_11),
  () => import('./short18').then((m) => m.SHORT_18),
  () => import('./short13').then((m) => m.SHORT_13),
  () => import('./short05').then((m) => m.SHORT_05),
  () => import('./short07').then((m) => m.SHORT_07),
  () => import('./short02').then((m) => m.SHORT_02),
  () => import('./short16').then((m) => m.SHORT_16),
  () => import('./short10').then((m) => m.SHORT_10),
  () => import('./short06').then((m) => m.SHORT_06),
  () => import('./short09').then((m) => m.SHORT_09),
  () => import('./short04').then((m) => m.SHORT_04),
  () => import('./short12').then((m) => m.SHORT_12),
  () => import('./short08').then((m) => m.SHORT_08),
  () => import('./short15').then((m) => m.SHORT_15),
  () => import('./short11').then((m) => m.SHORT_11),
  () => import('./short17').then((m) => m.SHORT_17),
  () => import('./short14').then((m) => m.SHORT_14),
  () => import('./short01').then((m) => m.SHORT_01),
  () => import('./short03').then((m) => m.SHORT_03),
  () => import('./short19').then((m) => m.SHORT_19),
  () => import('./short20').then((m) => m.SHORT_20),
  () => import('./short21').then((m) => m.SHORT_21),
  () => import('./short22').then((m) => m.SHORT_22),
  () => import('./short23').then((m) => m.SHORT_23),
  () => import('./short24').then((m) => m.SHORT_24),
  () => import('./case17').then((m) => m.CASE_17),
  () => import('./case18').then((m) => m.CASE_18),
];

/** One optional, separately loaded edition per case. Never reuse a version for different papers. */
export const REPLAY_LOADERS: readonly {
  caseId: string;
  version: number;
  load: () => Promise<CaseDefinition>;
}[] = [
  { caseId: 'cobbletrack-laneslip-2028', version: 1, load: () => import('./short20v1').then(m => m.REPLAY) },
  { caseId: 'woldshire-mootfolio-2028', version: 1, load: () => import('./case18v1').then(m => m.REPLAY) },
  { caseId: 'cisternwick-weirtally-2028', version: 1, load: () => import('./short21v1').then(m => m.REPLAY) },
  { caseId: 'brimwick-pouchtally-2028', version: 1, load: () => import('./short22v1').then(m => m.REPLAY) },
  { caseId: 'bellstock-pullcord-2028', version: 1, load: () => import('./short19v1').then(m => m.REPLAY) },
  { caseId: 'marrowbeck-cradlebell-2028', version: 1, load: () => import('./case17v1').then(m => m.REPLAY) },
];
