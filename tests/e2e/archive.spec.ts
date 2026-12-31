import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { ARCHIVE_INDEX } from '../../case/archiveIndex';
import { MAIN_GAME } from '../../case/index';
import {
  CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY, type CaseResult,
} from '../../src/engine/caseSelector';
import { chooseVerdict, fileReport, hearCommittee, openLetterBook, pickUp, readPass, startWork } from './play';

const main = CASE_POOL.slice(0, MAIN_GAME.length);
const archive = CASE_POOL.slice(MAIN_GAME.length);
const [lent] = archive;
const last = main.at(-1)!;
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
  await pickUp(page, 'archive');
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
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    test('the welcome review leads straight to the second case', async ({ page }) => {
      await page.goto('/');
      const start = page.getByRole('button', { name: 'Start your first review' });
      await expect(page.locator('.welcome__first')).toContainText(main[0].title);
      await shoot(page, `welcome-${width}`);
      await expect(start).toBeInViewport({ ratio: 1 });
      if (phone) {
        await page.setViewportSize({ width: 320, height: 568 });
        await shoot(page, 'welcome-320');
        await expect(start).toBeInViewport({ ratio: 1 });
      }
      await start.click();
      await expect(page.locator('.brief__words')).toContainText(main[0].briefLeadText);
      await fileCase(page);
      await expect(page.locator('#next-case')).toContainText(main[1].title);
      const next = page.getByRole('button', { name: /Next case · 5 minutes/ });
      await expect(next).toContainText(main[1].title);
      await fits(page);
      if (process.env.SHOT) {
        await next.scrollIntoViewIfNeeded();
        await shoot(page, `handoff-${width}`);
      }
      await next.click();
      await expect(page.locator('.brief__words')).toContainText(main[1].briefLeadText);
    });

    test('Noor’s index narrows the shelf without changing the box numbers', async ({ page }) => {
      const quick = archive.find(c => c.isShort)!;
      await finish(page, [...main, quick].map(c => c.id));
      const shelf = room(page);
      const index = shelf.getByRole('group', { name: 'Noor’s unofficial index' });
      const boxes = shelf.locator('.deed-box');
      const first = tile(page, quick.id);
      const label = first.locator('.deed-box__value').locator('span').first();
      const number = await label.innerText();
      await expect(boxes).toHaveCount(archive.length);
      await expect(shelf.locator('.deed-tin .case-folder__body')).toHaveCount(archive.length);
      await expect(shelf.locator('.archive-key')).toBeVisible({ visible: !phone });
      await expect(first.locator('.cover-picture__piece')).toHaveCount(1);
      if (process.env.SHOT) {
        await shelf.locator('.deed-shelf').evaluate(el => el.scrollIntoView({ block: 'start' }));
        await expect(boxes.first().locator('.cover-picture > canvas')).toHaveClass(/is-printed/);
        await shoot(page, `shelf-${width}`);
      }
      await index.scrollIntoViewIfNeeded();
      const loan = index.getByRole('group', { name: 'How long can we borrow you?' });
      await expect(loan.getByRole('button', { name: /Either/ })).toHaveAttribute('aria-pressed', 'true');
      if (process.env.SHOT) {
        await expect(index.locator('.portrait')).toHaveClass(/is-printed/);
        await index.evaluate(el => el.scrollIntoView({ block: 'center' }));
      }
      await fits(page);
      await shoot(page, `index-${width}`);
      const tab = loan.getByRole('button', { name: /One day.*Quick cases/ });
      if (phone) await tab.tap();
      else await tab.press('Enter');
      await expect(tab).toHaveAttribute('aria-pressed', 'true');
      await expect(label).toHaveText(number);
      const short = archive.filter(c => c.isShort);
      await expect(boxes).toHaveCount(short.length);
      await index.getByRole('checkbox').check();
      await expect(first).toHaveCount(0);
      await expect(index.getByRole('status')).toHaveText(`${short.length - 1} of ${archive.length} boxes`);
      const favourites = index.getByRole('button', { name: /The Good Biscuits/ });
      await favourites.click();
      await expect(boxes).toHaveCount(short.filter(c =>
        c !== quick && ARCHIVE_INDEX[c.id]?.stamps.includes('biscuits')
      ).length);
      await index.getByRole('button', { name: /Just browsing/ }).click();
      const key = index.getByRole('button', { name: 'Stamp key' });
      if (await key.isVisible()) await key.click();
      await expect(index.getByText('Office favourites', { exact: true }).last()).toBeVisible();
      await index.scrollIntoViewIfNeeded();
      await fits(page);
      await shoot(page, `key-${width}`);
      await loan.getByRole('button', { name: /Five days.*Full cases/ }).click();
      await expect(boxes).toHaveCount(archive.length - short.length);
      await index.getByRole('button', { name: 'Show all boxes' }).click();
      await expect(boxes).toHaveCount(archive.length);
      await expect(index.getByRole('checkbox')).not.toBeChecked();
      await expect(loan.getByRole('button', { name: /Either/ })).toBeFocused();
      if (phone) {
        await page.setViewportSize({ width: 320, height });
        await page.locator('html').evaluate(root => root.classList.add('large-text'));
        // The strongroom clips its artwork. Check the card itself for clipped words.
        const card = index.locator('.archive-index__card');
        expect(await card.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
        expect(await boxes.evaluateAll(els => els.every(el => el.scrollWidth <= el.clientWidth + 1))).toBe(true);
        await index.scrollIntoViewIfNeeded();
        await shoot(page, 'key-large-text');
      }
    });

    test('the last main case brings the deed, the key and the open archive', async ({ page }) => {
      test.slow();
      await finish(page, main.filter((c) => c !== last).map((c) => c.id));
      await expect(room(page)).toContainText('finished 1 more case.');
      expect(await readPass(page)).toContain('1 more case to Managing Partner, with the key to the Company Archive');
      await pickUp(page, 'archive');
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
      // The archive is at the top of the screen, although the post has just come in on the desk above it.
      await expect.poll(async () => Math.abs((await room(page).boundingBox())!.y)).toBeLessThan(90);
      await expect(tile(page, lent.id)).toBeVisible();
      await fits(page);
      await shoot(page, `open-${width}`);
      // Every client has written by now, because no other case has to follow.
      await openLetterBook(page);
      await expect(page.locator('.inbox-list button')).toHaveCount(main.length);
      await pickUp(page, 'archive');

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
      expect(await readPass(page)).toContain('Managing Partner');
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
      await expect(room(page).getByText('Noor’s unofficial index')).toHaveCount(0);
      await expect(tile(page, lent.id)).toContainText('First run:');
      await fits(page);
    });
  });
}

