import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { findCase, leaveCase, pickUp, startWork } from './play';

const main = CASE_POOL.slice(0, MAIN_GAME.length);
const things = { folders: 'The pile', pass: 'Your track record', week: 'Your week', archive: 'Company Archive' } as const;

async function finish(page: Page, ids: string[], hasPost = false) {
  await page.goto('/');
  await page.evaluate(({ results, completed, ids, hasPost }) => {
    const tally = { heldUp: 1, total: 2 };
    const result = {
      score: 80, caught: 1, totalFindings: 1, wronglyAccused: 0, verdict: 'reject',
      aftermathTold: hasPost, aftermathRead: false,
      confidence: { hunch: tally, likely: tally, certain: tally },
    };
    localStorage.setItem(results, JSON.stringify(Object.fromEntries(ids.map((id) => [id, result]))));
    localStorage.setItem(completed, JSON.stringify(ids));
  }, { results: CASE_RESULTS_STORAGE_KEY, completed: COMPLETED_CASES_STORAGE_KEY, ids, hasPost });
  await page.reload();
}

for (const [width, height] of [[320, 568], [871, 967], [1280, 800]]) {
  test(`${width}px wide: the desk shows the next case, and one thing at a time is in the hand`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('.office-desk')).toHaveCount(0);

    await finish(page, main.slice(0, 4).map((c) => c.id));
    const desk = page.getByRole('region', { name: 'Your desk', exact: true });
    const next = page.getByRole('region', { name: 'Next on your desk' }).locator('[data-case-id]');
    await expect(next).toHaveAttribute('data-case-id', main[4].id);
    // It lies on the desk, so it is not in its drawer.
    await expect(page.locator(`[data-case-id="${main[4].id}"]`)).toHaveCount(1);
    if (width === 871) {
      const box = (await desk.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(height);
    }

    for (const [thing, title] of Object.entries(things)) {
      const button = page.locator(`#desk-${thing}`);
      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('.in-hand')).toHaveCount(1);
      const heading = page.locator('.in-hand').getByRole('heading', { name: title });
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    await page.getByRole('button', { name: 'Put it back' }).click();
    await expect(page.locator('.in-hand')).toHaveCount(0);
    await expect(page.locator('#desk-archive')).toBeFocused();

    // A case that is open takes the place of the next one, which goes back to its drawer.
    await next.click();
    await startWork(page);
    await leaveCase(page);
    await expect(page.getByRole('region', { name: 'On your desk', exact: true })).toContainText('In progress');
    await expect(page.getByText('Next on your desk')).toHaveCount(0);
    await expect(await findCase(page, main[5].id)).toHaveCount(1);
  });
}

test('when the drawers are empty, the last folder lies on the desk', async ({ page }) => {
  await finish(page, main.map((c) => c.id));
  await expect(page.locator('.office-desk').getByRole('region', { name: 'Friday' })).toContainText('Noor has left one more folder on your chair.');
  await expect(page.locator('#desk-week')).toHaveAccessibleName('Your week: today is Friday');
});

for (const [width, height] of [[320, 568], [871, 967]]) {
  test(`${width}px wide: what is filed leaves the desk, and can be read again from the week`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await finish(page, main.slice(0, 4).map((c) => c.id));
    const tall = () => page.evaluate(() => document.documentElement.scrollHeight);
    const early = await tall();
    // Nothing that is finished lies about, and the pile is not in the way of the buttons below it.
    await expect(page.locator('[data-case-id]')).toHaveCount(1);
    await expect(page.locator('.office-cat')).toHaveCount(0);
    const edges = await page.locator('.folder-pile > i').evaluateAll((els) => els.map((el) => el.getBoundingClientRect().bottom));
    expect(edges).toHaveLength(3);
    expect(Math.max(...edges)).toBeLessThanOrEqual((await page.locator('#desk-folders').boundingBox())!.y + 8);

    await pickUp(page, 'folders');
    await expect(page.locator('.in-hand [data-case-id]')).toHaveCount(main.length - 5);
    await expect(page.locator('.in-hand .office-cat')).toBeVisible();

    await pickUp(page, 'week');
    const filed = page.locator('.office-week [data-case-id]');
    await expect(filed).toHaveCount(4);
    await expect(filed.first()).toContainText('First run: 80');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    // The last folder is gone, and the cat is on the desk.
    await finish(page, [...main.map((c) => c.id), FRIDAY.id]);
    await expect(page.locator('[data-case-id], .folder-pile')).toHaveCount(0);
    await expect(page.locator('#desk-folders')).toHaveCount(0);
    await page.locator('.office-desk .office-cat').click();
    await expect(page.locator('.secret-note')).toContainText('Ledger');
    expect(await tall()).toBeLessThanOrEqual(early + 40);
    await pickUp(page, 'week');
    await expect(filed).toHaveCount(main.length + 1);
    await pickUp(page, 'pass');
    await expect(page.locator('.in-hand .secret-shelf')).toContainText('Ledger, the office cat');

    await pickUp(page, 'week');
    await filed.first().click();
    await expect(page.locator('.brief__words')).toContainText(main[0].briefLeadText);
  });
}

