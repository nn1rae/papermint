import { expect, test } from '@playwright/test';
import { CASE_24 } from '../../case/case24';
import { caseHash } from '../../src/engine/caseLink';
import { decodeCaseSolution } from '../../src/engine/codec';
import { createInitialGameState, STORAGE_PREFIX } from '../../src/engine/storage';
import { chooseVerdict, fileReport, readScore, startWork } from './play';

const solution = decodeCaseSolution(CASE_24.encodedSolution);
/** Everything found, so that only the conditions are left to choose. */
const state = {
  ...createInitialGameState(CASE_24),
  findings: solution.findings.map((sf) => ({
    id: `pf-${sf.id}`,
    pinIds: [...sf.evidenceGroups.flatMap((g) => g.pinIds), ...(sf.proof ?? []).flatMap((p) => p.routes.flat(2))],
    claimPartId: sf.claimPartId, evidencePartId: sf.evidencePartId, impactPartId: sf.impactPartId,
    likelihood: sf.likelihood, impact: sf.impact, csfFunction: sf.csfFunction, confidence: 'certain',
  })),
};

for (const [width, height] of [[375, 812], [871, 967]]) {
  for (const { picks, score, left } of [
    { picks: ['k-04', 'k-01', 'k-07'], score: 89, left: 3 },
    { picks: ['k-04', 'k-02', 'k-06'], score: 100, left: 3 },
  ]) {
    test(`${width}px wide: conditions that ${score === 100 ? 'take' : 'leave'} the worst score ${score}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(([key, value]) => {
        if (!localStorage.getItem(key)) localStorage.setItem(key, value);
      }, [`${STORAGE_PREFIX}${CASE_24.id}`, JSON.stringify(state)]);
      await page.goto(`/${caseHash(CASE_24.id)}`);
      const start = page.getByRole('button', { name: 'Start work' });
      await expect(start.or(page.locator('.nav-tab').first())).toBeVisible();
      if (await start.isVisible()) await startWork(page);
      await chooseVerdict(page, 1);
      for (const id of picks) {
        await page.getByRole('button', { name: CASE_24.clauses!.find((c) => c.id === id)!.text }).click();
      }
      await expect(page.getByText('Worst first.')).toBeVisible();
      // “High risk” alone does not say which of them is the worst.
      await expect(page.locator('.verdict__rating').filter({ hasText: 'Likelihood high, impact high' })).toHaveCount(3);
      if (process.env.SHOT) await page.locator('.verdict').screenshot({ path: `${process.env.SHOT}/form-${width}.png` });
      await fileReport(page);
      expect(await readScore(page)).toBe(score);

      const verdict = page.locator('#mark-verdict');
      const slip = verdict.getByTestId('debrief-lived-with');
      await expect(slip.locator('dt')).toHaveCount(left);
      await expect(slip).toContainText(CASE_24.managerName);
      await expect(verdict.getByTestId('debrief-essential')).toHaveCount(score === 100 ? 0 : 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (process.env.SHOT) {
        await verdict.screenshot({ path: `${process.env.SHOT}/verdict-${score}-${width}.png` });
        await page.getByTestId('committee-note').screenshot({ path: `${process.env.SHOT}/note-${score}-${width}.png` });
      }
    });
  }
}
