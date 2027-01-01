import { expect, test, type Locator, type Page } from '@playwright/test';
import { CASE_13 } from '../../case/case13';
import { SHORT_06 } from '../../case/short06';
import { SHORT_13 } from '../../case/short13';
import { COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { bookMeeting, chooseVerdict, clipPins, findCase, startWork, turnOutDrawer } from './play';

const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/places-${name}.png` });
};
const sheetTop = (page: Page) => page.locator('.sheet-backdrop').evaluate((el) => el.scrollTop);
const pageTop = (page: Page) => page.evaluate(() => window.scrollY);
/** A real click. Playwright’s own first scrolls a page with a sticky bar back to the top. */
async function clickHeader(page: Page, button: Locator) {
  const box = (await button.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await settle(page);
}
const openTab = (page: Page, name: string) => clickHeader(page, page.locator('.nav-tab', { hasText: name }));
/** Three frames, so that the game has heard of the scrolling. */
const settle = (page: Page) =>
  page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(done)))));

async function start(page: Page) {
  await page.goto(`/#case=${CASE_13.id}`);
  await page.keyboard.press('Escape');
  await startWork(page);
}

/** Opens a file, reads on, and pins the line in the middle of the screen. */
async function readOn(page: Page, top = 500) {
  const file = page.locator('[data-doc-id]').first();
  await file.click();
  await page.locator('.sheet-backdrop').evaluate((el, to) => { el.scrollTop = to; }, top);
  await settle(page);
  const line = await page.locator('.white-sheet [data-pin-id]').evaluateAll((lines) => {
    const middle = lines.find((el) => el.getBoundingClientRect().top > window.innerHeight * 0.35)!;
    (middle as HTMLElement).click();
    return middle.getAttribute('data-pin-id')!;
  });
  return { file, line, top: await sheetTop(page) };
}

