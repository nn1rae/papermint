import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { leaveCase, startWork } from './play';

const main = CASE_POOL.slice(0, MAIN_GAME.length);
const things = { pass: 'Your track record', week: 'Your week', archive: 'Company Archive' } as const;

async function finish(page: Page, ids: string[]) {
  await page.goto('/');
  await page.evaluate(({ results, completed, ids }) => {
    const tally = { heldUp: 1, total: 2 };
    const result = {
      score: 80, caught: 1, totalFindings: 1, wronglyAccused: 0, verdict: 'reject',
      confidence: { hunch: tally, likely: tally, certain: tally },
    };
    localStorage.setItem(results, JSON.stringify(Object.fromEntries(ids.map((id) => [id, result]))));
    localStorage.setItem(completed, JSON.stringify(ids));
  }, { results: CASE_RESULTS_STORAGE_KEY, completed: COMPLETED_CASES_STORAGE_KEY, ids });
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
    await expect(page.locator(`[data-case-id="${main[5].id}"]`)).toHaveCount(1);
  });
}

test('when the drawers are empty, the last folder lies on the desk', async ({ page }) => {
  await finish(page, main.map((c) => c.id));
  await expect(page.locator('.office-desk').getByRole('region', { name: 'Friday' })).toContainText('Noor has left one more folder on your chair.');
  await expect(page.locator('#desk-week')).toHaveAccessibleName('Your week: today is Friday');
});
