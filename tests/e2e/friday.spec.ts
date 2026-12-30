import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { chooseVerdict, fileReport, hearCommittee, startWork } from './play';

const tally = { heldUp: 1, total: 2 };

/** A career that has got this far, with a rejection first and approvals after it */
async function finish(page: Page, count: number) {
  const ids = CASE_POOL.slice(0, count).map((c) => c.id);
  const results = Object.fromEntries(ids.map((id, i) => [id, {
    score: 80, caught: 1, totalFindings: 1, wronglyAccused: 0,
    confidence: { hunch: tally, likely: tally, certain: tally },
    verdict: i ? 'approve' : 'reject', aftermathTold: true, aftermathRead: true,
  }]));
  await page.goto('/');
  await page.evaluate(([saved, done]) => {
    localStorage.setItem('papermint:case-results:v1', saved);
    localStorage.setItem('papermint:completed-case-ids:v1', done);
  }, [JSON.stringify(results), JSON.stringify(ids)]);
  await page.reload();
}

for (const width of [320, 1280]) {
  test.describe(`${width}px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height: 800 } });
    const fits = async (page: Page) =>
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    test('a finished case earns a tea, and Friday stays empty until the week is done', async ({ page }) => {
      await finish(page, MAIN_GAME.length - 1);
      await expect(page.getByText('Nothing booked')).toBeVisible();
      await expect(page.locator(`[data-case-id="${FRIDAY.id}"]`)).toHaveCount(0);
      await fits(page);

      const tea = page.getByRole('button', { name: 'Tea with Noor' }).first();
      await tea.click();
      const dialog = page.getByRole('dialog');
      const questions = dialog.getByRole('list', { name: 'Ask' }).getByRole('button');
      await expect(questions).toHaveCount(3);
      await questions.first().click();
      await questions.first().click();
      await expect(dialog).toContainText('The tea is gone.');
      await expect(questions).toHaveCount(0);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(tea).toBeFocused();
    });

    test('the last case remembers the first report, and ends with the first letter', async ({ page }) => {
      const crashes: string[] = [];
      page.on('pageerror', (error) => crashes.push(error.message));
      await finish(page, MAIN_GAME.length);
      const letterOnMonday = page.locator('.last-friday__monday .welcome-letter');

      await page.locator(`[data-case-id="${FRIDAY.id}"]`).click();
      await startWork(page);
      await chooseVerdict(page);
      await fileReport(page);
      await expect(page.getByText('The committee has sat down, and has brought its own biscuits.')).toBeVisible();
      await hearCommittee(page);
      await fits(page);
      await page.getByRole('button', { name: 'I said yes.', exact: true }).click();
      await expect(page.getByText('No. You told her no.')).toBeVisible();
      await page.getByRole('button', { name: 'Give her the report' }).click();

      await expect(page.getByTestId('debrief-screen')).toBeVisible();
      await expect(letterOnMonday).toContainText('A certificate is not evidence. Nor is a nice hologram.');
      await page.getByLabel('Your name').fill('Ada Finch');
      await page.getByRole('button', { name: 'Sign it' }).click();
      await expect(letterOnMonday).toContainText('Ada Finch');
      await fits(page);

      // It is still there after a reload, and it has not touched the career.
      await page.reload();
      await expect(page.getByRole('heading', { name: 'After five' })).toBeVisible();
      await page.getByRole('button', { name: 'All cases' }).click();
      await expect(page.locator('.office-week')).toContainText('The committee has sat down');
      await expect(page.locator('.pass')).toContainText(`${MAIN_GAME.length} of ${MAIN_GAME.length}`);
      expect(crashes).toEqual([]);
    });
  });
}
