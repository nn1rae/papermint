import type { CaseResult } from './caseSelector';
import {
  ESSENTIAL_STAKE,
  MAX_CLAUSES,
  MAX_FINDING_POINTS,
  MISALIGNED_CAP,
  OPEN_RISK_CAP,
  VERDICT_LABELS,
  type DebriefEvaluation,
} from './evaluator';
import { CSF_FUNCTION_NAMES } from './frameworks';
import type {
  BoardConnection,
  CaseSolution,
  PlayerFinding,
  PlayerSubmission,
} from './types';

export type CommitteeJumpKind =
  | 'caught'
  | 'misjudged'
  | 'missed'
  | 'wrongly_accused'
  | 'duplicate'
  | 'verdict'
  | 'blank_page';

export interface CommitteeJumpTarget {
  targetId: string;
  kind: CommitteeJumpKind;
  label: string;
  /** When true, jumping here expands the finding's evidence/rating/controls details. */
  openDetails?: boolean;
}

export type ScoreReasonCode =
  | 'cap_applied'
  | 'wrong_verdict'
  | 'missed_issues'
  | 'wrongly_accused'
  | 'incomplete_proof'
  | 'misstated_finding'
  | 'unsupported_verdict'
  | 'arguable_verdict'
  | 'no_deciding_line'
  | 'untested_controls'
  | 'essential_condition'
  | 'missing_or_weak_conditions'
  | 'likelihood_rating'
  | 'impact_rating'
  | 'rating_distance'
  | 'confidence_stakes'
  | 'control_classification'
  | 'impact_statement';

interface ScoreReason {
  code: ScoreReasonCode;
  /** Raw-point weight for ranking what mattered most. Never displayed as an unproven /100 gain. */
  weight: number;
  shortLabel: string;
  summary: string;
  lesson: string;
  targets: CommitteeJumpTarget[];
}

export interface CommitteeNote {
  /** Two or three concise sentences explaining what held up, what mattered most and one lesson where supported. */
  sentences: string[];
  /** Ranked reasons behind any marks lost, derived from the same evaluation that awarded the score. */
  reasonCodes: ScoreReasonCode[];
  /** Direct jumps to the exact marked findings, missed issues or verdict explanation. */
  jumps: CommitteeJumpTarget[];
  /** Present when this report is a replay whose result differs from the recorded first run. */
  replayNote?: string;
}

export interface CommitteeNoteInput {
  solution: CaseSolution;
  findings: readonly PlayerFinding[];
  submission: PlayerSubmission;
  evaluation: DebriefEvaluation;
  strings?: ReadonlyMap<string, BoardConnection>;
  firstResult?: CaseResult;
}

/** Stable DOM ids linking the committee note to the exact items in "Your report, marked". */
export const markId = {
  caught: (playerFindingId: string) => `mark-caught-${playerFindingId}`,
  misjudged: (playerFindingId: string) => `mark-misjudged-${playerFindingId}`,
  missed: (solutionFindingId: string) => `mark-missed-${solutionFindingId}`,
  wrong: (playerFindingId: string) => `mark-wrong-${playerFindingId}`,
  duplicate: (playerFindingId: string) => `mark-duplicate-${playerFindingId}`,
  verdict: () => 'mark-verdict',
  blankPage: () => 'mark-blank-page',
} as const;

const REASON_PRIORITY: Record<ScoreReasonCode, number> = {
  cap_applied: 0,
  wrong_verdict: 1,
  missed_issues: 2,
  wrongly_accused: 3,
  incomplete_proof: 4,
  misstated_finding: 5,
  unsupported_verdict: 6,
  untested_controls: 6,
  arguable_verdict: 7,
  no_deciding_line: 7,
  essential_condition: 7,
  missing_or_weak_conditions: 8,
  likelihood_rating: 9,
  impact_rating: 10,
  rating_distance: 11,
  confidence_stakes: 12,
  control_classification: 13,
  impact_statement: 14,
};

function sameIds(saved: readonly string[] = [], current: readonly string[] = []): boolean {
  return saved.length === current.length && saved.every((id, i) => id === current[i]);
}

function isDifferentReplay(
  firstResult: CaseResult | undefined,
  evaluation: DebriefEvaluation,
  submission: PlayerSubmission
): boolean {
  if (!firstResult) return false;
  if (firstResult.score !== evaluation.normalizedScore) return true;
  if (firstResult.caught !== evaluation.caught.length) return true;
  if (firstResult.wronglyAccused !== evaluation.wronglyAccused.length) return true;
  if (firstResult.verdict !== undefined && firstResult.verdict !== submission.verdict) return true;
  // Equal marks can hide different advice. Older results may have no written record.
  if (firstResult.firstFindings) {
    if ((firstResult.rationale ?? '') !== submission.rationale.trim()) return true;
    if (submission.verdict === 'approve_with_conditions') {
      if ((firstResult.conditionNote ?? '') !== submission.conditions.trim()) return true;
      if (!sameIds(firstResult.clauseIds, submission.clauseIds)) return true;
    }
    const marked = [...evaluation.caught, ...evaluation.misjudged, ...evaluation.wronglyAccused];
    if (firstResult.firstFindings.length !== marked.length) return true;
    return firstResult.firstFindings.some((item, i) => {
      const { playerFinding: current } = marked[i];
      return (
        item.claimPartId !== current.claimPartId ||
        item.evidencePartId !== current.evidencePartId ||
        item.confidence !== current.confidence ||
        !sameIds(item.pinIds, current.pinIds)
      );
    });
  }
  return false;
}