for (const [width, height] of [[1280, 800], [871, 967], [390, 844]]) {
  test.describe(`At ${width} × ${height}`, () => {
    test.use({ viewport: { width, height } });

    test('a file opens at the line that the player left, also after a reload', async ({ page }) => {
      await start(page);
      const { file, line, top } = await readOn(page);
      const card = page.locator('.line-card');
      await expect(card).toBeHidden();
      await page.keyboard.press('Escape');
      await file.click();
      expect(Math.abs((await sheetTop(page)) - top)).toBeLessThan(2);
      await expect(card).toBeVisible();
      await page.waitForTimeout(300);
      await shoot(page, `card-${width}`);
      const gap = await page.evaluate((id) => {
        const under = document.querySelector('.line-card')!.getBoundingClientRect().top;
        return under - document.querySelector(`.white-sheet [data-pin-id="${id}"]`)!.getBoundingClientRect().bottom;
      }, line);
      expect(Math.abs(gap)).toBeLessThan(2);
      await page.locator('.sheet-backdrop').evaluate((el) => { el.scrollTop += 40; });
      await expect(card).toBeHidden();

      await page.reload();
      await expect(page.locator('.white-sheet')).toBeVisible();
      await expect(page.locator(`.white-sheet [data-pin-id="${line}"]`)).toBeInViewport();
      expect(Math.abs((await sheetTop(page)) - top - 40)).toBeLessThan(3);
      await page.keyboard.press('Escape');
      await page.locator('[data-doc-id]').nth(1).click();
      expect(await sheetTop(page)).toBe(0);
      await expect(card).toHaveCount(0);
    });

    test('two open files keep their own scroll positions until put back', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await start(page);
      await page.locator('[data-doc-id]').first().click();
      await page.keyboard.press('Escape');
      await page.locator('[data-doc-id]').nth(1).click();
      const compare = page.getByLabel('Open another file beside this one');
      await compare.selectOption({ index: 1 });
      const both = page.locator('.white-sheet');
      await expect(both).toHaveCount(2);
      await both.evaluateAll((sheets) => sheets.forEach((sheet, i) => { sheet.scrollTop = 115 + 90 * i; }));
      await settle(page);
      const positions = () => both.evaluateAll((sheets) => sheets.map((sheet) => sheet.scrollTop));
      expect(await positions()).toEqual([115, 205]);
      await page.reload();
      await expect.poll(positions).toEqual([115, 205]);
      await page.getByRole('button', { name: 'Put back' }).click();
      await page.reload();
      await expect(both).toHaveCount(1);
      await expect(compare).toHaveValue('');
    });

    test('leaving a draft keeps the active evidence search, attached proof and both scroll positions', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await start(page);
      await page.locator('[data-doc-id]').first().click();
      const lines = page.locator('.white-sheet [data-pin-id]');
      await lines.nth(0).click();
      await lines.nth(1).click();
      await page.keyboard.press('Escape');
      await openTab(page, 'Report');
      await clipPins(page);
      await page.locator('#gap-evidence').click();
      const word = page.locator('.clip .word').first();
      await word.click();
      await page.evaluate(() => window.scrollTo(0, 165));
      await settle(page);
      const more = page.getByRole('button', { name: 'More', exact: true });
      if (await more.isVisible()) await clickHeader(page, more);
      expect(await pageTop(page)).toBe(165);
      await clickHeader(page, page.getByRole('button', { name: 'All cases' }));
      await (await findCase(page, CASE_13.id)).click();
      await expect(page.locator('.nav-tab--active')).toContainText('Report');
      await expect(page.locator('.clip')).toHaveCount(2);
      await expect(word).toHaveAttribute('aria-pressed', 'true');
      await expect.poll(() => pageTop(page)).toBe(165);

      const line = page.getByRole('button', { name: /^Ask with the whole line/ }).last();
      await line.click();
      await page.reload();
      await expect(line).toHaveAttribute('aria-pressed', 'true');
      await expect(word).toHaveAttribute('aria-pressed', 'false');

      const filter = page.getByRole('searchbox');
      await filter.fill('example');
      await page.reload();
      await expect(filter).toHaveValue('example');
      await filter.fill('');
      await turnOutDrawer(page);
      const tray = page.locator('.tray__strips');
      await tray.evaluate((el) => { el.scrollTop = 120; });
      await settle(page);
      await page.reload();
      await expect.poll(() => tray.evaluate((el) => el.scrollTop)).toBe(120);
    });

    test('the desk, a person and a page of the report wait as they were', async ({ page }) => {
      await start(page);
      await page.evaluate(() => window.scrollTo(0, 260));
      await settle(page);
      const desk = await pageTop(page);
      await openTab(page, 'Interviews');
      expect(await pageTop(page)).toBe(0);
      const last = page.locator('.visitor').last();
      await last.click();
      await settle(page);
      const room = await pageTop(page);
      await openTab(page, 'Report');
      await page.locator('.report__tab--verdict').click();
      await openTab(page, 'Desk');
      expect(await pageTop(page)).toBe(desk);
      await openTab(page, 'Report');
      await expect(page.locator('.report__tab--verdict')).toHaveAttribute('aria-current', 'page');
      await openTab(page, 'Interviews');
      await expect(last).toHaveAttribute('aria-pressed', 'true');
      expect(Math.abs((await pageTop(page)) - room)).toBeLessThan(2);
      await page.reload();
      await expect(last).toHaveAttribute('aria-pressed', 'true');
      expect(Math.abs((await pageTop(page)) - room)).toBeLessThan(2);
    });
  });
}

test('a record keeps its place for each person', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 620 });
  await start(page);
  await openTab(page, 'Interviews');
  const visitors = page.locator('.visitor');
  const record = page.locator('.record__pages');
  for (const i of [0, 1]) {
    await visitors.nth(i).click();
    await page.getByRole('button', { name: /^Book a meeting/ }).click();
    await expect(page.locator('.scene__plate')).toBeVisible();
    const questions = page.locator('.ask__question');
    await questions.evaluateAll((all) => all.forEach((question) => (question as HTMLElement).click()));
    await expect(page.locator('.interview-entry')).toHaveCount(await questions.count());
    await page.waitForTimeout(700);
    await record.evaluate((el, to) => { el.scrollTop = to; }, 60 + i * 50);
    await settle(page);
  }
  const at = () => record.evaluate((el) => Math.round(el.scrollTop));
  const second = await at();
  await visitors.nth(0).click();
  await expect.poll(at).toBe(60);
  await openTab(page, 'Desk');
  await openTab(page, 'Interviews');
  await expect.poll(at).toBe(60);
  await visitors.nth(1).click();
  await expect.poll(at).toBe(second);
});

