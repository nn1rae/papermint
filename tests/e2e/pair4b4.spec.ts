import { expect, test, type Page } from '@playwright/test';
import { CASE_17 } from '../../case/case17';
import { CASE_18 } from '../../case/case18';
import { decodeCaseSolution } from '../../src/engine/codec';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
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

async function requestDocByTitle(page: Page, title: string) {
  if (!(await deskHeading(page).isVisible())) await openTab(page, 'Desk');
  const row = page.locator('li', { hasText: title }).first();
  await expect(row).toBeVisible();
  await row.getByRole('button', { name: /^(Request file|Search)$/ }).click();
}

async function pinFromDoc(page: Page, docId: string, pinIds: readonly string[]) {
  if (!(await deskHeading(page).isVisible())) await openTab(page, 'Desk');
  const card = page.locator(`[data-doc-id="${docId}"]`);
  await expect(card).toBeVisible();
  await card.click();
  for (const pinId of pinIds) {
    await page.locator(`.white-sheet [data-pin-id="${pinId}"]`).click();
  }
  await page.keyboard.press('Escape');
}

async function clipExactPins(page: Page, caseDef: CaseDefinition, pinIds: readonly string[]) {
  const registry = buildPinRegistry(caseDef);
  await page.locator('#gap-pins').click();
  for (const pid of pinIds) {
    const text = registry.get(pid)!.text;
    await page
      .locator('.tray .strip[aria-pressed="false"]')
      .filter({ hasText: text.slice(0, 36) })
      .first()
      .click();
  }
}

