import type { DebriefEvaluation } from './evaluator';
import { CSF_FUNCTION_NAMES, CSF_FUNCTION_SCOPE } from './frameworks';
import type { NistCsfFunction, RiskLevel } from './types';

/** How the player did on one real problem. Without `rated`, they missed it. */
export interface Judgement {
  csf: NistCsfFunction;
  /** Steps above (+) or below (−) the reference rating, and the function the player picked. */
  rated?: { likelihood: number; impact: number; csf: NistCsfFunction };
}

const STEP: Record<RiskLevel, number> = { low: 0, medium: 1, high: 2 };
const MIN_REPEATS = 2;
const MAX_SHOWN = 3;

export function listJudgements(evaluation: DebriefEvaluation): Judgement[] {
  return [
    ...[...evaluation.caught, ...evaluation.misjudged].map(
      ({ solutionFinding: sf, playerFinding: pf }) => ({
        csf: sf.csfFunction,
        rated: {
          likelihood: STEP[pf.likelihood] - STEP[sf.likelihood],
          impact: STEP[pf.impact] - STEP[sf.impact],
          csf: pf.csfFunction,
        },
      })
    ),
    ...evaluation.missed.map((sf) => ({ csf: sf.csfFunction })),
  ];
}

/** The slips that a player repeats, worst first. */
export function listWeakSpots(judgements: Judgement[]): string[] {
  const spots: { share: number; text: string }[] = [];
  const add = (count: number, total: number, minShare: number, text: string) => {
    if (count >= MIN_REPEATS && count / total >= minShare) spots.push({ share: count / total, text });
  };

  const rated = judgements.flatMap((j) => (j.rated ? [j.rated] : []));
  const ratingAdvice = {
    likelihood: 'Ask what already stops it from happening, and whether it has happened before.',
    impact: 'Ask who gets hurt, and how badly, on a bad but realistic day.',
  };
  for (const part of ['likelihood', 'impact'] as const) {
    for (const [direction, sign] of [['low', -1], ['high', 1]] as const) {
      const count = rated.filter((r) => r[part] * sign > 0).length;
      add(count, rated.length, 1 / 3,
        `You rated ${part} too ${direction} in ${count} of ${rated.length} findings. ${ratingAdvice[part]}`);
    }
  }

  for (const [code, name] of Object.entries(CSF_FUNCTION_NAMES)) {
    const all = judgements.filter((j) => j.csf === code);
    const missed = all.filter((j) => !j.rated).length;
    add(missed, all.length, 1 / 2, `You missed ${missed} of ${all.length} ${name} problems.`);
    const found = all.length - missed;
    const misfiled = all.filter((j) => j.rated && j.rated.csf !== code).length;
    add(misfiled, found, 1 / 2,
      `You filed ${misfiled} of ${found} ${name} findings under another NIST CSF function. ${name}: ${CSF_FUNCTION_SCOPE[code as NistCsfFunction]}.`);
  }

  return spots
    .sort((a, b) => b.share - a.share)
    .slice(0, MAX_SHOWN)
    .map((s) => s.text);
}
