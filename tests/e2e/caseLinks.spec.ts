import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';

const [mine, linked] = CASE_POOL;
const tile = (page: Page, id: string) => page.locator(`[data-case-id="${id}"]`);
const brief = (page: Page) => page.locator('.opening-quote');
const desk = (page: Page) => page.getByRole('heading', { name: 'Evidence on Your Desk' });
const savedPins = (page: Page) =>
  page.evaluate(
    (id) => JSON.parse(localStorage.getItem(`due-diligence:state:v1:${id}`)!).pins.length,
    mine.id
  );
const shoot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}.png` });
};
/** Pastes a link into the address bar of the open game, which does not reload it. */
const pasteLink = (page: Page, id: string) =>
  page.evaluate((hash) => void (window.location.hash = hash), `case=${id}`);

/** Starts a case and pins one line. */
async function startMine(page: Page) {
  await page.goto('/');
  await tile(page, mine.id).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.locator('[data-doc-id]').first().click();
  await page.locator('.white-sheet [data-pin-id]').first().click();
  await page.keyboard.press('Escape');
}

for (const width of [360, 1280]) {
  test.describe(`${width}px wide`, () => {
    test.use({ viewport: { width, height: 800 } });
    const fits = async (page: Page) =>
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    test('a copied link opens its case for someone else', async ({
      page,
      context,
      browserName,
    }) => {
      // WebKit has no clipboard-write permission, and needs none after a click.
      await context.grantPermissions(
        browserName === 'webkit' ? ['clipboard-read'] : ['clipboard-read', 'clipboard-write']
      );
      await page.goto('/');
      await page.getByRole('button', { name: 'SHARE A CASE' }).click();
      const menu = page.getByRole('dialog', { name: 'Share a Case' });
      const choose = (title: string) => menu.getByRole('button', { name: title }).click();
      await expect(menu.getByRole('listitem')).toHaveCount(CASE_POOL.length);
      await shoot(page, `menu-${width}`);
      await choose(linked.title);
      const note = page.getByText('Link copied.');
      await expect(note).toBeInViewport({ ratio: 1 });
      // A trial click fails when something covers the note.
      await note.click({ trial: true });
      const link = await page.evaluate(() => navigator.clipboard.readText());
      expect(link).toBe(`http://127.0.0.1:4173/#case=${linked.id}`);
      await fits(page);
      await shoot(page, `copied-${width}`);

      await page.evaluate(() => {
        navigator.clipboard.writeText = () => Promise.reject(new DOMException('', 'NotAllowedError'));
      });
      await choose(linked.title);
      const byHand = page.getByRole('textbox', { name: 'The link, to copy by hand' });
      await expect(byHand).toHaveValue(link);
      await expect(byHand).toBeFocused();
      await expect(byHand).toBeInViewport({ ratio: 1 });
      await byHand.click({ trial: true });
      expect(await byHand.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(0);
      await fits(page);
      await shoot(page, `blocked-${width}`);

      // Another case replaces the link, and selects it again.
      await choose(mine.title);
      await expect(byHand).toHaveValue(link.replace(linked.id, mine.id));
      await expect(byHand).toBeFocused();
      await menu.getByRole('button', { name: 'CLOSE' }).click();
      await expect(menu).toHaveCount(0);

      const friend = await context.newPage();
      await friend.goto(link);
      await expect(brief(friend)).toContainText(linked.briefLeadText);
      expect(friend.url()).toBe('http://127.0.0.1:4173/');
      await friend.reload();
      await expect(brief(friend)).toContainText(linked.briefLeadText);
      await shoot(friend, `opened-${width}`);
    });

    test('a link to no case leads to the case list, and says so until a case is opened', async ({ page }) => {
      const message = page.getByText('That link does not match any case.');
      await page.goto('/#case=no-such-case');
      await expect(message).toBeInViewport();
      await expect(page.locator('[data-case-id]')).toHaveCount(CASE_POOL.length);
      await fits(page);
      await shoot(page, `bad-link-${width}`);
      await tile(page, linked.id).click();
      await expect(brief(page)).toContainText(linked.briefLeadText);
      await page.getByRole('button', { name: /ALL CASES/i }).click();
      await expect(tile(page, linked.id)).toBeVisible();
      await expect(message).toHaveCount(0);

      for (const broken of ['#case', '#case=', '#case=%E0%A4%A', `#case=${linked.id}.`]) {
        await page.goto(`/${broken}`);
        await expect(message).toBeVisible();
        await page.reload();
        await expect(message).toHaveCount(0);
      }
    });

    test('a link opened during another case asks first, and keeps that case', async ({ page }) => {
      await startMine(page);
      const question = page.getByRole('dialog', { name: 'Leave this case?' });
      await page.goto('about:blank');
      await page.goto(`/#case=${linked.id}`);
      await expect(question).toContainText(linked.title);
      await expect(question).toContainText(`“${mine.title}” stays saved`);
      await fits(page);
      await shoot(page, `question-${width}`);
      await question.getByRole('button', { name: 'KEEP IT' }).click();
      await expect(desk(page)).toBeVisible();
      await page.reload();
      await expect(desk(page)).toBeVisible();
      await expect(question).toHaveCount(0);

      await pasteLink(page, linked.id);
      await question.getByRole('button', { name: 'LEAVE IT' }).click();
      await expect(brief(page)).toContainText(linked.briefLeadText);
      expect(await savedPins(page)).toBe(1);

      // The linked case has only its brief open, so there is nothing to ask about.
      await pasteLink(page, mine.id);
      await expect(desk(page)).toBeVisible();
      await expect(page.getByRole('button', { name: /BOARD/ }).first()).toContainText('1');
      await pasteLink(page, 'no-such-case');
      await expect(page.getByText('That link does not match any case.')).toBeVisible();
      await expect(tile(page, mine.id)).toContainText('IN PROGRESS');
      expect(await savedPins(page)).toBe(1);
    });
  });
}

