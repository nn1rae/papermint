import type { CaseDefinition } from '../src/engine/types';

type CaseLoader = () => Promise<CaseDefinition>;

/**
 * Recommended order, also used within each drawer. No two full cases in a row. Start with a short case and keep
 * Welcome.tsx in step with its brief. Direct picks and shared links stay open.
 * The share picture shows short18, short06 and case15.
 */
export const MAIN_GAME: readonly CaseLoader[] = [
  () => import('./short06').then((m) => m.SHORT_06),
  () => import('./short13').then((m) => m.SHORT_13),
  () => import('./short15').then((m) => m.SHORT_15),
  () => import('./case13').then((m) => m.CASE_13),
  () => import('./short18').then((m) => m.SHORT_18),
  () => import('./case15').then((m) => m.CASE_15),
  () => import('./short20').then((m) => m.SHORT_20),
  () => import('./case20').then((m) => m.CASE_20),
  () => import('./short26').then((m) => m.SHORT_26),
  () => import('./case23').then((m) => m.CASE_23),
  () => import('./short27').then((m) => m.SHORT_27),
  () => import('./case24').then((m) => m.CASE_24),
];

/** It opens when the main game is done. It is in neither list, so it never counts towards a job, a drawer or a draw. */
export const LAST_CASE: CaseLoader = () => import('./case25').then((m) => m.CASE_25);

/** Shelved by primary stamp. Additional stamps in archiveIndex.ts make a box findable in several ways. */
export const ARCHIVE: readonly CaseLoader[] = [
  // The Good Biscuits
  () => import('./short36').then((m) => m.SHORT_36),
  () => import('./case21').then((m) => m.CASE_21),
  () => import('./short14').then((m) => m.SHORT_14),
  () => import('./case12').then((m) => m.CASE_12),
  () => import('./short25').then((m) => m.SHORT_25),
  () => import('./case22').then((m) => m.CASE_22),
  () => import('./short07').then((m) => m.SHORT_07),
  () => import('./case07').then((m) => m.CASE_07),
  () => import('./short19').then((m) => m.SHORT_19),
  () => import('./case11').then((m) => m.CASE_11),
  () => import('./short35').then((m) => m.SHORT_35),
  () => import('./realCase').then((m) => m.REAL_CASE),
  () => import('./case05').then((m) => m.CASE_05),
  () => import('./short28').then((m) => m.SHORT_28),
  () => import('./short32').then((m) => m.SHORT_32),

  // For a Laugh
  () => import('./short04').then((m) => m.SHORT_04),
  () => import('./case06').then((m) => m.CASE_06),
  () => import('./short10').then((m) => m.SHORT_10),
  () => import('./short12').then((m) => m.SHORT_12),
  () => import('./case14').then((m) => m.CASE_14),
  () => import('./short31').then((m) => m.SHORT_31),
  () => import('./short08').then((m) => m.SHORT_08),
  () => import('./short29').then((m) => m.SHORT_29),
  () => import('./short02').then((m) => m.SHORT_02),
  () => import('./short09').then((m) => m.SHORT_09),
  () => import('./short11').then((m) => m.SHORT_11),
  () => import('./short16').then((m) => m.SHORT_16),
  () => import('./short34').then((m) => m.SHORT_34),

  // Bring a Flask
  () => import('./case16').then((m) => m.CASE_16),
  () => import('./short30').then((m) => m.SHORT_30),
  () => import('./case09').then((m) => m.CASE_09),
  () => import('./case08').then((m) => m.CASE_08),
  () => import('./case10').then((m) => m.CASE_10),

  // Proper Headaches
  () => import('./short33').then((m) => m.SHORT_33),
  () => import('./short17').then((m) => m.SHORT_17),
  () => import('./short21').then((m) => m.SHORT_21),
  () => import('./case19').then((m) => m.CASE_19),
  () => import('./short22').then((m) => m.SHORT_22),
  () => import('./case04').then((m) => m.CASE_04),
  () => import('./short24').then((m) => m.SHORT_24),
  () => import('./case18').then((m) => m.CASE_18),

  // For the Record
  () => import('./short01').then((m) => m.SHORT_01),
  () => import('./case02').then((m) => m.CASE_02),
  () => import('./short03').then((m) => m.SHORT_03),
  () => import('./case03').then((m) => m.CASE_03),
  () => import('./short05').then((m) => m.SHORT_05),
  () => import('./case17').then((m) => m.CASE_17),
  () => import('./short23').then((m) => m.SHORT_23),
];

/** A unit test holds the main game to exactly this size. */
export const MAIN_GAME_SIZE = { short: 7, full: 5 };

/** Every playable case, with the main game first. */
export const CASE_LOADERS: readonly CaseLoader[] = [...MAIN_GAME, ...ARCHIVE];

/** One optional, separately loaded edition per case. Never reuse a version for different papers. */
export const REPLAY_LOADERS: readonly {
  caseId: string;
  version: number;
  load: () => Promise<CaseDefinition>;
}[] = [
  { caseId: 'marrowbeck-cradlebell-2028', version: 1, load: () => import('./case17v1').then(m => m.REPLAY) },
  { caseId: 'woldshire-mootfolio-2028', version: 1, load: () => import('./case18v1').then(m => m.REPLAY) },
  { caseId: 'bellstock-pullcord-2028', version: 1, load: () => import('./short19v1').then(m => m.REPLAY) },
  { caseId: 'cobbletrack-laneslip-2028', version: 1, load: () => import('./short20v1').then(m => m.REPLAY) },
  { caseId: 'cisternwick-weirtally-2028', version: 1, load: () => import('./short21v1').then(m => m.REPLAY) },
  { caseId: 'brimwick-pouchtally-2028', version: 1, load: () => import('./short22v1').then(m => m.REPLAY) },
];
