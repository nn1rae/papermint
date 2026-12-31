import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_13 } from '../../case/case13';
import { SHORT_18 } from '../../case/short18';
import { CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';
import { summariseCase, withoutReviewText } from '../../src/engine/caseSummary';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { chooseVerdict, fileReport, leaveCase, openLetterBook, readPass, readScore, refuseNextResultWrite, requestFile, startWork } from './play';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};

for (const source of [SHORT_18, CASE_13]) {
  const short = !!source.isShort;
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
      await openLetterBook(page);
      await expect(mail).toHaveCount(1);
      await expect(mail).toContainText('Opened');
      await page.evaluate((ids) => {
        localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify(ids));
      }, ids);
      for (let visit = 0; visit < 2; visit++) {
        await page.reload();
        await openLetterBook(page);
        await expect(mail).toHaveCount(3);
        await expect(mail.filter({ hasText: aftermath!.approve.subject })).toContainText('Sealed');
        await expect(mail.filter({ hasText: 'Sealed' })).toHaveCount(2);
        await expect(mail.filter({ hasText: 'Opened' })).toHaveCount(1);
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
      await openLetterBook(page);
      await expect(mail).toContainText('Sealed');
      await expect(mail).toContainText(short ? aftermath!.approve.subject : aftermath!.reject.subject);
      await mail.click();
      await page.reload();
      await openLetterBook(page);
      await expect(mail).toHaveCount(1);
      await expect(mail).not.toContainText('Sealed');
    });

    test('retries refused edits and filing without losing the saved draft on replay', async ({ page }) => {
      const key = CASE_RESULTS_STORAGE_KEY;
      const id = source.id;
      await page.goto('/');
      await page.evaluate(({ key, id }) => {
        const tally = { heldUp: 0, total: 0 };
        localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify([id]));
        localStorage.setItem(key, JSON.stringify({ [id]: {
          score: 61, caught: 0, totalFindings: 1, wronglyAccused: 0, verdict: 'approve',
          confidence: { hunch: tally, likely: tally, certain: tally },
          aftermathTold: true, aftermathRead: true, review: { citation: 'A' },
        } }));
      }, { key, id });
      await page.reload();
      const mail = page.locator('.inbox-list button');
      const dialog = page.getByRole('dialog');
      const file = button(page, 'File review');
      const saved = () => page.evaluate(({ key, id }) =>
        JSON.parse(localStorage.getItem(key)!)[id], { key, id });
      const original = await saved();
      const activate = async (item: typeof mail) => short ? item.tap() : item.press('Space');
      await openLetterBook(page);
      await activate(mail);
      await activate(button(page, 'Resume review'));
      const citation = dialog.getByRole('radio').nth(2);
      const advice = dialog.getByRole('radio', { name: 'Ask for more work' });
      for (const input of [citation, advice]) {
        const before = await saved();
        await refuseNextResultWrite(page);
        await activate(input);
        await expect(dialog.getByRole('alert')).toContainText('Change not saved');
        await expect(input).not.toBeChecked();
        await expect(file).toBeDisabled();
        expect(await saved()).toEqual(before);
        const retry = button(page, 'Retry saving');
        await expect(retry).toBeFocused();
        await activate(retry);
        await expect(input).toBeChecked();
        await expect(dialog.getByRole('alert')).toHaveCount(0);
      }
      const draft = { citation: 'C', decision: 'more' };
      expect(await saved()).toEqual({ ...original, review: draft });
      await page.keyboard.press('Escape');
      await page.locator(`[data-case-id="${id}"]`).click();
      await startWork(page);
      await chooseVerdict(page, 2);
      await fileReport(page);
      await readScore(page);
      await activate(button(page, 'Resume review'));
      await expect(page.getByRole('radio').nth(2)).toBeChecked();
      await expect(page.getByRole('radio', { name: 'Ask for more work' })).toBeChecked();
      await refuseNextResultWrite(page);
      await activate(file);
      await expect(page.getByRole('alert')).toContainText('Review not filed');
      await expect(page.getByText(review.replies.more)).toHaveCount(0);
      expect(await saved()).toEqual({ ...original, review: draft });
      await activate(button(page, 'Retry filing'));
      await expect(page.getByText(review.replies.more)).toBeVisible();
      await leaveCase(page);
      await page.reload();
      expect(await saved()).toEqual({ ...original, review: { ...draft, filed: true } });
      await openLetterBook(page);
      await expect(mail).toHaveCount(1);
      await activate(mail);
      await activate(button(page, 'Read the reply'));
      await expect(dialog).toContainText(review.evidence.C.feedback);
      await expect(dialog).toContainText(review.replies.more);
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
        await openLetterBook(page);
        await expect(inbox).toContainText('Sealed');
        await inbox.tap();
      } else {
        await bar.getByText('Read email').click();
      }
      await expect(dialog).toContainText(review.requests[short ? 'conditionsRaised' : 'conditionsMissed']);
      await dialog.getByText('Your original conditions').click();
      await expect(dialog.getByText(clause.text)).toBeVisible();
      await expect(dialog.getByText(/Send the minutes/)).toBeVisible();
      await checkSize();
      const open = button(page, 'Review the fix');
      if (short) await open.tap();
      else {
        // Move on before the next paint, as a fast keyboard user can.
        const retained = await open.evaluate(async (toggle) => {
          (toggle as HTMLButtonElement).click();
          await Promise.resolve();
          const citation = toggle.closest('section')!.querySelectorAll('input')[1];
          citation.focus();
          await new Promise(requestAnimationFrame);
          return document.activeElement === citation;
        });
        expect(retained).toBe(true);
      }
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
      await openLetterBook(page);
      await expect(inbox).toContainText('Review in progress');
      const career = await readPass(page);
      await openLetterBook(page);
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
          await openLetterBook(page);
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
        expect(await readPass(page)).toBe(career);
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
      await openLetterBook(page);
      await expect(inbox).toHaveCount(1);
      await inbox.click();
      await button(page, 'Read the reply').click();
      await expect(dialog.getByText(review.replies.more)).toBeVisible();
      await expect(file).toHaveCount(0);
    });
  });
}