test('the archive keeps its filters while a case is open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await finish(page, main.map((c) => c.id));
  const index = room(page).getByRole('group', { name: 'Noor’s unofficial index' });
  const boxes = room(page).locator('.deed-box');
  const funny = index.getByRole('button', { name: /Funny cases/ });
  const quick = index.getByRole('button', { name: /Quick cases/ });
  const matching = archive.filter((c) => c.isShort && ARCHIVE_INDEX[c.id]?.stamps.includes('laugh'));
  await funny.click();
  await quick.click();
  await index.getByRole('checkbox').check();
  await expect(boxes).toHaveCount(matching.length);

  await tile(page, matching[0].id).click();
  await expect(page.locator('.brief__words')).toContainText(matching[0].briefLeadText);
  await page.getByRole('button', { name: 'All cases' }).click();

  await expect(funny).toHaveAttribute('aria-pressed', 'true');
  await expect(quick).toHaveAttribute('aria-pressed', 'true');
  await expect(index.getByRole('checkbox')).toBeChecked();
  await expect(boxes).toHaveCount(matching.length);
});

test('the sign on the locked door is loose', async ({ page }) => {
  const some = main.slice(0, 3).map((c) => c.id);
  await finish(page, some);
  const [sign, key] = [page.locator('.archive__sign'), page.locator('.archive__found')];
  await sign.click();
  await expect(room(page)).toContainText('Locked.');
  await sign.press('Enter');
  await expect(key).toBeFocused();
  await key.press('Enter');
  await expect(page.locator('.archive__leaf')).toBeVisible();
  await expect(page.locator('.archive__leaf')).toHaveCount(0);
  await expect(room(page).getByRole('heading', { name: 'Company Archive' })).toBeFocused();
  await expect(room(page).locator('.deed-box')).toHaveCount(archive.length);
  // It opens the door and nothing else: the job stays, and the main game is dealt first.
  expect(await readPass(page)).toContain('Junior Analyst');
  await expect(page.locator('#desk-post')).toHaveCount(0);
  await page.reload();
  await pickUp(page, 'archive');
  await expect(tile(page, lent.id)).toBeVisible();
  await page.getByRole('button', { name: 'Pick one for me' }).click();
  await expect(page.locator('.brief__words')).toBeVisible();
  const picked = await page.evaluate(() => localStorage.getItem('papermint:active-case-id:v1'));
  expect(main.map((c) => c.id)).toContain(picked);
});

