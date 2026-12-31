import { expect, test } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import type { GameState } from '../../src/engine/types';
import {
  chooseVerdict, clipPins, fileReport, fillGap, openTab, rateFinding, readScore, saveFinding, sayHowSure, startWork,
} from './play';

const caseDef = CASE_POOL.find((c) => !c.isShort)!;
const { claims, evidence, impacts } = caseDef.statementParts;

for (const [width, height] of [[1280, 800], [871, 967], [390, 844]]) {
  test.describe(`Findings in brief, ${width} px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height } });

    test('the fourth asks for less, changes places with a full one, and reaches the debrief', async ({ page }) => {
      const shoot = async (name: string) => {
        expect(await page.evaluate(() => document.documentElement.scrollWidth), name).toBeLessThanOrEqual(width);
        if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}-${width}.png`, fullPage: true });
      };
      const saved = () => page.evaluate((id): GameState =>
        JSON.parse(localStorage.getItem(`due-diligence:state:v1:${id}`)!), caseDef.id);
      const tab = (name: string | RegExp) => page.locator('.report__tab', { hasText: name });

      await page.goto(`/#case=${caseDef.id}`);
      await page.keyboard.press('Escape');
      await startWork(page);
      await page.locator('[data-doc-id]').first().click();
      const lines = page.locator('.white-sheet [data-pin-id]');
      for (let i = 0; i < 4; i++) await lines.nth(i).click();
      await page.keyboard.press('Escape');

      await openTab(page, 'Report');
      await expect(page.getByText('Any more findings go in brief.')).toBeVisible();
      await shoot('full-page');
      for (let i = 0; i < 5; i++) {
        await tab('New page').click();
        await fillGap(page, 'evidence', evidence[i].text);
        if (i < 3) {
          await fillGap(page, 'claim', claims[i].text);
          await fillGap(page, 'impact', impacts[i].text);
        } else {
          await expect(page.getByRole('heading', { name: 'Page A, in brief' })).toBeVisible();
          await expect(page.locator('#gap-claim, #gap-impact, .matrix')).toHaveCount(0);
        }
        await clipPins(page);
        if (i < 3) await rateFinding(page);
        else await sayHowSure(page);
        if (i === 3) await shoot('brief-form');
        await saveFinding(page);
      }
      await expect(page.getByText('Finding 5 is in the report, in brief.')).toBeFocused();
      await expect(tab(/./)).toHaveText(['Finding 1', 'Finding 2', 'Finding 3', 'In brief', 'New page', 'Verdict']);
      await shoot('brief-sheet');

      // Finding 2 gives its page to finding 5.
      await tab(/2$/).click();
      await page.getByRole('button', { name: 'Change', exact: true }).click();
      await page.getByRole('button', { name: 'Put it in brief' }).click();
      await expect(page.getByText('three full pages in the report first')).toBeVisible();
      await shoot('waiting');
      await tab('In brief').click();
      await page.getByRole('listitem', { name: 'Finding 5' }).getByRole('button', { name: 'Change' }).click();
      await page.getByRole('button', { name: 'Give it a full page' }).click();
      await expect(page.getByRole('button', { name: 'Put it in brief' })).toBeFocused();
      await fillGap(page, 'claim', claims[4].text);
      await fillGap(page, 'impact', impacts[4].text);
      await rateFinding(page);
      await page.getByRole('button', { name: 'Save the change' }).click();
      await shoot('one-open');
      await page.getByRole('button', { name: 'Go on with finding 2' }).click();
      await page.getByRole('button', { name: 'Save the change' }).click();
      await page.reload();
      expect((await saved()).findings.map((f) => Boolean(f.brief))).toEqual([false, true, false, true, false]);

      await chooseVerdict(page, 2);
      await expect(page.locator('.verdict__findings').last()).toContainText('In brief');
      await shoot('verdict');
      await fileReport(page);
      await readScore(page);
      const report = page.getByTestId('debrief-screen');
      await expect(report).not.toContainText('undefined');
      await expect(page.getByTestId('risk-report')).toContainText('2 more are listed in brief, without a rating.');
      await expect(page.getByTestId('risk-report')).not.toContainText('undefined');
      await shoot('debrief');
    });
  });
}
