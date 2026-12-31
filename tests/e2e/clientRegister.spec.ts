import { expect, test } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution, encodeCaseSolution } from '../../src/engine/codec';
import { leaveCase, openLetterBook, pickUp, startWork } from './play';

const [draft, fresh] = CASE_POOL.filter(c => {
  const review = decodeCaseSolution(c.encodedSolution).aftermath?.review;
  return review && !review.actions;
});
const review = decodeCaseSolution(draft.encodedSolution).aftermath!.review!;
const other = CASE_POOL.find(c => c !== draft && c !== fresh && c.clauses?.length)!;
const active = CASE_POOL.find(c => !c.isShort && c !== draft && c !== fresh && c !== other)!;

for (const width of [320, 1280]) {
  const phone = width === 320;
  test.describe(`The post at ${width}px`, () => {
    test.use({ viewport: { width, height: phone ? 568 : 720 }, hasTouch: phone, reducedMotion: 'reduce' });

    test('finds outstanding advice and follows it into a reply in a full inbox', async ({ page }) => {
      // Give any silent client a placeholder letter in this browser only.
      const silent = CASE_POOL.filter(c => {
        const { aftermath, enquiry } = decodeCaseSolution(c.encodedSolution);
        return !aftermath && !enquiry;
      });
      if (silent.length) {
        const letter = { subject: 'Post', body: ['Thank you.'] };
        const encoded = encodeCaseSolution({ enquiry: {
          approve: letter, approve_with_conditions: letter, reject: letter,
        } });
        await page.route('**/assets/index-*.js', async route => {
          const response = await route.fetch();
          let body = await response.text();
          for (const { id } of silent) {
            const key = 'id:' + JSON.stringify(id);
            body = body.replace(key, key + ',encodedAftermath:' + JSON.stringify(encoded));
          }
          await route.fulfill({ response, body });
        });
      }
      await page.goto('/');
      await page.locator(`[data-case-id="${active.id}"]`).click();
      await startWork(page);
      await leaveCase(page);
      await page.evaluate(({ key, ids, draft, other, clause }) => {
        const tally = { total: 0, heldUp: 0 };
        localStorage.setItem(key, JSON.stringify(Object.fromEntries(ids.map(id => [id, {
          confidence: { hunch: tally, likely: tally, certain: tally },
          score: 62, caught: 0, totalFindings: 1, wronglyAccused: 0,
          aftermathTold: true, aftermathRead: id !== other,
          verdict: id === other ? 'approve_with_conditions' : 'approve',
          ...(id === draft && { review: { citation: 'B' } }),
          ...(id === other && { clauseIds: [clause], conditionNote: 'Send a copy.' }),
        }]))));
      }, { key: CASE_RESULTS_STORAGE_KEY, ids: CASE_POOL.map(c => c.id),
        draft: draft.id, other: other.id, clause: other.clauses![0].id });
      await page.reload();
      const register = page.getByRole('region', { name: 'The post' });
      const heading = register.getByRole('heading', { name: 'The post' });
      const rows = register.locator('.inbox-list button');
      const row = (title: string) => rows.filter({ hasText: title });
      const dialog = page.getByRole('dialog');
      const activate = async (item: typeof rows) => phone ? item.tap() : item.press('Space');

      // The desk says how many letters are sealed. The tray has the sealed ones on top.
      await expect(page.getByRole('region', { name: 'On your desk' })).toContainText(active.title);
      await expect(page.getByRole('button', { name: 'Pick one for me' })).toBeVisible();
      await activate(page.getByRole('button', { name: 'The post: 1 sealed' }));
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport();
      const envelopes = register.locator('.post-tray button');
      await expect(envelopes).toHaveCount(3);
      await expect(envelopes.first()).toContainText(other.clientOrganisation);
      await expect(envelopes.first()).toContainText('Sealed');

      await openLetterBook(page);
      await expect(rows).toHaveCount(CASE_POOL.length);
      const clients = (await rows.locator('.inbox-list__client strong').allTextContents()).map(name => name.replace(/^The /, ''));
      expect(clients).toEqual([...clients].sort((a, b) => a.localeCompare(b, 'en-GB')));
      const listMetrics = await rows.evaluateAll(items => {
        const ul = items[0].closest('ul')!;
        return { clientHeight: ul.clientHeight, scrollHeight: ul.scrollHeight };
      });
      expect(listMetrics.clientHeight).toBeLessThanOrEqual(450);
      expect(listMetrics.scrollHeight).toBeGreaterThan(listMetrics.clientHeight);

      // The last sealed letter leaves its divider while it is read, and the book falls open at the start.
      await openLetterBook(page, 'Sealed');
      await activate(rows);
      await dialog.getByText('Your original conditions').click();
      await expect(dialog.getByText(other.clauses![0].text)).toBeVisible();
      await expect(dialog).toContainText('Your note · Send a copy.');
      await page.keyboard.press('Escape');
      await expect(heading).toBeFocused();
      await expect(rows).toHaveCount(CASE_POOL.length);
      await expect(register.getByRole('button', { name: /^Sealed\b/ })).toHaveCount(0);

      await openLetterBook(page, 'Awaiting judgement');
      await expect(row(fresh.title)).toContainText('Awaiting judgement');
      await expect(row(draft.title)).toContainText('Resume draft');
      await openLetterBook(page, 'Drafts');
      await activate(rows);
      await activate(dialog.getByRole('button', { name: 'Resume review' }));
      await expect(dialog.getByRole('radio').nth(1)).toBeChecked();
      await activate(dialog.getByRole('radio', { name: 'Ask for more work' }));
      await activate(dialog.getByRole('button', { name: 'File review' }));
      await expect(dialog).toContainText(review.replies.more);
      await activate(dialog.getByRole('button', { name: 'Back to work' }));
      await expect(heading).toBeFocused();
      await page.reload();
      await openLetterBook(page, 'Asked for more work');
      await expect(rows).toContainText('You asked for more work');
      await openLetterBook(page, 'Replies');
      await activate(rows);
      await activate(dialog.getByRole('button', { name: 'Read the reply' }));
      await expect(dialog.locator('.remediation__reply')).toContainText(review.evidence.B.text);
      await expect(dialog).toContainText(review.claim);
      await expect(dialog).toContainText(review.replies.more);
      await page.keyboard.press('Escape');
      await expect(rows).toBeFocused();

      await activate(page.getByRole('button', { name: 'Put it back' }));
      await expect(register).toHaveCount(0);
      await expect(page.locator('#desk-post')).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  });
}

test('the letters stay where they are when the souvenirs arrive late', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.evaluate(({ key, id }) => {
    const tally = { total: 0, heldUp: 0 };
    localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify([id]));
    localStorage.setItem(key, JSON.stringify({ [id]: {
      confidence: { hunch: tally, likely: tally, certain: tally },
      score: 62, caught: 0, totalFindings: 1, wronglyAccused: 0, verdict: 'approve',
      aftermathTold: true, aftermathRead: true,
    } }));
  }, { key: CASE_RESULTS_STORAGE_KEY, id: draft.id });
  let deliver = () => {};
  const held = new Promise<void>(resolve => { deliver = resolve; });
  await page.route('**/assets/Souvenirs-*.js', async route => {
    await held;
    await route.continue();
  });
  await page.reload();
  await pickUp(page, 'post');
  const register = page.locator('.client-register');
  const top = () => register.evaluate(el => el.getBoundingClientRect().top + window.scrollY);
  await expect(page.getByText('Unpacking the souvenirs…')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const before = await top();
  deliver();
  await expect(page.locator('.souvenir-ledge .souvenir')).toHaveCount(1);
  expect(Math.abs(await top() - before)).toBeLessThan(2);
});