test('the deed knows who already had a key', async ({ page }) => {
  await finish(page, main.filter((c) => c !== last).map((c) => c.id));
  await page.evaluate(() => localStorage.setItem('papermint:key:v1', 'true'));
  await page.reload();
  await pickUp(page, 'archive');
  await expect(tile(page, lent.id)).toBeVisible();
  expect(await readPass(page)).toContain('the right to use your key');
  await tile(page, last.id).click();
  await page.keyboard.press('Escape');
  await fileCase(page);
  await expect(page.getByTestId('debrief-career')).toContainText('It is now allowed.');
});

test('an unfinished archive case from an older save stays on the desk', async ({ page }) => {
  await page.goto(`/#case=${lent.id}`);
  await page.keyboard.press('Escape');
  await startWork(page);
  await page.getByRole('button', { name: 'All cases' }).click();
  await expect(page.getByRole('region', { name: 'On your desk' }).locator(`[data-case-id="${lent.id}"]`)).toContainText('In progress');
});

test('a box that is out leaves a signed card, which leads back to the case until it is filed', async ({ page }) => {
  await finish(page, main.map((c) => c.id));
  const cards = room(page).locator('.out-gap');
  await expect(cards).toHaveCount(0);
  await tile(page, lent.id).click();
  await expect(page.locator('.archive-opening .out-card')).toContainText(lent.title);
  // It ends by itself, on the brief.
  await expect(page.locator('.case-opening')).toHaveCount(0);
  await expect(page.locator('.brief__words')).toContainText(lent.briefLeadText);
  expect(await page.locator('#root').evaluate((el) => el.style.overflow)).toBe('');

  // Nobody has touched the papers yet, so the box goes straight back.
  await page.getByRole('button', { name: 'All cases' }).click();
  await expect(cards).toHaveCount(0);
  await tile(page, lent.id).click();
  await page.keyboard.press('Escape');
  await startWork(page);
  // A phone keeps the way back in a menu.
  const more = page.getByRole('button', { name: 'More', exact: true });
  if (await more.isVisible()) await more.click();
  await page.getByRole('button', { name: 'All cases' }).click();

  await expect(room(page).locator('.deed-box')).toHaveCount(archive.length - 1);
  const card = room(page).getByRole('button', { name: `Out ${lent.title} Out to you Due back ${lent.isShort ? 'Five o’clock' : 'Friday'}` });
  await expect(card).toHaveCount(1);
  // It keeps the place that the box had.
  await expect(room(page).locator('.deed-shelf li').first().locator('.out-gap')).toBeVisible();
  await card.click();
  await expect(page.locator('.archive-opening')).toBeVisible();
  await page.keyboard.press('Escape');
  await chooseVerdict(page, 2);
  await fileReport(page);
  await hearCommittee(page);
  await page.getByRole('button', { name: 'All cases' }).click();
  await expect(cards).toHaveCount(0);
  await expect(tile(page, lent.id)).toContainText('First run:');
});

test('a player who had finished everything finds the archive open, with the same job', async ({ page }) => {
  await finish(page, CASE_POOL.map((c) => c.id));
  expect(await readPass(page)).toContain('Managing Partner');
  await pickUp(page, 'archive');
  await expect(tile(page, lent.id)).toContainText('First run: 80');
  await expect(room(page)).toContainText('Nobody is counting');
  await room(page).getByRole('checkbox').check();
  await expect(room(page).getByRole('status')).toHaveText('No boxes match.');
  await expect(tile(page, lent.id)).toHaveCount(0);
  await room(page).getByRole('button', { name: 'Show all boxes' }).click();
  await expect(tile(page, lent.id)).toContainText('First run: 80');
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
