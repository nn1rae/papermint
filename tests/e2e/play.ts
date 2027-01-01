import { expect, type Page } from '@playwright/test';
import { CASE_RESULTS_STORAGE_KEY } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { CSF_FUNCTION_NAMES } from '../../src/engine/frameworks';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import type { CaseDefinition, Confidence, NistCsfFunction, RiskLevel, SolutionFinding } from '../../src/engine/types';

/** The moves that most tests make. */

export async function refuseNextResultWrite(page: Page) {
  await page.evaluate((key) => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) {
        Storage.prototype.setItem = write;
        throw new DOMException('full', 'QuotaExceededError');
      }
      write.call(this, name, value);
    };
  }, CASE_RESULTS_STORAGE_KEY);
}

export const startWork = (page: Page) => page.getByRole('button', { name: 'Start work' }).click();

/** Then an animation cannot end by itself, so only a skip closes it, however slow the machine is. */
export const pauseAnimations = (page: Page) =>
  page.evaluate(() => document.getAnimations().forEach((animation) => animation.pause()));

export const openTab = (page: Page, name: 'Desk' | 'Board' | 'Interviews' | 'Report') =>
  page.locator('.nav-tab', { hasText: name }).click();

/** The case in progress. A desk without one says what is next. */
export const deskHeading = (page: Page) => page.getByRole('heading', { name: 'On your desk', exact: true });

export async function putPileBack(page: Page) {
  const hand = page.locator('.case-hand');
  if ((await hand.count()) === 0) return;
  await hand.getByRole('button', { name: 'Put it back' }).click();
  await expect(hand).toHaveCount(0);
}

/** Takes a thing from the desk on the case list, unless the player already has it. */
export async function pickUp(page: Page, thing: 'folders' | 'post' | 'pass' | 'week' | 'archive') {
  const onDesk = page.locator(`#desk-${thing}`);
  // The hand of cases is in front of the rest of the desk.
  if (thing !== 'folders') await putPileBack(page);
  if ((await onDesk.getAttribute('aria-expanded')) === 'false') await onDesk.click();
}

/** A case on the list, wherever it lies now: on the desk, in the pile, or filed under its day. */
export async function findCase(page: Page, slot: string) {
  const folder = page.locator(`[data-case-id="${slot}"]`);
  await expect(page.locator('main.home')).toBeVisible();
  for (const place of ['folders', 'week'] as const) {
    if (await folder.count()) break;
    if (await page.locator(`#desk-${place}`).count()) await pickUp(page, place);
  }
  // In the hand only the card that is up shows all of itself.
  if (await page.locator('.case-hand').locator(folder).count()) await folder.focus();
  return folder;
}

/** Every letter in one list, behind the divider that is asked for. */
export async function openLetterBook(page: Page, divider?: string) {
  await pickUp(page, 'post');
  const book = page.getByRole('button', { name: /the letter book/ });
  if ((await book.getAttribute('aria-expanded')) === 'false') await book.click();
  if (divider) await page.getByRole('group', { name: 'Dividers in the letter book' }).getByRole('button', { name: new RegExp(`^${divider}\\b`) }).click();
}

export async function readPass(page: Page) {
  await pickUp(page, 'pass');
  return page.locator('.pass').innerText();
}

/** A phone shows the board as a list from the start. */
export async function showBoardAsList(page: Page) {
  await expect(page.getByRole('heading', { name: 'Evidence board' })).toBeVisible();
  const button = page.getByRole('button', { name: 'Show as a list' });
  if (await button.isVisible()) await button.click();
}

/** On phones, Brief, Terms, Export, Settings and All cases are inside the menu. */
export async function openMenu(page: Page) {
  const menu = page.getByRole('button', { name: 'More', exact: true });
  if (await menu.isVisible()) await menu.click();
}

export async function leaveCase(page: Page) {
  await openMenu(page);
  await page.getByRole('button', { name: 'All cases' }).click();
}

export const requestFile = (page: Page) =>
  page.getByRole('button', { name: 'Request file' }).first().click();

export async function bookMeeting(page: Page, personName?: string) {
  if (personName) await page.locator('.visitor', { hasText: personName }).click();
  await page.getByRole('button', { name: /^Book a meeting/ }).click();
}

/** Puts a pinned line on the table. A pin is known by its text. */
export const showPaper = (page: Page, text: string) =>
  page.locator('.show .strip').filter({ hasText: text }).first().click();

/** Fills one gap of the finding with the strip that says exactly this. */
/** Shows every evidence strip, for a test that is not about asking for them by a word. */
export async function turnOutDrawer(page: Page) {
  const all = page.getByRole('button', { name: 'Turn out the whole drawer' });
  if (await all.isVisible()) await all.click();
}

/** The evidence comes first, because the other two drawers stay shut until then. */
export async function fillGap(page: Page, gap: 'claim' | 'evidence' | 'impact', text: string) {
  await page.locator(`#gap-${gap}`).click();
  if (gap === 'evidence') await turnOutDrawer(page);
  await page.locator('.tray .strip').filter({ has: page.getByText(text, { exact: true }) }).click();
}

/** Clips the first pins that are still free. */
export async function clipPins(page: Page, count = 2) {
  await page.locator('#gap-pins').click();
  for (let i = 0; i < count; i++) {
    await page.locator('.tray .strip[aria-pressed="false"]').first().click();
  }
}

