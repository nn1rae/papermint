import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { findCase, leaveCase, pickUp, putPileBack, startWork } from './play';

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
      await putPileBack(page);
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

test('the next case lies separately beneath the top card, and the brief stamp stays transparent over its letter', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await finish(page, main.slice(0, 3).map((c) => c.id));
  const top = page.locator('.office-desk__case .desk-case__top');
  const nextUnder = page.locator('.office-desk__case .folder-pile__next');
  await expect(nextUnder.locator('.cover-picture > canvas')).toHaveClass(/is-printed/);

  // Lifting the top card off the desk leaves the next card resting in place underneath.
  const beforeUnder = (await nextUnder.boundingBox())!;
  const box = (await top.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.6 + 90, box.y + box.height * 0.5 - 40, { steps: 8 });
  await expect.poll(async () => (await top.boundingBox())!.x - box.x).toBeGreaterThan(50);
  const duringUnder = (await nextUnder.boundingBox())!;
  expect(Math.abs(duringUnder.x - beforeUnder.x)).toBeLessThan(2);
  expect(Math.abs(duringUnder.y - beforeUnder.y)).toBeLessThan(2);
  await page.mouse.up();

  await pickUp(page, 'folders');
  await expect(nextUnder).toHaveCount(0);
  // The cut goes through the picture and its paper, so that the room shows behind it.
  const stamp = page.locator('.in-hand .case-folder__body').first();
  await expect(stamp).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(stamp.locator('.cover-picture__hole')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(stamp.locator('.engraving')).toHaveCSS('clip-path', /^polygon\(evenodd/);

  // Opening a case shows a transparent cutout on the brief letter instead of cutting through to the dark desk.
  await page.locator('.office-desk [data-case-id]').click();
  await expect(page.locator('.brief__stamp')).toBeVisible();
  const briefBody = page.locator('.brief__stamp .case-folder__body');
  await expect(briefBody).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(briefBody.locator('.cover-picture__hole')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(briefBody.locator('.engraving')).toHaveCSS('clip-path', /^polygon\(evenodd/);

  await leaveCase(page);
  await finish(page, main.slice(0, -1).map((c) => c.id));
  await expect(top.locator('.cover-picture__hole')).toHaveCount(1);
  await expect(nextUnder).toHaveCount(0);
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

/** Drags with the mouse, and says where the thing is before the hand lets go. */
async function carry(page: Page, selector: string, by: [x: number, y: number]) {
  const thing = page.locator(selector);
  const place = async () => {
    const { x, y } = (await thing.boundingBox())!;
    return [Math.round(x), Math.round(y)];
  };
  await page.mouse.move(0, 0);
  const [before, box] = [await place(), (await thing.boundingBox())!];
  const [x, y] = [box.x + box.width * 0.4, box.y + box.height * 0.5];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + by[0], y + by[1], { steps: 8 });
  const held = await page.locator('.is-held').count();
  await expect.poll(async () => Math.abs((await place())[0] - before[0] - by[0])).toBeLessThan(25);
  await page.mouse.up();
  await page.mouse.move(0, 0);
  await expect.poll(place).toEqual(before);
  return held;
}

test('papers and the pencil can be picked up, and go back to their places without opening', async ({ page }) => {
  await page.setViewportSize({ width: 871, height: 967 });
  await finish(page, main.slice(0, 4).map((c) => c.id), true);
  for (const thing of ['#desk-post', '#desk-pass', '#desk-week', '.desk-intake', '.desk-pencil', '.office-desk [data-loose="case"]']) {
    expect(await carry(page, thing, [-60, 50]), thing).toBe(1);
  }
  await expect(page.locator('.in-hand, .case-opening')).toHaveCount(0);
  await expect(page.locator('.desk-pencil [data-lettering]')).toHaveAttribute('visibility', 'visible');
  // The plate is screwed down.
  const plate = page.locator('#desk-archive');
  const before = await plate.boundingBox();
  await page.mouse.move(before!.x + 40, before!.y + 20);
  await page.mouse.down();
  await page.mouse.move(before!.x - 60, before!.y - 60, { steps: 5 });
  await expect(page.locator('.is-held')).toHaveCount(0);
  await page.mouse.up();
  // A click on the pencil is for the pass under it.
  await page.locator('.desk-pencil').click();
  await expect(page.locator('.in-hand').getByRole('heading', { name: things.pass })).toBeFocused();
});

test('the pile is held like a hand of cards, and a card can be carried to the lamp', async ({ page }) => {
  await page.setViewportSize({ width: 871, height: 967 });
  await finish(page, main.slice(0, 4).map((c) => c.id));
  const tall = () => page.evaluate(() => document.documentElement.scrollHeight);
  const cards = page.locator('.case-hand__cards > li');

  await page.locator('#desk-folders').click();
  // The keys go along it, and the one that is up shows all of itself.
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  const second = cards.nth(1).locator('[data-case-id]');
  if (!(await second.evaluate((el) => el === document.activeElement))) await second.focus();
  await page.keyboard.press('ArrowRight');
  await expect(cards.nth(2).locator('[data-case-id]')).toBeFocused();
  await expect(cards.nth(2).locator('.case-folder__title')).toBeInViewport({ ratio: 1 });
  const held = await tall();
  await page.keyboard.press('Escape');
  await expect(cards).toHaveCount(0);
  // Nothing on the page moves for it.
  expect(await tall()).toBe(held);
  await expect(page.locator('#desk-folders')).toBeFocused();

  // Dropped beside the lamp it goes back, and under the lamp it opens.
  await page.locator('#desk-folders').click();
  const lamp = (await page.locator('.office-desk [data-loose="case"]').boundingBox())!;
  const third = cards.nth(2).locator('[data-case-id]');
  const id = await third.getAttribute('data-case-id');
  for (const [x, y] of [[lamp.x + lamp.width + 150, lamp.y + 60], [lamp.x + 200, lamp.y + 120]]) {
    await third.focus();
    await page.waitForTimeout(600);
    const card = (await cards.nth(2).boundingBox())!;
    await page.mouse.move(card.x + 60, card.y + 120);
    await page.mouse.down();
    await page.mouse.move(card.x + 62, card.y + 60, { steps: 4 });
    await page.mouse.move(x, y, { steps: 8 });
    await expect(page.locator('.case-hand .is-held')).toHaveCount(1);
    await page.mouse.up();
    if (x > lamp.x + lamp.width) {
      await expect(page.locator('.is-held, .case-opening')).toHaveCount(0);
      await expect(cards).toHaveCount(main.length - 5);
    }
  }
  await expect(page.locator('.brief__words')).toContainText(main.find((c) => c.id === id)!.briefLeadText);
});

test('a dragged case card rides above the desk action links and keeps comb perforations everywhere', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await finish(page, main.slice(0, 1).map((c) => c.id));

  const top = page.locator('.office-desk__case .desk-case__top');
  const topBody = top.locator('.case-folder__body');
  const nextBody = page.locator('.office-desk__case .folder-pile__next .case-folder__body');
  const pileBtn = page.locator('#desk-folders');

  // Every stamp on the desk and in the pile gets an exact vector comb clip-path and matching height.
  await expect(topBody).toHaveAttribute('data-comb', '');
  await expect(nextBody).toHaveAttribute('data-comb', '');
  await expect(topBody).toHaveCSS('clip-path', /^path\(/);
  const [topRect, nextRect] = await Promise.all([topBody.boundingBox(), nextBody.boundingBox()]);
  expect(Math.abs(topRect!.height - nextRect!.height)).toBeLessThan(12);

  // Drag the top card directly over "Go through the pile": the card must stay on top of the buttons.
  const btnBox = (await pileBtn.boundingBox())!;
  const target = { x: btnBox.x + btnBox.width * 0.5, y: btnBox.y + btnBox.height * 0.5 };
  await page.mouse.move(topRect!.x + topRect!.width * 0.4, topRect!.y + topRect!.height * 0.7);
  await page.mouse.down();
  await page.mouse.move(target.x, target.y, { steps: 10 });
  await expect(page.locator('.desk-case__top.is-held')).toHaveCount(1);
  await expect.poll(() =>
    page.evaluate(({ x, y }) => Boolean(document.elementFromPoint(x, y)?.closest('.desk-case__top')), target)
  ).toBe(true);
  await page.mouse.up();

  // Hand cards and the brief stamp also receive comb perforation paths.
  await pickUp(page, 'folders');
  const handCard = page.locator('.case-hand .case-folder__body').first();
  await expect(handCard).toHaveAttribute('data-comb', '');
  await expect(handCard).toHaveCSS('clip-path', /^path\(/);
  await putPileBack(page);
  await top.locator('[data-case-id]').click();
  const briefStamp = page.locator('.brief__stamp .case-folder__body');
  await expect(briefStamp).toHaveAttribute('data-comb', '');
  await expect(briefStamp).toHaveCSS('clip-path', /^path\(/);
});

test.describe('with a finger', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  test('the first tap shows a card, and the second opens it', async ({ page }) => {
    await finish(page, main.slice(0, 1).map((c) => c.id));
    await page.locator('#desk-folders').tap();
    const card = page.locator('.case-hand__cards > li').nth(3);
    await page.waitForTimeout(900);
    const edge = (await card.boundingBox())!;
    await page.touchscreen.tap(edge.x + 6, edge.y + 70);
    await page.waitForTimeout(700);
    await expect(page.locator('.case-hand')).toBeVisible();
    await expect(card.locator('.case-folder__title')).toBeInViewport({ ratio: 1 });
    const up = (await card.boundingBox())!;
    await page.touchscreen.tap(up.x + 60, up.y + 90);
    await expect(page.locator('.brief__words')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
});
