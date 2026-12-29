import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import type { GameState } from '../../src/engine/types';
import { chooseVerdict, fileReport, openTab, rateFinding, readScore, saveFinding, showBoardAsList, startWork } from './play';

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

    const quotes = page.locator('#proof-quotes blockquote');
    const finish = async (index: number) => {
      for (const gap of ['claim', 'evidence', 'impact']) {
        await expect(page.locator(`#gap-${gap}`)).toHaveAttribute('aria-expanded', 'true');
        await expect(quotes).toHaveCount(2);
        await expect(quotes.first()).toBeVisible();
        await page.locator('.tray .strip').nth(index).click();
      }
      await rateFinding(page);
      await saveFinding(page);
    };
    await expect(quotes.first()).toContainText(pins[4].text);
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
    await expect(page.getByRole('dialog')).toContainText('1 new pin');
    await page.keyboard.press('Escape');
    expect((await saved()).draftFinding).toEqual(first);
    await write(page).click();
    await page.getByRole('button', { name: 'Add to the draft' }).click();
    await expect(page.locator('.clip')).toHaveCount(3);
    await page.getByRole('button', { name: /^Take off/ }).first().click();
    await page.getByRole('button', { name: 'Save the change' }).click();
    await page.reload();
    await openTab(page, 'Report');
    expect((await saved()).findings).toEqual([
      { ...first, pinIds: [pins.at(-1)!.pinId, pins[5].pinId] }, second,
    ]);
    await expect(page.locator('.clip')).toHaveCount(0);
  });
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
    const proof = page.getByRole('button', { name: /Proof for this finding/ });
    await expect(proof).toHaveAttribute('aria-expanded', 'false');
    await proof.tap();
    await expect(page.locator('#proof-quotes blockquote')).toHaveCount(2);
    await shoot(page, 'phone-proof');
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
    await proof.tap();
    for (let i = 0; i < 3; i++) {
      await expect(page.locator('#proof-quotes')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      await page.locator('.tray .strip').first().tap();
    }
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
