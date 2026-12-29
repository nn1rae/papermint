import { expect, test, type Page } from '@playwright/test';
import { SHORT_20 } from '../../case/short20';
import { CASE_18 } from '../../case/case18';
import { REPLAY_LOADERS } from '../../case/index';
import { COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import type { CaseDefinition, SolutionFinding } from '../../src/engine/types';
import {
  bookMeeting, chooseVerdict, deskHeading, fileReport, fillGap, openTab, rateFinding,
  readScore, saveFinding, showPaper, startWork,
} from './play';

async function readFile(page: Page, papers: CaseDefinition, docId: string, pins: string[]) {
  if (!(await deskHeading(page).isVisible())) await openTab(page, 'Desk');
  const card = page.locator(`[data-doc-id="${docId}"]`);
  const request = papers.documentRequests.find(r => r.documentId === docId);
  if (request && !(await card.count())) {
    await page.locator('li', { hasText: request.title }).first()
      .getByRole('button', { name: 'Request file' }).click();
  }
  await card.click();
  for (const id of pins) await page.locator(`.white-sheet [data-pin-id="${id}"]`).click();
  await page.keyboard.press('Escape');
}

async function writeFinding(page: Page, papers: CaseDefinition, finding: SolutionFinding, next: boolean) {
  const registry = buildPinRegistry(papers);
  const proof = finding.evidenceGroups.slice(0, 2).map(g => registry.get(g.pinIds[0])!);
  for (const p of proof) await readFile(page, papers, p.sourceId, [p.pinId]);
  await openTab(page, 'Report');
  if (next) await page.locator('.report__tab', { hasText: 'New finding' }).click();
  const parts = papers.statementParts;
  await fillGap(page, 'claim', parts.claims.find(c => c.id === finding.claimPartId)!.text);
  await fillGap(page, 'evidence', parts.evidence.find(e => e.id === finding.evidencePartId)!.text);
  await fillGap(page, 'impact', parts.impacts.find(m => m.id === finding.impactPartId)!.text);
  await page.locator('#gap-pins').click();
  for (const pin of proof) {
    await page.locator('.tray .strip[aria-pressed="false"]').filter({ hasText: pin.text.slice(0, 40) }).first().click();
  }
  await rateFinding(page, finding.likelihood, finding.impact, finding.csfFunction, 'certain');
  await saveFinding(page);
}

for (const original of [SHORT_20, CASE_18]) {
  const entry = REPLAY_LOADERS.find(r => r.caseId === original.id)!;
  for (const width of [360, 1280]) {
    test.describe(`${original.title} · ${width}px`, () => {
      test.use({ viewport: { width, height: 800 }, hasTouch: width === 360 });
      for (const repeat of [false, true]) {
        test(repeat ? 'reconsiders an earlier allegation' : 'follows the fresh paper trail', async ({ page }) => {
          test.slow();
          const papers = await entry.load();
          const solution = decodeCaseSolution(papers.encodedSolution);
          const before = decodeCaseSolution(original.encodedSolution);
          await page.addInitScript(([key, id]) => localStorage.setItem(key, JSON.stringify([id])),
            [COMPLETED_CASES_STORAGE_KEY, original.id]);
          await page.goto('/');
          const fresh = page.getByRole('button', { name: `Try a fresh version of ${original.title}` });
          if (width === 360) await fresh.tap();
          else await fresh.press('Enter');
          await expect(page.locator('.brief__words')).toContainText(papers.briefLeadText);
          await startWork(page);

          if (repeat) {
            const earlier = before.findings.find(f => {
              const claim = original.statementParts.claims.find(c => c.id === f.claimPartId)!;
              return papers.statementParts.claims.some(c => c.text === claim.text && c.id === claim.id) &&
                solution.falseAlarms.some(a => a.relatedClaimPartIds.includes(claim.id));
            })!;
            await writeFinding(page, papers, earlier, false);
          } else if (papers.isShort) {
            await readFile(page, papers, 'doc-03', ['d03-m03-p02']);
            await readFile(page, papers, 'doc-04', ['d04-e04', 'd04-e05']);
            await readFile(page, papers, 'doc-05', ['d05-n03']);
          } else {
            for (const [i, finding] of solution.findings.entries()) {
              await writeFinding(page, papers, finding, i > 0);
            }
            const person = papers.people.find(p => p.pinReactions.some(r => r.triggerPinIds.includes('d02-p12') && r.early))!;
            const reply = person.pinReactions.find(r => r.triggerPinIds.includes('d02-p12') && r.early)!;
            await openTab(page, 'Interviews');
            await bookMeeting(page, person.name);
            await page.getByRole('button', { name: person.questions.find(q => q.id === reply.early!.questionId)!.prompt }).click();
            await showPaper(page, buildPinRegistry(papers).get('d02-p12')!.text);
            await expect(page.locator('section[aria-labelledby="active-interview-heading"]')).toContainText(reply.reaction);
            await readFile(page, papers, 'doc-14', ['d14-p17']);
            await readFile(page, papers, 'doc-18', ['d18-p02']);
            await readFile(page, papers, 'doc-17', ['d17-p05']);
          }

          const verdict = repeat ? before.verdict.recommended : solution.verdict.recommended;
          await chooseVerdict(page, ['approve', 'approve_with_conditions', 'reject'].indexOf(verdict));
          await page.locator('#rationale-textarea').fill(repeat ? 'I stand by my first report.' : 'I checked the supporting records.');
          await fileReport(page);
          const score = await readScore(page);
          if (repeat) expect(score).toBeLessThan(100);
          else expect(score).toBe(100);
          await expect(page.getByTestId('debrief-screen')).toContainText(solution.verdict.modelRationale);
          await expect(page.getByTestId('debrief-screen')).not.toContainText(before.verdict.modelRationale);
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        });
      }
    });
  }
}
