import CASE_SUMMARIES, { lastCase } from 'virtual:case-summaries';
import { CASE_LOADERS, LAST_CASE, REPLAY_LOADERS } from '../case/index';
import type { CaseSummary } from './engine/caseSummary';
import { decodeCaseSolution } from './engine/codec';
import type { CaseDefinition } from './engine/types';

/**
 * Playable level pool. New AI-generated cases added to `case/index.ts` are
 * automatically listed on the case selection screen and included in automated validation.
 */
export const PLAYABLE_CASES: readonly CaseSummary[] = CASE_SUMMARIES;

/** Not in the list above, so nothing that counts, draws, links or shares cases ever meets it. */
export const FRIDAY_CASE = decodeCaseSolution(lastCase) as unknown as CaseSummary;

/** Links, career records and client letters always use the published edition. */
export async function loadCase(caseId: string, replayVersion?: number): Promise<CaseDefinition> {
  const index = PLAYABLE_CASES.findIndex((c) => c.id === caseId);
  const isLast = caseId === FRIDAY_CASE.id;
  const load = replayVersion === undefined
    ? isLast ? LAST_CASE : CASE_LOADERS[index]
    : REPLAY_LOADERS.find((r) => r.caseId === caseId && r.version === replayVersion)?.load;
  if ((index < 0 && !isLast) || !load) throw new Error('Case version unavailable');
  const papers = await load();
  if (papers.id !== caseId || papers.replayVersion !== replayVersion) {
    throw new Error('Unexpected case version');
  }
  return papers;
}
