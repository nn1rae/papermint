import type { evaluateCaseSubmission } from './evaluator';

export const GAME_URL = 'https://nn1rae.github.io/papermint/';

/** A result to send to someone who has not played the case, so it holds counts and never answers. */
export function buildShareText(
  title: string,
  evaluation: ReturnType<typeof evaluateCaseSubmission>
): string {
  const { normalizedScore, caught, misjudged, missed, wronglyAccused } = evaluation;
  const total = caught.length + misjudged.length + missed.length;
  return [
    `PaperMint: ${title}`,
    `Score: ${normalizedScore} / 100`,
    // "0 of 0" would tell the reader that the supplier is clean.
    ...(total > 0 ? [`Problems caught: ${caught.length} of ${total}`] : []),
    `Wrong accusations: ${wronglyAccused.length}`,
    GAME_URL,
  ].join('\n');
}
