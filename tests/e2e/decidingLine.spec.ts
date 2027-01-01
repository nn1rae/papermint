import { expect, test } from '@playwright/test';
import { CASE_13 } from '../../case/case13';
import { SHORT_06 } from '../../case/short06';
import { ACTIVE_CASE_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import type { CaseDefinition } from '../../src/engine/types';
import { chooseVerdict, clipLine, clipPins, fileReport, fillGap, openTab, rateFinding, readScore, saveFinding, startWork } from './play';

const textOf = (caseDef: CaseDefinition, pinId: string) => buildPinRegistry(caseDef).get(pinId)!.text;

for (const [width, height] of [
  [390, 844],
  [871, 967],
  [1280, 720],
]) {
  test(`${width}px wide: a verdict stands on its line, and the committee says so in pencil`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(([key, id]) => localStorage.setItem(key, id), [ACTIVE_CASE_STORAGE_KEY, SHORT_06.id]);
    await page.goto('/');
    await startWork(page);
    const [finding] = decodeCaseSolution(SHORT_06.encodedSolution).findings;
    const words = (list: 'claims' | 'evidence' | 'impacts', id: string) =>
      SHORT_06.statementParts[list].find((part) => part.id === id)!.text;

    const gap = page.getByRole('group', { name: 'The line that decides it' });
    await chooseVerdict(page, 1);
    await expect(gap).toHaveCount(0);
    await chooseVerdict(page, 2);
    await expect(gap).toBeVisible();
    // With nothing pinned yet, the gap says where pins come from.
    await gap.getByRole('button', { name: 'Clip one line here' }).click();
    await gap.getByRole('button', { name: 'Go to the desk' }).click();

    for (const pinIds of [['d01-f01', 'd01-b04'], ['d03-e04', 'd03-e06']]) {
      const source = buildPinRegistry(SHORT_06).get(pinIds[0])!.sourceId;
      await page.locator(`[data-doc-id="${source}"]`).click();
      for (const id of pinIds) await page.locator(`[data-pin-id="${id}"]`).click();
      await page.getByRole('button', { name: /^Close/ }).click();
    }

    await openTab(page, 'Report');
    await page.locator('.report__tab', { hasText: /^New (finding|page)$/ }).click();
    await fillGap(page, 'evidence', words('evidence', finding.evidencePartId));
    await fillGap(page, 'claim', words('claims', finding.claimPartId));
    await fillGap(page, 'impact', words('impacts', finding.impactPartId));
    await clipPins(page, 4);
    await rateFinding(page, finding.likelihood, 'high', finding.csfFunction, 'certain');
    await saveFinding(page);

    await chooseVerdict(page, 2);
    await page.getByRole('button', { name: 'File the report' }).click();
    await expect(page.getByRole('alert')).toContainText('No line decides it yet');
    await page.getByRole('button', { name: 'Not yet' }).click();

    await clipLine(page, textOf(SHORT_06, 'd03-e04'));
    if (process.env.SHOT) {
      await gap.getByRole('button', { name: /^Clip another/ }).click();
      await gap.screenshot({ path: `${process.env.SHOT}/tray-${width}.png` });
      await gap.getByRole('button', { name: /^Clip another/ }).click();
    }
    const again = gap.getByRole('button', { name: 'Clip another line in its place' });
    await expect(again).toBeFocused();
    await clipLine(page, textOf(SHORT_06, 'd01-b04'));
    await expect(gap.locator('.clip')).toHaveCount(1);
    await expect(gap.locator('.clip')).toContainText('Known to nobody else');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    if (process.env.SHOT) await page.locator('.verdict').screenshot({ path: `${process.env.SHOT}/line-${width}.png` });

    // It survives a reload.
    await page.reload();
    await openTab(page, 'Report');
    await page.locator('.report__tab--verdict').click();
    await expect(gap.locator('.clip')).toContainText('Known to nobody else');

    await page.getByRole('button', { name: 'File the report' }).click();
    await expect(page.getByRole('alert')).toHaveCount(0);
    await page.getByRole('button', { name: 'Not yet' }).click();
    await fileReport(page);
    expect(await readScore(page)).toBe(100);
    const verdict = page.locator('#mark-verdict');
    await expect(verdict.locator('.marked__stamp')).toContainText('It stands');
    await expect(verdict.locator('.in-pencil')).toHaveText('Not what I’d have put. Leave it in.');
    await expect(verdict.getByTestId('debrief-line')).toContainText('Known to nobody else');
    await verdict.getByText('What the committee would have said').click();
    await expect(verdict).toContainText('Approve with Conditions.');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env.SHOT) await verdict.screenshot({ path: `${process.env.SHOT}/stands-${width}.png` });
  });
}

test('taking the pin off warns that the verdict loses its line', async ({ page }) => {
  await page.addInitScript(([key, id]) => localStorage.setItem(key, id), [ACTIVE_CASE_STORAGE_KEY, CASE_13.id]);
  await page.goto('/');
  await startWork(page);
  const pin = buildPinRegistry(CASE_13).get('d01-p09')!;
  await page.locator(`[data-doc-id="${pin.sourceId}"]`).click();
  await page.locator('[data-pin-id="d01-p09"]').click();
  await page.keyboard.press('Escape');
  await chooseVerdict(page, 2);
  await clipLine(page, pin.text);
  await openTab(page, 'Desk');
  await page.locator(`[data-doc-id="${pin.sourceId}"]`).click();
  await page.locator('[data-pin-id="d01-p09"]').click();
  const ask = page.getByRole('dialog', { name: 'Unpin this evidence?' });
  await expect(ask).toContainText('Your verdict will lose the line that decides it.');
  await ask.getByRole('button', { name: 'Unpin it' }).click();
  await page.keyboard.press('Escape');
  await chooseVerdict(page, 2);
  const gap = page.getByRole('group', { name: 'The line that decides it' });
  await expect(gap.locator('.clip')).toHaveCount(0);
  await expect(gap.getByRole('button', { name: 'Clip one line here' })).toBeVisible();
});
