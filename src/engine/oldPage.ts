import type { CaseResult, FirstFindingSummary } from './caseSelector';
import type { Confidence } from './types';

/** A page from one of the player's earlier reports, which Selwyn kept. */
export interface OldPage {
  /** Its place among the finished reports */
  from: number;
  finding: FirstFindingSummary;
  word: Confidence;
  /** He gives it back, instead of clipping it to the same mistake. */
  returned: boolean;
  /** How many pages went the same way before this one */
  before: number;
}

/** A hunch promised nothing, so he lets those go. */
const PROMISES = ['certain', 'likely'] as const;
const CLEAN_REPORTS = 2;

const brokenPromise = (report: CaseResult, word: Confidence) =>
  report.firstFindings?.find((f) => f.status === 'wrong' && f.confidence === word);

/** The last false alarm that was filed with the same word as one in this report. Older results kept no findings, so they have none. */
function findSameMistake(finished: readonly CaseResult[], at: number) {
  for (const word of PROMISES) {
    if (!brokenPromise(finished[at], word)) continue;
    for (let from = at - 1; from >= 0; from--) {
      const finding = brokenPromise(finished[from], word);
      if (finding) return { from, finding, word };
    }
  }
  return undefined;
}

/** The page that comes with the last of these reports, which are in the order in which they were finished. */
export function findOldPage(finished: readonly CaseResult[]): OldPage | undefined {
  let page: OldPage | undefined;
  let kept: Pick<OldPage, 'from' | 'finding' | 'word'> | undefined;
  let clean = 0;
  let clipped = 0;
  let returned = 0;
  finished.forEach((report, at) => {
    page = undefined;
    const same = findSameMistake(finished, at);
    if (same) {
      page = { ...same, returned: false, before: clipped++ };
      kept = same;
      clean = 0;
    } else if (PROMISES.some((word) => brokenPromise(report, word))) {
      clean = 0;
    } else if (kept && report.firstFindings?.some((f) => f.confidence && f.confidence !== 'hunch') && ++clean === CLEAN_REPORTS) {
      page = { ...kept, returned: true, before: returned++ };
      kept = undefined;
    }
  });
  return page;
}