function dedupeJumps(candidates: readonly CommitteeJumpTarget[], maxCount = 3): CommitteeJumpTarget[] {
  const seen = new Set<string>();
  const out: CommitteeJumpTarget[] = [];
  for (const jump of candidates) {
    if (seen.has(jump.targetId)) continue;
    seen.add(jump.targetId);
    out.push(jump);
    if (out.length >= maxCount) break;
  }
  return out;
}

function collectReasons({
  solution,
  findings,
  submission,
  evaluation,
  strings,
}: CommitteeNoteInput): ScoreReason[] {
  const { caught, misjudged, missed, wronglyAccused, verdictAlignment, scoring } = evaluation;
  const { isClean } = scoring;
  const playerVerdict = VERDICT_LABELS[submission.verdict];
  const recommendedVerdict = VERDICT_LABELS[solution.verdict.recommended];
  const reasons: ScoreReason[] = [];
  /** The wrong verdict on a clean supplier also costs some of the blank page. */
  const blankPageCut = evaluation.blankPagePoints === undefined
    ? 0
    : MAX_FINDING_POINTS - evaluation.blankPagePoints - evaluation.untestedCut;

  // 1. Misaligned verdict cap (v4+) or misaligned verdict without cap
  if (evaluation.cappedFrom !== undefined) {
    reasons.push({
      code: 'cap_applied',
      weight: evaluation.maxPossibleScore + 100,
      shortLabel: 'the verdict cap',
      summary: `your score was capped at ${MISALIGNED_CAP} because the evidence does not back “${playerVerdict}” over “${recommendedVerdict}”`,
      lesson: 'Match the final recommendation to the severity of what you proved—clients act on the verdict first.',
      targets: [
        {
          targetId: markId.verdict(),
          kind: 'verdict',
          label: 'Open verdict explanation',
        },
      ],
    });
  } else if (verdictAlignment === 'misaligned') {
    reasons.push({
      code: 'wrong_verdict',
      weight: evaluation.maxVerdictPoints + blankPageCut,
      shortLabel: 'the verdict',
      summary: `your verdict (“${playerVerdict}”) did not match the evidence—the committee recommended “${recommendedVerdict}”`,
      lesson: isClean
        ? 'When the paperwork holds up and shows no real flaw, approve the supplier rather than rejecting on caution alone.'
        : 'Tie the final recommendation to whether the gaps you proved can be fixed under conditions or rule the supplier out.',
      targets: [
        {
          targetId: markId.verdict(),
          kind: 'verdict',
          label: 'Open verdict explanation',
        },
      ],
    });
  } else if (evaluation.lineCut > 0) {
    // This version pays an arguable verdict in full, so the line is all that is missing.
    const clipped = submission.decidingPinId !== undefined;
    reasons.push({
      code: 'no_deciding_line',
      weight: evaluation.lineCut,
      shortLabel: 'the line that decides it',
      summary: clipped
        ? `the line that you clipped does not carry “${playerVerdict}”`
        : `you clipped no line for “${playerVerdict}” to rest on`,
      lesson:
        submission.verdict === 'approve'
          ? 'Before you approve, find the line that shows why nothing needs a condition.'
          : 'Before you reject, find the line that shows why a condition would not be enough.',
      targets: [
        {
          targetId: markId.verdict(),
          kind: 'verdict',
          label: 'Open verdict explanation',
        },
      ],
    });
  } else if (verdictAlignment === 'arguable' && scoring.baseVerdictPoints < evaluation.maxVerdictPoints) {
    reasons.push({
      code: 'arguable_verdict',
      weight: evaluation.maxVerdictPoints - scoring.baseVerdictPoints + blankPageCut,
      shortLabel: 'the verdict',
      summary: isClean
        ? `“${playerVerdict}” earned partial verdict credit, though the committee backed “${recommendedVerdict}” with no extra conditions`
        : `“${playerVerdict}” was an arguable alternative rather than the committee’s preferred “${recommendedVerdict}”`,
      lesson: isClean
        ? 'Save conditions for proved defects; when the controls hold up, clean approval carries the strongest case.'
        : `Weigh whether the evidence supports “${recommendedVerdict}” more cleanly than “${playerVerdict}” before sealing the report.`,
      targets: [
        {
          targetId: markId.verdict(),
          kind: 'verdict',
          label: 'Open verdict explanation',
        },
      ],
    });
  }

  // 2. Unsupported verdict credit cap (no real problem in findings on a non-clean case)
  if (scoring.unsupportedVerdictCut > 0 && !isClean) {
    reasons.push({
      code: 'unsupported_verdict',
      weight: scoring.unsupportedVerdictCut,
      shortLabel: 'unsupported verdict credit',
      summary: `with no real problem established in your findings, verdict credit was capped at 3 of ${evaluation.maxVerdictPoints}`,
      lesson: 'Back your recommendation with at least one proved finding from two independent sources.',
      targets: [
        {
          targetId: markId.verdict(),
          kind: 'verdict',
          label: 'Open verdict explanation',
        },
      ],
    });
  }
  // And its twin on a clean supplier: the board does not show the controls at work.
  if (evaluation.untestedCut > 0) {
    const shown = evaluation.testedControls?.length ?? 0;
    reasons.push({
      code: 'untested_controls',
      weight: evaluation.untestedCut + scoring.unsupportedVerdictCut,
      shortLabel: 'untested controls',
      summary:
        shown === 0
          ? 'your board did not show any of the supplier’s controls at work'
          : `your board showed ${shown} of the supplier’s ${solution.workingControls.length} controls at work`,
      lesson: 'Before you call a supplier sound, pin each control from two sources: what was promised, and a day when it held.',
      targets: [
        {
          targetId: markId.blankPage(),
          kind: 'blank_page',
          label: 'Open the blank page',
        },
      ],
    });
  }
  const { essentialsLeftOut, worstLeftOpen, openRiskCappedFrom } = evaluation;
  if (essentialsLeftOut.length + worstLeftOpen.length > 0) {
    const capped = openRiskCappedFrom !== undefined;
    reasons.push({
      code: 'essential_condition',
      // The cap is what set the score, so it comes first.
      weight: capped ? evaluation.maxPossibleScore : ESSENTIAL_STAKE,
      shortLabel: 'a missing condition',
      summary:
        (essentialsLeftOut.length > 0
          ? 'you left out a condition that this advice cannot do without'
          : 'you left one of the worst problems without a condition when you had a place for it') +
        (capped ? `, and that holds a report to ${OPEN_RISK_CAP}` : ''),
      lesson:
        essentialsLeftOut.length > 0
          ? 'Before you file, ask what could still go wrong if the supplier kept only what you picked.'
          : 'Give your conditions to the worst problems first, and let the smaller ones wait.',
      targets: [
        {
          targetId: markId.verdict(),
          kind: 'verdict',
          label: 'Open verdict and conditions',
        },
      ],
    });
  }
  if (scoring.clauseDeduction > 0) {
    const weak = scoring.weakClausesPicked ?? 0;
    const missing = scoring.missingClausesCount ?? 0;
    const strong = scoring.strongClausesPicked ?? 0;
    let summary: string;
    if (weak > 0 && missing === 0) {
      summary =
        weak === 1
          ? 'one of your contract conditions was too weak to close a real gap'
          : `${weak} of your contract conditions were weak picks rather than targeted fixes`;
    } else if (missing > 0 && weak === 0) {
      summary =
        missing === 1
          ? 'you left one contract condition unused instead of picking a third strong fix'
          : `you picked only ${strong} of ${MAX_CLAUSES} strong contract conditions`;
    } else if (weak > 0 && missing > 0) {
      summary = `only ${strong} of ${MAX_CLAUSES} contract conditions targeted a real gap (the rest were weak or left blank)`;
    } else {
      summary = 'your contract conditions did not match the strongest terms for these findings';
    }
    reasons.push({
      code: 'missing_or_weak_conditions',
      weight: scoring.clauseDeduction,
      shortLabel: 'contract conditions',
      summary,
      lesson: 'Pair conditional approval with three specific contract clauses that directly close the findings you proved.',
      targets: [
        {
          targetId: markId.verdict(),
          kind: 'verdict',
          label: 'Open verdict and conditions',
        },
      ],
    });
  }

  // 3. Missed real problems
  if (missed.length > 0) {
    const spottedCount = strings ? missed.filter((sf) => strings.has(sf.id)).length : 0;
    let summary: string;
    if (missed.length === 1) {
      const [only] = missed;
      summary =
        spottedCount === 1
          ? `you left “${only.title}” out of the report even though you linked its papers on the board`
          : `you missed a real problem (“${only.title}”)`;
    } else if (spottedCount === missed.length) {
      summary = `you left ${missed.length} real problems out of the report even though you linked them on the board`;
    } else if (spottedCount > 0) {
      summary = `you missed ${missed.length} real problems (${spottedCount} of them already linked on your board)`;
    } else {
      summary = `you missed ${missed.length} real problems`;
    }
    reasons.push({
      code: 'missed_issues',
      weight: missed.length * MAX_FINDING_POINTS,
      shortLabel: missed.length === 1 ? 'a missed issue' : 'missed issues',
      summary,
      lesson:
        spottedCount > 0
          ? 'Turn the contradictions you already linked on the board into written findings before filing.'
          : 'Test each supplier claim against operational records and interviews so real gaps do not slip past.',
      targets: missed.slice(0, 2).map((sf) => ({
        targetId: markId.missed(sf.id),
        kind: 'missed' as const,
        label: strings?.has(sf.id)
          ? `Open spotted issue: “${sf.title}”`
          : `Open missed issue: “${sf.title}”`,
        openDetails: true,
      })),
    });
  }

  // 4. Unsupported accusations (false alarms / misread working controls)
  if (wronglyAccused.length > 0) {
    const penaltyTotal = wronglyAccused.reduce((sum, w) => sum + w.penaltyPoints, 0);
    const certainCount = wronglyAccused.filter((w) => w.playerFinding.confidence === 'certain').length;
    const sorted = [...wronglyAccused].sort((a, b) => b.penaltyPoints - a.penaltyPoints);
    const certainTail =
      certainCount > 0
        ? `, made steeper by marking ${wronglyAccused.length === 1 ? 'it' : certainCount === 1 ? 'one' : 'them'} “certain”`
        : '';
    let summary: string;
    if (wronglyAccused.length === 1) {
      const [only] = wronglyAccused;
      if (only.kind === 'working_control') {
        summary = `you raised an unsupported accusation against a working control${only.matchedWorkingControlTitle ? ` (${only.matchedWorkingControlTitle})` : ''}${certainTail}`;
      } else if (only.kind === 'false_alarm') {
        summary = `you filed a false alarm${only.matchedFalseAlarmTitle ? ` (${only.matchedFalseAlarmTitle})` : ''}${certainTail}`;
      } else {
        summary = `you filed an unsupported accusation that the pinned papers did not prove${certainTail}`;
      }
    } else {
      summary = `${wronglyAccused.length} unsupported accusations cost heavy marks${certainTail}`;
    }
    reasons.push({
      code: 'wrongly_accused',
      weight: penaltyTotal,
      shortLabel: wronglyAccused.length === 1 ? 'an unsupported accusation' : 'unsupported accusations',
      summary,
      lesson:
        certainCount > 0
          ? 'Check whether a benign explanation or working control already answers a concern—and save “certain” for ironclad proof.'
          : 'Before filing a finding, check whether a benign explanation or working control already explains what looks odd.',
      targets: sorted.slice(0, 2).map((w) => ({
        targetId: markId.wrong(w.playerFinding.id),
        kind: 'wrongly_accused' as const,
        label: `Open finding ${findings.indexOf(w.playerFinding) + 1}`,
      })),
    });
  }

  // 5. Misjudged findings — grouped by primary demoting reason, plus confidence cut where applied
  const incompleteProof = misjudged.filter((m) => !m.breakdown.proven);
  const misstatedOnly = misjudged.filter(
    (m) => m.breakdown.proven && (!m.breakdown.claimMatch || !m.breakdown.evidencePartMatch)
  );
  const demotedByRating = misjudged.filter(
    (m) =>
      m.breakdown.proven &&
      m.breakdown.claimMatch &&
      m.breakdown.evidencePartMatch &&
      (m.breakdown.likelihoodDistance > 1 || m.breakdown.impactDistance > 1)
  );

  if (incompleteProof.length > 0) {
    const weight = incompleteProof.reduce((sum, m) => sum + (MAX_FINDING_POINTS - m.pointsAwarded), 0);
    const hasZeroSources = incompleteProof.some((m) => m.breakdown.matchedGroupCount === 0);
    const hasAlsoWording = incompleteProof.some(
      (m) => !m.breakdown.claimMatch || !m.breakdown.evidencePartMatch
    );
    // These say which fact is missing, so counting sources would contradict them.
    const listsFacts = evaluation.scoring.version >= 7 && incompleteProof.some((m) => m.solutionFinding.proof);
    let summary: string;
    if (incompleteProof.length === 1) {
      const [only] = incompleteProof;
      const proofPart = listsFacts
        ? only.breakdown.factsShown > 0
          ? 'the pinned records proved only part of it'
          : 'the pinned records did not prove it'
        : only.breakdown.matchedGroupCount === 0
          ? 'the pinned records did not support it'
          : 'it relied on one supporting source instead of two';
      summary = `“${only.solutionFinding.title}” fell short because ${proofPart}${hasAlsoWording ? ' and the wording did not match' : ''}`;
    } else {
      summary = listsFacts
        ? `${incompleteProof.length} findings said more than their pins proved`
        : hasZeroSources
        ? `${incompleteProof.length} findings lacked supporting records`
        : `${incompleteProof.length} findings each relied on a single supporting source`;
    }
    reasons.push({
      code: 'incomplete_proof',
      weight,
      shortLabel: 'incomplete proof',
      summary,
      lesson: listsFacts
        ? 'Before filing, match every fact in your sentence to a line that shows it.'
        : 'Pin supporting evidence from two separate sources on every finding before filing.',
      targets: incompleteProof.slice(0, 2).map((m) => ({
        targetId: markId.misjudged(m.playerFinding.id),
        kind: 'misjudged' as const,
        label: `Open “${m.solutionFinding.title}”`,
        openDetails: true,
      })),
    });
  }

  if (misstatedOnly.length > 0) {
    const weight = misstatedOnly.reduce((sum, m) => sum + (MAX_FINDING_POINTS - m.pointsAwarded), 0);
    const summary =
      misstatedOnly.length === 1
        ? `on “${misstatedOnly[0].solutionFinding.title}” the claim or evidence wording did not match what the papers proved`
        : `on ${misstatedOnly.length} findings the claim or evidence wording did not match the papers`;
    reasons.push({
      code: 'misstated_finding',
      weight,
      shortLabel: 'finding wording',
      summary,
      lesson: 'Match “They told us” and “The evidence shows” strictly to the contradiction your pins prove.',
      targets: misstatedOnly.slice(0, 2).map((m) => ({
        targetId: markId.misjudged(m.playerFinding.id),
        kind: 'misjudged' as const,
        label: `Open “${m.solutionFinding.title}”`,
        openDetails: true,
      })),
    });
  }

  // 6. Likelihood and impact ratings (caught deductions, 2-step misjudged demotions and v4+ partial-credit cuts)
  const caughtLikelihood = caught.filter((c) => c.deductions.likelihoodPoints > 0);
  const misjudgedLikelihoodDemoted = misjudged.filter((m) => m.breakdown.likelihoodDistance > 1);
  const misjudgedLikelihoodStep = misjudged.filter(
    (m) => m.breakdown.likelihoodDistance === 1 && m.breakdown.ratingCost > 0
  );
  if (
    caughtLikelihood.length > 0 ||
    misjudgedLikelihoodDemoted.length > 0 ||
    misjudgedLikelihoodStep.length > 0
  ) {
    const weight =
      caughtLikelihood.reduce((sum, c) => sum + c.deductions.likelihoodPoints, 0) +
      misjudgedLikelihoodDemoted.reduce((sum, m) => {
        const onlyRating = demotedByRating.includes(m);
        if (!onlyRating) return sum + Math.max(m.breakdown.ratingCost, 6);
        const lost = MAX_FINDING_POINTS - m.pointsAwarded;
        return sum + (m.breakdown.impactDistance > 1 ? Math.ceil(lost / 2) : lost);
      }, 0) +
      misjudgedLikelihoodStep.length * 3;
    const targets: CommitteeJumpTarget[] = [
      ...misjudgedLikelihoodDemoted.map((m) => ({
        targetId: markId.misjudged(m.playerFinding.id),
        kind: 'misjudged' as const,
        label: `Open “${m.solutionFinding.title}”`,
        openDetails: true,
      })),
      ...caughtLikelihood.map((c) => ({
        targetId: markId.caught(c.playerFinding.id),
        kind: 'caught' as const,
        label: `Open “${c.solutionFinding.title}”`,
        openDetails: true,
      })),
      ...misjudgedLikelihoodStep.map((m) => ({
        targetId: markId.misjudged(m.playerFinding.id),
        kind: 'misjudged' as const,
        label: `Open “${m.solutionFinding.title}”`,
        openDetails: true,
      })),
    ];
    let summary: string;
    const total =
      caughtLikelihood.length + misjudgedLikelihoodDemoted.length + misjudgedLikelihoodStep.length;
    if (misjudgedLikelihoodDemoted.length === 1 && total === 1) {
      const [only] = misjudgedLikelihoodDemoted;
      summary = `rating likelihood two steps off (${only.playerFinding.likelihood} instead of ${only.solutionFinding.likelihood}) on “${only.solutionFinding.title}” kept it from counting as a full catch`;
    } else if (caughtLikelihood.length === 1 && total === 1) {
      const [only] = caughtLikelihood;
      summary = `your likelihood rating on “${only.solutionFinding.title}” was ${only.playerFinding.likelihood} instead of ${only.solutionFinding.likelihood}`;
    } else if (misjudgedLikelihoodStep.length === 1 && total === 1) {
      const [only] = misjudgedLikelihoodStep;
      summary = `your likelihood rating on “${only.solutionFinding.title}” (${only.playerFinding.likelihood} instead of ${only.solutionFinding.likelihood}) further reduced partial credit`;
    } else {
      summary = `your likelihood ratings were off the committee’s view on ${total} findings`;
    }
    reasons.push({
      code: 'likelihood_rating',
      weight,
      shortLabel: 'likelihood',
      summary,
      lesson:
        misjudgedLikelihoodDemoted.length > 0
          ? 'Judge likelihood from what already stops the failure and whether it has happened before—two steps off loses full credit.'
          : 'Judge likelihood from what already prevents the failure and whether it has happened before.',
      targets: targets.slice(0, 2),
    });
  }

  const caughtImpact = caught.filter((c) => c.deductions.impactPoints > 0);
  const misjudgedImpactDemoted = misjudged.filter((m) => m.breakdown.impactDistance > 1);
  const misjudgedImpactStep = misjudged.filter(
    (m) => m.breakdown.impactDistance === 1 && m.breakdown.ratingCost > 0
  );
  if (
    caughtImpact.length > 0 ||
    misjudgedImpactDemoted.length > 0 ||
    misjudgedImpactStep.length > 0
  ) {
    const weight =
      caughtImpact.reduce((sum, c) => sum + c.deductions.impactPoints, 0) +
      misjudgedImpactDemoted.reduce((sum, m) => {
        const onlyRating = demotedByRating.includes(m);
        if (!onlyRating) return sum + Math.max(m.breakdown.ratingCost, 6);
        const lost = MAX_FINDING_POINTS - m.pointsAwarded;
        return sum + (m.breakdown.likelihoodDistance > 1 ? Math.floor(lost / 2) : lost);
      }, 0) +
      misjudgedImpactStep.length * 3;
    const targets: CommitteeJumpTarget[] = [
      ...misjudgedImpactDemoted.map((m) => ({
        targetId: markId.misjudged(m.playerFinding.id),
        kind: 'misjudged' as const,
        label: `Open “${m.solutionFinding.title}”`,
        openDetails: true,
      })),
      ...caughtImpact.map((c) => ({
        targetId: markId.caught(c.playerFinding.id),
        kind: 'caught' as const,
        label: `Open “${c.solutionFinding.title}”`,
        openDetails: true,
      })),
      ...misjudgedImpactStep.map((m) => ({
        targetId: markId.misjudged(m.playerFinding.id),
        kind: 'misjudged' as const,
        label: `Open “${m.solutionFinding.title}”`,
        openDetails: true,
      })),
    ];
    let summary: string;
    const total =
      caughtImpact.length + misjudgedImpactDemoted.length + misjudgedImpactStep.length;
    if (misjudgedImpactDemoted.length === 1 && total === 1) {
      const [only] = misjudgedImpactDemoted;
      summary = `rating impact two steps off (${only.playerFinding.impact} instead of ${only.solutionFinding.impact}) on “${only.solutionFinding.title}” kept it from counting as a full catch`;
    } else if (caughtImpact.length === 1 && total === 1) {
      const [only] = caughtImpact;
      summary = `your impact rating on “${only.solutionFinding.title}” was ${only.playerFinding.impact} instead of ${only.solutionFinding.impact}`;
    } else if (misjudgedImpactStep.length === 1 && total === 1) {
      const [only] = misjudgedImpactStep;
      summary = `your impact rating on “${only.solutionFinding.title}” (${only.playerFinding.impact} instead of ${only.solutionFinding.impact}) further reduced partial credit`;
    } else {
      summary = `your impact ratings were off the committee’s view on ${total} findings`;
    }
    reasons.push({
      code: 'impact_rating',
      weight,
      shortLabel: 'impact',
      summary,
      lesson:
        misjudgedImpactDemoted.length > 0
          ? 'Judge impact by who gets harmed and what the client can no longer do on a realistic bad day—two steps off loses full credit.'
          : 'Judge impact by who gets harmed and what the client can no longer do on a realistic bad day.',
      targets: targets.slice(0, 2),
    });
  }

  // Older scoring versions (v1–v3): a single flat -1 when BOTH likelihood & impact were 1 step off on a caught finding
  const sharedRatingCaught = caught.filter(
    (c) => c.deductions.ratingPoints > 0 && c.deductions.likelihoodPoints === 0 && c.deductions.impactPoints === 0
  );
  if (sharedRatingCaught.length > 0) {
    const weight = sharedRatingCaught.reduce((sum, c) => sum + c.deductions.ratingPoints, 0);
    const summary =
      sharedRatingCaught.length === 1
        ? `your likelihood and impact ratings on “${sharedRatingCaught[0].solutionFinding.title}” were each a step off the committee’s view`
        : `your likelihood and impact ratings were each a step off on ${sharedRatingCaught.length} findings`;
    reasons.push({
      code: 'rating_distance',
      weight,
      shortLabel: 'risk ratings',
      summary,
      lesson: 'Check both how easily the failure occurs and how badly it hurts on a realistic bad day.',
      targets: sharedRatingCaught.slice(0, 2).map((c) => ({
        targetId: markId.caught(c.playerFinding.id),
        kind: 'caught' as const,
        label: `Open “${c.solutionFinding.title}”`,
        openDetails: true,
      })),
    });
  }

  // 7. Confidence stakes (cautious caught findings and/or overconfident misjudged findings)
  const caughtConfidence = caught.filter((c) => c.deductions.confidence > 0);
  const misjudgedConfidence = misjudged.filter((m) => m.breakdown.confidenceCut > 0);
  if (caughtConfidence.length > 0 || misjudgedConfidence.length > 0) {
    const weight =
      caughtConfidence.reduce((sum, c) => sum + c.deductions.confidence, 0) +
      misjudgedConfidence.reduce((sum, m) => sum + m.breakdown.confidenceCut, 0);
    const targets: CommitteeJumpTarget[] = [
      ...caughtConfidence.map((c) => ({
        targetId: markId.caught(c.playerFinding.id),
        kind: 'caught' as const,
        label: `Open “${c.solutionFinding.title}”`,
      })),
      ...misjudgedConfidence.map((m) => ({
        targetId: markId.misjudged(m.playerFinding.id),
        kind: 'misjudged' as const,
        label: `Open “${m.solutionFinding.title}”`,
      })),
    ];
    let summary: string;
    let lesson: string;
    // No line said these outright, so more confidence would not have been the answer.
    const inferred = caughtConfidence.filter((c) => c.isInference);
    const hedged = caughtConfidence.filter((c) => !c.isInference);
    if (inferred.length > 0 && hedged.length + misjudgedConfidence.length === 0) {
      summary = inferred.length === 1
        ? `no line in your proof of “${inferred[0].solutionFinding.title}” says it outright, so it paid less than full marks`
        : `${inferred.length} sound findings rested on an inference, so they paid less than full marks`;
      lesson = 'Before you write “certain”, ask which line says so. If none does, the word is “likely”.';
    } else if (hedged.length > 0 && misjudgedConfidence.length === 0) {
      if (hedged.length === 1) {
        const [only] = hedged;
        summary = `you marked “${only.solutionFinding.title}” as “${only.playerFinding.confidence}” instead of “certain”, so it paid less than full marks`;
      } else {
        summary = `you rated confidence below “certain” on ${hedged.length} sound findings, leaving marks on the table`;
      }
      lesson = 'When your pins say a thing outright, mark it “certain” to collect full credit.';
    } else if (misjudgedConfidence.length > 0 && hedged.length === 0) {
      if (misjudgedConfidence.length === 1) {
        const [only] = misjudgedConfidence;
        summary = `marking “${only.solutionFinding.title}” as “${only.playerFinding.confidence}” cut its partial credit`;
      } else {
        summary = `high confidence on ${misjudgedConfidence.length} partly right findings cut their partial credit`;
      }
      lesson = 'Save “certain” for findings with two matching sources and solid ratings; step confidence down when proof is thin.';
    } else {
      summary = 'your confidence ratings left marks on sound findings while cutting partial credit on shaky ones';
      lesson = 'Match confidence to the proof—mark ironclad two-source findings “certain” and keep shaky ones at “likely” or “hunch”.';
    }
    reasons.push({
      code: 'confidence_stakes',
      weight,
      shortLabel: 'confidence',
      summary,
      lesson,
      targets: targets.slice(0, 2),
    });
  }

  // 8. Control classification (NIST CSF function on caught findings)
  const caughtCsf = caught.filter((c) => c.deductions.csfFunction > 0);
  if (caughtCsf.length > 0) {
    const weight = caughtCsf.reduce((sum, c) => sum + c.deductions.csfFunction, 0);
    const summary =
      caughtCsf.length === 1
        ? `you filed “${caughtCsf[0].solutionFinding.title}” under NIST CSF ${CSF_FUNCTION_NAMES[caughtCsf[0].playerFinding.csfFunction!]} rather than ${CSF_FUNCTION_NAMES[caughtCsf[0].solutionFinding.csfFunction]}`
        : `your NIST CSF control classification missed the best-fitting function on ${caughtCsf.length} findings`;
    reasons.push({
      code: 'control_classification',
      weight,
      shortLabel: 'control classification',
      summary,
      lesson:
        'Pick the NIST CSF function by what the failing control is meant to do—governing, identifying, protecting, detecting, responding or recovering.',
      targets: caughtCsf.slice(0, 2).map((c) => ({
        targetId: markId.caught(c.playerFinding.id),
        kind: 'caught' as const,
        label: `Open “${c.solutionFinding.title}”`,
        openDetails: true,
      })),
    });
  }

  // 9. "It matters because" statement mismatch on caught findings
  const caughtImpactPart = caught.filter((c) => c.deductions.impactStatement > 0);
  if (caughtImpactPart.length > 0) {
    const weight = caughtImpactPart.reduce((sum, c) => sum + c.deductions.impactStatement, 0);
    const summary =
      caughtImpactPart.length === 1
        ? `“It matters because” on “${caughtImpactPart[0].solutionFinding.title}” did not match the sharpest consequence`
        : `“It matters because” missed the sharpest consequence on ${caughtImpactPart.length} findings`;
    reasons.push({
      code: 'impact_statement',
      weight,
      shortLabel: 'impact wording',
      summary,
      lesson: 'Choose the “It matters because” line that spells out the direct operational or data harm from the gap.',
      targets: caughtImpactPart.slice(0, 2).map((c) => ({
        targetId: markId.caught(c.playerFinding.id),
        kind: 'caught' as const,
        label: `Open “${c.solutionFinding.title}”`,
      })),
    });
  }

  reasons.sort((a, b) => {
    if (b.weight !== a.weight) return b.weight - a.weight;
    return REASON_PRIORITY[a.code] - REASON_PRIORITY[b.code];
  });

  return reasons;
}

