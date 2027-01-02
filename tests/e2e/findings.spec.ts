import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_10 } from '../../case/case10';
import type { GameState } from '../../src/engine/types';
import { chooseVerdict, clipPins, fileReport, openTab, rateFinding, readScore, saveFinding, showBoardAsList, startWork, turnOutDrawer } from './play';

const write = (page: Page) => page.getByRole('button', { name: 'Write a finding' });
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/mint-${name}.png` });
};

async function start(page: Page, short: boolean) {
  const current = CASE_POOL.find((c) => Boolean(c.isShort) === short)!;
  await page.goto(`/#case=${current.id}`);
  await page.keyboard.press('Escape');
  await startWork(page);
  return () => page.evaluate((id): GameState =>
    JSON.parse(localStorage.getItem(`due-diligence:state:v1:${id}`)!), current.id);
}

async function collect(page: Page, count: number) {
  for (let i = 0; i < 2; i++) {
    await page.locator('[data-doc-id]').nth(i).click();
    const lines = page.locator('.white-sheet [data-pin-id]');
    await lines.first().waitFor();
    const n = Math.min(count, await lines.count());
    for (let j = 0; j < n; j++) await lines.nth(j).click();
    await page.keyboard.press('Escape');
  }
}

test('near-identical strips show what changes as the drawer narrows', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/#case=${CASE_10.id}`);
  await page.keyboard.press('Escape');
  await startWork(page);
  await openTab(page, 'Report');
  await page.locator('#gap-evidence').click();
  const filter = page.locator('.tray input');
  await filter.fill('lamps');
  const strips = page.locator('.tray .strip');
  const pictures = CASE_10.statementParts.evidence.map((part) => part.text).filter((text) => /picture 4/i.test(text)).sort();
  await expect(strips).toHaveText(pictures);
  await expect(strips.locator('b')).toHaveText(['12', '17', '12', '18', '25', '18']);
  await expect(strips.locator('mark')).toHaveText(['lamps', 'lamps', 'lamps']);
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.getByRole('button', { name: pictures[0], exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env.SHOT) await page.locator('.tray__box').screenshot({ path: `${process.env.SHOT}/strips-${width}.png` });
  }
  await filter.fill('lamps 12');
  await expect(strips.locator('b')).toHaveText(['17', '18']);
  await page.locator('.strip__turn').first().click();
  await expect(strips.locator('b')).toHaveCount(0);
  await filter.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('#gap-evidence')).toHaveText(pictures[1]);
});

