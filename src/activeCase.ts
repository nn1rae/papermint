import CASE_SUMMARIES from 'virtual:case-summaries';
import { CASE_LOADERS, REPLAY_LOADERS } from '../case/index';
import type { CaseSummary } from './engine/caseSummary';
import type { CaseDefinition } from './engine/types';

/**
 * Playable level pool. New AI-generated cases added to `case/index.ts` are
 * automatically listed on the case selection screen and included in automated validation.
 */
export const PLAYABLE_CASES: readonly CaseSummary[] = CASE_SUMMARIES;

/** Links, career records and client letters always use the published edition. */
export async function loadCase(caseId: string, replayVersion?: number): Promise<CaseDefinition> {
  const index = PLAYABLE_CASES.findIndex((c) => c.id === caseId);
  const load = replayVersion === undefined
    ? CASE_LOADERS[index]
    : REPLAY_LOADERS.find((r) => r.caseId === caseId && r.version === replayVersion)?.load;
  if (index < 0 || !load) throw new Error('Case version unavailable');
  const papers = await load();
  if (papers.id !== caseId || papers.replayVersion !== replayVersion) {
    throw new Error('Unexpected case version');
  }
  return papers;
}
