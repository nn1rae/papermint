import { expect, test, type Page } from '@playwright/test';
import { SHORT_21 } from '../../case/short21';
import { SHORT_22 } from '../../case/short22';
import { decodeCaseSolution } from '../../src/engine/codec';
import {
  bookMeeting,
  chooseVerdict,
  clipPins,
  deskHeading,
  fileReport,
  fillGap,
  leaveCase,
  openTab,
  rateFinding,
  readScore,
  requestFile,
  saveFinding,
  startWork,
} from './play';
import type { CaseDefinition, VerdictChoice } from '../../src/engine/types';

const VERDICT_INDEX: Record<VerdictChoice, number> = {
  approve: 0,
  approve_with_conditions: 1,
  reject: 2,
};

async function openFromDrawer(page: Page, caseDef: CaseDefinition) {
  await page.goto('/');
  const tile = page.locator(`[data-case-id="${caseDef.id}"]`);
  await expect(tile).toBeVisible();
  await tile.click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.brief__words')).toContainText(caseDef.briefLeadText);
}

for (const width of [360, 1280]) {
  test.describe(`Task 4B.2 pair playtest (${width}px)`, () => {
    test.use({ viewport: { width, height: 800 } });

    test('opens both new investigations from the drawer and direct links, completes careful reports, and verifies debrief, client return and souvenirs', async ({ page }) => {
      const sound = [SHORT_21, SHORT_22].find(
        (c) => decodeCaseSolution(c.encodedSolution).findings.length === 0
      )!;
      const faulty = [SHORT_21, SHORT_22].find(
        (c) => decodeCaseSolution(c.encodedSolution).findings.length > 0
      )!;
      const soundSolution = decodeCaseSolution(sound.encodedSolution);
      const faultySolution = decodeCaseSolution(faulty.encodedSolution);

      // 1. Open the sound supplier from the drawer, inspect policy/orgchart/requested file + interview, file careful report.
      await openFromDrawer(page, sound);
      await startWork(page);
      await expect(deskHeading(page)).toBeVisible();

      // Open the policy and orgchart briefly to confirm both formats render cleanly.
      await page.locator('[data-doc-id="doc-01"]').click();
      await expect(page.locator('.white-sheet')).toBeVisible();
      await page.keyboard.press('Escape');
      await page.locator('[data-doc-id="doc-02"]').click();
      await expect(page.locator('.white-sheet')).toBeVisible();
      await page.keyboard.press('Escape');

      // Spend 1 slot on a file request and 1 slot on the interview.
      await requestFile(page);
      await openTab(page, 'Interviews');
      await bookMeeting(page);
      await page.locator('.ask__question').first().click();

      // File careful report with zero findings and recommended verdict.
      await chooseVerdict(page, VERDICT_INDEX[soundSolution.verdict.recommended]);
      await fileReport(page);
      const soundScore = await readScore(page);
      expect(soundScore).toBe(100);
      // Debrief explains why the two-source Frankfurt accusation fails.
      await expect(page.getByTestId('debrief-screen')).toContainText(soundSolution.falseAlarms[0].title);

      // 2. Open the faulty supplier via direct case link, inspect certificate + diagram, gather proof, file careful report.
      await page.goto(`/#case=${faulty.id}`);
      await expect(page.locator('.brief__words')).toContainText(faulty.briefLeadText);
      await startWork(page);
      await expect(deskHeading(page)).toBeVisible();

      // Pin one evidence pin from each of the first two initial documents (certificate + site-plan diagram).
      const targetFinding = faultySolution.findings[0];
      for (const group of targetFinding.evidenceGroups.slice(0, 2)) {
        await page.locator(`[data-doc-id="${group.sourceId}"]`).click();
        await page.locator(`.white-sheet [data-pin-id="${group.pinIds[0]}"]`).click();
        await page.keyboard.press('Escape');
      }

      // Build and save the finding on the Report tab.
      await openTab(page, 'Report');
      const claimText = faulty.statementParts.claims.find((c) => c.id === targetFinding.claimPartId)!.text;
      const evText = faulty.statementParts.evidence.find((e) => e.id === targetFinding.evidencePartId)!.text;
      const impText = faulty.statementParts.impacts.find((m) => m.id === targetFinding.impactPartId)!.text;
      await fillGap(page, 'claim', claimText);
      await fillGap(page, 'evidence', evText);
      await fillGap(page, 'impact', impText);
      await clipPins(page, 2);
      await rateFinding(
        page,
        targetFinding.likelihood,
        targetFinding.impact,
        targetFinding.csfFunction,
        'certain'
      );
      await saveFinding(page);

      // File recommended verdict.
      await chooseVerdict(page, VERDICT_INDEX[faultySolution.verdict.recommended]);
      await fileReport(page);
      const faultyScore = await readScore(page);
      expect(faultyScore).toBe(100);

      // 3. Return to the drawer: both souvenirs are on the shelf and ready to meet.
      await leaveCase(page);
      const shelf = page.locator('.souvenir-shelf');
      await expect(shelf).toContainText('Two of your souvenirs would like to meet.');
      await expect(shelf.locator(`[data-souvenir="${sound.id}"]`)).toBeVisible();
      await expect(shelf.locator(`[data-souvenir="${faulty.id}"]`)).toBeVisible();

      // Check zero horizontal overflow at this viewport width.
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });

    test('handles an unsupported accusation on the sound supplier and an empty report on the faulty supplier cleanly', async ({ page }) => {
      const sound = [SHORT_21, SHORT_22].find(
        (c) => decodeCaseSolution(c.encodedSolution).findings.length === 0
      )!;
      const soundSolution = decodeCaseSolution(sound.encodedSolution);
      const fa = soundSolution.falseAlarms[0];

      // Unsupported accusation on the sound supplier via direct link.
      await page.goto(`/#case=${sound.id}`);
      await startWork(page);
      await page.locator('[data-doc-id="doc-01"]').click();
      await page.locator('.white-sheet [data-pin-id]').first().click();
      await page.keyboard.press('Escape');
      await page.locator('[data-doc-id="doc-02"]').click();
      await page.locator('.white-sheet [data-pin-id]').first().click();
      await page.keyboard.press('Escape');

      await openTab(page, 'Report');
      const claimText = sound.statementParts.claims.find((c) => c.id === fa.relatedClaimPartIds[0])!.text;
      await fillGap(page, 'claim', claimText);
      await fillGap(page, 'evidence', sound.statementParts.evidence[3].text);
      await fillGap(page, 'impact', sound.statementParts.impacts[0].text);
      await clipPins(page, 2);
      await rateFinding(page, 'high', 'high', 'GV', 'certain');
      await saveFinding(page);

      await chooseVerdict(page, VERDICT_INDEX.reject);
      await fileReport(page);
      const accusedScore = await readScore(page);
      expect(accusedScore).toBeLessThan(60);
      await expect(page.getByTestId('debrief-screen')).toContainText(fa.title);

      // Empty report on the faulty supplier via direct link.
      const faulty = [SHORT_21, SHORT_22].find(
        (c) => decodeCaseSolution(c.encodedSolution).findings.length > 0
      )!;
      await page.goto(`/#case=${faulty.id}`);
      await startWork(page);
      await chooseVerdict(page, VERDICT_INDEX.approve);
      await fileReport(page);
      const emptyScore = await readScore(page);
      expect(emptyScore).toBeLessThan(20);
    });
  });
}
