import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { startWork } from './play';

/** Counts how often a paper starts to lift or fall while the mouse goes along just inside its edges. */
async function countJumps(page: Page, selector: string) {
  const paper = page.locator(selector).first();
  await paper.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  const box = (await paper.boundingBox())!;
  const edges = [
    (i: number) => [box.x + box.width / 2 + i, box.y + box.height - 3],
    (i: number) => [box.x + box.width / 2 + i, box.y + 3],
    (i: number) => [box.x + 3, box.y + box.height / 2 + i],
    (i: number) => [box.x + box.width - 3, box.y + box.height / 2 + i],
  ];
  const jumps: number[] = [];
  for (const at of edges) {
    await paper.evaluate((el) => {
      el.dataset.jumps = '0';
      el.ontransitionrun = (e) => {
        if (e.target === el && e.propertyName === 'translate') el.dataset.jumps = `${Number(el.dataset.jumps) + 1}`;
      };
    });
    for (let i = 0; i < 25; i++) {
      const [x, y] = at(i);
      await page.mouse.move(x, y);
      await page.waitForTimeout(30);
    }
    jumps.push(Number(await paper.getAttribute('data-jumps')));
    await page.mouse.move(0, 0);
    await page.waitForTimeout(400);
  }
  return jumps;
}

test('a file lifts once and does not jump when the mouse is near its edge', async ({ page }) => {
  await page.goto('/');
  const id = CASE_POOL[0].id;
  expect(await countJumps(page, `[data-case-id="${id}"]`)).toEqual([1, 1, 1, 1]);
  await page.locator(`[data-case-id="${id}"]`).click();
  await page.keyboard.press('Escape');
  await startWork(page);
  expect(await countJumps(page, '[data-doc-id]')).toEqual([1, 1, 1, 1]);
});
