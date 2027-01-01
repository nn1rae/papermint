import { expect, test, type Locator, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { chooseVerdict, fileReport, hearCommittee, showBoardAsList, turnOutDrawer } from './play';
import { decodeCaseSolution } from '../../src/engine/codec';

const [caseDef] = CASE_POOL;
// Safari only stops at buttons with Option held down, unless the player changes a setting.
const tabKey = (browserName: string) => (browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
const heading = (page: Page, name: string | RegExp) => page.getByRole('heading', { name });
const press = (target: Locator) => target.press('Enter');
const tab = (page: Page, name: RegExp) =>
  page.getByRole('navigation', { name: 'Investigation views' }).getByRole('button', { name });

async function start(page: Page) {
  await page.goto('/');
  await press(page.locator(`[data-case-id="${caseDef.id}"]`));
  await page.keyboard.press('Escape');
  await press(page.getByRole('button', { name: 'Start work' }));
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
  await press(tab(page, /Board/));
  await showBoardAsList(page);
  const source = page.getByRole('button', { name: 'Source' }).first();
  await press(source);
  await expect(sheet.locator('.is-jump-target')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(source).toBeFocused();
});

test('moving backwards never hides the focus under the header', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await start(page);
  await page.getByRole('button', { name: 'Request file' }).last().focus();
  const covered = () =>
    page.evaluate(() => {
      const header = document.querySelector('.app-header')!;
      const now = document.activeElement!;
      return !header.contains(now) && now.getBoundingClientRect().top < header.getBoundingClientRect().bottom;
    });
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press(`Shift+${tabKey(browserName)}`);
    await expect.poll(covered).toBe(false);
  }
});

test('each new screen puts the focus on its heading', async ({ page }) => {
  await page.goto('/');
  await press(page.locator(`[data-case-id="${caseDef.id}"]`));
  await page.keyboard.press('Escape');
  await expect(page.locator('main h1')).toBeFocused();
  await press(page.getByRole('button', { name: 'Start work' }));
  await expect(page.locator('main h2').first()).toBeFocused();
  await pinTwoLines(page);
  await press(page.locator('[data-doc-id]').first());
  await press(page.getByRole('button', { name: 'Board', exact: true }));
  await expect(heading(page, 'Evidence board')).toBeFocused();
  await showBoardAsList(page);
  const unpin = page.getByRole('button', { name: /^Unpin/ });
  await press(unpin.first());
  await expect(unpin).toHaveCount(1);
  await expect(heading(page, 'Evidence board')).toBeFocused();

  // A control that is still there keeps the focus.
  await press(tab(page, /Report/));
  await expect(tab(page, /Report/)).toBeFocused();
  await press(page.locator('.report__tab--verdict'));
  await expect(page.locator('.report__tab--verdict')).toBeFocused();
  await expect(heading(page, /^Our advice on/)).toBeVisible();
  await page.getByRole('radio').first().press('Space');
  await press(page.getByRole('button', { name: 'File the report' }));
  await press(page.getByRole('button', { name: 'Yes, file it' }));
  // Its heading stays hidden until the stamp has landed.
  await expect(page.getByRole('main', { name: 'Report filed' })).toBeFocused();
  await press(page.getByRole('button', { name: 'Hear what the committee says' }));
  await expect(page.getByTestId('debrief-screen').locator('h1')).toBeFocused();
  await press(page.getByRole('button', { name: 'All cases' }));
  await expect(heading(page, 'PaperMint')).toBeFocused();
});

test('requests and interviews keep the focus, and replies are read out', async ({ page }) => {
  // The card for a new day would take a key press. It does not come with less motion.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await start(page);
  const files = page.locator('[data-doc-id]');
  const before = await files.count();
  const ask = page.getByRole('button', { name: 'Request file' });
  const asked = await ask.count();
  await press(ask.first());
  await expect(files).toHaveCount(before + 1);
  // The button keeps its place and its focus, and now opens the file.
  await expect(ask).toHaveCount(asked - 1);
  await expect(page.getByRole('button', { name: 'Open file' })).toBeFocused();

  await press(tab(page, /Interviews/));
  await press(page.getByRole('button', { name: /^Book a meeting/ }));
  const [person] = caseDef.people;
  await expect(page.locator('#active-interview-heading')).toHaveText(person.name);
  await expect(page.locator('#active-interview-heading')).toBeFocused();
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
  await press(tab(page, /Report/));
  await press(page.locator('.report__tab--verdict'));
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

  const submit = page.getByRole('button', { name: 'File the report' });
  await press(submit);
  const back = page.getByRole('group', { name: /File it now/ }).getByRole('button', { name: 'Not yet' });
  await expect(back).toBeFocused();
  await expect(back).toBeInViewport({ ratio: 0.9 });
  await press(back);
  await expect(submit).toBeFocused();
});

test('a screen reader hears which view is open and what each group is', async ({ page }) => {
  await start(page);
  await pinTwoLines(page);
  await expect(page.getByRole('group', { name: /time slots remaining/ })).toBeVisible();
  await expect(page.locator('.planner [aria-current="date"]')).toHaveCount(1);
  await expect(page.getByRole('img', { name: /slots spent$/ }).first()).toBeVisible();
  for (const name of [/Board/, /Interviews/, /Report/, /Desk/]) {
    await tab(page, name).click();
    await expect(page.locator('.nav-tabs [aria-current="page"]')).toHaveText(name);
  }
  await tab(page, /Report/).click();
  // Each gap says what it is for, and its strips are a group with the same name.
  const gap = page.locator('#gap-evidence');
  await expect(gap).toHaveAccessibleDescription('The evidence shows');
  await gap.click();
  await expect(gap).toHaveAttribute('aria-expanded', 'true');
  await turnOutDrawer(page);
  await expect(page.getByRole('group', { name: 'The evidence shows' }).getByRole('listitem')).not.toHaveCount(0);
  await page.locator('#gap-pins').click();
  await expect(page.getByRole('group', { name: 'Your pins' }).getByRole('listitem')).toHaveCount(2);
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
  await press(tab(page, /Board/));
  const note = page.locator('.note').first();
  await note.hover();
  for (const button of await note.locator('.note__tool').all()) {
    await expect(button).toBeVisible();
    const text = await contrast(page, await style(button, 'color'), await style(button, 'backgroundColor'));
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

    await start(page);
    await pinTwoLines(page);
    await tab(page, /Board/).click();
    await showBoardAsList(page);
    await page.getByRole('button', { name: 'Source' }).first().click();
    await expect(page.locator('.is-jump-target')).toBeInViewport();
    await page.keyboard.press('Escape');
    expect((await seen()).smooth).toBe(0);

    // A positive score makes a count-up from zero observable even with no findings filed.
    const { recommended } = decodeCaseSolution(caseDef.encodedSolution).verdict;
    const optionIndex = { approve: 0, approve_with_conditions: 1, reject: 2 };
    await chooseVerdict(page, optionIndex[recommended]);
    await fileReport(page);
    await hearCommittee(page);
    await expect(page.locator('.debrief-score__number')).toHaveText(/^[1-9]\d*$/);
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
        .locator('main :is(select, textarea, input)')
        .evaluateAll((all) => all.map((el) => parseFloat(getComputedStyle(el).fontSize)));
    const screens = [
      () => tab(page, /Board/).click(),
      () => tab(page, /Report/).click(),
      () => page.locator('.report__tab--verdict').click(),
    ];
    for (const open of screens) {
      await open();
      const found = await sizes();
      expect(found.length).toBeGreaterThan(0);
      expect(Math.min(...found)).toBeGreaterThanOrEqual(16);
    }
  });
});
