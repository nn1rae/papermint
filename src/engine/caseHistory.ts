import type { AftermathNews } from './aftermath';
import type { CaseResult } from './caseSelector';
import { decodeCaseSolution } from './codec';
import { VERDICT_LABELS } from './evaluator';
import { buildPinRegistry } from './pinRegistry';
import type { CaseDefinition, Confidence, VerdictChoice } from './types';

export interface HistoryFindingItem {
  title: string;
  status: 'caught' | 'misjudged' | 'wrong' | 'raised';
  claim?: string;
  evidence?: string;
  sources: string[];
  confidence?: Confidence;
}

export interface HistoryComparison {
  originalAdvice: {
    verdict: VerdictChoice;
    verdictLabel: string;
    committeeVerdictLabel: string;
    alignment: 'recommended' | 'arguable' | 'misaligned';
    score: number;
    clauses: string[];
    conditionNote?: string;
    rationale?: string;
  };
  originalEvidence: {
    summaryLine: string;
    findings: HistoryFindingItem[];
  };
  knowableAtTheTime: {
    inTheFiles: string;
    sources: string[];
    yourCoverage: string;
    notKnowableThen: string;
  };
  eventualOutcome: {
    firstLetterSubject: string;
    reviewSummary?: string;
    laterLetterSubject?: string;
  };
  hindsightNote: string;
}

const DEFAULT_REVIEW_ACTIONS = {
  close: 'Close the issue',
  more: 'Ask for more work',
} as const;

/**
 * Builds an optional comparison of the player's first-run advice, original evidence,
 * what was knowable at the time and what has actually arrived in client post.
 *
 * Returns null when relevant client post has not arrived yet, never reveals undelivered
 * follow-ups, never rescores with hindsight and always reads from the first-run `CaseResult`.
 */
