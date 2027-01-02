import { expect, test } from '@playwright/test';
import { pickUp, chooseVerdict, fileReport, leaveCase, pauseAnimations, readScore, startWork } from './play';

test('a missing case room leaves the drawer usable and a loaded room works offline', async ({ page, context }) => {
  const room = '**/assets/CaseRoom-*.js';
  let requests = 0;
  await page.route(room, (route) => {
    requests++;
    return route.abort();
  });
  await page.goto('/');
  const folder = page.locator('.case-drawer .case-folder').first();
  await expect(folder).toBeVisible();
  expect(requests).toBe(0);

  await folder.press('Enter');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('alert')).toContainText('This case did not load');
  expect(requests).toBeGreaterThan(0);
  await leaveCase(page);
  await expect(folder).toBeVisible();

  // A browser may remember a failed import until reload.
  await page.unroute(room);
  await page.reload();
  await folder.press('Enter');
  await page.keyboard.press('Escape');
  await expect(page.locator('.brief .engraving.is-printed')).toBeVisible();
  await context.setOffline(true);
  await startWork(page);
  await chooseVerdict(page);
  await fileReport(page);
  await readScore(page);
  await leaveCase(page);

  await pickUp(page, 'week');
  const piece = page.locator('.office-week .cover-picture__piece');
  await piece.scrollIntoViewIfNeeded();
  await expect(piece.locator('.engraving.is-printed')).toBeVisible();
  await page.getByRole('button', { name: 'Start a shift' }).click();
  await expect(page.getByRole('heading', { name: 'House rules' })).toBeVisible();
});

test('the opening title has its own lettering even when the reading fonts cannot load', async ({ page }) => {
  await page.route('**/assets/newsreader-*.woff2', (route) => route.abort());
  await page.goto('/#intro');
  await expect(page.locator('.startup__sprig')).toBeVisible();
  const title = page.locator('.startup__word');
  expect(await title.evaluate(async (word) => {
    const style = getComputedStyle(word);
    const faces = await document.fonts.load(`600 1em ${style.fontFamily.split(',')[0]}`, 'PAPERMINT');
    return faces.some((face) => face.status === 'loaded');
  })).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.locator('.startup')).toHaveCount(0);
});

test('stamps still print after leaving a busy drawer and returning offline', async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.welcome .is-printed')).toHaveCount(3);
  await context.setOffline(true);
  const full = page.locator('#drawer-case');
  const covers = page.locator('[aria-labelledby="drawer-case"] .cover-picture > canvas');
  await full.evaluate((heading) => heading.scrollIntoView());
  await expect(covers.first()).toHaveClass(/is-printed/);
  await page.locator('#drawer-quick').evaluate((heading) => heading.scrollIntoView());
  await page.getByText('Go to the full cases', { exact: true }).press('Enter');
  await expect(full).toBeFocused();
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await full.evaluate((heading) => heading.scrollIntoView());
    await expect.poll(() => covers.evaluateAll((items) => items.slice(0, 6).every((item) =>
      item instanceof HTMLCanvasElement && item.classList.contains('is-printed') &&
      item.width === Math.round(item.clientWidth * devicePixelRatio)
    ))).toBe(true);
  }
});

test('a stamp opens on the first click while the startup leaf is still on its way home', async ({ page }) => {
  await page.goto('/#intro');
  await expect(page.locator('.startup__sprig')).toBeVisible();
  await page.evaluate(() => document.querySelector('.startup')!.getAnimations({ subtree: true }).forEach((animation) => {
    animation.pause();
    animation.currentTime = Number(animation.effect!.getComputedTiming().endTime) - 200;
  }));
  await page.locator('[data-case-id]').first().click({ timeout: 5000 });
  await expect(page.locator('.startup')).toHaveCount(0);
  await expect(page.locator('.case-opening')).toBeVisible();
});

test('a button of the brief works on the first click as soon as it is in sight', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.locator('[data-case-id]').first().click();
  await page.locator('.case-opening.is-ready').waitFor();
  await pauseAnimations(page);
  // The dark is nearly gone, and the files have not come out yet.
  await page.evaluate(() => document.getAnimations().forEach((animation) => {
    animation.currentTime = 700;
  }));
  for (const name of ['All cases', 'Settings', 'Start work']) {
    await page.getByRole('button', { name, exact: true }).click({ trial: true, timeout: 5000 });
  }
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

for (const width of [390, 871]) {
  test(`${width}px wide: the chosen stamp lands exactly where the letter has it`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const chosen = page.locator('[data-case-id]').first();
    await chosen.click();
    // Its place on the desk is empty, so there is only one of it.
    await expect(chosen).toHaveCSS('opacity', '0');
    await page.locator('.case-opening.is-ready').waitFor();
    await pauseAnimations(page);
    // Pressed down, a moment before the real one takes over
    await page.evaluate(() => document.getAnimations().forEach((animation) => {
      animation.currentTime = 609;
    }));
    const [flown, own] = await Promise.all(['.case-opening__hinged .case-folder__body', '.brief__stamp .case-folder__body']
      .map((stamp) => page.locator(stamp).boundingBox()));
    for (const side of ['x', 'y', 'width', 'height'] as const) expect(Math.abs(flown![side] - own![side])).toBeLessThan(2);
    await page.evaluate(() => document.getAnimations().forEach((animation) => animation.play()));
    await expect(page.locator('.case-opening, .case-opening-desk')).toHaveCount(0);
  });
}

test('the opening waits for a page that is slow to print, and the files then lie flat under the mouse', async ({ page }) => {
  await page.setViewportSize({ width: 871, height: 967 });
  await page.goto('/');
  const id = (await page.locator('[data-case-id]').first().getAttribute('data-case-id'))!;
  await page.locator('[data-case-id]').first().click();
  await startWork(page);
  await page.locator('.papers').waitFor();
  const more = page.getByRole('button', { name: 'More', exact: true });
  if (await more.isVisible()) await more.click();
  await page.getByRole('button', { name: 'All cases' }).click();
  const stamp = page.locator(`[data-case-id="${id}"]`);
  await stamp.waitFor();

  // The new page stops the browser for longer than the whole flight takes.
  await page.evaluate(() => {
    const seen = { frames: 0 };
    Object.assign(window, { seen });
    let hasStopped = false;
    const look = () => {
      if (document.querySelector('.case-opening.is-ready')) seen.frames++;
      if (!hasStopped && document.querySelector('#root > main .papers')) {
        hasStopped = true;
        requestAnimationFrame(() => {
          const until = performance.now() + 900;
          while (performance.now() < until);
        });
      }
      requestAnimationFrame(look);
    };
    look();
  });
  await stamp.click();
  await page.locator('.case-opening.is-ready').waitFor();
  // The mouse is over the files while they still slide in.
  const opening = page.locator('.case-opening');
  for (let i = 0; i < 200 && (await opening.count()); i++) await page.mouse.move(150 + (i % 5), 560 + (i % 3));
  await expect(opening).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as { seen: { frames: number } }).seen.frames)).toBeGreaterThan(12);

  const file = (await page.locator('.paper-spot').first().boundingBox())!;
  await page.mouse.move(file.x + 40, file.y + 40);
  await page.mouse.move(file.x + 44, file.y + 44);
  await page.waitForTimeout(200);
  const lean = await page.locator('.paper').first().evaluate((el) => el.style.transform);
  const turns = [...lean.matchAll(/rotate[XY]\((-?[\d.]+)deg\)/g)].map((m) => Math.abs(Number(m[1])));
  expect(turns).toHaveLength(2);
  expect(Math.max(...turns)).toBeLessThan(7);
});
