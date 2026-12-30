import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { chooseVerdict, deskHeading, fileReport, hearCommittee, openMenu, openTab, startWork } from './play';

const caseDef = CASE_POOL.find((c) => !c.isShort)!;
const file = (page: Page, n: number) => page.locator('[data-doc-id]').nth(n);
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};
async function read(page: Page, n: number) {
  await file(page, n).click();
  await expect(page.locator('.white-sheet')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.white-sheet')).toBeHidden();
}

for (const [width, height] of [[871, 967], [360, 740]]) {
  test(`the mug marks a doubt, leaves a ring, and the debrief answers it, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const pickUp = async () => {
      if (width < 385) await openMenu(page);
      await page.getByRole('button', { name: 'Pick up your mug' }).click();
    };
    await page.goto(`/#case=${caseDef.id}`);
    await startWork(page);
    await expect(deskHeading(page)).toBeVisible();
    const hand = page.getByText('Your mug is in your hand');
    const mug = page.locator('.mug-mark--mug');
    await read(page, 1);
    await read(page, 4);

    // From another tab, the mug brings the player back to the desk. Escape puts it back.
    await openTab(page, 'Report');
    await pickUp();
    await expect(hand).toBeInViewport();
    await shoot(page, `mug-hand-${width}`);
    await page.keyboard.press('Escape');
    await expect(hand).toBeHidden();

    // A file that nobody has read opens. The mug stays in the hand until it stands on something.
    await pickUp();
    await file(page, 2).click();
    await expect(page.locator('.white-sheet')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(hand).toBeVisible();
    await file(page, 4).click();
    await expect(file(page, 4).locator('.mug-mark--mug')).toBeVisible();
    await expect(hand).toBeHidden();

    // A click on the mug lifts it, and it leaves a ring.
    await mug.click();
    await expect(hand).toBeVisible();
    await file(page, 1).click();
    await expect(file(page, 1).locator('.mug-mark--mug')).toBeVisible();
    await expect(file(page, 4)).toContainText('you doubted it');
    await page.reload();
    await expect(mug).toHaveCount(1);
    await expect(page.locator('.mug-mark')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await file(page, 1).scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await shoot(page, `mug-desk-${width}`);

    await file(page, 4).scrollIntoViewIfNeeded();
    await shoot(page, `mug-ring-${width}`);

    await openTab(page, 'Report');
    await chooseVerdict(page);
    await fileReport(page);
    await hearCommittee(page);
    const doubts = page.getByTestId('debrief-doubts');
    await expect(doubts.getByRole('listitem')).toHaveCount(2);
    await doubts.scrollIntoViewIfNeeded();
    if (process.env.SHOT) await doubts.screenshot({ path: `${process.env.SHOT}/mug-debrief-${width}.png` });
  });
}
