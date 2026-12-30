import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { REPLAY_LOADERS } from '../../case/index';
import { CASE_RESULTS_STORAGE_KEY, COMPLETED_CASES_STORAGE_KEY } from '../../src/engine/caseSelector';
import { bookMeeting, chooseVerdict, fileReport, hearCommittee, leaveCase, openMenu, openTab, startWork } from './play';

const FULL_CASE = CASE_POOL.find((c) => c.id === 'clatterfield-thrum-2026')!;
const QUICK_CASE = CASE_POOL[0];
const REPLAY_CASE = REPLAY_LOADERS[0]
  ? CASE_POOL.find((c) => c.id === REPLAY_LOADERS[0].caseId)
  : undefined;

async function openCase(page: Page, caseId: string) {
  await page.goto(`/#case=${caseId}`);
  const start = page.getByRole('button', { name: 'Start work' });
  await expect(start).toBeVisible();
  await start.click();
  await expect(page.getByRole('heading', { name: 'On your desk' })).toBeVisible();
}

function seedMatureCareer(page: Page) {
  const results: Record<string, unknown> = {};
  const completed: string[] = [];
  for (const c of CASE_POOL) {
    completed.push(c.id);
    results[c.id] = {
      score: 88,
      caught: 1,
      totalFindings: 1,
      wronglyAccused: 0,
      confidence: {
        hunch: { heldUp: 0, total: 0 },
        likely: { heldUp: 1, total: 1 },
        certain: { heldUp: 0, total: 0 },
      },
      verdict: 'approve',
      aftermathTold: true,
      aftermathRead: false,
    };
  }
  return page.addInitScript(
    ({ resultsJson, completedJson, resultsKey, completedKey }) => {
      localStorage.setItem(resultsKey, resultsJson);
      localStorage.setItem(completedKey, completedJson);
    },
    {
      resultsJson: JSON.stringify(results),
      completedJson: JSON.stringify(completed),
      resultsKey: CASE_RESULTS_STORAGE_KEY,
      completedKey: COMPLETED_CASES_STORAGE_KEY,
    }
  );
}

test('larger text keeps Start work in view and the Report and tea targets separate', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`/#case=${FULL_CASE.id}`);
  const start = page.getByRole('button', { name: 'Start work' });
  await expect(start).toBeInViewport({ ratio: 1 });
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByLabel('Larger text').check();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Settings' })).toBeFocused();
  await expect(start).toBeInViewport({ ratio: 1 });
  await start.press('Enter');
  const report = page.locator('.nav-tab', { hasText: 'Report' });
  const tea = page.getByRole('button', { name: 'Pick up your mug' });
  for (const width of [1280, 1160, 401]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(tea).toBeInViewport({ ratio: 1 });
    const tab = (await report.boundingBox())!;
    expect((await tea.boundingBox())!.x).toBeGreaterThanOrEqual(tab.x + tab.width + 4);
  }

  await page.setViewportSize({ width: 1200, height: 800 });
  const more = page.getByRole('button', { name: 'More', exact: true });
  const settings = page.getByRole('button', { name: 'Settings' });
  await more.press('Enter');
  for (const opener of [settings, more]) {
    await settings.press('Enter');
    await page.getByLabel('Larger text').press('Space');
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
  }
});

