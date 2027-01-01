import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_20 } from '../../case/case20';
import { CASE_24 } from '../../case/case24';
import { COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { OWN_STAMP_KEY } from '../../src/engine/ownStamp';
import { pickUp, chooseVerdict, deskHeading, fileReport, hearCommittee, leaveCase, openTab, startWork } from './play';

const ids = CASE_POOL.map((c) => c.id);
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};
async function finish(page: Page, count: number) {
  await page.evaluate(([key, done]) => {
    const tally = { heldUp: 0, total: 0 };
    const result = { score: 80, caught: 1, totalFindings: 1, wronglyAccused: 0, confidence: { hunch: tally, likely: tally, certain: tally } };
    localStorage.setItem(key as string, JSON.stringify(done));
    localStorage.setItem('papermint:case-results:v1', JSON.stringify(Object.fromEntries((done as string[]).map((id) => [id, result]))));
  }, [COMPLETED_CASES_STORAGE_KEY, ids.slice(0, count)]);
  await page.reload();
}
const fits = (page: Page) => page.locator('dialog[open]').evaluate((el) => el.scrollWidth <= el.clientWidth);

for (const [width, height] of [[871, 967], [360, 740]]) {
  test(`the player gets a stamp, and tells their own report from the other one, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByText('Noor has left you something')).toBeHidden();
    await finish(page, 1);
    await page.getByRole('heading', { name: 'Noor has left you something' }).scrollIntoViewIfNeeded();
    await shoot(page, `stamp-home-${width}`);

    // It waits if the player closes the card.
    await page.getByRole('button', { name: 'Unwrap it' }).click();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Unwrap it' }).click();
    const letters = page.getByLabel('Your two letters');
    const card = page.locator('dialog[open]');
    await letters.fill('hl');
    await letters.press('Enter');
    await expect(card.getByRole('status')).toHaveText('“That one is taken.”');
    await letters.fill('jt');
    await page.getByRole('button', { name: 'Strike it' }).click();
    await page.getByRole('button', { name: 'Change the letters' }).click();
    await expect(letters).toBeFocused();
    await page.getByRole('button', { name: 'Strike it' }).click();
    await expect(card.getByRole('img', { name: 'Read by J.T. The ring is whole.' })).toBeVisible();
    await shoot(page, `stamp-first-${width}`);
    expect(await fits(page)).toBe(true);
    await page.getByRole('button', { name: 'Keep it' }).click();
    await page.getByRole('button', { name: 'Back to work' }).click();
    const book = page.getByRole('button', { name: 'Your stamp book' });
    // The book is on the pass, and the pass is on the desk.
    await expect(page.locator('#desk-pass')).toBeFocused();
    await pickUp(page, 'pass');
    await expect(book).toBeVisible();
    await expect(page.getByText('Noor has left you something')).toBeHidden();

    // Report 4 is on the desk, so the stamp has been lent by now.
    await finish(page, 4);
    await page.goto(`/#case=${CASE_24.id}`);
    await startWork(page);
    await openTab(page, 'Report');
    await page.getByRole('button', { name: 'Verdict' }).click();
    const mark = page.locator('.report-mark');
    await mark.scrollIntoViewIfNeeded();
    await expect(mark.getByRole('img')).toHaveAccessibleName(/has a gap/);
    await shoot(page, `stamp-report-${width}`);
    await leaveCase(page);

    await finish(page, 6);
    // She waits until the open case is off the desk.
    await expect(deskHeading(page)).toBeVisible();
    await expect(page.getByText('Noor has left you something')).toBeHidden();
    await page.evaluate((id) => Object.keys(localStorage).filter((key) => key.endsWith(id)).forEach((key) => localStorage.removeItem(key)), CASE_24.id);
    await page.reload();
    await page.getByRole('button', { name: 'Open the envelope' }).click();
    await expect(card.getByText('Page 1 of')).toHaveCount(2);
    await shoot(page, `stamp-two-${width}`);
    await card.getByText('The stamp book').click();
    await expect(card.getByRole('row')).toHaveCount(8);
    await card.getByText('The stamp book').scrollIntoViewIfNeeded();
    await shoot(page, `stamp-book-${width}`);
    expect(await fits(page)).toBe(true);
    const ours = card.locator('.two-reports section').filter({ hasText: 'Page 1 of 3' });
    await expect(ours.getByRole('img')).toHaveAccessibleName(/has a gap/);
    await ours.getByRole('button').click();
    await expect(card.getByText('I have torn up the form')).toBeVisible();
    await shoot(page, `stamp-answer-${width}`);
    await expect(card.getByText('Ours has the gap')).toHaveCount(1);
    await page.getByRole('button', { name: 'Back to work' }).click();
    await expect(page.getByText('Noor has left you something')).toBeHidden();
    await pickUp(page, 'pass');
    await book.click();
    await expect(card.getByText('Ours has the gap')).toBeVisible();
    expect(await page.evaluate((key) => localStorage.getItem(key), OWN_STAMP_KEY)).toContain('answered');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });

  test(`the stamp book of a whole career opens at the beginning, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate((key) => localStorage.setItem(key, '{"letters":"JT","after":1,"answered":true,"counted":true}'), OWN_STAMP_KEY);
    await finish(page, ids.length);
    const book = page.getByRole('button', { name: 'Your stamp book' });
    const card = page.locator('dialog[open]');
    const title = card.getByRole('heading', { name: 'Stamps' });
    await pickUp(page, 'pass');
    for (const open of [() => book.click(), () => book.press('Enter')]) {
      await open();
      await expect(title).toBeFocused();
      expect(await card.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
      expect(await card.evaluate((el) => el.scrollTop)).toBe(0);
      await expect(title).toBeInViewport({ ratio: 1 });
      await shoot(page, `stamp-book-open-${width}`);
      // The way out is the next stop, and does not lose the place on the track record.
      await page.keyboard.press('Tab');
      await expect(card.getByRole('button', { name: 'Back to work' })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(card).toHaveCount(0);
      await expect(book).toBeFocused();
    }
  });

  test(`three stamps on a slip come from one hand, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    // A save from before there was a slip
    await page.evaluate((key) => localStorage.setItem(key, '{"letters":"JT","after":1,"answered":true}'), OWN_STAMP_KEY);
    await finish(page, 8);
    await expect(page.getByText('Noor has left you something')).toBeHidden();
    await finish(page, 9);
    const before = await page.evaluate(() => localStorage.getItem('papermint:case-results:v1'));
    const card = page.locator('dialog[open]');
    await page.getByRole('button', { name: 'Read the slip' }).click();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Read the slip' }).click();
    const slip = card.getByRole('region', { name: 'The slip' });
    await expect(slip.getByRole('img', { name: 'upside down' })).toHaveCount(3);
    await expect(slip.getByRole('img', { name: 'the S not crossed out' })).toHaveCount(1);
    await shoot(page, `slip-${width}`);
    await card.getByText('The same stamps on other papers').click();
    await expect(card.locator('.other-strikes').getByRole('img', { name: 'upside down' })).toHaveCount(3);
    await expect(card.locator('.other-strikes').getByRole('img', { name: 'the S crossed out' })).toHaveCount(3);
    await card.locator('.other-strikes').scrollIntoViewIfNeeded();
    await shoot(page, `slip-others-${width}`);
    expect(await fits(page)).toBe(true);
    await card.getByRole('button', { name: 'Three', exact: true }).click();
    await expect(card.locator('.two-reports__answer')).toBeFocused();
    await expect(card.getByText('a bus stopped')).toBeVisible();
    await shoot(page, `slip-answer-${width}`);
    await page.getByRole('button', { name: 'Back to work' }).click();
    await expect(page.getByText('Noor has left you something')).toBeHidden();
    await pickUp(page, 'pass');
    await page.getByRole('button', { name: 'Your stamp book' }).click();
    await expect(card.getByText('S.M. asked to borrow this one as well')).toBeVisible();
    await page.reload();
    await pickUp(page, 'pass');
    await expect(page.getByRole('button', { name: 'Your stamp book' })).toBeVisible();
    await expect(page.getByText('Noor has left you something')).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('papermint:case-results:v1'))).toBe(before);
  });

  test(`the barometer goes home at the height where it was left, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/#case=${CASE_24.id}`);
    await startWork(page);
    await expect(deskHeading(page)).toBeVisible();
    const thing = page.locator('[data-object-id]');
    const hand = page.getByRole('slider');
    await thing.click();
    await hand.fill('1220');
    await page.keyboard.press('Escape');
    await expect(page.locator('.study')).toHaveCount(0);
    await page.reload();
    await thing.click();
    await expect(hand).toHaveValue('1220');
    await page.keyboard.press('Escape');
    await expect(page.locator('.study')).toHaveCount(0);
    await openTab(page, 'Report');
    await chooseVerdict(page, 2);
    await fileReport(page);
    await hearCommittee(page);
    const home = page.getByTestId('debrief-home');
    await expect(home).toContainText('come home saying 1,220');
    await home.scrollIntoViewIfNeeded();
    await shoot(page, `home-${width}`);
  });
}