function buildHeldUpSentence(
  solution: CaseSolution,
  submission: PlayerSubmission,
  evaluation: DebriefEvaluation
): string {
  const { caught, misjudged, wronglyAccused, duplicates, verdictAlignment, scoring } = evaluation;
  const totalProblems = solution.findings.length;
  const playerVerdict = VERDICT_LABELS[submission.verdict];
  const dupClause =
    duplicates.length > 0
      ? `; your repeated ${duplicates.length === 1 ? 'finding' : 'findings'} cost nothing`
      : '';

  if (scoring.isClean) {
    if (evaluation.totalScore === evaluation.maxPossibleScore) {
      return evaluation.testedControls
        ? 'Nothing in the file was broken, and your board shows how you know.'
        : 'Nothing in the file was broken, and you resisted inventing a finding.';
    }
    if (wronglyAccused.length === 0 && evaluation.isUntested) {
      return `The supplier’s paperwork held up, but your report took their word for it${dupClause}.`;
    }
    if (wronglyAccused.length === 0) {
      return `The supplier’s paperwork held up, so leaving findings empty was right${dupClause}.`;
    }
    if (verdictAlignment === 'recommended') {
      return `Your verdict (“${playerVerdict}”) matched a clean supplier, though the file had no real defect to report${dupClause}.`;
    }
    if (verdictAlignment === 'arguable') {
      return `There was no real defect in the file; “${playerVerdict}” earned partial verdict credit, though unsupported accusations undermined it${dupClause}.`;
    }
    return `There was no real defect in the file, and neither your findings nor your verdict held up${dupClause}.`;
  }

  if (evaluation.totalScore === evaluation.maxPossibleScore) {
    const verdictHeld = evaluation.verdictStands
      ? 'your verdict stands, though the committee would have said something else'
      : 'your verdict matched the evidence';
    return totalProblems === 1
      ? `Your finding held up in full, and ${verdictHeld}.`
      : `All ${totalProblems} findings held up in full, and ${verdictHeld}.`;
  }

  if (evaluation.normalizedScore === 100 && evaluation.totalScore < evaluation.maxPossibleScore) {
    return `Your report rounded to 100, with your core findings and verdict holding up${dupClause}.`;
  }

  if (evaluation.cappedFrom !== undefined) {
    if (caught.length === totalProblems) {
      return totalProblems === 1
        ? `Your finding held up on the evidence, enough for ${evaluation.cappedFrom} before the verdict${dupClause}.`
        : `All ${totalProblems} findings held up on the evidence, enough for ${evaluation.cappedFrom} before the verdict${dupClause}.`;
    }
    if (caught.length > 0) {
      return `${caught.length} of ${totalProblems} real problems held up, enough for ${evaluation.cappedFrom} before the verdict${dupClause}.`;
    }
    return `Your report earned ${evaluation.cappedFrom} on partial findings before the verdict${dupClause}.`;
  }

  if (caught.length === totalProblems) {
    if (verdictAlignment === 'recommended' && wronglyAccused.length === 0) {
      return totalProblems === 1
        ? `Your finding and verdict both held up${dupClause}.`
        : `All ${totalProblems} findings and your verdict held up${dupClause}.`;
    }
    if (verdictAlignment === 'recommended') {
      return totalProblems === 1
        ? `Your finding held up and you chose the right verdict${dupClause}.`
        : `You caught all ${totalProblems} real problems and chose the right verdict${dupClause}.`;
    }
    if (verdictAlignment === 'arguable') {
      return totalProblems === 1
        ? `Your finding held up and your verdict was defensible${dupClause}.`
        : `You caught all ${totalProblems} real problems and reached a defensible verdict${dupClause}.`;
    }
    return totalProblems === 1
      ? `Your finding held up, even though the verdict did not follow${dupClause}.`
      : `You caught all ${totalProblems} real problems, even though the verdict did not follow${dupClause}.`;
  }

  if (caught.length > 0) {
    if (verdictAlignment === 'recommended') {
      return `${caught.length} of ${totalProblems} real problems held up alongside the right verdict${dupClause}.`;
    }
    if (verdictAlignment === 'arguable') {
      return `${caught.length} of ${totalProblems} real problems held up with an arguable verdict${dupClause}.`;
    }
    return `${caught.length} of ${totalProblems} real problems held up${dupClause}.`;
  }

  if (misjudged.length > 0) {
    const partial =
      misjudged.length === 1 ? 'one finding was' : `${misjudged.length} findings were`;
    if (verdictAlignment === 'recommended') {
      return `Your verdict was right and ${partial} on the right track, though none held up in full${dupClause}.`;
    }
    return `${partial.charAt(0).toUpperCase() + partial.slice(1)} on the right track, though none held up in full${dupClause}.`;
  }

  if (verdictAlignment === 'recommended') {
    return `You chose the committee’s verdict (“${playerVerdict}”), but your report established no real problem${dupClause}.`;
  }
  if (verdictAlignment === 'arguable') {
    return `“${playerVerdict}” was a defensible verdict, but your report established no real problem${dupClause}.`;
  }
  return `Nothing in this report held up${dupClause}.`;
}