test('stacked documents keep the reading position and return focus to the comparison control', async ({ page }) => {
  await seedMatureCareer(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await openCase(page, FULL_CASE.id);
  const tiles = page.locator('[data-doc-id]');
  await tiles.first().press('Enter');
  await page.getByRole('button', { name: /^Next unread file:/ }).press('Enter');
  const select = page.getByLabel('Open another file beside this one');
  const line = page.locator('.white-sheet [data-pin-id]').nth(3);
  await line.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await select.selectOption({ index: 1 });
  const first = (await page.locator('.white-sheet').first().boundingBox())!;
  const putBack = page.getByRole('button', { name: 'Put back' });
  const secondBar = page.locator('.sheet-beside .white-sheet__toolbar');
  expect((await secondBar.boundingBox())!.y).toBeGreaterThan(first.y + first.height);
  await expect(line).toBeInViewport();
  await putBack.press('Enter');
  await expect(select).toBeFocused();
  await expect(line).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(tiles.nth(1)).toBeFocused();
  await expect(tiles.nth(1)).toBeInViewport();
});

test('narrow and zoomed layouts stay free of horizontal overflow, keep sticky actions visible, and preserve contrast', async ({
  page,
}) => {
  await seedMatureCareer(page);
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');

  // Turn on Larger text and check SettingsDialog checkboxes, volume slider, and sticky Close button.
  await page.getByRole('button', { name: 'Settings' }).click();
  const settingsDialog = page.getByRole('dialog', { name: 'Settings' });
  await expect(settingsDialog).toBeVisible();
  const checkboxBox = (await settingsDialog.locator('input[type="checkbox"]').first().boundingBox())!;
  expect(checkboxBox.width).toBeGreaterThanOrEqual(44);
  expect(checkboxBox.height).toBeGreaterThanOrEqual(44);
  await settingsDialog.getByLabel('Larger text').check();
  expect(
    await settingsDialog.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
  ).toBe(true);
  await settingsDialog.getByRole('button', { name: 'Close' }).click();

  // Track record figures and ClientRegister inbox height & targets.
  expect(
    await page.locator('.pass').evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
  ).toBe(true);
  const inboxBox = (await page.locator('.inbox-list').boundingBox())!;
  expect(inboxBox.height).toBeGreaterThan(300);
  const filterBox = (await page.getByLabel('Filter risk register').boundingBox())!;
  expect(filterBox.height).toBeGreaterThanOrEqual(40);
  const skipBox = (await page.getByRole('link', { name: 'Skip to cases' }).boundingBox())!;
  expect(skipBox.height).toBeGreaterThanOrEqual(44);

  // EmailDialog opens with subject heading focused at top and sticky Back to work in view.
  await page.locator('.inbox-list button').first().click();
  const emailDialog = page.getByRole('dialog');
  await expect(emailDialog.locator('#aftermath-subject')).toBeFocused();
  await expect(emailDialog.getByRole('button', { name: 'Back to work' })).toBeInViewport();
  await emailDialog.getByRole('button', { name: 'Back to work' }).click();

  // IntakeTray fits at 320x568 with largeText.
  await page.getByRole('button', { name: 'Start a shift' }).click();
  await expect(page.getByRole('heading', { name: 'The intake tray' })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
  ).toBe(true);
  const passBox = (await page.getByRole('button', { name: 'Pass this file' }).boundingBox())!;
  expect(passBox.x + passBox.width).toBeLessThanOrEqual(321);

  // Short landscape SettingsDialog keeps Close sticky inside viewport.
  await page.setViewportSize({ width: 568, height: 320 });
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('dialog', { name: 'Settings' }).getByRole('button', { name: 'Close' })).toBeInViewport();
  await page.getByRole('dialog', { name: 'Settings' }).getByRole('button', { name: 'Close' }).click();

  // DocumentSheet overflow across brief, diagram, register, compare, and 200% zoom (640x360).
  await page.setViewportSize({ width: 320, height: 568 });
  await openCase(page, FULL_CASE.id);
  const diagramId = FULL_CASE.documents.find((d) => d.kind === 'diagram')!.id;
  for (const docId of [...new Set(['doc-01', 'doc-02', diagramId, 'doc-07'])]) {
    const tile = page.locator(`[data-doc-id="${docId}"]`);
    if (!(await tile.isVisible())) continue;
    await tile.click();
    const sheet = page.locator('.white-sheet').first();
    await expect(sheet).toBeVisible();
    expect(await sheet.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    if (docId === diagramId) {
      expect(await page.locator('.plan').evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
    }
    await page.keyboard.press('Escape');
  }

  // Compare mode select height and stacked pane readability.
  await page.locator('[data-doc-id="doc-01"]').click();
  const besideSelect = page.getByLabel('Open another file beside this one');
  const selectBox = (await besideSelect.boundingBox())!;
  expect(selectBox.height).toBeGreaterThanOrEqual(40);
  await besideSelect.selectOption({ index: 1 });
  const primaryBox = (await page.locator('.white-sheet').first().boundingBox())!;
  expect(primaryBox.height).toBeGreaterThanOrEqual(210);
  expect(
    await page.locator('.white-sheet').first().evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
  ).toBe(true);
  await page.keyboard.press('Escape');

  // 200% zoom equivalent (640x360): zero horizontal overflow on DocumentSheet.
  await page.setViewportSize({ width: 640, height: 360 });
  await page.locator('[data-doc-id="doc-01"]').click();
  expect(
    await page.locator('.white-sheet').first().evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
  ).toBe(true);
  await page.keyboard.press('Escape');

  // Replay version stamp contrast on dark canvas (>= 4.5:1), when replay editions are registered.
  if (REPLAY_CASE) {
    await page.setViewportSize({ width: 1280, height: 720 });
    await leaveCase(page);
    await page.getByRole('button', { name: new RegExp(`Try a fresh version.*${REPLAY_CASE.title}`) }).click();
    await page.keyboard.press('Escape');
    await startWork(page);
    const stamp = page.locator('.replay-banner .ink');
    await expect(stamp).toBeVisible();
    const stampContrast = await stamp.evaluate((el) => {
      const lum = (colour: string) => {
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.fillStyle = colour;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].map((v) =>
          v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4
        );
        return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05;
      };
      const fg = lum(getComputedStyle(el).color);
      const bg = lum(getComputedStyle(document.documentElement).backgroundColor);
      return Math.max(fg, bg) / Math.min(fg, bg);
    });
    expect(stampContrast).toBeGreaterThanOrEqual(4.5);
  }
});

test('header menu, desk search, storage banner, and email dismissal keep controls reachable and focus in view', async ({
  page,
}) => {
  await seedMatureCareer(page);
  await page.setViewportSize({ width: 390, height: 422 });
  await openCase(page, FULL_CASE.id);

  // Header More menu closes on Escape (even after pointer click) and on outside click.
  await page.getByRole('button', { name: 'More', exact: true }).click();
  await expect(page.locator('#header-menu')).toHaveClass(/header-menu--open/);
  await page.keyboard.press('Escape');
  await expect(page.locator('#header-menu')).not.toHaveClass(/header-menu--open/);
  await page.getByRole('button', { name: 'More', exact: true }).click();
  await expect(page.locator('#header-menu')).toHaveClass(/header-menu--open/);
  await page.locator('main').click({ position: { x: 20, y: 120 } });
  await expect(page.locator('#header-menu')).not.toHaveClass(/header-menu--open/);

  // DeskTools search stays clear of the sticky header on focus.
  const search = page.locator('#file-search');
  await search.focus();
  await page.waitForTimeout(60);
  const searchClear = await page.evaluate(() => {
    const header = document.querySelector('.app-header')!.getBoundingClientRect();
    const input = document.querySelector('#file-search')!.getBoundingClientRect();
    return input.top >= header.bottom - 1;
  });
  expect(searchClear).toBe(true);

  // Storage failure warning remains visible when scrolled down.
  await page.evaluate(() => {
    window.scrollTo(0, 900);
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function () {
      throw new DOMException('full', 'QuotaExceededError');
    };
    (window as unknown as { __restoreStorage: () => void }).__restoreStorage = () => {
      Storage.prototype.setItem = orig;
    };
  });
  await page.locator('[data-doc-id="doc-01"]').click();
  await page.keyboard.press('Escape');
  const warning = page.locator('.save-warning');
  await expect(warning).toBeVisible();
  const warningBox = (await warning.boundingBox())!;
  expect(warningBox.y).toBeGreaterThanOrEqual(0);
  expect(warningBox.y).toBeLessThan(120);
  await page.evaluate(() => (window as unknown as { __restoreStorage: () => void }).__restoreStorage());

  // Trigger an EmailBar on a short phone viewport (320x284): compact height and in-viewport focus after Later.
  await page.setViewportSize({ width: 320, height: 284 });
  await page.getByRole('button', { name: 'Request file' }).first().click();
  const emailBar = page.locator('.aftermath-bar');
  if (await emailBar.isVisible()) {
    const barBox = (await emailBar.boundingBox())!;
    expect(barBox.height).toBeLessThan(120);
    await page.evaluate(() => window.scrollTo(0, 1000));
    await emailBar.getByRole('button', { name: 'Later' }).click();
    await page.waitForTimeout(60);
    const activeInView = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return false;
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    });
    expect(activeInView).toBe(true);
  }
});

