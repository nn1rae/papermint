import { expect, test } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import type { GameState } from '../../src/engine/types';
import { clipPins, fillGap, openTab, rateFinding, saveFinding, showBoardAsList, startWork } from './play';

const caseDef = CASE_POOL.find((c) => !c.isShort)!;
const { claims, evidence, impacts } = caseDef.statementParts;

for (const [width, height] of [[1280, 800], [390, 844]] as const) {
  test.describe(`Filtering pins used in findings, ${width} px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height } });

    test('turns used cards over on the board, piles them in list and drawer, and preserves search and reload', async ({ page }) => {
      const shoot = async (name: string) => {
        expect(await page.evaluate(() => document.documentElement.scrollWidth), name).toBeLessThanOrEqual(width);
        if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/used-filter-${name}-${width}.png` });
      };
      const saved = () =>
        page.evaluate((id): GameState => JSON.parse(localStorage.getItem(`due-diligence:state:v1:${id}`)!), caseDef.id);

      await page.goto(`/#case=${caseDef.id}`);
      await page.keyboard.press('Escape');
      await startWork(page);

      // Pin 4 lines from the first document.
      await page.locator('[data-doc-id]').first().click();
      const lines = page.locator('.white-sheet [data-pin-id]');
      await lines.first().waitFor();
      for (let i = 0; i < 4; i++) await lines.nth(i).click();
      await page.keyboard.press('Escape');

      // Before any finding exists, the board and drawer stay uncluttered.
      await openTab(page, 'Board');
      await expect(page.getByRole('button', { name: 'Not in findings' })).toHaveCount(0);

      // On desktop canvas, tie two strings: pin 0–pin 1 (both will be in Finding 1) and pin 0–pin 2 (bridge to an unused pin).
      if (width > 700) {
        const cards = page.locator('.board__mat .note');
        await cards.nth(0).focus();
        await page.keyboard.press('c');
        await cards.nth(1).focus();
        await page.keyboard.press('Enter');
        await cards.nth(0).focus();
        await page.keyboard.press('c');
        await cards.nth(2).focus();
        await page.keyboard.press('Enter');
      }

      // Save Finding 1 with the first two pins.
      await openTab(page, 'Report');
      await expect(page.getByRole('button', { name: 'Not in findings' })).toHaveCount(0);
      await clipPins(page, 2);
      await fillGap(page, 'evidence', evidence[0].text);
      await fillGap(page, 'claim', claims[0].text);
      await fillGap(page, 'impact', impacts[0].text);
      await rateFinding(page);
      await saveFinding(page);

      const state = await saved();
      const usedPin = state.pins.find((p) => p.pinId === state.findings[0].pinIds[0])!;
      const usedWord = usedPin.text.split(/\s+/).find((w) => w.replace(/[^a-z]/gi, '').length >= 5)!.replace(/[^a-z0-9]/gi, '');

      // Return to Board: filter appears once pins are in findings.
      await openTab(page, 'Board');
      const boardToggle = page.getByRole('button', { name: 'Not in findings' });
      await expect(boardToggle).toHaveAttribute('aria-pressed', 'false');
      await boardToggle.click();
      await expect(boardToggle).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.board__selection [role="status"]')).toHaveText('2 of 4');

      if (width > 700) {
        await expect(page.locator('.note--facedown')).toHaveCount(2);
        await expect(page.locator('.string--faint')).toHaveCount(1);
        await expect(page.locator('.string--bridge')).toHaveCount(1);
        await shoot('canvas');

        // Searching a word on a face-down card flips it readable.
        await page.getByRole('searchbox', { name: 'Find a word on the board' }).fill(usedWord);
        await expect(page.locator(`.note[data-pin-id="${usedPin.pinId}"]`)).not.toHaveClass(/note--facedown/);
        await page.getByRole('searchbox', { name: 'Find a word on the board' }).fill('');
        await expect(page.locator('.note--facedown')).toHaveCount(2);

        // Reload remembers the board filter state.
        await page.reload();
        await expect(page.getByRole('button', { name: 'Not in findings' })).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('.note--facedown')).toHaveCount(2);
      }

      // List view: only 2 unused pins show, and 2 sit in the filed pile below.
      await showBoardAsList(page);
      await expect(page.locator('.board__list .note')).toHaveCount(2);
      const boardPile = page.locator('.board__pile');
      await expect(boardPile).toHaveText('2 in findings. Look through the pile');
      await shoot('list-collapsed');

      // Word search surfaces used pins inline without needing to open the pile.
      await page.getByRole('searchbox', { name: 'Find a word on the board' }).fill(usedWord);
      await expect(page.locator('.board__list .note', { hasText: usedPin.text })).toHaveCount(1);
      await page.getByRole('searchbox', { name: 'Find a word on the board' }).fill('');

      // Opening the pile shows the used cards with pile styling, and survives reload.
      await boardPile.click();
      await expect(boardPile).toHaveText('2 in findings. Put the pile away');
      await expect(page.locator('.board__list .note')).toHaveCount(4);
      await expect(page.locator('.board__list .note--in-pile')).toHaveCount(2);
      await shoot('list-expanded');
      await page.reload();
      await expect(page.locator('.board__pile')).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('.board__list .note')).toHaveCount(4);

      // Report -> New page -> Your pins drawer: toggle collapses used pins into the pile.
      await openTab(page, 'Report');
      await page.locator('.report__tab', { hasText: 'New page' }).click();
      const drawerToggle = page.getByRole('button', { name: 'Not in findings' });
      await expect(drawerToggle).toHaveAttribute('aria-pressed', 'false');
      await expect(page.locator('.tray .strip')).toHaveCount(4);
      await drawerToggle.click();
      await expect(drawerToggle).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.tray .strip')).toHaveCount(2);
      const drawerPile = page.locator('.tray__pile');
      await expect(drawerPile).toHaveText('2 in findings. Look through the pile');
      await shoot('drawer');

      // Word search in the drawer peeks inside the pile.
      await page.getByRole('searchbox', { name: 'Filter by word: Your pins' }).fill(usedWord);
      await expect(page.locator('.tray .strip', { hasText: usedPin.text })).toHaveCount(1);
      await page.getByRole('searchbox', { name: 'Filter by word: Your pins' }).fill('');
      await expect(page.locator('.tray .strip')).toHaveCount(2);

      // Reload remembers the drawer toggle too.
      await page.reload();
      await expect(page.getByRole('button', { name: 'Not in findings' })).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.tray .strip')).toHaveCount(2);
    });
  });
}