test('the board shows which card the player went to check, until they go on', async ({ page }) => {
  await page.setViewportSize({ width: 871, height: 967 });
  await start(page);
  await readOn(page);
  await page.keyboard.press('Escape');
  await openTab(page, 'Board');
  const card = page.locator('.note').first();
  await card.hover();
  await card.getByRole('button', { name: 'Source' }).click();
  await expect(page.locator('.white-sheet .is-jump-target')).toBeInViewport();
  await expect(page.locator('.line-card')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(card).toHaveClass(/note--came-from/);
  await shoot(page, 'board');
  await openTab(page, 'Desk');
  await openTab(page, 'Board');
  await expect(card).toHaveClass(/note--came-from/);
  await page.locator('#board-heading').click();
  await expect(card).not.toHaveClass(/note--came-from/);
});

test('interviews and the verdict keep separate searches of the same pins', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await start(page);
  await readOn(page);
  await page.keyboard.press('Escape');
  await openTab(page, 'Interviews');
  await bookMeeting(page);
  const search = page.getByRole('searchbox');
  await search.fill('one');
  await chooseVerdict(page, 2);
  await page.getByRole('button', { name: 'Clip one line here' }).click();
  await search.fill('two');
  await page.reload();
  await expect(search).toHaveValue('two');
  await openTab(page, 'Interviews');
  await expect(search).toHaveValue('one');
});

test('a board search and selection survive following a source, reloading and closing it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await start(page);
  await readOn(page);
  await page.keyboard.press('Escape');
  await openTab(page, 'Board');
  const card = page.locator('.note').first();
  await card.press('Space');
  const search = page.getByRole('searchbox');
  await search.fill('zzzz');
  await card.hover();
  await card.getByRole('button', { name: 'Source' }).click();
  await expect(page.locator('.is-jump-target')).toBeInViewport();
  await page.reload();
  await expect(page.locator('.is-jump-target')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(page.locator('.nav-tab--active')).toContainText('Board');
  await expect(search).toHaveValue('zzzz');
  await expect(page.locator('.board__selection')).toContainText('1 selected');
  await page.reload();
  await expect(search).toHaveValue('zzzz');
  await expect(page.locator('.sheet-backdrop')).toHaveCount(0);
});

test('a file search keeps the selected result without undoing later scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(({ key, ids }) => localStorage.setItem(key, JSON.stringify(ids)), {
    key: COMPLETED_CASES_STORAGE_KEY, ids: [SHORT_06.id, SHORT_13.id],
  });
  await start(page);
  await page.locator('[data-doc-id]').first().click();
  await page.keyboard.press('Escape');
  const search = page.getByLabel('File search');
  await search.fill('the');
  await page.locator('.desk-tools__lines button').first().click();
  const hit = page.locator('.white-sheet .is-jump-target');
  await expect(hit).toBeVisible();
  const id = await hit.getAttribute('data-pin-id');
  await page.locator('.sheet-backdrop').evaluate((el) => { el.scrollTop = 425; });
  await settle(page);
  await page.reload();
  await expect(hit).toHaveAttribute('data-pin-id', id!);
  expect(Math.abs((await sheetTop(page)) - 425)).toBeLessThan(3);
  await page.keyboard.press('Escape');
  await expect(search).toHaveValue('the');
});

test('a case that starts again forgets the old places', async ({ page }) => {
  await start(page);
  await readOn(page);
  await page.reload();
  // The case has to be open first, or it saves itself over this.
  await expect(page.locator('[data-doc-id]').first()).toBeVisible();
  await page.evaluate((id) => {
    const key = `due-diligence:state:v1:${id}`;
    localStorage.setItem(key, JSON.stringify({ ...JSON.parse(localStorage.getItem(key)!), hasCompletedIntro: false, openedDocumentIds: [], pins: [] }));
  }, CASE_13.id);
  await page.reload();
  await startWork(page);
  await page.locator('[data-doc-id]').first().click();
  expect(await sheetTop(page)).toBe(0);
});

test('deleted progress takes the places with it', async ({ page }) => {
  await start(page);
  await readOn(page);
  const kept = () => page.evaluate(() => Object.keys(localStorage).filter((key) => key.startsWith('papermint:places:')).length);
  await page.reload();
  await expect(page.locator('[data-doc-id]').first()).toBeVisible();
  expect(await kept()).toBe(1);
  await page.evaluate(() => Object.keys(localStorage).filter((key) => /^(papermint|due-diligence):/.test(key)).forEach((key) => localStorage.removeItem(key)));
  await page.reload();
  expect(await kept()).toBe(0);
});