test('board groups, interview jumps, finding edits, inline glossary, and pointer dialog focus return all hold up', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await openCase(page, FULL_CASE.id);

  // Pointer-opened DocumentSheet + Next unread returns focus to the newly read tile.
  await page.locator('[data-doc-id="doc-01"]').click();
  // Keyboard focus on a pinnable line containing a glossary term opens GlossaryTip.
  const glossedLine = page.locator('.white-sheet [data-pin-id]:has(.glossary-term)').first();
  if ((await glossedLine.count()) > 0) {
    await page.keyboard.press('Tab');
    await glossedLine.focus();
    await expect(page.getByRole('tooltip')).toBeVisible();
  }
  await page.locator('.white-sheet [data-pin-id]').first().click();
  const nextBtn = page.getByRole('button', { name: /^Next unread file:/ });
  const nextCode = (await nextBtn.textContent())!.replace('Next unread file: ', '').trim();
  await nextBtn.click();
  await page.locator('.white-sheet [data-pin-id]').first().click();
  await page.locator('.white-sheet__toolbar').getByRole('button', { name: /^Close/ }).click();
  await expect(page.locator('[data-doc-id]', { hasText: nextCode })).toBeFocused();

  // Nested SettingsDialog -> Clear data -> Keep it returns focus to Clear data even after pointer click.
  await openMenu(page);
  await page.getByRole('button', { name: 'Settings' }).click();
  const clearBtn = page.getByRole('dialog', { name: 'Settings' }).getByRole('button', { name: 'Clear data' });
  await clearBtn.click();
  await page.getByRole('dialog', { name: 'Clear all your data?' }).getByRole('button', { name: 'Keep it' }).click();
  await expect(clearBtn).toBeFocused();
  await page.getByRole('dialog', { name: 'Settings' }).getByRole('button', { name: 'Close' }).click();

  // Book an interview, ask a question, pin a statement, verify SourceJump tray exists.
  await openTab(page, 'Interviews');
  await bookMeeting(page);
  await expect(page.getByLabel('Jump to a source')).toBeVisible();
  await page.locator('.ask__question').first().click();
  const interviewPin = page.locator('.record [data-pin-id]').first();
  await interviewPin.click();

  // Board: keyboard move canvas group, delete group keeps focus off body, list view shows groups, interview Source jump works.
  await openTab(page, 'Board');
  const showBoard = page.getByRole('button', { name: 'Show as a board' });
  if (await showBoard.isVisible()) await showBoard.click();
  await page.getByRole('button', { name: 'New group' }).click();
  const zoneHead = page.locator('.zone__head').first();
  const beforeLeft = await page.locator('.zone').first().evaluate((el) => parseFloat(getComputedStyle(el).left));
  await zoneHead.focus();
  await page.keyboard.press('ArrowRight');
  const afterLeft = await page.locator('.zone').first().evaluate((el) => parseFloat(getComputedStyle(el).left));
  expect(afterLeft).toBeGreaterThan(beforeLeft);

  await page.getByRole('button', { name: 'Show as a list' }).click();
  await expect(page.locator('.board__groups')).toBeVisible();
  await page.locator('.board__groups').getByRole('button', { name: /Delete/ }).click();
  await expect(page.getByRole('heading', { name: 'Evidence board' })).toBeFocused();

  // Jump to interview pin source from board.
  const interviewCard = page
    .locator('.board__list li')
    .filter({ has: page.locator('.strip__source', { hasText: /INT-/ }) })
    .first();
  await interviewCard.getByRole('button', { name: 'Source' }).click();
  await expect(page.locator('.record .is-jump-target')).toBeFocused();
  await expect(page.locator('.record .is-jump-target')).toBeInViewport();

  // Report: editing a filled finding stays on gap-claim; Clear the page keeps focus off body; standalone Term shows tooltip.
  await openTab(page, 'Report');
  const standaloneTerm = page.locator('.finding .glossary-term').first();
  await standaloneTerm.focus();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.locator('#gap-claim').click();
  await page.locator('.tray .strip').first().click();
  await page.locator('.tray .strip').first().click();
  await page.locator('.tray .strip').first().click();
  // Clip two pins, rate, save.
  await page.locator('.tray .strip[aria-pressed="false"]').first().click();
  await page.locator('.tray .strip[aria-pressed="false"]').first().click();
  await page.getByRole('button', { name: 'Likelihood high, impact high' }).click();
  await page.getByRole('group', { name: 'Which kind of control failed?' }).getByRole('button').first().click();
  await page.getByRole('group', { name: 'How sure are you?' }).getByRole('button').first().click();
  await page.getByRole('button', { name: 'Add to the report' }).click();

  // Edit finding -> replace Claim -> stays on gap-claim instead of jumping to gap-pins.
  await page.getByRole('button', { name: 'Change' }).click();
  await page.locator('#gap-claim').click();
  await page.locator('.tray .strip').nth(1).click();
  await expect(page.locator('#gap-claim')).toHaveAttribute('aria-expanded', 'true');

  // Cancel replaceDraft on New finding preserves the triggering strip focus.
  await page.locator('.report__tab', { hasText: 'New finding' }).click();
  const triggerStrip = page.locator('.tray .strip').first();
  await triggerStrip.click();
  await page.getByRole('dialog', { name: 'Replace your unfinished finding?' }).getByRole('button', { name: 'Keep it' }).click();
  await expect(triggerStrip).toBeFocused();
});

