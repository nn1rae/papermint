import {
  acceptedFunctions,
  type CaughtFindingResult,
  type DebriefEvaluation,
  type MisjudgedFindingResult,
} from './evaluator';
import { CSF_FUNCTION_NAMES, CSF_FUNCTION_SCOPE } from './frameworks';
import type { NistCsfFunction, RiskLevel } from './types';

/** How the player did on one real problem. Without `rated` or `brief`, they missed it. */
export interface Judgement {
  /** The best fit, or the function that the player picked if the committee accepts it too. */
  csf: NistCsfFunction;
  /** Steps above (+) or below (−) the reference rating, and the function the player picked. */
  rated?: { likelihood: number; impact: number; csf: NistCsfFunction };
  /** They found it and put it in brief, so there is nothing to compare. */
  brief?: true;
}

const STEP: Record<RiskLevel, number> = { low: 0, medium: 1, high: 2 };
const MIN_REPEATS = 2;
const MAX_SHOWN = 3;

export function listJudgements(evaluation: DebriefEvaluation): Judgement[] {
  const judge = (
    { solutionFinding: sf, playerFinding: pf }: CaughtFindingResult | MisjudgedFindingResult,
    steps: { likelihoodDistance: number; impactDistance: number }
  ): Judgement => pf.brief ? { csf: sf.csfFunction, brief: true } : ({
    csf: acceptedFunctions(sf, evaluation.scoring.version).includes(pf.csfFunction) ? pf.csfFunction : sf.csfFunction,
    rated: {
      // A rating that stands beside the committee's is no steps off, so it is no habit to mend.
      likelihood: steps.likelihoodDistance && STEP[pf.likelihood] - STEP[sf.likelihood],
      impact: steps.impactDistance && STEP[pf.impact] - STEP[sf.impact],
      csf: pf.csfFunction,
    },
  });
  return [
    ...evaluation.caught.map((c) => judge(c, c.deductions)),
    ...evaluation.misjudged.map((m) => judge(m, m.breakdown)),
    ...evaluation.missed.map((sf) => ({ csf: sf.csfFunction })),
  ];
}

export type WeakSpotTopic =
  | 'likelihood_low'
  | 'likelihood_high'
  | 'impact_low'
  | 'impact_high'
  | 'missed_issues'
  | 'csf_misfile';

interface WeakSpotEntry {
  share: number;
  topic: WeakSpotTopic;
  text: string;
}

function collectWeakSpots(judgements: Judgement[]): WeakSpotEntry[] {
  const spots: WeakSpotEntry[] = [];
  const add = (
    count: number,
    total: number,
    minShare: number,
    topic: WeakSpotTopic,
    text: string
  ) => {
    if (count >= MIN_REPEATS && count / total >= minShare) {
      spots.push({ share: count / total, topic, text });
    }
  };

  const rated = judgements.flatMap((j) => (j.rated ? [j.rated] : []));
  const ratingAdvice = {
    likelihood: 'Ask what already stops it from happening, and whether it has happened before.',
    impact: 'Ask who gets hurt, and how badly, on a bad but realistic day.',
  };
  for (const part of ['likelihood', 'impact'] as const) {
    for (const [direction, sign] of [['low', -1], ['high', 1]] as const) {
      const count = rated.filter((r) => r[part] * sign > 0).length;
      const topic: WeakSpotTopic = `${part}_${direction}`;
      add(
        count,
        rated.length,
        1 / 3,
        topic,
        `You rated ${part} too ${direction} in ${count} of ${rated.length} findings. ${ratingAdvice[part]}`
      );
    }
  }

  for (const [code, name] of Object.entries(CSF_FUNCTION_NAMES)) {
    const all = judgements.filter((j) => j.csf === code);
    const missed = all.filter((j) => !j.rated && !j.brief).length;
    add(missed, all.length, 1 / 2, 'missed_issues', `You missed ${missed} of ${all.length} ${name} problems.`);
    const found = all.filter((j) => j.rated).length;
    const misfiled = all.filter((j) => j.rated && j.rated.csf !== code).length;
    add(
      misfiled,
      found,
      1 / 2,
      'csf_misfile',
      `You filed ${misfiled} of ${found} ${name} findings under another NIST CSF function. ${name}: ${CSF_FUNCTION_SCOPE[code as NistCsfFunction]}.`
    );
  }

  return spots.sort((a, b) => b.share - a.share).slice(0, MAX_SHOWN);
}

/** The slips that a player repeats, worst first. */
export function listWeakSpots(judgements: Judgement[]): string[] {
  return collectWeakSpots(judgements).map((s) => s.text);
}

/** Topics currently surfaced in "What to work on", so other panels need not repeat the same lesson. */
export function listWeakSpotTopics(judgements: Judgement[]): Set<WeakSpotTopic> {
  return new Set(collectWeakSpots(judgements).map((s) => s.topic));
}