function buildMainReasonSentence(
  reasons: readonly ScoreReason[],
  evaluation: DebriefEvaluation
): string {
  const { duplicates, scoring } = evaluation;

  if (evaluation.totalScore === evaluation.maxPossibleScore) {
    if (scoring.isClean) {
      return 'Approving the supplier without caveats earned full marks.';
    }
    if (duplicates.length > 0) {
      return `Your repeated ${duplicates.length === 1 ? 'finding' : 'findings'} neither earned nor cost points, and the committee had nothing to deduct.`;
    }
    return 'The committee had nothing to deduct.';
  }

  if (reasons.length === 0) {
    return 'The committee deducted marks below the full score.';
  }

  const [first, second] = reasons;

  if (first.code === 'cap_applied') {
    if (second) {
      return `${first.summary.charAt(0).toUpperCase() + first.summary.slice(1)}, so that verdict mattered more than ${second.shortLabel}.`;
    }
    return `${first.summary.charAt(0).toUpperCase() + first.summary.slice(1)}.`;
  }

  if (evaluation.normalizedScore === 100 && evaluation.totalScore < evaluation.maxPossibleScore) {
    return `A small deduction (${first.summary}) was too slight to lower the rounded score.`;
  }

  if (reasons.length === 1) {
    if (scoring.flooredAtZero) {
      return `Penalties pushed the raw tally below zero before the score floor stopped it because ${first.summary}.`;
    }
    return `The only deduction was ${first.shortLabel}: ${first.summary}.`;
  }

  if (scoring.flooredAtZero) {
    return `Most of the damage came from ${first.shortLabel} (${first.summary}), with ${second.shortLabel} also weighing down the tally until it hit the zero floor.`;
  }

  if (first.weight === second.weight) {
    const tied = reasons.filter((r) => r.weight === first.weight);
    if (tied.length > 2) {
      const labels = tied.map((r) => r.shortLabel);
      return `The largest deductions were tied between ${labels.slice(0, -1).join(', ')} and ${labels.at(-1)}.`;
    }
    return `The largest deductions were for ${first.shortLabel} (${first.summary}) and ${second.shortLabel} (${second.summary}).`;
  }

  if (reasons.length === 2) {
    return `What mattered most was that ${first.summary}, though ${second.shortLabel} also cost marks.`;
  }

  return `What mattered most was that ${first.summary}, with further deductions including ${second.shortLabel}.`;
}