test.describe('touch ergonomics', () => {
  test.use({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });

  test('landscape touch defaults board to list, touch glossary tap avoids pinning, souvenir shelf allows vertical scroll, and 320px debrief keeps h1 in view', async ({
    page,
  }) => {
    await seedMatureCareer(page);
    await page.goto('/');
    const touchAction = await page.locator('.souvenir').first().evaluate((el) => getComputedStyle(el).touchAction);
    expect(touchAction).toContain('pan-y');

    await openCase(page, QUICK_CASE.id);
    await page.locator('[data-doc-id]').first().tap();
    const glossedTerm = page.locator('.white-sheet [data-pin-id] .glossary-term').first();
    if ((await glossedTerm.count()) > 0) {
      const parentPin = glossedTerm.locator('xpath=ancestor::*[@data-pin-id][1]');
      await glossedTerm.tap();
      await expect(page.getByRole('tooltip')).toBeVisible();
      await expect(parentPin).toHaveAttribute('aria-pressed', 'false');
    }
    await page.locator('.white-sheet [data-pin-id]').first().tap();
    await page.locator('.white-sheet__toolbar').getByRole('button', { name: /^Close/ }).tap();

    // Landscape touch (844x390) defaults board to list mode.
    await openTab(page, 'Board');
    await expect(page.locator('.board__list')).toBeVisible();

    // Debrief at 320x568 puts h1 inside the initial viewport.
    await page.setViewportSize({ width: 320, height: 568 });
    await chooseVerdict(page);
    await fileReport(page);
    await hearCommittee(page);
    await expect(page.locator('#debrief-hero-title')).toBeInViewport();
  });
});