test('a player who finished everything long ago gets the stamp too, and a wrong answer costs nothing', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await finish(page, 14);
  await page.getByRole('button', { name: 'Unwrap it' }).click();
  await page.getByLabel('Your two letters').fill('AB');
  await page.getByRole('button', { name: 'Strike it' }).click();
  await page.getByRole('button', { name: 'Keep it' }).click();
  await page.keyboard.press('Escape');
  await pickUp(page, 'pass');
  await page.getByRole('button', { name: 'Your stamp book' }).click();
  // Only the first strike. The fourteen reports went out without it.
  await expect(page.locator('dialog[open]').getByRole('row')).toHaveCount(2);
  await page.keyboard.press('Escape');
  await finish(page, 19);
  const before = await page.evaluate(() => localStorage.getItem('papermint:case-results:v1'));
  await page.getByRole('button', { name: 'Open the envelope' }).click();
  await page.locator('.two-reports section').filter({ hasText: 'Page 1 of 2' }).getByRole('button').click();
  await expect(page.getByText('It is the better looking of the two.')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('papermint:case-results:v1'))).toBe(before);
});

test('the box goes home with somebody in it', async ({ page }) => {
  await page.setViewportSize({ width: 871, height: 967 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/#case=${CASE_20.id}`);
  await startWork(page);
  await page.locator('[data-object-id]').click();
  await page.locator('dialog[open] [aria-pressed="false"]').first().click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.study')).toHaveCount(0);
  await chooseVerdict(page, 2);
  await fileReport(page);
  await hearCommittee(page);
  const home = page.getByTestId('debrief-home');
  await expect(home).toContainText('You left somebody in!');
  await home.scrollIntoViewIfNeeded();
  await shoot(page, 'home-box');
});
