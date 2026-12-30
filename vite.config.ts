import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { CASE_POOL } from './case/all';
import { LAST_CASE, MAIN_GAME } from './case/index';
import { caseHash, casePath } from './src/engine/caseLink';
import { summariseCase, withoutReviewText } from './src/engine/caseSummary';
import { encodeCaseSolution } from './src/engine/codec';
import { GAME_URL } from './src/engine/shareText';
import type { CaseDefinition } from './src/engine/types';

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

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * What a shared link shows: the client's envelope, and the words that open the case. The sites that draw
 * previews never see the part after "#" and run no scripts, so the page forwards people with one.
 */
function sharePage({ id, title, clientOrganisation, briefLeadText }: CaseDefinition): string {
  const url = GAME_URL + casePath(id);
  const tags = {
    'og:type': 'website',
    'og:site_name': 'PaperMint',
    'og:url': url,
    'og:title': `${title} · A free GRC game`,
    'og:description': briefLeadText,
    'og:image': `${url}share.jpg`,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': `An envelope from ${clientOrganisation} to the new analyst at PaperMint. The stamp is the picture of the case, with a piece cut out.`,
  };
  const game = `../../${caseHash(id)}`;
  return `<!doctype html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escape(title)} · PaperMint</title>
    <meta name="description" content="${escape(briefLeadText)}" />
${Object.entries(tags)
  .map(([name, content]) => `    <meta property="${name}" content="${escape(content)}" />`)
  .join('\n')}
    <meta name="twitter:card" content="summary_large_image" />
    <style>body { background: #182044; } a { color: #f6efdd; }</style>
    <script>location.replace('${game}');</script>
  </head>
  <body><a href="${game}">Open ${escape(title)}</a></body>
</html>
`;
}

/** Friday is not in the pool, so it gets no page. */
const sharePages: Plugin = {
  name: 'share-pages',
  generateBundle() {
    for (const c of CASE_POOL) {
      this.emitFile({ type: 'asset', fileName: `${casePath(c.id)}index.html`, source: sharePage(c) });
    }
  },
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const linked = CASE_POOL.find((c) => req.url === `/${casePath(c.id)}`);
      if (!linked) return next();
      res.setHeader('Content-Type', 'text/html');
      res.end(sharePage(linked));
    });
  },
};

export default defineConfig({
  base: './',
  plugins: [react(), caseSummaries, sharePages],
  test: {
    environment: 'jsdom',
    // The deploy machine is several times slower than a laptop.
    testTimeout: 30_000,
    include: ['tests/unit/**/*.test.ts', 'tests/unit/**/*.test.tsx'],
  },
});