test('pointer-opened dialogs suppress stray focus rings while keyboard navigation keeps them', async ({
  page,
  browserName,
}) => {
  const tabKey = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  const activeOutline = () =>
    page.evaluate(() => {
      const el = document.activeElement;
      return el ? getComputedStyle(el).outlineStyle : 'none';
    });

  await page.goto('/');

  await page.getByRole('button', { name: 'About me' }).click();
  const about = page.getByRole('dialog', { name: 'About me' });
  await expect(about).toBeVisible();
  await expect(about.getByRole('heading', { name: 'About me' })).toBeFocused();
  expect(await activeOutline()).toBe('none');
  await about.getByRole('button', { name: 'Close' }).click();
  await expect(page.getByRole('button', { name: 'About me' })).toBeFocused();
  expect(await activeOutline()).toBe('none');

  await page.getByRole('button', { name: 'Settings' }).click();
  const settings = page.getByRole('dialog', { name: 'Settings' });
  await expect(settings).toBeVisible();
  expect(await activeOutline()).toBe('none');

  await settings.getByRole('button', { name: 'Clear data' }).click();
  const confirm = page.getByRole('dialog', { name: 'Clear all your data?' });
  await expect(confirm.getByRole('button', { name: 'Keep it' })).toBeFocused();
  expect(await activeOutline()).toBe('none');

  await confirm.getByRole('button', { name: 'Keep it' }).click();
  await expect(settings.getByRole('button', { name: 'Clear data' })).toBeFocused();
  expect(await activeOutline()).toBe('none');

  await page.keyboard.press(tabKey);
  expect(await activeOutline()).toBe('solid');
});
