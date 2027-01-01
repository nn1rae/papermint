import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import type { CaseDefinition } from '../../src/engine/types';
import { chooseVerdict, clipPins, fileReport, fillGap, leaveCase, openTab, rateFinding, readScore, saveFinding, startWork } from './play';

const [first, second] = CASE_POOL.filter((c) => c.isShort);

/** Words of the report that belong to no real problem. */
function falseAlarm(caseDef: CaseDefinition) {
  const { findings } = decodeCaseSolution(caseDef.encodedSolution);
  const real = new Set(findings.flatMap((f) => [f.claimPartId, f.evidencePartId, f.impactPartId, ...(f.acceptableAltEvidencePartIds ?? [])]));
  const { claims, evidence, impacts } = caseDef.statementParts;
  const wrong = (parts: readonly { id: string; text: string }[]) => parts.filter((p) => !real.has(p.id)).at(-1)!.text;
  return { claim: wrong(claims), evidence: wrong(evidence), impact: wrong(impacts) };
}

async function fileFalseAlarm(page: Page, caseDef: CaseDefinition) {
  await page.goto(`/#case=${caseDef.id}`);
  await startWork(page);
  await page.locator(`[data-doc-id="${caseDef.initialDocumentIds[0]}"]`).click();
  for (const i of [0, 1]) await page.locator('.paper [data-pin-id], [role="dialog"] [data-pin-id]').nth(i).click();
  await page.keyboard.press('Escape');
  await openTab(page, 'Report');
  const words = falseAlarm(caseDef);
  await clipPins(page, 2);
  await fillGap(page, 'evidence', words.evidence);
  await fillGap(page, 'claim', words.claim);
  await fillGap(page, 'impact', words.impact);
  await rateFinding(page, 'high', 'high', 'PR', 'certain');
  await saveFinding(page);
  await chooseVerdict(page, 2);
  await fileReport(page);
  await readScore(page);
  return words;
}

for (const [width, height] of [[871, 967], [375, 812]]) {
  test(`an old page comes back with the same mistake, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const old = await fileFalseAlarm(page, first);
    await expect(page.locator('.old-page')).toHaveCount(0);
    await leaveCase(page);

    await fileFalseAlarm(page, second);
    const oldPage = page.locator('.old-page');
    await expect(oldPage).toHaveCount(1);
    await expect(oldPage).toContainText(first.title);
    await expect(oldPage).toContainText(old.evidence);
    const marked = page.locator('.marked--clipped');
    await expect(marked).toContainText('Same word. I had yours in the drawer.');

    if (process.env.SHOT) {
      await oldPage.evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await page.screenshot({ path: `${process.env.SHOT}/oldPage-${width}.png` });
    }

    // The new page lies on the edge of the old one, and hides none of its words.
    const lowest = await oldPage.locator('p').last().evaluate((p) => p.getBoundingClientRect().bottom);
    const top = await marked.evaluate((li) => li.getBoundingClientRect().top);
    expect(lowest).toBeLessThanOrEqual(top);
    // Nor does the clip.
    const clip = (await marked.locator('.paper-clip').boundingBox())!;
    for (const text of [oldPage.locator('.ringed'), marked.locator('h3'), marked.locator('.marked__stamp')]) {
      const box = (await text.boundingBox())!;
      const isApart = box.x + box.width <= clip.x || clip.x + clip.width <= box.x || box.y + box.height <= clip.y || clip.y + clip.height <= box.y;
      expect(isApart).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
