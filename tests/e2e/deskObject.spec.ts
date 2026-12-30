import { expect, test, type Page } from '@playwright/test';
import { CASE_20 } from '../../case/case20';
import { CASE_23 } from '../../case/case23';
import { CASE_24 } from '../../case/case24';
import { bookMeeting, deskHeading, openTab, showPaper, startWork } from './play';

const thing = (page: Page) => page.locator('[data-object-id]');
const study = (page: Page) => page.locator('dialog.study');
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};
async function open(page: Page, id: string, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/#case=${id}`);
  await startWork(page);
  await expect(deskHeading(page)).toBeVisible();
  await thing(page).scrollIntoViewIfNeeded();
  await shoot(page, `desk-${id}-${width}`);
  await thing(page).click();
  await expect(study(page)).toBeVisible();
  const fits = await study(page).evaluate((el) => el.scrollWidth <= el.clientWidth);
  expect(fits).toBe(true);
}

for (const [width, height] of [[871, 967], [375, 812]]) {
  test(`the box answers with its own light, at ${width}px`, async ({ page }) => {
    await open(page, CASE_20.id, width, height);
    const says = study(page).getByRole('status');
    await study(page).getByRole('button', { name: 'Lamp' }).click();
    await expect(says).toHaveText('There is nothing in it. It is dark.');
    await study(page).getByRole('button', { name: /March$/ }).click();
    await expect(says).toHaveText('Black.');
    await shoot(page, `box-black-${width}`);
    await study(page).getByRole('button', { name: /ANNEALED$/ }).click();
    await expect(says).toHaveText('Colours, like petrol in a puddle.');
    await shoot(page, `box-colours-${width}`);
    await page.keyboard.press('Escape');
    await expect(study(page)).toBeHidden();
    await expect(thing(page)).toBeFocused();
  });

  test(`a reading of the barometer goes to the board and to the engineer, at ${width}px`, async ({ page }) => {
    await open(page, CASE_24.id, width, height);
    const hand = study(page).getByRole('slider');
    const pin = study(page).getByRole('button', { name: 'Pin this reading' });
    await expect(pin).toBeHidden();
    const box = (await study(page).locator('.study__thing--dial').boundingBox())!;
    // 1,220 metres is 90 degrees to the right of the top. This is a little short of it.
    await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.495, { steps: 5 });
    await page.mouse.up();
    await expect(hand).toHaveValue('1220');
    await hand.focus();
    await page.keyboard.press('ArrowRight');
    await expect(hand).toHaveValue('1240');
    await expect(pin).toBeHidden();
    await page.keyboard.press('ArrowLeft');
    await shoot(page, `dial-${width}`);
    await pin.click();
    await expect(study(page).getByRole('button', { name: 'Unpin this reading' })).toBeVisible();
    await study(page).getByRole('button', { name: 'Put it down' }).click();

    await openTab(page, 'Interviews');
    await bookMeeting(page, 'Rafi Quenby');
    await showPaper(page, 'One hand, two rings.');
    await expect(page.getByRole('log')).toContainText('What are your heights in?');
    await expect(page.getByText('Put the pocket barometer on the table.')).toBeHidden();
    await shoot(page, `rafi-${width}`);

    await page.reload();
    await openTab(page, 'Board');
    await expect(page.getByText('One hand, two rings.').first()).toBeVisible();
    await shoot(page, `board-${width}`);
  });

  test(`the jar goes home with the person who filled it, at ${width}px`, async ({ page }) => {
    await open(page, CASE_23.id, width, height);
    await shoot(page, `jar-${width}`);
    await study(page).getByRole('slider').focus();
    await page.keyboard.press('PageUp');
    await page.keyboard.press('Escape');
    await openTab(page, 'Interviews');
    const show = page.getByRole('button', { name: 'Put the jar of marmalade on the table.' });
    await bookMeeting(page, 'Meera Tolliver');
    await show.click();
    await expect(page.getByRole('log')).toContainText('lift buttons');
    await bookMeeting(page, 'Percival Luckhurst');
    await show.click();
    await expect(page.getByRole('log')).toContainText('the bottom A');
    await expect(show).toHaveAttribute('aria-disabled', 'true');
    await shoot(page, `percival-${width}`);
    await page.reload();
    await openTab(page, 'Desk');
    await expect(deskHeading(page)).toBeVisible();
    await expect(thing(page)).toBeHidden();
  });
}
