import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { OWN_STAMP_KEY } from '../../src/engine/ownStamp';
import { chooseVerdict, fileReport, hearCommittee, pickUp, startWork } from './play';

/** Noor's notes from the teas */
const TEA_NOTES = 'doc-08';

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

      await pickUp(page, 'week');
      const tea = page.getByRole('button', { name: 'Tea with Noor' }).first();
      await tea.click();
      const dialog = page.getByRole('dialog');
      const questions = dialog.getByRole('list', { name: 'Ask' }).getByRole('button');
      await expect(questions).toHaveCount(3);
      await questions.first().click();
      await questions.first().click();
      await expect(questions).toHaveCount(0);
      await expect(dialog).toContainText('Noor is waiting for your answer.');
      await dialog.getByRole('button', { name: 'Two, please.' }).click();
      await expect(dialog.getByText('Two. Right.')).toBeFocused();
      await expect(dialog).toContainText('The tea is gone.');
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(tea).toBeFocused();
    });

    test('a story from the first tea comes back changed, and the first words are on the last file', async ({ page }) => {
      const crashes: string[] = [];
      page.on('pageerror', (error) => crashes.push(error.message));
      await finish(page, MAIN_GAME.length);
      const dialog = page.getByRole('dialog');
      const sitDown = async (name: string, nth: number) => {
        await pickUp(page, 'week');
        await page.getByRole('button', { name: `Tea with ${name}` }).nth(nth).click();
        for (let sip = 0; sip < 2; sip++) await dialog.getByRole('list', { name: 'Ask' }).getByRole('button').first().click();
      };
      const putsRight = width > 1000;

      // Nobody who has said nothing hears about it.
      await sitDown('Wilbur', 3);
      await expect(dialog).toContainText('The tea is gone.');
      await page.keyboard.press('Escape');

      await sitDown('Wilbur', 0);
      // Otherwise the card looks finished, and the player goes back to work.
      await expect(dialog.getByText('So what did you get wrong on your first day?')).toBeInViewport({ ratio: 1 });
      await expect(dialog.getByRole('list', { name: 'Answer' })).toBeInViewport({ ratio: 0.5 });
      await dialog.getByRole('button', { name: 'I hung my coat on the wrong peg.' }).click();
      await expect(dialog).toContainText('Can I have that one?');
      await fits(page);
      await page.keyboard.press('Escape');
      await page.reload();

      // It was said, so it cannot be said again in another way.
      await sitDown('Wilbur', 0);
      await expect(dialog.getByText('I hung my coat on the wrong peg.')).toBeVisible();
      await expect(dialog.getByRole('list', { name: 'Answer' })).toHaveCount(0);
      await page.keyboard.press('Escape');

      await sitDown('Noor', 1);
      await expect(dialog).toContainText('Selwyn was in it at the time.');
      await page.keyboard.press('Escape');
      await sitDown('Selwyn', 2);
      await expect(dialog).toContainText('wore each other’s coats');
      await page.keyboard.press('Escape');
      await sitDown('Wilbur', 3);
      await dialog.getByRole('button', { name: putsRight ? 'It was only the wrong peg.' : 'You tell it better.' }).click();
      await expect(dialog.getByText(putsRight ? 'I will get it down.' : 'That is what Selwyn says.')).toBeFocused();
      await page.keyboard.press('Escape');

      await page.locator(`[data-case-id="${FRIDAY.id}"]`).click();
      await startWork(page);
      const notes = page.locator('.white-sheet');
      await page.getByRole('button', { name: /Told to You over Tea/ }).click();
      await expect(notes).toContainText('“I hung my coat on the wrong peg.”');
      await expect(notes).not.toContainText('You never sat down.');
      // Wilbur only signs what he has put right.
      await expect(page.getByText('I have it the same now. W.R.')).toHaveCount(putsRight ? 1 : 0);
      await fits(page);

      // The same paper says the same thing beside another one.
      if (width > 1000) {
        await page.keyboard.press('Escape');
        await page.getByRole('button', { name: /Would You Do It to Us/ }).first().click();
        await page.getByLabel('Open another file beside this one').selectOption(TEA_NOTES);
        await expect(page.getByTestId('sheet-beside')).toContainText('“I hung my coat on the wrong peg.”');
      }
      expect(crashes).toEqual([]);
    });

    test('the last case remembers the first report, and ends with the first letter', async ({ page }) => {
      const crashes: string[] = [];
      page.on('pageerror', (error) => crashes.push(error.message));
      await finish(page, MAIN_GAME.length);
      await page.evaluate((key) => localStorage.setItem(key, '{"letters":"JT","after":1,"answered":true,"counted":true}'), OWN_STAMP_KEY);
      const letterOnMonday = page.locator('.last-friday__monday .welcome-letter');

      await page.locator(`[data-case-id="${FRIDAY.id}"]`).click();
      await startWork(page);
      // Nobody in this career has had a tea, and the notes say so.
      await page.getByRole('button', { name: /Told to You over Tea/ }).click();
      await expect(page.locator('.white-sheet')).toContainText('You never sat down. I wrote it down anyway. N.H.');
      await fits(page);
      await page.keyboard.press('Escape');
      await chooseVerdict(page);
      await expect(page.locator('.report-mark').getByRole('img')).toHaveAccessibleName(/has a gap/);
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
      await expect(page.locator('.last-friday__after')).toContainText('Selwyn put it there himself.');
      await page.getByRole('button', { name: 'All cases' }).click();
      await pickUp(page, 'week');
      await expect(page.locator('.office-week')).toContainText('The committee has sat down');
      await pickUp(page, 'pass');
      await expect(page.locator('.pass')).toContainText(`${MAIN_GAME.length} of ${MAIN_GAME.length}`);

      // The report has a line of its own in the stamp book, after the numbered ones.
      await page.getByRole('button', { name: 'Your stamp book' }).click();
      const line = page.getByRole('dialog').getByRole('row').filter({ hasText: FRIDAY.title });
      await expect(line.getByRole('img')).toHaveAccessibleName(/has a gap/);
      await line.scrollIntoViewIfNeeded();
      if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/friday-book-${width}.png` });
      await fits(page);
      expect(crashes).toEqual([]);
    });
  });
}