/**
 * Builds the short committee note shown beside or below the score on the debrief cover.
 * Every reason is derived strictly from the same DebriefEvaluation that awarded the score.
 */
export function buildCommitteeNote(input: CommitteeNoteInput): CommitteeNote {
  const { solution, submission, evaluation, firstResult } = input;
  const reasons = collectReasons(input);

  const sentences: string[] = [
    buildHeldUpSentence(solution, submission, evaluation),
    buildMainReasonSentence(reasons, evaluation),
  ];

  if (evaluation.totalScore < evaluation.maxPossibleScore && reasons.length > 0) {
    sentences.push(reasons[0].lesson);
  }

  let jumps: CommitteeJumpTarget[];
  if (reasons.length > 0) {
    jumps = dedupeJumps(reasons.flatMap((r) => r.targets), 3);
  } else {
    const fallback: CommitteeJumpTarget[] = [];
    if (evaluation.caught.length > 0) {
      const [firstCaught] = evaluation.caught;
      fallback.push({
        targetId: markId.caught(firstCaught.playerFinding.id),
        kind: 'caught',
        label: `Open “${firstCaught.solutionFinding.title}”`,
      });
    }
    if (evaluation.duplicates.length > 0) {
      fallback.push({
        targetId: markId.duplicate(evaluation.duplicates[0].playerFinding.id),
        kind: 'duplicate',
        label: 'Open repeated finding',
      });
    }
    fallback.push({
      targetId: markId.verdict(),
      kind: 'verdict',
      label: 'Open verdict explanation',
    });
    jumps = dedupeJumps(fallback, 2);
  }

  const replayNote = isDifferentReplay(firstResult, evaluation, submission)
    ? `This note marks this replay; your first run (${firstResult!.score} of 100) still stands in your track record.`
    : undefined;

  return {
    sentences,
    reasonCodes: reasons.map((r) => r.code),
    jumps,
    replayNote,
  };
}
