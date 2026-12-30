import { expect, test, type Page } from '@playwright/test';
import { SHORT_06 } from '../../case/short06';
import { chooseVerdict, fileReport, hearCommittee, startWork } from './play';

const HEAR = 'Hear what the committee says';

async function fileFirstReport(page: Page) {
  await startWork(page);
  await chooseVerdict(page);
  await fileReport(page);
  await expect(page.getByRole('heading', { name: 'Report filed' })).toBeVisible();
}

for (const [width, height] of [[320, 568], [390, 664], [1280, 800]]) {
  test.describe(`${width}px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height } });
    const cup = (page: Page) => page.getByRole('button', { name: 'Take one off him' });
    const fits = async (page: Page) =>
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      await page.locator(`[data-case-id="${SHORT_06.id}"]`).first().click();
      await fileFirstReport(page);
    });

    test('somebody waits with you until the committee is ready', async ({ page }) => {
      const hear = page.getByRole('button', { name: HEAR });
      await expect(cup(page)).toBeVisible();
      await expect(hear).toHaveClass('btn-slate');
      await fits(page);
      // Everybody can see that there is an offer without a scroll.
      if (height > 600) await expect(cup(page)).toBeInViewport();

      await cup(page).click();
      const dialog = page.getByRole('dialog');
      const back = dialog.getByRole('button', { name: 'Back to work' });
      await expect(back).toHaveClass('btn-slate');
      for (let sip = 0; sip < 2; sip++) await dialog.getByRole('list', { name: 'Ask' }).getByRole('button').first().click();
      await expect(back).toHaveClass('btn-slate');
      await dialog.getByRole('list', { name: 'Answer' }).getByRole('button').first().click();
      await expect(back).toHaveClass('btn-mint');
      await back.click();

      await expect(cup(page)).toHaveCount(0);
      await expect(hear).toBeFocused();
      await expect(hear).toHaveClass('btn-mint');
      await hear.click();
      await expect(page.getByTestId('debrief-screen')).toBeVisible();
      await expect(page.locator('.tea-offer')).toHaveCount(0);
      await expect(page.locator('.cover__next')).toHaveClass(/btn-mint/);
    });

    test('a tea that was passed over waits beside the next case, and a second report earns none', async ({ page }) => {
      await hearCommittee(page);
      const next = page.locator('.cover__next');
      await expect(next).toHaveClass(/btn-slate/);
      await fits(page);
      await cup(page).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(cup(page)).toHaveCount(0);
      await expect(next).toBeFocused();
      await expect(next).toHaveClass(/btn-mint/);

      // The tea is no longer marked as had, so only the second report can be the reason.
      await page.evaluate(() => localStorage.removeItem('papermint:teas:v1'));
      await page.getByRole('button', { name: 'Play again' }).click();
      await page.getByRole('button', { name: 'Delete and play again' }).click();
      await fileFirstReport(page);
      await expect(page.locator('.tea-offer')).toHaveCount(0);
      await expect(page.getByRole('button', { name: HEAR })).toHaveClass('btn-mint');
    });
  });
}