/** Fills everything that a finding asks for below its sentence and its pins. */
export async function rateFinding(
  page: Page,
  likelihood: RiskLevel = 'high',
  impact: RiskLevel = 'high',
  control: NistCsfFunction = 'PR',
  confidence: Confidence = 'likely'
) {
  await page.getByRole('button', { name: `Likelihood ${likelihood}, impact ${impact}` }).click();
  await page
    .getByRole('group', { name: 'Which kind of control failed?' })
    .getByRole('button', { name: CSF_FUNCTION_NAMES[control] })
    .click();
  await sayHowSure(page, confidence);
}

/** All that a finding in brief asks for below its sentence and its pins. */
export const sayHowSure = (page: Page, confidence: Confidence = 'likely') =>
  page.getByRole('group', { name: 'How sure are you?' }).getByRole('button', { name: confidence }).click();

export const saveFinding = (page: Page) =>
  page.getByRole('button', { name: 'Add to the report' }).click();

/** Turns to the last page of the report and picks a verdict: 0 approve, 1 with conditions, 2 reject. */
export async function chooseVerdict(page: Page, index = 0) {
  await openTab(page, 'Report');
  await page.locator('.report__tab--verdict').click();
  await page.getByRole('radio').nth(index).click();
}

/** Rests the verdict on a pin. The text finds it in the tray. */
export async function clipLine(page: Page, text: string) {
  const gap = page.getByRole('group', { name: 'The line that decides it' });
  await gap.getByRole('button', { name: /^Clip (one|another) line/ }).click();
  await gap.locator('.tray .strip').filter({ hasText: text }).first().click();
}

/** A line of the opening papers that carries the recommended verdict, where the case asks for one. */
export function freeDecidingLine(caseDef: CaseDefinition): { sourceId: string; pinId: string; text: string } | undefined {
  const { recommended, lines } = decodeCaseSolution(caseDef.encodedSolution).verdict;
  const registry = buildPinRegistry(caseDef);
  return lines?.[recommended]
    ?.flatMap((line) => line.pinIds.map((id) => registry.get(id)!))
    .find((pin) => caseDef.initialDocumentIds.includes(pin.sourceId));
}

export async function fileReport(page: Page) {
  await page.getByRole('button', { name: 'File the report' }).click();
  await page.getByRole('button', { name: 'Yes, file it' }).click();
}

export const hearCommittee = (page: Page) =>
  page.getByRole('button', { name: 'Hear what the committee says' }).click();

/** A skip stops once if the committee has a question, and the second one leaves it unanswered. */
export async function skipToScore(page: Page) {
  const skip = page.getByRole('button', { name: 'Skip to the score' });
  for (let i = 0; i < 2 && (await skip.isVisible()); i++) await skip.click();
}

/** Goes from the filed report to the debrief, and gives its score. */
export async function readScore(page: Page): Promise<number> {
  await expect(page.getByRole('heading', { name: 'Report filed' })).toBeVisible();
  await hearCommittee(page);
  const skip = page.getByRole('button', { name: 'Skip to the score' });
  const handOver = page.getByRole('button', { name: 'Give her the report' });
  await expect(skip.or(page.getByTestId('debrief-screen')).or(handOver)).toBeVisible();
  // Only the last case stops here first.
  if (await handOver.isVisible()) {
    await handOver.click();
    await expect(skip.or(page.getByTestId('debrief-screen'))).toBeVisible();
  }
  await skipToScore(page);
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
  const text = (await page.getByTestId('debrief-score').textContent()) ?? '';
  const match = /Score: (\d+) \/ 100/.exec(text);
  if (!match) throw new Error(`Unexpected score format: ${text}`);
  return Number(match[1]);
}

/** One line from each source or fact that a report needs, from the opening papers where they are enough. */
export function linesToPin(caseDef: CaseDefinition, sf: SolutionFinding): { sourceId: string; rawPinId: string }[] {
  const registry = buildPinRegistry(caseDef);
  const isFree = (id: string) => caseDef.initialDocumentIds.includes(registry.get(id)!.sourceId);
  /** Where some lines only point at the fact, the way that states it and takes the fewest meetings. */
  const statedBy = ({ routes, outright }: NonNullable<SolutionFinding['proof']>[number]): string[] | undefined => {
    if (!outright) return undefined;
    const states = outright.routes.flat(2);
    const isSaid = (id: string) => Boolean(registry.get(id)!.isInterview);
    const meetings = (ids: string[]) => ids.filter(isSaid).length;
    return routes
      .map((route) => route.map((line) => line.find((id) => states.includes(id) && !isSaid(id)) ?? line.find(isFree) ?? line[0]))
      .filter((ids) => outright.routes.some((route) => route.every((line) => line.some((id) => ids.includes(id)))))
      .sort((a, b) => meetings(a) - meetings(b))[0];
  };
  const ids = sf.proof
    ? sf.proof.filter((part) => !part.optional).flatMap((part) =>
        statedBy(part) ??
        (part.routes.find((route) => route.every((line) => line.some(isFree))) ?? part.routes[0]).map(
          (line) => line.find(isFree) ?? line[0]
        )
      )
    : // One line is enough from a source without pairs.
      sf.evidenceGroups.filter((g) => !g.pairs).slice(0, 2).map((g) => g.pinIds[0]);
  // A second click would take the pin off again.
  return [...new Set(ids)].map((rawPinId) => ({ sourceId: registry.get(rawPinId)!.sourceId, rawPinId }));
}
