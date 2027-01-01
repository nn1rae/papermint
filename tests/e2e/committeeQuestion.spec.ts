import { expect, test, type Page } from '@playwright/test';
import { SHORT_06 } from '../../case/short06';
import { ACTIVE_CASE_STORAGE_KEY, CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { chooseVerdict, fileReport, fillGap, hearCommittee, openTab, rateFinding, saveFinding, startWork } from './play';

const SIZES = [
  [390, 844, 'reduce'],
  [871, 967, 'no-preference'],
  [1280, 720, 'reduce'],
] as const;

/** Files the Kevin report, right in everything but what the test sets, and goes to the committee. */
async function askCommittee(
  page: Page,
  [width, height, reducedMotion]: (typeof SIZES)[number],
  { proof, spare, impact, confidence }: { proof: string[]; spare: string[]; impact: 'medium' | 'high'; confidence: 'likely' | 'certain' }
) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ reducedMotion });
  await page.addInitScript(([key, id]) => localStorage.setItem(key, id), [ACTIVE_CASE_STORAGE_KEY, SHORT_06.id]);
  await page.goto('/');
  await startWork(page);
  const solution = decodeCaseSolution(SHORT_06.encodedSolution);
  const [finding] = solution.findings;
  const registry = buildPinRegistry(SHORT_06);
  for (const id of [...proof, ...spare]) {
    await page.locator(`[data-doc-id="${registry.get(id)!.sourceId}"]`).click();
    await page.locator(`[data-pin-id="${id}"]`).click();
    await page.getByRole('button', { name: /^Close/ }).click();
  }

  const words = (list: 'claims' | 'evidence' | 'impacts', id: string) =>
    SHORT_06.statementParts[list].find((part) => part.id === id)!.text;
  await openTab(page, 'Report');
  await page.locator('.report__tab', { hasText: /^New (finding|page)$/ }).click();
  await fillGap(page, 'evidence', words('evidence', finding.evidencePartId));
  await fillGap(page, 'claim', words('claims', finding.claimPartId));
  await fillGap(page, 'impact', words('impacts', finding.impactPartId));
  await page.locator('#gap-pins').click();
  for (const id of proof) await page.locator('.tray .strip').filter({ hasText: registry.get(id)!.text }).click();
  await rateFinding(page, finding.likelihood, impact, finding.csfFunction, confidence);
  await saveFinding(page);
  await chooseVerdict(page, 1);
  for (const { clauseId } of solution.clauses!.filter((c) => c.findingId)) {
    await page.getByText(SHORT_06.clauses!.find((c) => c.id === clauseId)!.text, { exact: true }).click();
  }
  await fileReport(page);
  await hearCommittee(page);
}

const score = (page: Page) =>
  page.evaluate(([key, id]) => JSON.parse(localStorage.getItem(key)!)[id].score, [CASE_RESULTS_STORAGE_KEY, SHORT_06.id]);

for (const size of SIZES) {
  const [width] = size;
  test(`${width}px wide: the committee asks about a rating, and one more pin carries it`, async ({ page }) => {
    const proof = ['d01-f01', 'd02-m02-p01', 'd02-m03-p01'];
    await askCommittee(page, size, { proof, spare: ['d02-m01-p01', 'd03-e06'], impact: 'high', confidence: 'likely' });

    const ask = page.getByRole('region', { name: 'You have the impact at high. We had medium. What else did you see?' });
    await expect(ask).toBeVisible();
    // It waits for as long as the player needs.
    await page.waitForTimeout(1500);
    await expect(page.locator('.review__stamp')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Medium is fair' })).toBeVisible();
    await expect(ask.locator('.tray__strips button')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    // The question comes into view by itself, and no other button can be taken for an answer.
    await expect(ask.getByRole('heading')).toBeFocused();
    await expect(ask.getByRole('heading')).toBeInViewport();
    await expect(page.locator('.review__next')).toBeHidden();
    await expect(ask.getByRole('button', { name: 'Medium is fair' })).toBeInViewport({ ratio: 1 });
    // Each pin can be read in full.
    for (const strip of await ask.locator('.tray__strips button').all()) {
      expect(await strip.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(2);
    }
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/ask-${width}.png`, fullPage: false });

    expect(await score(page)).toBe(86);
    await ask.getByRole('button', { name: /Party list/ }).click();
    await expect(ask).toHaveCount(0);
    await expect(page.locator('.review__verdict')).toContainText('+18 points of 20');
    await expect(page.locator('.review__notes')).toContainText('Your high impact stands because of');
    const next = page.getByRole('button', { name: 'See your score' });
    await expect(next).toBeFocused();
    if (process.env.SHOT) {
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${process.env.SHOT}/stands-${width}.png` });
    }
    expect(await score(page)).toBe(94);
    await next.click();
    await expect(page.getByTestId('debrief-score')).toContainText('94 / 100');

    // It is part of the report now.
    await page.reload();
    await expect(page.getByTestId('debrief-score')).toContainText('94 / 100');
    await expect(page.getByTestId('debrief-rating-line')).toHaveCount(0);
  });
  test(`${width}px wide: the committee asks which line says so, and the player changes the word`, async ({ page }) => {
    await askCommittee(page, size, {
      proof: ['d01-b04', 'd03-e04', 'd03-e06'], spare: ['d02-m02-p01', 'd02-m03-p01'], impact: 'medium', confidence: 'certain',
    });
    const ask = page.getByRole('region', { name: 'You wrote certain. Which line says so?' });
    await expect(ask.getByRole('heading')).toBeFocused();
    await expect(page.locator('.review__stamp')).toHaveCount(0);
    const likely = ask.getByRole('button', { name: 'Make it likely' });
    await expect(likely).toBeInViewport({ ratio: 1 });
    await expect(ask.getByRole('button', { name: 'It is in the finding' })).toBeInViewport({ ratio: 1 });
    await expect(ask.locator('.tray__strips button')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/word-${width}.png` });

    expect(await score(page)).toBe(83);
    await likely.click();
    await expect(page.locator('.review__verdict')).toContainText('+18 points of 20');
    await expect(page.locator('.review__bet del')).toHaveText('certain');
    await expect(page.locator('.review__bet ins')).toHaveText('fairly sure');
    await expect(page.locator('.review__notes')).toContainText('That is the right word for these pins.');
    if (process.env.SHOT) {
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${process.env.SHOT}/likely-${width}.png` });
    }
    await page.getByRole('button', { name: 'See your score' }).click();
    await expect(page.getByTestId('debrief-score')).toContainText('94 / 100');
    expect(await score(page)).toBe(94);

    // It is part of the report now.
    await page.reload();
    await expect(page.getByTestId('debrief-score')).toContainText('94 / 100');
    await expect(page.locator('.marked__said del')).toHaveText('certain');
    const line = page.getByTestId('debrief-outright-line');
    await expect(line).toContainText('A line that says it');
    if (process.env.SHOT) {
      await line.scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${process.env.SHOT}/debrief-${width}.png` });
    }
  });
}
