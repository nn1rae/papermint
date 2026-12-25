import { expect, test, type Locator, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { decodeCaseSolution } from '../../src/engine/codec';
import type { CaseSummary } from '../../src/engine/caseSummary';

const [caseDef] = CASE_POOL;
// Safari only stops at buttons with Option held down, unless the player changes a setting.
const tabKey = (browserName: string) => (browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
const heading = (page: Page, name: string | RegExp) => page.getByRole('heading', { name });
const press = (target: Locator) => target.press('Enter');
const tab = (page: Page, name: RegExp) =>
  page.getByRole('navigation', { name: 'Investigation views' }).getByRole('button', { name });

async function start(page: Page, { id }: CaseSummary = caseDef) {
  await page.goto('/');
  await press(page.locator(`[data-case-id="${id}"]`));
  await page.keyboard.press('Escape');
  await press(page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }));
}

async function pinTwoLines(page: Page) {
  await press(page.locator('[data-doc-id]').first());
  for (const i of [0, 1]) await press(page.locator('.white-sheet [data-pin-id]').nth(i));
  await page.keyboard.press('Escape');
}

/** The contrast of two CSS colours. The front one is faded over the back one first. */
const contrast = (page: Page, front: string, back: string, opacity = 1) =>
  page.evaluate(
    ([f, b, o]) => {
      const ctx = document.createElement('canvas').getContext('2d')!;
      const paint = (colour: string, alpha: number) => {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = colour;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, bl] = [...ctx.getImageData(0, 0, 1, 1).data].map((v) =>
          v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4
        );
        return 0.2126 * r + 0.7152 * g + 0.0722 * bl + 0.05;
      };
      const behind = paint(b, 1);
      const shown = paint(f, o);
      return Math.max(behind, shown) / Math.min(behind, shown);
    },
    [front, back, opacity] as const
  );

test('an open document takes the focus, keeps it, and gives it back', async ({ page, browserName }) => {
  await start(page);
  const tile = page.locator('[data-doc-id]').nth(1);
  const sheet = page.getByRole('dialog');
  await press(tile);
  await expect(sheet).toBeFocused();
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press(tabKey(browserName));
    await expect(sheet.locator(':focus')).toHaveCount(1);
  }
  for (const behind of ['.app-header', 'main']) await expect(page.locator(behind)).toHaveAttribute('inert');
  await page.keyboard.press('Escape');
  await expect(tile).toBeFocused();

  await pinTwoLines(page);
  await press(tab(page, /BOARD/));
  const source = page.getByRole('button', { name: /^SOURCE/ }).first();
  await press(source);
  await expect(sheet.locator('.is-jump-target')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(source).toBeFocused();
});

test('each new screen puts the focus on its heading', async ({ page }) => {
  await page.goto('/');
  await press(page.locator(`[data-case-id="${caseDef.id}"]`));
  await page.keyboard.press('Escape');
  await expect(page.locator('#opening-hero-title')).toBeFocused();
  await press(page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }));
  await expect(page.locator('main h2').first()).toBeFocused();
  await pinTwoLines(page);
  await press(page.locator('[data-doc-id]').first());
  await press(page.getByRole('button', { name: 'BOARD', exact: true }));
  await expect(heading(page, 'Evidence Board')).toBeFocused();
  // A phone shows the board as a list.
  const unpin = page.getByRole('button', { name: /^(Unpin|REMOVE PIN)/ });
  await press(unpin.first());
  await expect(unpin).toHaveCount(1);
  await expect(heading(page, 'Evidence Board')).toBeFocused();

  // A control that is still there keeps the focus.
  await press(tab(page, /FINDINGS/));
  await expect(tab(page, /FINDINGS/)).toBeFocused();
  await press(page.getByRole('button', { name: /GO ON TO THE VERDICT/ }));
  await expect(heading(page, /Supplier Verdict/)).toBeFocused();
  await page.getByRole('radio').first().press('Space');
  await press(page.getByRole('button', { name: /SUBMIT FINAL REPORT/ }));
  await press(page.getByRole('button', { name: /CONFIRM & SEAL/ }));
  // Its heading stays hidden until the stamp has landed.
  await expect(page.getByRole('main', { name: 'REPORT FILED' })).toBeFocused();
  await press(page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/ }));
  await expect(heading(page, 'CASE DEBRIEF')).toBeFocused();
  await press(page.getByRole('button', { name: /ALL CASES/ }));
  await expect(heading(page, 'PAPERMINT')).toBeFocused();
});

