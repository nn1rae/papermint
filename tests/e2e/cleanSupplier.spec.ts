import { expect, test, type Page } from '@playwright/test';
import { SHORT_15 } from '../../case/short15';
import { ACTIVE_CASE_STORAGE_KEY } from '../../src/engine/caseSelector';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import { chooseVerdict, clipLine, fileReport, openTab, readScore, requestFile, startWork } from './play';

const registry = buildPinRegistry(SHORT_15);

async function openTheTubas(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(([key, id]) => localStorage.setItem(key, id), [ACTIVE_CASE_STORAGE_KEY, SHORT_15.id]);
  await page.goto('/');
  await startWork(page);
}

for (const [width, height] of [
  [390, 844],
  [1280, 720],
]) {
  test(`${width}px wide: blind trust earns nothing for a clean supplier, and a look at the controls earns it all`, async ({ page }) => {
    await openTheTubas(page, width, height);
    await chooseVerdict(page, 0);
    await expect(page.locator('.verdict')).toContainText('It then rests on your board');
    if (process.env.SHOT) await page.locator('.verdict').screenshot({ path: `${process.env.SHOT}/hint-${width}.png` });
    await page.getByRole('button', { name: 'File the report' }).click();
    await expect(page.getByRole('alert').first()).toContainText('your board does not show that you checked');
    await page.getByRole('button', { name: 'Not yet' }).click();
    await fileReport(page);
    expect(await readScore(page)).toBe(9);
    await expect(page.getByTestId('committee-note')).toContainText('took their word for it');
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/cover-${width}.png` });
    await page.getByRole('button', { name: 'Open the blank page' }).click();
    const blank = page.locator('#mark-blank-page');
    await expect(blank).toBeInViewport();
    await expect(blank.getByTestId('debrief-untested').locator('li')).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env.SHOT) await blank.screenshot({ path: `${process.env.SHOT}/blank-${width}.png` });
  });
}

test('one more file is enough to show every control at work', async ({ page }) => {
  await openTheTubas(page, 1280, 720);
  await requestFile(page);
  for (const pinIds of [['d05-e01', 'd05-e08'], ['d01-w02-c1'], ['d03-m06-p01', 'd03-m01-p02']]) {
    await page.locator(`[data-doc-id="${registry.get(pinIds[0])!.sourceId}"]`).click();
    for (const id of pinIds) await page.locator(`[data-pin-id="${id}"]`).click();
    await page.getByRole('button', { name: /^Close/ }).click();
  }
  await openTab(page, 'Report');
  await chooseVerdict(page, 0);
  await clipLine(page, registry.get('d05-e01')!.text);
  await page.getByRole('button', { name: 'File the report' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.getByRole('button', { name: 'Not yet' }).click();
  await fileReport(page);
  expect(await readScore(page)).toBe(100);
  await expect(page.getByTestId('committee-note')).toContainText('your board shows how you know');
});
