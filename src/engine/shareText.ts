import type { evaluateCaseSubmission } from './evaluator';

export const GAME_URL = 'https://nn1rae.github.io/papermint/';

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