test.describe('Writing from the board', () => {
  test.use({ reducedMotion: 'reduce', viewport: { width: 1280, height: 720 } });

  test('a long list, two findings and a change keep their own evidence', async ({ page }) => {
    const saved = await start(page, false);
    await collect(page, 15);
    const pins = (await saved()).pins;
    expect(pins.length).toBeGreaterThanOrEqual(20);
    await openTab(page, 'Board');
    await expect(write(page)).toBeDisabled();
    await shoot(page, 'board');
    await page.locator('.note').nth(4).press('Space');
    await showBoardAsList(page);
    const cards = page.locator('.note--flat');
    const select = (i: number) => cards.nth(i).getByRole('button', { name: 'Select', exact: true }).click();
    await page.getByLabel('Jump to a source').selectOption({ index: 2 });
    await expect(page.locator('.note--flat:focus')).toBeFocused();
    await select(-1);
    await expect(write(page)).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.board__selection')).toContainText('2 selected');
    await shoot(page, 'list');
    await write(page).click();

    const quotes = page.locator('.clips .clip');
    const finish = async (index: number) => {
      for (const gap of ['evidence', 'claim', 'impact']) {
        await expect(page.locator(`#gap-${gap}`)).toHaveAttribute('aria-expanded', 'true');
        if (gap === 'evidence') await turnOutDrawer(page);
        await expect(quotes).toHaveCount(2);
        await expect(quotes.first()).toBeVisible();
        await expect(page.locator('.tray .clipping')).toHaveCount(0);
        await page.locator('.tray .strip').nth(index).click();
      }
      await rateFinding(page);
      await saveFinding(page);
    };
    await expect(quotes.first()).toContainText(pins[4].text);
    await expect(page.locator('.tray .clipping')).toHaveCount(0);
    const words = quotes.first().locator('.word');
    await words.first().press('ArrowRight');
    await expect(words.nth(1)).toBeFocused();
    await expect(page.locator('.tray .strip')).toHaveCount(0);
    await shoot(page, 'proof');
    await finish(0);
    const first = (await saved()).findings[0];
    expect(first.pinIds).toEqual([pins[4].pinId, pins.at(-1)!.pinId]);

    await openTab(page, 'Board');
    await expect(cards.last()).toBeInViewport();
    await expect(write(page)).toBeDisabled();
    await select(-2);
    await select(6);
    await write(page).click();
    await finish(1);
    const second = (await saved()).findings[1];
    expect(second.pinIds).toEqual([pins.at(-2)!.pinId, pins[6].pinId]);

    await page.locator('.report__tab').first().click();
    await page.getByRole('button', { name: 'Change', exact: true }).click();
    await page.locator('#gap-pins').click();
    const jump = page.getByLabel('Jump to a source');
    await jump.selectOption({ index: 2 });
    await expect(jump).toBeInViewport({ ratio: 1 });
    const tray = page.locator('.tray__strips');
    const top = await tray.evaluate((el) => el.scrollTop);
    expect(top).toBeGreaterThan(0);
    await page.locator('#gap-impact').click();
    await page.locator('#gap-pins').click();
    await expect.poll(() => tray.evaluate((el) => el.scrollTop)).toBe(top);
    const filter = page.getByRole('searchbox');
    await filter.fill(pins[0].sourceCode);
    await filter.press('ArrowDown');
    await expect(tray.locator('button').first()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(tray.locator('button').nth(1)).toBeFocused();
    await openTab(page, 'Desk');
    await openTab(page, 'Report');
    await expect(filter).toHaveValue(pins[0].sourceCode);

    await openTab(page, 'Board');
    await select(4);
    await select(5);
    await write(page).click();
    // The change is put down for a new page, and both are kept.
    await expect(page.getByRole('heading', { name: 'Page A' })).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect((await saved()).loosePages).toEqual([first]);

    await openTab(page, 'Board');
    await expect(cards.nth(5)).toContainText('On page A');
    await select(5);
    await page.locator('.board__selection .page-row__page').last().click();
    await openTab(page, 'Report');
    await page.locator('.report__tab').first().click();
    await expect(page.locator('.clip')).toHaveCount(3);
    await page.getByRole('button', { name: /^Take off/ }).first().click();
    await page.getByRole('button', { name: 'Save the change' }).click();
    await page.reload();
    await openTab(page, 'Report');
    expect((await saved()).findings).toEqual([
      { ...first, pinIds: [pins.at(-1)!.pinId, pins[5].pinId] }, second,
    ]);
    // The report opens at the page that the player had open, with nothing left to save on it.
    await expect(page.locator('.report__tab').first()).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('.report__tab').first()).not.toContainText('draft');
    await expect(page.locator('.clip')).toHaveCount(2);
  });
});

