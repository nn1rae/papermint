import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { CASE_POOL } from './case/all';
import { LAST_CASE, MAIN_GAME } from './case/index';
import { summariseCase, withoutReviewText } from './src/engine/caseSummary';
import { encodeCaseSolution } from './src/engine/codec';

const lastSummary = summariseCase(await LAST_CASE());

/** Puts a short summary of every case in the main script, so the cases can load one at a time. */
const caseSummaries: Plugin = {
  name: 'case-summaries',
  resolveId: (id) => (id === 'virtual:case-summaries' ? `\0${id}` : undefined),
  load: (id) =>
    id === '\0virtual:case-summaries'
      ? `export default ${JSON.stringify(
          CASE_POOL.map((c, i) => ({
            ...withoutReviewText(summariseCase(c)),
            archived: i >= MAIN_GAME.length || undefined,
          }))
        )};
        export const lastCase = ${JSON.stringify(encodeCaseSolution(lastSummary as never))};`
      : undefined,
};

export default defineConfig({
  base: './',
  plugins: [react(), caseSummaries],
  test: {
    environment: 'jsdom',
    // The deploy machine is several times slower than a laptop.
    testTimeout: 30_000,
    include: ['tests/unit/**/*.test.ts', 'tests/unit/**/*.test.tsx'],
  },
});
