import type { evaluateCaseSubmission } from './evaluator';

export const GAME_URL = 'https://nn1rae.github.io/papermint/';
export const FEEDBACK_URL = 'https://tally.so/r/q5OyN2';

/** Links to the feedback slip, tagged with where the player came from when helpful. */
export function feedbackUrl(from?: string): string {
  return from ? `${FEEDBACK_URL}?from=${encodeURIComponent(from)}` : FEEDBACK_URL;
}

/**
 * A result to send to someone who has not played the case. Keeps the exact same shape whether
 * the supplier had problems or was sound, so neither a count nor an omitted line spoils the case.
 */
export function buildShareText(
  title: string,
  evaluation: ReturnType<typeof evaluateCaseSubmission>
): string {
  const { normalizedScore, wronglyAccused } = evaluation;
  return [
    `PaperMint: ${title}`,
    `Score: ${normalizedScore} / 100`,
    `Wrong accusations: ${wronglyAccused.length}`,
    GAME_URL,
  ].join('\n');
}
