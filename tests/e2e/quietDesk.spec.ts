import { expect, test, type Page } from '@playwright/test';
import { CASE_13 } from '../../case/case13';
import { STORAGE_PREFIX } from '../../src/engine/storage';
import { bookMeeting, chooseVerdict, deskHeading, fileReport, hearCommittee, openTab, requestFile, startWork } from './play';

const glove = (page: Page) => page.locator('[data-object-id]');
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};
const lies = (page: Page) =>
  page.locator('.paper-spot').evaluateAll((spots) =>
    Object.fromEntries(
      spots.map((spot) => {
        const { rotate, translate } = getComputedStyle(spot);
        return [spot.querySelector<HTMLElement>('.paper')!.dataset.docId!, `${rotate} ${translate}`];
      })
    )
  );

async function open(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/#case=${CASE_13.id}`);
  await startWork(page);
  await expect(deskHeading(page)).toBeVisible();
}

/** Sets the clock of the saved case, and opens it again. */
async function skipTo(page: Page, slotsSpent: number) {
  await page.waitForFunction((key) => localStorage.getItem(key), STORAGE_PREFIX + CASE_13.id);
  await page.addInitScript(([key, slots]) => {
    if (sessionStorage.getItem('skipped')) return;
    sessionStorage.setItem('skipped', 'yes');
    localStorage.setItem(key, JSON.stringify({ ...JSON.parse(localStorage.getItem(key)!), slotsSpent: slots }));
  }, [STORAGE_PREFIX + CASE_13.id, slotsSpent] as const);
  await page.reload();
  await expect(deskHeading(page)).toBeVisible();
}

test('a file keeps its turn when others come, and gets a new one when it has been read', async ({ page }) => {
  await open(page, 871, 967);
  const before = await lies(page);
  const search = page.getByRole('button', { name: 'Search', exact: true }).last();
  await search.click();
  await requestFile(page);
  const after = await lies(page);
  expect(Object.keys(after)).toHaveLength(Object.keys(before).length + 2);
  expect(after).toMatchObject(before);
  await page.locator('[data-doc-id="doc-03"]').click();
  await page.keyboard.press('Escape');
  const read = await lies(page);
  expect(read['doc-03']).not.toBe(after['doc-03']);
  expect({ ...read, 'doc-03': '' }).toEqual({ ...after, 'doc-03': '' });
  await page.reload();
  await expect(deskHeading(page)).toBeVisible();
  expect(await lies(page)).toEqual(read);
});

for (const [width, height] of [[871, 967], [375, 812]]) {
  test(`somebody leaves a glove behind, at ${width}px`, async ({ page }) => {
    await open(page, width, height);
    const before = await lies(page);
    await expect(page.locator('.object-spot')).toHaveCount(0);

    await openTab(page, 'Interviews');
    await bookMeeting(page, 'Walter Spindlove');
    await openTab(page, 'Desk');
    await expect(page.locator('.object-spot')).toHaveCount(0);
    await openTab(page, 'Interviews');
    await page.getByRole('button', { name: 'What brings you here every Tuesday?' }).click();
    // He says nothing about it, and neither does the room.
    const show = page.getByRole('button', { name: 'Put the brown glove on the table.' });
    await expect(show).toHaveCount(0);

    await openTab(page, 'Desk');
    await expect(glove(page)).toBeVisible();
    await expect(page.locator('.papers > li').last()).toHaveClass(/object-spot/);
    expect(await lies(page)).toEqual(before);
    await glove(page).scrollIntoViewIfNeeded();
    await shoot(page, `glove-desk-${width}`);
    await glove(page).click();
    const study = page.locator('dialog.study');
    await expect(study.getByRole('img', { name: /darned in blue/ })).toBeVisible();
    expect(await study.evaluate((el) => el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight)).toBe(true);
    await shoot(page, `glove-hand-${width}`);
    await page.keyboard.press('Escape');
    await expect(glove(page)).toBeFocused();

    await openTab(page, 'Interviews');
    await show.click();
    await expect(page.getByRole('log')).toContainText('Reunited. That was quick.');
    await openTab(page, 'Desk');
    await expect(glove(page)).toHaveCount(0);
    await expect(page.locator('.object-spot')).toContainText('The lever cloth that it lay on is still here.');
    await page.locator('.object-spot').scrollIntoViewIfNeeded();
    await shoot(page, `glove-gone-${width}`);
  });
}

test('he writes about the glove when the report is filed, also to somebody who never saw it', async ({ page }) => {
  await open(page, 871, 967);
  await openTab(page, 'Interviews');
  await bookMeeting(page, 'Walter Spindlove');
  await page.getByRole('button', { name: 'What brings you here every Tuesday?' }).click();
  await chooseVerdict(page, 2);
  await fileReport(page);
  await hearCommittee(page);
  const home = page.getByTestId('debrief-home');
  await expect(home).toContainText('Would a Tuesday suit?');
  await expect(home).toContainText('Still on your desk');
  await home.scrollIntoViewIfNeeded();
  await shoot(page, 'glove-note');
});

for (const [width, height, columns] of [[1280, 900, 4], [871, 967, 3], [600, 900, 2], [375, 812, 1]]) {
  test(`the cat pushes files aside and covers nothing, at ${width}px`, async ({ page }) => {
    await open(page, width, height);
    const before = await lies(page);
    const order = () => page.locator('.paper').evaluateAll((all) => all.map((p) => (p as HTMLElement).dataset.docId));
    const papers = await order();
    await skipTo(page, 2 * CASE_13.schedule.slotsPerDay);
    const after = await lies(page);
    expect(await order()).toEqual(papers);
    const moved = papers.filter((id) => after[id!] !== before[id!]);
    expect(moved).toHaveLength(columns === 1 ? 2 : 4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    // No word of a file lies under another file.
    const covered = await page.locator('.paper :is(.paper__code, .paper__type, .paper__title, .paper__date, .paper__state)').evaluateAll((words) =>
      words.filter((word) => {
        word.scrollIntoView({ block: 'center' });
        const { left, right, top, bottom } = word.getBoundingClientRect();
        return [[left + 2, top + 2], [right - 2, top + 2], [left + 2, bottom - 2], [right - 2, bottom - 2]].some(([x, y]) => {
          // The box around a turned line can reach past its own paper, onto the bare desk.
          const over = document.elementFromPoint(x, y)?.closest('.paper');
          return over && over !== word.closest('.paper');
        });
      }).map((word) => word.textContent)
    );
    expect(covered).toEqual([]);
    await page.locator('.papers').evaluate((list) => window.scrollBy({ top: list.getBoundingClientRect().top - 110, behavior: 'instant' }));
    await shoot(page, `cat-${width}`);

    const file = page.locator(`[data-doc-id="${moved[0]}"]`);
    await file.click();
    await page.keyboard.press('Escape');
    await expect(file.locator('..')).toHaveCSS('translate', 'none');
    await page.reload();
    await expect(deskHeading(page)).toBeVisible();
    await expect(file.locator('..')).toHaveCSS('translate', 'none');
  });
}