for (const [width, height] of [[1280, 800], [871, 967], [390, 844]]) {
  test.describe(`Several open pages, ${width} px`, () => {
    test.use({ reducedMotion: 'reduce', viewport: { width, height } });

    test('sort lines while reading, go through one drawer for every page, and file one', async ({ page }) => {
      const saved = await start(page, false);
      const top = async (selector: string) => (await page.locator(selector).first().boundingBox())!.y;
      // A real click, without the scrolling that Playwright does before its own.
      const press = async (selector: string, i = 0) => {
        const box = (await page.locator(selector).nth(i).boundingBox())!;
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      };
      await page.locator('[data-doc-id]').first().click();
      const line = '.white-sheet [data-pin-id]';
      await page.locator('.white-sheet').evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
      const before = await top(line);
      await press(line, 0);
      await press('.pin-to-page .page-row__new');
      await press(line, 1);
      await press('.pin-to-page .page-row__new');
      await press('.pin-to-page .page-row__page', 0);
      // The paper has not moved, and the second line lies on both pages.
      expect(Math.abs((await top(line)) - before)).toBeLessThan(1);
      const { pins, draftFinding, loosePages } = await saved();
      expect(draftFinding).toEqual({ page: 'A', pinIds: [pins[0].pinId, pins[1].pinId] });
      expect(loosePages).toEqual([{ page: 'B', pinIds: [pins[1].pinId] }]);
      await page.keyboard.press('Escape');

      await page.reload();
      await openTab(page, 'Report');
      await page.locator('#gap-evidence').click();
      const row = '.tray .page-row';
      const tray = page.locator('.tray__strips');
      // Each page opens its own drawer.
      await page.locator(`${row} .page-row__page`).nth(1).click();
      await turnOutDrawer(page);
      await page.locator(`${row} .page-row__page`).nth(0).click();
      await turnOutDrawer(page);
      await tray.evaluate((el) => { el.scrollTop = 300; });
      await page.locator(row).scrollIntoViewIfNeeded();
      const rowTop = await top(row);
      await press(`${row} .page-row__page`, 1);
      await expect(page.locator('.finding__head h2')).toHaveText('Page B');
      await expect(page.locator('#gap-evidence')).toHaveAttribute('aria-expanded', 'true');
      expect(await tray.evaluate((el) => el.scrollTop)).toBe(300);
      expect(Math.abs((await top(row)) - rowTop)).toBeLessThan(2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await shoot(page, `pages-${width}`);

      for (const gap of ['evidence', 'claim', 'impact']) {
        const open = page.locator(`#gap-${gap}`);
        if ((await open.getAttribute('aria-expanded')) !== 'true') await open.click();
        if (gap === 'evidence') await turnOutDrawer(page);
        await page.locator('.tray .strip').first().click();
      }
      await clipPins(page, 1);
      await rateFinding(page);
      await saveFinding(page);
      const after = await saved();
      expect(after.findings).toHaveLength(1);
      expect(after.findings[0]).not.toHaveProperty('page');
      await page.getByRole('button', { name: 'Go on with page A' }).click();
      await expect(page.locator('.clip')).toHaveCount(2);
      await expect(page.locator('.finding__head h2')).toBeFocused();

      // The page that was just started is in sight, however many there are.
      await page.locator('#gap-evidence').click();
      for (let i = 0; i < 5; i++) {
        await page.locator(`${row} .page-row__new`).click();
        await expect(page.locator(`${row} [aria-pressed="true"]`)).toBeInViewport({ ratio: 0.9 });
        await turnOutDrawer(page);
        await page.locator('.tray .strip').nth(i).click();
      }
      await expect(page.locator(`${row} .page-row__page`)).toHaveCount(6);
      await page.locator('#gap-evidence').scrollIntoViewIfNeeded();
      await shoot(page, `six-${width}`);
    });
  });
}

test('a quick case still asks before it lets go of a change, and gives the focus back', async ({ page }) => {
  await start(page, true);
  await collect(page, 2);
  await openTab(page, 'Report');
  await expect(page.locator('.page-row')).toHaveCount(0);
  await clipPins(page);
  await page.locator('#gap-evidence').click();
  await turnOutDrawer(page);
  for (const gap of ['evidence', 'claim', 'impact']) {
    await expect(page.locator(`#gap-${gap}`)).toHaveAttribute('aria-expanded', 'true');
    await page.locator('.tray .strip').first().click();
  }
  await rateFinding(page);
  await saveFinding(page);
  await page.getByRole('button', { name: 'Change', exact: true }).click();
  await page.locator('.report__tab', { hasText: 'New finding' }).click();
  const strip = page.locator('.tray .strip').first();
  await strip.click();
  await page.getByRole('dialog').getByRole('button', { name: 'Keep it' }).click();
  await expect(strip).toBeFocused();
});

test.describe('Phone report', () => {
  test.use({ viewport: { width: 320, height: 568 }, hasTouch: true });
  test('read the cuttings, change the selection and finish a five-minute case', async ({ page }) => {
    const saved = await start(page, true);
    await collect(page, 2);
    await openTab(page, 'Board');
    const select = page.getByRole('button', { name: 'Select', exact: true });
    await select.first().tap();
    await select.last().tap();
    await expect(write(page)).toBeInViewport({ ratio: 1 });
    await shoot(page, 'phone-list');
    await write(page).tap();
    const cards = page.locator('.clips .clip');
    await expect(cards).toHaveCount(2);
    await expect(page.locator('.tray .clipping')).toHaveCount(0);
    const word = cards.first().locator('.word').first();
    await word.tap();
    await expect(word).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.tray .strip').first()).toBeInViewport();
    await shoot(page, 'phone-proof');
    await page.getByRole('button', { name: 'Back to proof' }).tap();
    await expect(word).toBeFocused();
    await expect(word).toBeInViewport({ ratio: 1 });
    await shoot(page, 'phone-cards');
    await openTab(page, 'Board');
    await page.getByRole('button', { name: /^Unpin/ }).first().tap();
    await expect(page.getByRole('dialog')).toContainText('unfinished finding');
    await page.getByRole('button', { name: 'Keep it' }).tap();
    await select.nth(1).tap();
    await select.last().tap();
    await write(page).tap();
    await page.getByRole('button', { name: 'Discard draft and start afresh' }).tap();
    const { pins, draftFinding } = await saved();
    expect(draftFinding?.pinIds).toEqual([pins[1].pinId, pins.at(-1)!.pinId]);
    await page.locator('.tray').getByRole('button', { name: 'Turn out the whole drawer' }).tap();
    for (let i = 0; i < 3; i++) {
      await expect(cards).toHaveCount(2);
      await expect(page.locator('.tray .clipping')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      await page.locator('.tray .strip').first().tap();
    }
    await page.locator('#gap-pins').tap();
    const jump = page.getByLabel('Jump to a source');
    await jump.selectOption({ index: 2 });
    await expect(jump).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.tray .strip:focus')).toBeInViewport();
    await rateFinding(page);
    await saveFinding(page);
    await chooseVerdict(page);
    await fileReport(page);
    await readScore(page);
    expect((await saved()).findings).toHaveLength(1);
  });
});
