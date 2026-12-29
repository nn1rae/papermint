import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import {
  CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY, type CaseResult,
} from '../../src/engine/caseSelector';
import { chooseVerdict, fileReport, hearCommittee, startWork } from './play';

const main = CASE_POOL.slice(0, MAIN_GAME.length);
const archive = CASE_POOL.slice(MAIN_GAME.length);
const [lent] = archive;
const last = main.find((c) => c.isShort)!;
const tally = { heldUp: 0, total: 0 };
const result: CaseResult = {
  score: 80, caught: 1, totalFindings: 1, wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  verdict: 'reject',
};
const tile = (page: Page, id: string) => page.locator(`[data-case-id="${id}"]`);
const room = (page: Page) => page.getByRole('region', { name: 'Company Archive' });
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};

/** A save from before the archive existed, without a job on any result */
async function finish(page: Page, ids: string[]) {
  await page.goto('/');
  await page.evaluate(({ results, completed, value, ids }) => {
    localStorage.setItem(results, JSON.stringify(Object.fromEntries(ids.map((id) => [id, value]))));
    localStorage.setItem(completed, JSON.stringify(ids));
  }, { results: CASE_RESULTS_STORAGE_KEY, completed: COMPLETED_CASES_STORAGE_KEY, value: result, ids });
  await page.reload();
}

async function fileCase(page: Page) {
  await startWork(page);
  await chooseVerdict(page, 2);
  await fileReport(page);
  await hearCommittee(page);
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
}

for (const phone of [true, false]) {
  const [width, height] = phone ? [360, 740] : [1280, 800];
  test.describe(`${width}px wide`, () => {
    test.use({ viewport: { width, height }, hasTouch: phone, reducedMotion: 'reduce' });
    const fits = async (page: Page) =>
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    test('the last main case brings the deed, the key and the open archive', async ({ page }) => {
      await finish(page, main.filter((c) => c !== last).map((c) => c.id));
      await expect(room(page)).toContainText('finished 1 more case.');
      await expect(page.locator('.pass')).toContainText('1 more case to Managing Partner, with the key to the Company Archive');
      await expect(tile(page, lent.id)).toHaveCount(0);
      await expect(room(page)).not.toContainText(lent.title);
      await room(page).scrollIntoViewIfNeeded();
      await shoot(page, `locked-${width}`);

      // The only case left is the one that is dealt.
      await page.getByRole('button', { name: 'Pick one for me' }).click();
      await expect(page.locator('.brief__words')).toContainText(last.briefLeadText);
      await fileCase(page);
      const deed = page.getByTestId('debrief-career');
      await expect(deed.getByRole('heading', { name: 'Promoted to Managing Partner' })).toBeVisible();
      await expect(page.locator('#next-case')).toContainText('Your desk is clear');
      await fits(page);
      await deed.scrollIntoViewIfNeeded();
      await shoot(page, `deed-${width}`);

      const open = deed.getByRole('button', { name: 'Open the Archive' });
      if (phone) await open.tap();
      else await open.press('Enter');
      await expect(room(page).getByRole('heading', { name: 'Company Archive' })).toBeFocused();
      // The archive is at the top of the screen, although the post has just come in above it.
      await expect.poll(async () => Math.abs((await room(page).boundingBox())!.y)).toBeLessThan(90);
      await expect(tile(page, lent.id)).toBeVisible();
      await fits(page);
      await shoot(page, `open-${width}`);
      // Every client has written by now, because no other case has to follow.
      await expect(page.locator('.inbox-list button')).toHaveCount(main.length);

      for (const [i, filed] of archive.entries()) {
        if (i > 0) await page.getByRole('button', { name: 'All cases' }).click();
        await tile(page, filed.id).press('Enter');
        await expect(page.locator('.brief__words')).toContainText(filed.briefLeadText);
        await fileCase(page);
      }
      await expect(page.locator('#next-case')).toContainText('The cabinet is empty');
      await page.reload();
      await page.getByRole('button', { name: 'All cases' }).click();
      await expect(tile(page, lent.id)).toContainText('First run:');
      await expect(page.locator('.pass')).toContainText('Managing Partner');
    });

    test('a link lends a case from the archive to a new player, and the rest stays locked', async ({ page }) => {
      await page.goto('/');
      await expect(room(page)).toHaveCount(0);
      await page.getByRole('button', { name: 'Share a case' }).click();
      const shelf = page.getByRole('dialog').getByRole('region', { name: 'Company Archive' });
      await expect(shelf.getByRole('button', { name: lent.title })).toBeVisible();
      await fits(page);

      await page.goto('about:blank');
      await page.goto(`/#case=${lent.id}`);
      await expect(page.locator('.brief__words')).toContainText(lent.briefLeadText);
      await fileCase(page);
      await expect(page.getByTestId('debrief-career')).toContainText('on loan from the Archive');
      await expect(page.getByTestId('debrief-career')).toContainText('Trainee Analyst');
      const next = await page.locator('#next-case [data-case-id]').getAttribute('data-case-id');
      expect(main.map((c) => c.id)).toContain(next);

      await page.getByRole('button', { name: 'All cases' }).click();
      await expect(room(page)).toContainText(`finished ${main.length} more cases.`);
      await expect(room(page)).toContainText('On loan to you');
      await expect(tile(page, lent.id)).toContainText('First run:');
      await fits(page);
    });
  });
}

test('an unfinished archive case from an older save stays on the desk', async ({ page }) => {
  await page.goto(`/#case=${lent.id}`);
  await page.keyboard.press('Escape');
  await startWork(page);
  await page.getByRole('button', { name: 'All cases' }).click();
  await expect(page.getByRole('region', { name: 'On your desk' }).locator(`[data-case-id="${lent.id}"]`)).toContainText('In progress');
});

test('a player who had finished everything finds the archive open, with the same job', async ({ page }) => {
  await finish(page, CASE_POOL.map((c) => c.id));
  await expect(page.locator('.pass')).toContainText('Managing Partner');
  await expect(tile(page, lent.id)).toContainText('First run: 80');
  await expect(room(page)).toContainText('Nobody is counting');
});

test('the door swings away and leaves the boxes ready to open', async ({ page }) => {
  await finish(page, main.filter((c) => c !== last).map((c) => c.id));
  await tile(page, last.id).click();
  await page.keyboard.press('Escape');
  await fileCase(page);
  await page.getByRole('button', { name: 'Open the Archive' }).click();
  await expect(page.locator('.archive__leaf')).toBeVisible();
  await shoot(page, 'door');
  await expect(page.locator('.archive__leaf')).toHaveCount(0);
  // The label lifts off the box, like a stamp from its drawer.
  await tile(page, lent.id).click();
  await expect(page.locator('.case-opening')).toBeVisible();
  await expect(page.locator('.brief__words')).toContainText(lent.briefLeadText);
});
