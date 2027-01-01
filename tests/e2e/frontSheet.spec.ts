import { expect, test } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import type { GameState } from '../../src/engine/types';
import { chooseVerdict, clipPins, fileReport, fillGap, hearCommittee, openTab, rateFinding, saveFinding, sayHowSure, showBoardAsList, startWork, turnOutDrawer } from './play';

const caseDef = CASE_POOL.find((c) => !c.isShort)!;
const { claims, evidence, impacts } = caseDef.statementParts;
const right = decodeCaseSolution(caseDef.encodedSolution).findings[0].evidencePartId;
const ruledOut = evidence.find((part) => part.id === right)!.text;
const others = evidence.filter((part) => part.id !== right);

for (const [width, height] of [[1280, 800], [871, 967], [390, 844]]) {
  test.describe(`The report on one sheet, ${width} px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height } });

    test('names a page while reading, rules a strip out, and lets two findings change places', async ({ page }) => {
      const shoot = async (name: string) => {
        expect(await page.evaluate(() => document.documentElement.scrollWidth), name).toBeLessThanOrEqual(width);
        if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}-${width}.png` });
      };
      const saved = () => page.evaluate((id): GameState =>
        JSON.parse(localStorage.getItem(`due-diligence:state:v1:${id}`)!), caseDef.id);
      const row = (text: string) => page.locator('.verdict__row', { hasText: text });

      await page.goto(`/#case=${caseDef.id}`);
      await page.keyboard.press('Escape');
      await startWork(page);
      await page.locator('[data-doc-id]').first().click();
      const lines = page.locator('.white-sheet [data-pin-id]');
      for (let i = 0; i < 4; i++) await lines.nth(i).click();
      const paper = page.locator('.white-sheet').first();
      const before = await paper.boundingBox();
      await page.getByRole('button', { name: 'New page' }).click();
      const name = page.getByRole('textbox', { name: 'Your name for page A' });
      await name.fill('The missing E');
      expect(await paper.boundingBox()).toEqual(before);
      await shoot('naming');
      // Escape leaves the name, and not the file.
      await name.press('Escape');
      await expect(name).toHaveCount(0);
      await expect(paper).toBeVisible();
      await expect(page.locator('.page-row__page')).toHaveText('AThe missing E');
      await page.keyboard.press('Escape');

      await openTab(page, 'Board');
      await shoot('board');
      if (width > 700) {
        await page.getByRole('searchbox', { name: 'Find a word on the board' }).fill('zzzz');
        await expect(page.locator('.note--faint')).toHaveCount(4);
      }
      await showBoardAsList(page);
      await page.getByRole('searchbox', { name: 'Find a word on the board' }).fill('zzzz');
      await expect(page.locator('.board__list .note')).toHaveCount(0);
      await expect(page.locator('.board__selection [role="status"]')).toHaveText('0 of 4');
      await page.getByRole('searchbox', { name: 'Find a word on the board' }).fill('');
      await shoot('board-list');

      await openTab(page, 'Report');
      await expect(page.getByRole('textbox', { name: 'Your name for this finding' })).toHaveValue('The missing E');
      await page.locator('#gap-evidence').click();
      await turnOutDrawer(page);
      await page.getByRole('button', { name: `Turn face down: ${ruledOut}` }).click();
      await expect(page.locator('.tray .strip').filter({ hasText: ruledOut })).toHaveCount(0);
      await expect(page.locator('.strip__turn:focus')).toHaveCount(1);
      await shoot('face-down');

      for (let i = 0; i < 4; i++) {
        if (i) await page.locator('.report__tab', { hasText: 'New page' }).click();
        await fillGap(page, 'evidence', others[i].text);
        if (i < 3) {
          await fillGap(page, 'claim', claims[i].text);
          await fillGap(page, 'impact', impacts[i].text);
        } else await page.getByRole('textbox', { name: 'Your name for this finding' }).fill('Dear Marjorie');
        await clipPins(page, i ? 2 : 1);
        if (i < 3) await rateFinding(page);
        else await sayHowSure(page);
        if (i === 3) await shoot('brief-page');
        await saveFinding(page);
      }

      await page.locator('.report__tab--verdict').click();
      await row('Dear Marjorie').click();
      await page.locator('.verdict__open').getByRole('button', { name: 'Certain' }).click();
      await page.getByRole('button', { name: 'Give it a full page' }).click();
      await shoot('swap');
      await page.getByRole('button', { name: '1. The missing E' }).click();
      await expect(page.getByText('It takes the full page of finding 1')).toBeVisible();
      expect((await saved()).findings.map((f) => Boolean(f.brief))).toEqual([false, false, false, true]);
      await shoot('swap-page');
      await page.locator('#gap-pins').click();
      await shoot('pins');
      await fillGap(page, 'claim', claims[4].text);
      await fillGap(page, 'impact', impacts[4].text);
      await rateFinding(page);
      await page.getByRole('button', { name: 'Save the change' }).click();
      await page.reload();
      expect((await saved()).findings.map((f) => Boolean(f.brief))).toEqual([true, false, false, false]);

      // The other way needs no writing.
      await openTab(page, 'Report');
      await page.locator('.report__tab--verdict').click();
      await row('The missing E').click();
      await page.getByRole('button', { name: 'Give it a full page' }).click();
      await page.getByRole('button', { name: '4. Dear Marjorie' }).click();
      await expect(page.getByText('The missing E has the full page now, and Dear Marjorie is in brief.')).toBeVisible();
      expect((await saved()).findings.map((f) => Boolean(f.brief))).toEqual([false, false, false, true]);
      await shoot('front-sheet');
      if (process.env.SHOT) await page.locator('.verdict').screenshot({ path: `${process.env.SHOT}/verdict-whole-${width}.png` });

      await chooseVerdict(page, 1);
      await fileReport(page);
      await hearCommittee(page);
      await page.getByRole('button', { name: 'Skip to the score' }).click();
      const line = page.getByText('You had this one in your hand, and turned it face down.');
      await expect(line).toHaveCount(1);
      await line.scrollIntoViewIfNeeded();
      await shoot('debrief-line');
    });
  });
}
