import { expect, test } from '@playwright/test';
import { chooseVerdict, fileReport, leaveCase, readScore, startWork } from './play';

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

  const piece = page.locator('.case-drawer .cover-picture__piece');
  await piece.scrollIntoViewIfNeeded();
  await expect(piece.locator('.engraving.is-printed')).toBeVisible();
  await page.getByRole('button', { name: 'Start a shift' }).click();
  await expect(page.getByRole('heading', { name: 'House rules' })).toBeVisible();
});