// Substitute only the encoded drawer entry in this browser until real enquiries ship.
for (const phone of [true, false]) {
  test.describe(`Independent enquiry · ${phone ? 'touch' : 'keyboard'}`, () => {
    test.use({ reducedMotion: 'reduce', hasTouch: phone,
      viewport: phone ? { width: 320, height: 568 } : { width: 1280, height: 720 } });

    test('files the client’s own actions and recalls them after reload', async ({ page }) => {
      const summary = withoutReviewText(summariseCase(CASE_POOL.find(c => decodeCaseSolution(c.encodedSolution).aftermath)!));
      const letter = { subject: 'Records office', body: ['Please check the handover.'] };
      const record = (source: string) => ({ source, text: 'Extract', feedback: 'Comment ' + source });
      const question = {
        request: 'Can we release the boxes?', claim: 'All boxes are listed.',
        evidence: { A: record('List'), B: record('Receipt'), C: record('Register') },
        actions: { close: 'Release the boxes', more: 'Request a recount' },
        replies: { close: 'Response one', more: 'Response two' },
      };
      const encoded = encodeCaseSolution({ enquiry: {
        approve: letter, approve_with_conditions: { ...letter, question }, reject: { ...letter, question },
      } });
      await page.route('**/assets/index-*.js', async route => {
        const response = await route.fetch();
        const body = (await response.text()).replace(summary.encodedAftermath!, encoded);
        await route.fulfill({ response, body });
      });
      await page.goto('/');
      await page.evaluate(({ id, phone }) => {
        const tally = { heldUp: 0, total: 0 };
        localStorage.setItem('papermint:case-results:v1', JSON.stringify({ [id]: {
          score: 70, caught: 0, totalFindings: 0, wronglyAccused: 0,
          confidence: { hunch: tally, likely: tally, certain: tally },
          verdict: phone ? 'reject' : 'approve_with_conditions', aftermathTold: true,
          conditionNote: 'Check on Friday.',
        } }));
      }, { id: summary.id, phone });
      await page.reload();
      const mail = page.locator('.inbox-list button');
      const dialog = page.getByRole('dialog');
      const activate = async (target: ReturnType<typeof button>) =>
        phone ? target.tap() : target.press('Space');
      await openLetterBook(page);
      await activate(mail);
      await expect(dialog).not.toContainText(/this problem|original conditions|the fix|Supplier’s claim/);
      if (phone) await expect(dialog).not.toContainText('Check on Friday.');
      else {
        await dialog.getByText('Your original note').click();
        await expect(dialog.getByText('Your note · Check on Friday.')).toBeVisible();
      }
      await activate(button(page, 'Review the evidence'));
      await activate(dialog.getByRole('radio', { name: /Receipt/ }));
      await page.reload();
      await openLetterBook(page);
      await activate(mail);
      await activate(button(page, 'Resume review'));
      await expect(dialog.getByRole('radio', { name: /Receipt/ })).toBeChecked();
      const choice = phone ? 'close' : 'more';
      await activate(dialog.getByRole('radio', { name: question.actions[choice] }));
      await activate(button(page, 'File review'));
      await expect(dialog.getByRole('heading', { name: /Reply from/ })).toBeFocused();
      await expect(dialog).toContainText(question.replies[choice]);
      await expect(dialog).toContainText(question.evidence.B.feedback);
      expect(await dialog.evaluate(d => d.scrollWidth <= d.clientWidth)).toBe(true);
      await page.reload();
      await openLetterBook(page);
      await expect(mail).toContainText('You chose · ' + question.actions[choice]);
      await activate(mail);
      await activate(button(page, 'Read the reply'));
      await expect(dialog).toContainText('Your decision · ' + question.actions[choice]);
      await expect(dialog.getByRole('radio')).toHaveCount(0);
    });
  });
}

test('a letter opens at once and offers a retry when its review cannot be downloaded', async ({ page }) => {
  await page.goto('/');
  await page.evaluate((id) => {
    const tally = { heldUp: 0, total: 0 };
    localStorage.setItem('papermint:case-results:v1', JSON.stringify({ [id]: {
      score: 70, caught: 0, totalFindings: 1, wronglyAccused: 0,
      confidence: { hunch: tally, likely: tally, certain: tally },
      verdict: 'approve', aftermathTold: true,
    } }));
  }, SHORT_18.id);
  await page.reload();
  const { approve, review } = decodeCaseSolution(SHORT_18.encodedSolution).aftermath!;
  const dialog = page.getByRole('dialog');
  await page.route('**/assets/short18-*.js', (route) => route.abort());
  await openLetterBook(page);
  await page.locator('.inbox-list button').click();
  await expect(dialog).toContainText(approve.body[0]);
  await expect(dialog.getByRole('status')).toContainText('Couldn’t load the rest of this letter');
  await expect(dialog.locator('.remediation')).toHaveCount(0);
  await page.unroute('**/assets/short18-*.js');
  await button(page, 'Try again').click();
  await expect(dialog).toContainText(review!.requests.approve);
  await expect(button(page, 'Try again')).toHaveCount(0);
});