test('the next case in the pile shows through the hole, and the desk does when nothing lies under it', async ({ page }) => {
  await finish(page, main.slice(0, 3).map((c) => c.id));
  const top = page.locator('.office-desk__case .cover-picture');
  const below = top.locator('.cover-picture__below');
  await expect(below.first().locator('> canvas')).toHaveClass(/is-printed/);
  await pickUp(page, 'folders');
  await expect(below).toHaveCount(0);
  await expect(page.locator('.in-hand .cover-picture__below')).toHaveCount(0);
  // The cut goes through the picture and its paper, so that the room shows behind it.
  const stamp = page.locator('.in-hand .case-folder__body').first();
  await expect(stamp).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(stamp.locator('.cover-picture__hole')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(stamp.locator('.engraving')).toHaveCSS('clip-path', /^polygon\(evenodd/);

  await finish(page, main.slice(0, -1).map((c) => c.id));
  await expect(top.locator('.cover-picture__hole')).toHaveCount(1);
  await expect(below).toHaveCount(0);
});

test('a pick from the pile opens from its own stamp', async ({ page }) => {
  await finish(page, main.slice(0, 2).map((c) => c.id));
  await page.getByRole('button', { name: 'Pick one for me' }).click();
  await expect(page.locator('.case-opening')).toBeVisible();
});

for (const [width, height] of [[320, 568], [390, 844], [871, 967], [1280, 800]]) {
  test(`${width}px wide: an open case lies on top, and every paper under it can still be taken`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await finish(page, main.slice(0, 4).map((c) => c.id), width === 390 || width === 871);
    const desk = page.locator('.office-desk');
    const parcel = page.getByRole('heading', { name: 'Noor has left you something' });
    await expect(desk).not.toHaveClass(/covered/);
    await expect(parcel).toBeVisible();
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/between-${width}.png`, fullPage: true });

    await page.locator('.office-desk [data-case-id]').click();
    await startWork(page);
    await leaveCase(page);
    await expect(desk).toHaveClass(/covered/);
    await expect(parcel).toHaveCount(0);
    await expect(page.locator('.office-desk [data-case-id]')).toBeInViewport();
    await page.waitForTimeout(process.env.SHOT ? 1200 : 0);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/open-${width}.png`, fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    // A finger needs 44px that nothing else lies on.
    const free = await desk.locator('#desk-pass, #desk-week, .desk-intake, #desk-archive, #desk-post').evaluateAll((els) =>
      els.map((el) => {
        el.scrollIntoView({ block: 'center' });
        const box = el.getBoundingClientRect();
        let rows = 0;
        for (let y = Math.ceil(box.top - 24); y < box.bottom; y++) {
          const hit = [0.3, 0.5, 0.7].some((at) => el.contains(document.elementFromPoint(box.left + box.width * at, y)));
          if (hit) rows++;
        }
        return { id: el.id || el.className, rows };
      }));
    expect(free.length).toBeGreaterThanOrEqual(4);
    for (const { id, rows } of free) expect(rows, id).toBeGreaterThanOrEqual(40);
    for (const thing of ['pass', 'week', 'archive'] as const) {
      await page.locator(`#desk-${thing}`).click();
      await expect(page.locator('.in-hand').getByRole('heading', { name: things[thing] })).toBeFocused();
    }
  });
}