for (const width of [360, 1280]) {
  test.describe(`Task 4B.4 full investigation pair (${width}px)`, () => {
    test.use({ viewport: { width, height: 800 } });

    test('completes careful reports on both full cases via drawer and direct link and pairs their souvenirs', async ({
      page,
    }) => {
      test.slow();
      const s17 = decodeCaseSolution(CASE_17.encodedSolution);
      const s18 = decodeCaseSolution(CASE_18.encodedSolution);

      // 1. Open Case 17 (Before the Copper Goes) from the drawer.
      await openFromDrawer(page, CASE_17);
      await startWork(page);
      await expect(deskHeading(page)).toBeVisible();

      // Request targeted documents covering all 4 findings (3 slots) + book Gareth Huckstep (1 slot).
      await requestDocByTitle(page, 'Sub-Processor & Operational Partner Schedule');
      await requestDocByTitle(page, 'Moorland Parish Cellular Signal & Trial Register');
      await requestDocByTitle(page, 'Firmware Signing & Bench Provisioning Log');
      await openTab(page, 'Interviews');
      await bookMeeting(page, 'Gareth Huckstep');
      await page.locator('.ask__question').first().click();

      // Pin 2 independent sources for each of the 4 findings (batched per document for speed).
      await pinFromDoc(page, 'doc-02', ['d02-p06', 'd02-p12', 'd02-p09', 'd02-p18']);
      await pinFromDoc(page, 'doc-15', ['d15-p07', 'd15-p12']);
      await pinFromDoc(page, 'doc-13', ['d13-p12']);
      await pinFromDoc(page, 'doc-17', ['d17-p02']);
      const findingPins17: [string, string][] = [
        ['d02-p06', 'd15-p07'],
        ['d02-p12', 'd13-p12'],
        ['d02-p09', 'd17-p02'],
        ['d02-p18', 'd15-p12'],
      ];

      // Build and save all 4 findings on the Report tab.
      await openTab(page, 'Report');
      for (let i = 0; i < s17.findings.length; i++) {
        if (i > 0) await page.locator('.report__tab', { hasText: 'New finding' }).click();
        const f = s17.findings[i];
        await fillGap(page, 'claim', CASE_17.statementParts.claims.find((c) => c.id === f.claimPartId)!.text);
        await fillGap(page, 'evidence', CASE_17.statementParts.evidence.find((e) => e.id === f.evidencePartId)!.text);
        await fillGap(page, 'impact', CASE_17.statementParts.impacts.find((m) => m.id === f.impactPartId)!.text);
        await clipExactPins(page, CASE_17, findingPins17[i]);
        await rateFinding(page, f.likelihood, f.impact, f.csfFunction, 'certain');
        await saveFinding(page);
      }

      // Choose conditional approval with 3 strong clauses and file.
      await chooseVerdict(page, VERDICT_INDEX[s17.verdict.recommended]);
      const clauseList = page.getByRole('group', { name: /On these conditions/ });
      for (const sc of (s17.clauses ?? []).filter((k) => k.findingId).slice(0, 3)) {
        const text = CASE_17.clauses!.find((k) => k.id === sc.clauseId)!.text;
        await clauseList.getByRole('button', { name: text }).click();
      }
      await fileReport(page);
      expect(await readScore(page)).toBe(100);
      await expect(page.getByTestId('debrief-screen')).toContainText(s17.falseAlarms[0].title);

      // 2. Open Case 18 (Two Sides of the Table) via direct link.
      await page.goto(`/#case=${CASE_18.id}`);
      await expect(page.locator('.brief__words')).toContainText(CASE_18.briefLeadText);
      await startWork(page);
      await expect(deskHeading(page)).toBeVisible();

      // Request targeted documents covering all 3 findings (3 slots).
      await requestDocByTitle(page, 'Sub-Processor & Critical Component Register');
      await requestDocByTitle(page, 'Q3 Investor Board-Pack Transmittal (Straitswood Capital)');
      await requestDocByTitle(page, 'Backup & Disaster Recovery Exercise Register');

      await pinFromDoc(page, 'doc-02', ['d02-p12', 'd02-p03', 'd02-p15']);
      await pinFromDoc(page, 'doc-13', ['d13-p07']);
      await pinFromDoc(page, 'doc-20', ['d20-p02']);
      await pinFromDoc(page, 'doc-14', ['d14-p12']);
      const findingPins18: [string, string][] = [
        ['d02-p12', 'd13-p07'],
        ['d02-p03', 'd20-p02'],
        ['d02-p15', 'd14-p12'],
      ];

      await openTab(page, 'Report');
      for (let i = 0; i < s18.findings.length; i++) {
        if (i > 0) await page.locator('.report__tab', { hasText: 'New finding' }).click();
        const f = s18.findings[i];
        await fillGap(page, 'claim', CASE_18.statementParts.claims.find((c) => c.id === f.claimPartId)!.text);
        await fillGap(page, 'evidence', CASE_18.statementParts.evidence.find((e) => e.id === f.evidencePartId)!.text);
        await fillGap(page, 'impact', CASE_18.statementParts.impacts.find((m) => m.id === f.impactPartId)!.text);
        await clipExactPins(page, CASE_18, findingPins18[i]);
        await rateFinding(page, f.likelihood, f.impact, f.csfFunction, 'certain');
        await saveFinding(page);
      }

      await chooseVerdict(page, VERDICT_INDEX[s18.verdict.recommended]);
      await fileReport(page);
      expect(await readScore(page)).toBe(100);
      await expect(page.getByTestId('debrief-screen')).toContainText(s18.falseAlarms[0].title);

      // 3. Return to the drawer: both new souvenirs sit on the shelf ready to meet.
      await leaveCase(page);
      const shelf = page.locator('.souvenir-shelf');
      await expect(shelf).toContainText('Two of your souvenirs would like to meet.');
      await expect(shelf.locator(`[data-souvenir="${CASE_17.id}"]`)).toBeVisible();
      await expect(shelf.locator(`[data-souvenir="${CASE_18.id}"]`)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });

    test('handles a plausible competing trade-off verdict, an unsupported accusation and an empty report cleanly', async ({
      page,
    }) => {
      const s18 = decodeCaseSolution(CASE_18.encodedSolution);
      const fa18 = s18.falseAlarms[0];

      // 1. Plausible competing alternative (approve_with_conditions) + false-alarm accusation on Case 18.
      await page.goto(`/#case=${CASE_18.id}`);
      await startWork(page);
      await pinFromDoc(page, 'doc-08', ['d08-p03']);
      await pinFromDoc(page, 'doc-03', ['d03-p06']);

      await openTab(page, 'Report');
      await fillGap(
        page,
        'claim',
        CASE_18.statementParts.claims.find((c) => c.id === fa18.relatedClaimPartIds[0])!.text
      );
      await fillGap(page, 'evidence', CASE_18.statementParts.evidence[0].text);
      await fillGap(page, 'impact', CASE_18.statementParts.impacts[0].text);
      await clipPins(page, 2);
      await rateFinding(page, 'high', 'high', 'PR', 'certain');
      await saveFinding(page);

      await chooseVerdict(page, VERDICT_INDEX[s18.verdict.arguableAlternative!]);
      const clauseList = page.getByRole('group', { name: /On these conditions/ });
      for (const sc of (s18.clauses ?? []).filter((k) => k.findingId).slice(0, 3)) {
        const text = CASE_18.clauses!.find((k) => k.id === sc.clauseId)!.text;
        await clauseList.getByRole('button', { name: text }).click();
      }
      await fileReport(page);
      const accusedScore = await readScore(page);
      expect(accusedScore).toBeLessThan(30);
      await expect(page.getByTestId('debrief-screen')).toContainText(fa18.title);

      // 2. Empty report with misaligned verdict on Case 17 scores poorly.
      await page.goto(`/#case=${CASE_17.id}`);
      await startWork(page);
      await chooseVerdict(page, VERDICT_INDEX.approve);
      await fileReport(page);
      expect(await readScore(page)).toBeLessThan(20);
    });
  });
}