export function buildHistoryComparison(
  caseDef: CaseDefinition,
  result: CaseResult | undefined,
  news: AftermathNews | null
): HistoryComparison | null {
  if (!result?.aftermathTold || !result.verdict || !news) return null;

  const solution = decodeCaseSolution(caseDef.encodedSolution);
  // What the report was told then. A verdict can become arguable in a later scoring version.
  const alignment: 'recommended' | 'arguable' | 'misaligned' =
    result.verdictAlignment ?? (result.verdict === solution.verdict.recommended
      ? 'recommended'
      : result.verdict === solution.verdict.arguableAlternative
        ? 'arguable'
        : 'misaligned');

  const isClean = solution.findings.length === 0;
  const clauses =
    result.verdict === 'approve_with_conditions' && result.clauseIds?.length
      ? result.clauseIds.flatMap((id) => caseDef.clauses?.find((c) => c.id === id)?.text ?? [])
      : [];
  const conditionNote =
    result.verdict === 'approve_with_conditions' ? result.conditionNote : undefined;

  const sourceNames = new Map<string, string>([
    ...caseDef.documents.map((d) => [d.id, `${d.code}, ${d.title}`] as const),
    ...(caseDef.deskObject ? [[caseDef.deskObject.id, `The ${caseDef.deskObject.name}`] as const] : []),
    ...caseDef.people.map((p) => [`interview:${p.id}`, `Interview with ${p.name}`] as const),
  ]);
  const pinRegistry = buildPinRegistry(caseDef);
  const claimMap = new Map(caseDef.statementParts.claims.map((c) => [c.id, c.text]));
  const evidenceMap = new Map(caseDef.statementParts.evidence.map((e) => [e.id, e.text]));
  const findingById = new Map(solution.findings.map((sf) => [sf.id, sf]));

  const findings: HistoryFindingItem[] = [];
  if (result.firstFindings) {
    for (const item of result.firstFindings) {
      const sf = item.findingId ? findingById.get(item.findingId) : undefined;
      const seenSources = new Set<string>();
      const sources: string[] = [];
      for (const pid of item.pinIds) {
        const meta = pinRegistry.get(pid);
        const label = meta
          ? sourceNames.get(meta.sourceId) ?? `${meta.sourceCode}, ${meta.sourceTitle}`
          : pid;
        if (!seenSources.has(label)) {
          seenSources.add(label);
          sources.push(label);
        }
      }
      findings.push({
        title: sf?.title ?? 'Unsupported accusation',
        status: item.status,
        claim: claimMap.get(item.claimPartId ?? ''),
        evidence: evidenceMap.get(item.evidencePartId),
        sources,
        confidence: item.confidence,
      });
    }
  } else if (result.raised?.length) {
    for (const r of result.raised) {
      const sf = findingById.get(r.findingId);
      findings.push({
        title: sf?.title ?? r.findingId,
        status: 'raised',
        sources: [],
        confidence: r.confidence,
      });
    }
  }

  let summaryLine: string;
  if (isClean) {
    summaryLine =
      result.wronglyAccused === 0
        ? result.untested
          ? 'Your first report filed no findings on a clean supplier file, and showed no control at work.'
          : 'Your first report filed no findings, matching a clean supplier file.'
        : `Your first report raised ${result.wronglyAccused} unsupported accusation${result.wronglyAccused === 1 ? '' : 's'} on a clean file.`;
  } else {
    const misjudgedCount = Math.max(0, (result.raised?.length ?? result.caught) - result.caught);
    const parts = [
      `Your first report caught ${result.caught} of ${result.totalFindings} real problem${result.totalFindings === 1 ? '' : 's'}`,
    ];
    if (misjudgedCount > 0) parts.push(`partly identified ${misjudgedCount} more`);
    if (result.wronglyAccused > 0) {
      parts.push(
        `included ${result.wronglyAccused} false alarm${result.wronglyAccused === 1 ? '' : 's'}`
      );
    }
    summaryLine = `${parts.join(', ')}.`;
  }

  // What was knowable at the time vs what only unfolded afterwards.
  let inTheFiles: string;
  let knowableSources: string[];
  let yourCoverage: string;
  let notKnowableThen: string;

  if (solution.aftermath) {
    const target = findingById.get(solution.aftermath.findingId);
    knowableSources = target
      ? target.evidenceGroups.map((g) => sourceNames.get(g.sourceId) ?? g.sourceId)
      : [];
    inTheFiles = target
      ? `The issue behind this letter (“${target.title}”) was already documented in the original folder.`
      : 'The underlying risk behind this letter was present in the original folder.';
    if (news.raised === undefined) {
      yourCoverage = news.covered
        ? 'Your contract conditions covered this issue. The saved report does not say whether you raised it.'
        : 'The saved report does not say whether you raised this issue.';
    } else if (news.raised && news.covered) {
      yourCoverage = 'Your first report both raised this issue and included a contract condition that covered it.';
    } else if (news.raised && news.covered === false) {
      yourCoverage = 'Your first report raised this issue, though your contract conditions did not cover it.';
    } else if (news.raised) {
      yourCoverage = 'Your first report raised this issue before the client decided.';
    } else if (news.covered) {
      yourCoverage = 'Your contract conditions covered this issue even though your findings did not name it directly.';
    } else {
      yourCoverage = 'Your first report did not raise this issue.';
    }
    notKnowableThen =
      'How the supplier and client would actually behave months later — and whether trouble would strike in practice — could not be known when you filed.';
  } else if (isClean) {
    knowableSources = [];
    inTheFiles = 'Nothing in the original papers showed a defect; the supplier’s controls held up at the time of review.';
    yourCoverage =
      result.wronglyAccused === 0
        ? result.untested
          ? 'Your first report was right that there was no flaw, but it took the supplier’s word for it.'
          : 'Your first report rightly declined to invent a flaw.'
        : 'Your first report accused the supplier of a flaw the original papers did not show.';
    notKnowableThen =
      'The developments in this letter happened after your original review and could not have been predicted from the initial file.';
  } else {
    const allSources = new Set<string>();
    for (const sf of solution.findings) {
      for (const g of sf.evidenceGroups) {
        allSources.add(sourceNames.get(g.sourceId) ?? g.sourceId);
      }
    }
    knowableSources = [...allSources];
    inTheFiles =
      solution.findings.length === 1
        ? `The original folder documented one real problem (“${solution.findings[0].title}”).`
        : `The original folder documented ${solution.findings.length} real problems across the case papers.`;
    yourCoverage = `Your first report caught ${result.caught} of ${result.totalFindings} real problem${result.totalFindings === 1 ? '' : 's'}.`;
    notKnowableThen =
      'How the client’s next step would turn out afterwards only became visible when their post arrived.';
  }

  let reviewSummary: string | undefined;
  if (result.review?.filed && result.review.decision && news.review) {
    const actions = news.review.actions ?? DEFAULT_REVIEW_ACTIONS;
    const cited = result.review.citation ? news.review.evidence[result.review.citation] : undefined;
    reviewSummary = cited
      ? `Follow-up review filed: “${actions[result.review.decision]}” (citing ${cited.source}).`
      : `Follow-up review filed: “${actions[result.review.decision]}”.`;
  }

  const addressedIssue = !solution.aftermath ||
    (news.raised && (result.verdict === 'reject' || news.covered !== false));
  const soundAtTheTime =
    alignment !== 'misaligned' && result.wronglyAccused === 0 &&
    (isClean || (result.caught > 0 && addressedIssue));

  let hindsightNote: string;
  if (soundAtTheTime) {
    hindsightNote = `Your first report judged the file soundly on what was knowable at the time. A good decision can still meet an unlucky or awkward outcome later — your original score (${result.score} of 100) stands and is never rescored with hindsight.`;
  } else if (solution.aftermath && !news.raised && !news.covered) {
    hindsightNote = `The underlying gap was knowable from the original files, even though the exact turn of events months later could only be seen afterwards. Decisions are judged on what was knowable then, not on luck either way — your original score (${result.score} of 100) is never rescored with hindsight.`;
  } else {
    hindsightNote = `A good decision can still have an unlucky outcome, and a rushed decision can still get lucky afterwards. Your original score (${result.score} of 100) stays fixed to what was knowable when you filed and is never rescored with hindsight.`;
  }

  return {
    originalAdvice: {
      verdict: result.verdict,
      verdictLabel: VERDICT_LABELS[result.verdict],
      committeeVerdictLabel: VERDICT_LABELS[solution.verdict.recommended],
      alignment,
      score: result.score,
      clauses,
      conditionNote,
      rationale: result.rationale,
    },
    originalEvidence: {
      summaryLine,
      findings,
    },
    knowableAtTheTime: {
      inTheFiles,
      sources: knowableSources,
      yourCoverage,
      notKnowableThen,
    },
    eventualOutcome: {
      firstLetterSubject: news.subject,
      reviewSummary,
      // Strictly derived from `news.later`, which `readAftermath` only populates when `laterTold` is true.
      laterLetterSubject: news.later?.subject,
    },
    hindsightNote,
  };
}
