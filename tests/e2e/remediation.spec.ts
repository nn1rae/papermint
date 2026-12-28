import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import { chooseVerdict, fileReport, leaveCase, readScore, requestFile, startWork } from './play';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};

for (const short of [true, false]) {
  const source = CASE_POOL.find((c) => Boolean(c.isShort) === short && decodeCaseSolution(c.encodedSolution).aftermath?.review)!;
  const later = CASE_POOL.find((c) => c.id !== source.id && !c.isShort)!;
  const { aftermath, clauses } = decodeCaseSolution(source.encodedSolution);
  const review = aftermath!.review!;
  const clause = source.clauses!.find((option) => clauses!.some(
    (c) => c.clauseId === option.id && (c.findingId === aftermath!.findingId) === short
  ))!;
  const width = short ? 320 : 1280;

  test.describe(`${source.title} · ${width}px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height: short ? 568 : 720 }, hasTouch: short });

    test('a completed career recovers outstanding mail in the drawer', async ({ page }) => {
      const ids = CASE_POOL.map((c) => c.id);
      const clients = CASE_POOL.filter((c) => c.id !== source.id && decodeCaseSolution(c.encodedSolution).aftermath);
      const sent = [clients[0].id, clients[1].id, source.id];
      await page.goto('/');
      const remaining = ids.find((id) => !sent.includes(id));
      await page.evaluate(({ ids, sent }) => {
        const tally = { heldUp: 0, total: 0 };
        const results = Object.fromEntries(sent.map((id, i) => [id, {
          score: 61, caught: 0, totalFindings: 1, wronglyAccused: 0, verdict: 'approve',
          confidence: { hunch: tally, likely: tally, certain: tally },
          aftermathTold: i === 0, aftermathRead: i === 0,
        }]));
        localStorage.setItem('papermint:case-results:v1', JSON.stringify(results));
        localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify(ids));
      }, { ids: ids.filter((id) => id !== remaining), sent });
      const mail = page.locator('.inbox-list button');
      await page.reload();
      await expect(mail).toHaveCount(1);
      await expect(mail).toContainText('Opened');
      await page.evaluate((ids) => {
        localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify(ids));
      }, ids);
      for (let visit = 0; visit < 2; visit++) {
        await page.reload();
        await expect(mail).toHaveCount(3);
        await expect(mail.first()).toContainText(aftermath!.approve.subject);
        await expect(mail).toContainText(['Unread', 'Unread', 'Opened']);
      }
    });

    test('the final client writes without a replay', async ({ page }) => {
      const completed = CASE_POOL.filter((c) => c.id !== source.id).map((c) => c.id);
      await page.goto('/');
      await page.evaluate((ids) => {
        localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify(ids));
      }, completed);
      await page.reload();
      await page.locator(`[data-case-id="${source.id}"]`).click();
      await startWork(page);
      await chooseVerdict(page, short ? 0 : 2);
      await expect(page.locator('.aftermath-bar')).toHaveCount(0);
      await fileReport(page);
      await readScore(page);
      await leaveCase(page);
      const mail = page.locator('.inbox-list button');
      await expect(mail).toContainText('Unread');
      await expect(mail).toContainText(short ? aftermath!.approve.subject : aftermath!.reject.subject);
      await mail.click();
      await page.reload();
      await expect(mail).toHaveCount(1);
      await expect(mail).not.toContainText('Unread');
    });

    test('an optional review survives dismissal, backup and a different verdict on replay', async ({ page }) => {
      const tile = page.locator(`[data-case-id="${source.id}"]`);
      const inbox = page.locator('.inbox-list').getByRole('button', { name: new RegExp(source.managerName) });
      const dialog = page.getByRole('dialog');
      const checkSize = async () => {
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true);
      };
      await page.goto('/');
      await tile.click();
      await startWork(page);
      await chooseVerdict(page, 1);
      await button(page, clause.text).click();
      await page.getByText('A note on the conditions', { exact: false }).click();
      await page.getByLabel('Note on conditions').fill('Send the minutes on Friday.');
      await fileReport(page);
      const score = await readScore(page);
      await expect(page.getByText(review.claim)).toHaveCount(0);
      await leaveCase(page);
      await page.locator(`[data-case-id="${later.id}"]`).click();
      await startWork(page);
      for (let i = 0; i < 3; i++) await requestFile(page);
      const bar = page.locator('.aftermath-bar');
      if (short) {
        await bar.getByText('Later').click();
        await page.reload();
        await expect(button(page, 'More')).toBeVisible();
        await expect(bar).toHaveCount(0);
        await leaveCase(page);
        await expect(inbox).toContainText('Unread');
        await inbox.tap();
      } else {
        await bar.getByText('Read email').click();
      }
      await expect(dialog).toContainText(review.requests[short ? 'conditionsRaised' : 'conditionsMissed']);
      await dialog.getByText('Your original conditions').click();
      await expect(dialog.getByText(clause.text)).toBeVisible();
      await expect(dialog.getByText(/Send the minutes/)).toBeVisible();
      await checkSize();
      await button(page, 'Review the fix').click();
      await expect(dialog).toContainText(review.claim);
      await expect(dialog).not.toContainText(review.replies.close);
      const file = button(page, 'File review');
      await expect(file).toBeDisabled();
      const evidence = dialog.getByRole('group', { name: 'Cite the most telling record' }).getByRole('radio');
      await expect(evidence).toHaveCount(3);
      const citation = evidence.nth(1);
      if (short) await citation.tap();
      else await citation.press('Space');
      await expect(file).toBeDisabled();
      await checkSize();
      await shoot(page, `records-${width}`);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      if (!short) await leaveCase(page);
      await page.reload();
      await expect(inbox).toContainText('Review in progress');
      const career = await page.locator('.pass').innerText();
      await button(page, 'Settings').click();
      const download = page.waitForEvent('download');
      await button(page, 'Save a backup').click();
      const backup = await (await download).path();
      await page.keyboard.press('Escape');

      for (const decision of ['close', 'more'] as const) {
        if (decision === 'more') {
          await button(page, 'Settings').click();
          const chooser = page.waitForEvent('filechooser');
          await button(page, 'Restore a backup').click();
          await (await chooser).setFiles(backup);
          await button(page, 'Replace everything').click();
          await expect(inbox).toContainText('Review in progress');
        }
        await inbox.click();
        await button(page, 'Resume review').click();
        await expect(citation).toBeChecked();
        const advice = dialog.getByRole('radio', { name: decision === 'close' ? 'Close the issue' : 'Ask for more work' });
        if (short) await advice.tap();
        else await advice.check();
        await expect(file).toBeInViewport({ ratio: 1 });
        await shoot(page, `decision-${width}`);
        if (short) await file.tap();
        else await file.press('Enter');
        await expect(dialog.getByText(review.replies[decision])).toBeVisible();
        await expect(dialog).toContainText(review.evidence.B.feedback);
        await expect(file).toHaveCount(0);
        await checkSize();
        await shoot(page, `reply-${width}`);
        await button(page, 'Back to work').click();
        await expect(inbox).toContainText(decision === 'close' ? 'You closed the issue' : 'You asked for more work');
        expect(await page.locator('.pass').innerText()).toBe(career);
      }

      await tile.click();
      await button(page, 'Play again').click();
      await button(page, 'Delete and play again').click();
      await startWork(page);
      await chooseVerdict(page, 2);
      await fileReport(page);
      await readScore(page);
      await button(page, 'Read the reply').click();
      await expect(page.getByText(review.replies.more)).toBeVisible();
      await leaveCase(page);
      await page.reload();
      await expect(tile).toContainText(`First run: ${score}`);
      await expect(inbox).toHaveCount(1);
      await inbox.click();
      await button(page, 'Read the reply').click();
      await expect(dialog.getByText(review.replies.more)).toBeVisible();
      await expect(file).toHaveCount(0);
    });
  });
}