test('a link asks before leaving a case that the browser refuses to save', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('', 'QuotaExceededError');
    };
  });
  await startMine(page);
  const question = page.getByRole('dialog', { name: 'Leave this case?' });
  for (const id of [linked.id, 'no-such-case']) {
    await pasteLink(page, id);
    await expect(question).toContainText('you would lose your work');
    await question.getByRole('button', { name: 'KEEP IT' }).click();
    // Off the page, and not only hidden, before the next link.
    await expect(page.locator('dialog')).toHaveCount(0);
    await expect(desk(page)).toBeVisible();
  }
});

test('the question from a link waits for the startup animation', async ({ page }) => {
  await startMine(page);
  await page.addInitScript(() => localStorage.removeItem('papermint:last-seen:v1'));
  await page.goto('about:blank');
  await page.goto(`/#case=${linked.id}`);
  await expect(page.locator('.startup')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Leave this case?' })).toBeVisible();
});

test('a link to a finished case shows its debrief, and a replay leaves the first score alone', async ({ page }) => {
  const results = () => page.evaluate(() => localStorage.getItem('papermint:case-results:v1'));
  const submit = async () => {
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
    await page.getByRole('button', { name: '2. VERDICT' }).click();
  };
  const seal = async (verdict: number) => {
    await page.getByRole('radio').nth(verdict).click();
    await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
    await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
    await page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/i }).click();
    await expect(page.getByTestId('debrief-screen')).toBeVisible();
  };
  await page.goto(`/#case=${linked.id}`);
  await submit();
  await seal(0);
  const first = await results();
  expect(first).toContain(linked.id);

  await page.getByRole('button', { name: /ALL CASES/i }).click();
  await pasteLink(page, linked.id);
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
  await page.getByRole('button', { name: 'PLAY AGAIN', exact: true }).click();
  await page.getByRole('button', { name: 'DELETE AND PLAY AGAIN' }).click();
  await submit();
  await seal(2);
  expect(await results()).toBe(first);
});