test('requests and interviews keep the focus, and replies are read out', async ({ page }) => {
  await start(page);
  const files = page.locator('[data-doc-id]');
  const before = await files.count();
  await press(page.getByRole('button', { name: /REQUEST FILE/ }).first());
  await expect(files).toHaveCount(before + 1);
  await expect(files.last()).toBeFocused();

  await press(tab(page, /INTERVIEWS/));
  await press(page.getByRole('button', { name: /^BOOK INTERVIEW \(/ }).first());
  const [person] = caseDef.people;
  await expect(heading(page, `${person.name} — ${person.role}`)).toBeFocused();
  const question = page.getByRole('button', { name: person.questions[0].prompt });
  await press(question);
  await expect(question).toBeFocused();
  await expect(question).toBeDisabled();
  const log = page.getByRole('log');
  await expect(log).toContainText(person.questions[0].response);
  // Pressing it again asks nothing.
  await question.press('Enter');
  await expect(log.locator('.interview-entry')).toHaveCount(1);
});

test('the verdict works with arrow keys, and filing asks with the focus on the safe choice', async ({
  page,
}) => {
  await start(page);
  await press(tab(page, /FINDINGS/));
  await press(page.getByRole('button', { name: '2. VERDICT' }));
  const verdicts = page.getByRole('radio');
  await verdicts.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(verdicts.nth(1)).toBeFocused();
  await expect(verdicts.nth(1)).toBeChecked();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(verdicts.nth(2)).toBeChecked();
  // One stop for Tab, as in any group of radio buttons.
  await expect(page.locator('[role="radio"][tabindex="0"]')).toHaveCount(1);

  const submit = page.getByRole('button', { name: /SUBMIT FINAL REPORT/ });
  await press(submit);
  const back = page.getByRole('group', { name: /LOCK & FILE REPORT/ }).getByRole('button', { name: 'BACK' });
  await expect(back).toBeFocused();
  await expect(back).toBeInViewport({ ratio: 0.9 });
  await press(back);
  await expect(submit).toBeFocused();
});

test('a screen reader hears which view is open and what each group is', async ({ page }) => {
  await start(page);
  await pinTwoLines(page);
  await expect(page.getByRole('group', { name: /time slots remaining/ })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Working days progress' })).toBeVisible();
  for (const name of [/BOARD/, /INTERVIEWS/, /FINDINGS/, /DESK/]) {
    await tab(page, name).click();
    await expect(page.locator('.nav-tabs [aria-current="page"]')).toHaveText(name);
  }
  await tab(page, /FINDINGS/).click();
  await expect(
    page.getByRole('group', { name: /ATTACH SUPPORTING PINS/ }).getByRole('button')
  ).toHaveCount(2);
});

test('pin cards and focus rings stand out from the paper', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await start(page);
  await pinTwoLines(page);
  await press(page.locator('[data-doc-id]').first());
  await page.locator('.white-sheet [data-pin-id]').nth(3).focus();
  const style = (target: Locator, name: 'color' | 'outlineColor' | 'backgroundColor' | 'opacity') =>
    target.evaluate((el, key) => getComputedStyle(el)[key], name);
  const paper = await style(page.locator('.white-sheet'), 'backgroundColor');
  const ring = await style(page.locator('.white-sheet [data-pin-id]').nth(3), 'outlineColor');
  expect(await contrast(page, ring, paper)).toBeGreaterThanOrEqual(3);

  await page.keyboard.press('Escape');
  await press(tab(page, /BOARD/));
  // Away from the cards, which show at full strength under the pointer or the focus.
  await page.mouse.move(0, 0);
  const row = page.locator('.pin-card-secondary').first();
  await expect(row).toHaveCSS('opacity', '0.9');
  for (const button of await row.getByRole('button').all()) {
    const text = await contrast(page, await style(button, 'color'), paper, Number(await style(row, 'opacity')));
    expect(text).toBeGreaterThanOrEqual(4.5);
  }
});

test.describe('with less motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('a jump to a line is instant, and the score does not count up', async ({ page }) => {
    await page.addInitScript(() => {
      const seen = { smooth: 0, scores: [] as string[] };
      Object.assign(window, { seen });
      const real = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (options) {
        if (typeof options === 'object' && options.behavior === 'smooth') seen.smooth++;
        real.call(this, options);
      };
      new MutationObserver(() => {
        const score = document.querySelector('.debrief-score__number')?.textContent;
        if (score && seen.scores.at(-1) !== score) seen.scores.push(score);
      }).observe(document, { subtree: true, childList: true, characterData: true });
    });
    const seen = () => page.evaluate(() => (window as unknown as { seen: { smooth: number; scores: string[] } }).seen);

    // With nothing to find, approving is right, so the score is above zero.
    await start(page, CASE_POOL.find((c) => decodeCaseSolution(c.encodedSolution).findings.length === 0));
    await pinTwoLines(page);
    await tab(page, /BOARD/).click();
    await page.getByRole('button', { name: /^SOURCE/ }).first().click();
    await expect(page.locator('.is-jump-target')).toBeInViewport();
    await page.keyboard.press('Escape');
    expect((await seen()).smooth).toBe(0);

    await tab(page, /FINDINGS/).click();
    await page.getByRole('button', { name: '2. VERDICT' }).click();
    await page.getByRole('radio').first().click();
    await page.getByRole('button', { name: /SUBMIT FINAL REPORT/ }).click();
    await page.getByRole('button', { name: /CONFIRM & SEAL/ }).click();
    await page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/ }).click();
    await expect(page.locator('.debrief-score__number')).not.toHaveText('0');
    // Longer than the count takes.
    await page.waitForTimeout(1200);
    expect((await seen()).scores).toHaveLength(1);
  });
});

test.describe('on a touch screen', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('no field is small enough for an iPhone to zoom in on', async ({ page }) => {
    await start(page);
    await pinTwoLines(page);
    const sizes = () =>
      page
        .locator('main :is(select, textarea, input[type="text"])')
        .evaluateAll((all) => all.map((el) => parseFloat(getComputedStyle(el).fontSize)));
    const screens = [
      () => tab(page, /BOARD/).click(),
      () => tab(page, /FINDINGS/).click(),
      () => page.getByRole('button', { name: '2. VERDICT' }).click(),
    ];
    for (const open of screens) {
      await open();
      const found = await sizes();
      expect(found.length).toBeGreaterThan(0);
      expect(Math.min(...found)).toBeGreaterThanOrEqual(16);
    }
  });
});
