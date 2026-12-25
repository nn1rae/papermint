import { expect, test, type Locator, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { createBackup } from '../../src/engine/backup';
import { decodeCaseSolution } from '../../src/engine/codec';
import { FRIENDS } from '../../src/engine/friends';
import { INTAKE_RULES } from '../../src/engine/intake';
import { NOTHING_TO_ADD } from '../../src/engine/interview';
import { buildPinRegistry, pinLabel } from '../../src/engine/pinRegistry';
import type { CaseDefinition } from '../../src/engine/types';

interface PlannedPlaythrough {
  docRequestIds: string[];
  personIds: string[];
  questionsToAsk: { personId: string; questionId: string }[];
  reactionsToTrigger: { personId: string; triggerPinId: string }[];
  pinsToCollect: { sourceId: string; pinId: string }[];
  findingsToSubmit: {
    pinIds: [string, string];
    claimPartId: string;
    evidencePartId: string;
    impactPartId: string;
    likelihood: 'low' | 'medium' | 'high';
    impact: 'low' | 'medium' | 'high';
    csfFunction: string;
  }[];
  verdict: 'approve' | 'approve_with_conditions' | 'reject';
}

/**
 * Computes an optimal, budget-legal UI playthrough dynamically from the encoded
 * solution so test source files never hardcode spoilers, counts, or verdicts.
 */
function planCarefulPlaythrough(caseDef: CaseDefinition): PlannedPlaythrough {
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  const pinRegistry = buildPinRegistry(caseDef);
  const initialDocs = new Set(caseDef.initialDocumentIds);
  const reqByDocId = new Map(caseDef.documentRequests.map((r) => [r.documentId, r]));

  // A careful run must work without the person or file in a midweek event.
  const event = caseDef.midweek;
  const eventSourceId =
    event?.kind === 'departure'
      ? `interview:${event.personId}`
      : caseDef.documentRequests.find((r) => r.id === event?.requestId)?.documentId;

  const actionCost = new Map<string, number>();
  for (const r of caseDef.documentRequests) {
    actionCost.set(`doc:${r.documentId}`, r.slotCost);
  }
  for (const p of caseDef.people) {
    actionCost.set(`person:${p.id}`, p.slotCost);
  }

  interface PinAcquisition {
    pinId: string;
    sourceId: string;
    actions: string[];
    question?: { personId: string; questionId: string };
    reaction?: { personId: string; triggerPinId: string; triggerSourceId: string };
  }

  const resolvePin = (pinId: string, depth = 0): PinAcquisition | null => {
    if (depth > 2) return null;
    const meta = pinRegistry.get(pinId);
    if (!meta || meta.sourceId === eventSourceId) return null;
    if (!meta.isInterview) {
      if (initialDocs.has(meta.sourceId)) {
        return { pinId, sourceId: meta.sourceId, actions: [] };
      }
      const req = reqByDocId.get(meta.sourceId);
      if (req) {
        return { pinId, sourceId: meta.sourceId, actions: [`doc:${meta.sourceId}`] };
      }
      return null;
    }
    const personId = meta.sourceId.replace('interview:', '');
    const person = caseDef.people.find((p) => p.id === personId);
    if (!person) return null;
    const q = person.questions.find((item) => item.responsePinId === pinId);
    if (q) {
      return {
        pinId,
        sourceId: meta.sourceId,
        actions: [`person:${personId}`],
        question: { personId, questionId: q.id },
      };
    }
    const r = person.pinReactions.find((item) => item.reactionPinId === pinId);
    if (!r) return null;
    for (const trigId of r.triggerPinIds) {
      const trigAcq = resolvePin(trigId, depth + 1);
      if (trigAcq && !trigAcq.sourceId.startsWith('interview:')) {
        return {
          pinId,
          sourceId: meta.sourceId,
          actions: Array.from(new Set([`person:${personId}`, ...trigAcq.actions])),
          reaction: {
            personId,
            triggerPinId: trigId,
            triggerSourceId: trigAcq.sourceId,
          },
        };
      }
    }
    return null;
  };

  const perFindingPairs: [PinAcquisition, PinAcquisition][][] = solution.findings.map((sf) => {
    const groupBest: PinAcquisition[] = [];
    for (const grp of sf.evidenceGroups) {
      for (const pid of grp.pinIds) {
        const acq = resolvePin(pid);
        if (acq) {
          groupBest.push(acq);
          break;
        }
      }
    }
    const pairs: [PinAcquisition, PinAcquisition][] = [];
    for (let i = 0; i < groupBest.length; i++) {
      for (let j = i + 1; j < groupBest.length; j++) {
        if (groupBest[i].sourceId !== groupBest[j].sourceId) {
          pairs.push([groupBest[i], groupBest[j]]);
        }
      }
    }
    return pairs;
  });

  let bestCost = Number.POSITIVE_INFINITY;
  let bestChoice: [PinAcquisition, PinAcquisition][] = [];

  const costOf = (acts: Set<string>) => {
    let total = 0;
    for (const a of acts) total += actionCost.get(a) ?? 0;
    return total;
  };

  const search = (
    idx: number,
    chosenActions: Set<string>,
    chosenPairs: [PinAcquisition, PinAcquisition][]
  ) => {
    const c = costOf(chosenActions);
    if (c >= bestCost) return;
    if (idx === perFindingPairs.length) {
      bestCost = c;
      bestChoice = [...chosenPairs];
      return;
    }
    for (const pair of perFindingPairs[idx]) {
      const nextActs = new Set(chosenActions);
      for (const a of pair[0].actions) nextActs.add(a);
      for (const a of pair[1].actions) nextActs.add(a);
      chosenPairs.push(pair);
      search(idx + 1, nextActs, chosenPairs);
      chosenPairs.pop();
    }
  };

  search(0, new Set(), []);

  const allActions = new Set<string>();
  const docRequestIds: string[] = [];
  const personIds: string[] = [];
  const questionsMap = new Map<string, { personId: string; questionId: string }>();
  const reactionsMap = new Map<string, { personId: string; triggerPinId: string }>();
  const pinsMap = new Map<string, { sourceId: string; pinId: string }>();

  for (const [a, b] of bestChoice) {
    for (const acq of [a, b]) {
      for (const act of acq.actions) allActions.add(act);
      if (acq.reaction) {
        const { personId } = acq.reaction;
        const early = caseDef.people
          .find((p) => p.id === personId)!
          .pinReactions.find((r) => r.reactionPinId === acq.pinId)?.early;
        if (early) {
          questionsMap.set(`${personId}:${early.questionId}`, {
            personId,
            questionId: early.questionId,
          });
        }
        pinsMap.set(acq.reaction.triggerPinId, {
          sourceId: acq.reaction.triggerSourceId,
          pinId: acq.reaction.triggerPinId,
        });
        reactionsMap.set(`${acq.reaction.personId}:${acq.reaction.triggerPinId}`, {
          personId: acq.reaction.personId,
          triggerPinId: acq.reaction.triggerPinId,
        });
      }
      if (acq.question) {
        questionsMap.set(`${acq.question.personId}:${acq.question.questionId}`, acq.question);
      }
      pinsMap.set(acq.pinId, { sourceId: acq.sourceId, pinId: acq.pinId });
    }
  }

  for (const act of allActions) {
    if (act.startsWith('doc:')) {
      const docId = act.slice(4);
      const req = reqByDocId.get(docId);
      if (req) docRequestIds.push(req.id);
    } else if (act.startsWith('person:')) {
      personIds.push(act.slice(7));
    }
  }

  const findingsToSubmit = solution.findings.map((sf, idx) => ({
    pinIds: [bestChoice[idx][0].pinId, bestChoice[idx][1].pinId] as [string, string],
    claimPartId: sf.claimPartId,
    evidencePartId: sf.evidencePartId,
    impactPartId: sf.impactPartId,
    likelihood: sf.likelihood,
    impact: sf.impact,
    csfFunction: sf.csfFunction,
  }));

  return {
    docRequestIds,
    personIds,
    questionsToAsk: Array.from(questionsMap.values()),
    reactionsToTrigger: Array.from(reactionsMap.values()),
    pinsToCollect: Array.from(pinsMap.values()),
    findingsToSubmit,
    verdict: solution.verdict.recommended,
  };
}

/** Opens the second half of the report and picks a verdict: 0 approve, 1 with conditions, 2 reject. */
async function chooseVerdict(page: Page, index = 0) {
  await page.getByRole('button', { name: '2. VERDICT' }).click();
  await page.getByRole('radio').nth(index).click();
}

/** Fills everything the builder asks for besides the pins, claim and evidence. */
async function rateFinding(page: Page) {
  await page.locator('#impact-part-select').selectOption({ index: 1 });
  for (const kicker of ['3A. LIKELIHOOD', '3B. IMPACT']) {
    await page
      .locator('span.mono-kicker', { hasText: kicker })
      .locator('..')
      .getByRole('button', { name: 'HIGH' })
      .click();
  }
  await page.locator('#csf-function-select').selectOption('PR');
  await page.getByRole('button', { name: /^LIKELY/ }).click();
}

/** On phones these buttons are inside the menu. */
async function openMenu(page: Page) {
  const menu = page.getByRole('button', { name: 'MORE', exact: true });
  if (await menu.isVisible()) await menu.click();
}

async function pinCaseInStorage(page: Page, caseId: string): Promise<void> {
  await page.addInitScript((id) => {
    window.localStorage.setItem('papermint:active-case-id:v1', id);
  }, caseId);
}

async function readDebriefNormalizedScore(page: Page): Promise<number> {
  await expect(page.getByRole('heading', { name: 'REPORT FILED' })).toBeVisible();
  await page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/i }).click();
  const skip = page.getByRole('button', { name: 'SKIP TO THE SCORE' });
  await expect(skip.or(page.getByTestId('debrief-screen'))).toBeVisible();
  if (await skip.isVisible()) await skip.click();
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
  const text = (await page.getByTestId('debrief-score').textContent()) ?? '';
  const match = text.match(/SCORE:\s*(\d+)\s*\/\s*100/);
  if (!match) throw new Error(`Unexpected score badge format: ${text}`);
  return Number(match[1]);
}

test('phone layout: no view scrolls sideways and every tab is on screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, CASE_POOL[0].id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  const tabs = page.locator('.nav-tab');
  for (let i = 0; i < (await tabs.count()); i++) {
    await tabs.nth(i).click();
    await expect(tabs.nth(i)).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  }
});

for (const width of [360, 800, 1280]) {
  test(`${width}px wide: opening a meeting room jumps to it, clear of the header`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await pinCaseInStorage(page, CASE_POOL[0].id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
    const cards = page.locator('section[aria-labelledby="people-roster-heading"] .color-tile');
    // Distance from the header (or screen top) to the room; 0 too when the page cannot scroll any further.
    const gap = () =>
      page.evaluate(() => {
        const room = document.querySelector('section[aria-labelledby="active-interview-heading"]')!;
        const header = document.querySelector('.app-header')!.getBoundingClientRect().bottom;
        const distance = room.getBoundingClientRect().top - Math.max(0, header);
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        return window.scrollY > 0 && atEnd && distance > 0 ? 0 : Math.abs(distance);
      });
    const expectRoom = async () => {
      await expect.poll(gap).toBeLessThan(5);
      await expect(page.locator('#active-interview-heading')).toBeInViewport({ ratio: 1 });
    };

    await cards.first().getByRole('button', { name: /BOOK INTERVIEW/i }).click();
    await expectRoom();
    await page.evaluate(() => window.scrollTo(0, 0));
    await cards.first().getByRole('button', { name: /ACTIVE ROOM/i }).click();
    await expectRoom();
    await page.evaluate(() => window.scrollTo(0, 0));
    await cards.first().getByRole('heading').click();
    await expectRoom();
  });
}

for (const width of [360, 1280]) {
  test(`${width}px wide: every case can be chosen, left and resumed`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.locator('[data-case-id]')).toHaveCount(CASE_POOL.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    for (const caseDef of CASE_POOL) {
      await page.locator(`[data-case-id="${caseDef.id}"]`).click();
      await expect(page.locator('.case-opening')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('.case-opening')).toHaveCount(0, { timeout: 500 });
      await expect(page.locator('.opening-quote')).toContainText(caseDef.briefLeadText);
      await page.getByRole('button', { name: /ALL CASES/i }).click();
    }

    const tile = page.locator(`[data-case-id="${CASE_POOL[1].id}"]`);
    await expect(tile).toContainText('NEW');
    await tile.click();
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await page.locator('[data-doc-id]').first().click();
    await page.getByRole('button', { name: /^CLOSE/i }).click();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Evidence on Your Desk' })).toBeVisible();
    await openMenu(page);
    await page.getByRole('button', { name: 'BRIEF', exact: true }).click();
    await page.getByRole('button', { name: /ALL CASES/i }).click();
    await expect(tile).toContainText('IN PROGRESS');
    await page.reload();
    await expect(tile).toContainText('IN PROGRESS');
  });
}

test('the edge of a folder beside the next tab opens that folder, not the next one', async ({ page }) => {
  await page.goto('/');
  const next = page.locator(`[data-case-id="${CASE_POOL[1].id}"]`);
  await next.scrollIntoViewIfNeeded();
  const box = (await next.boundingBox())!;
  await page.mouse.click(box.x + 10, box.y + 6);
  await expect(page.locator('.opening-quote')).toContainText(CASE_POOL[0].briefLeadText);
});

test('phone tables fit the screen, and the brief opens over the desk', async ({ page }) => {
  const caseDef = CASE_POOL.find(
    (c) => c.isShort && c.documents.some((d) => d.kind === 'questionnaire')
  )!;
  await page.setViewportSize({ width: 390, height: 844 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await expect(page.getByText('YOUR FIRST CASE, IN THREE STEPS')).toBeVisible();
  for (const docId of caseDef.initialDocumentIds) {
    await page.locator(`[data-doc-id="${docId}"]`).click();
    const hidden = await page
      .locator('.saq-table-wrap, .log-table-wrap, .register')
      .evaluateAll((tables) => tables.filter((t) => t.scrollWidth > t.clientWidth + 1).length);
    expect(hidden).toBe(0);
    // No leaf drifts over the text of an open file.
    expect(await page.locator('.ambient-mint-leaf').count()).toBeGreaterThan(0);
    await expect(page.locator('.ambient-mint-leaf').filter({ visible: true })).toHaveCount(0);
    await page.keyboard.press('Escape');
  }
  await page.evaluate(() => window.scrollTo(0, 600));
  const header = await page.locator('.app-header').boundingBox();
  expect(header).toMatchObject({ y: 0 });
  expect(header!.height).toBeLessThan(60);
  await openMenu(page);
  await page.getByRole('button', { name: 'BRIEF', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText(caseDef.briefLeadText);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Evidence on Your Desk' })).toBeVisible();
});

test('on a phone, the header is one row and MORE works from the keyboard', async ({
  page,
  browserName,
}) => {
  // Safari only stops at buttons with Option held down, unless the player changes a setting.
  const tabKey = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.setViewportSize({ width: 390, height: 844 });
  await pinCaseInStorage(page, CASE_POOL[0].id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  const header = page.locator('.app-header');
  expect((await header.boundingBox())!.height).toBeLessThan(60);
  await expect(page.locator('.nav-tab').filter({ visible: true })).toHaveCount(4);
  await expect(page.locator('.slot-meter')).toBeInViewport({ ratio: 1 });

  const more = page.getByRole('button', { name: 'MORE', exact: true });
  const settings = header.getByRole('button', { name: 'SETTINGS' });
  const items = ['SETTINGS', 'EXPORT', 'TERMS', 'BRIEF'];
  await expect(settings).toBeHidden();
  await more.focus();
  await page.keyboard.press('Enter');
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  for (const name of items) {
    await page.keyboard.press(tabKey);
    await expect(header.getByRole('button', { name, exact: true })).toBeFocused();
  }
  await page.keyboard.press('Escape');
  await expect(settings).toBeHidden();
  await expect(more).toBeFocused();

  await page.keyboard.press('Enter');
  await page.keyboard.press(tabKey);
  await page.keyboard.press('Enter');
  await expect(page.locator('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).toHaveCount(0);
  await expect(more).toBeFocused();

  await page.setViewportSize({ width: 1366, height: 800 });
  await expect(more).toBeHidden();
  for (const name of items) {
    await expect(header.getByRole('button', { name, exact: true })).toBeVisible();
  }
});

for (const width of [390, 767]) {
  test(`${width}px wide: every field of a log row shows without sideways scrolling`, async ({ page }) => {
    const isLog = (c: CaseDefinition, id: string) =>
      c.documents.some((d) => d.id === id && d.kind === 'log');
    const caseDef = CASE_POOL.find((c) => c.initialDocumentIds.some((id) => isLog(c, id)))!;
    await page.setViewportSize({ width, height: 844 });
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    const logId = caseDef.initialDocumentIds.find((id) => isLog(caseDef, id))!;
    await page.locator(`[data-doc-id="${logId}"]`).click();
    await expect(page.locator('.white-sheet__toolbar').getByText('TAP', { exact: true })).toBeVisible();
    await expect(page.getByText('[ESC]')).toBeHidden();
    const table = page.locator('.log-table-wrap');
    expect(await table.evaluate((t) => t.scrollWidth - t.clientWidth)).toBeLessThanOrEqual(1);
    const fields = table.locator('[data-pin-id]').first().locator('[data-label], .log-row__detail');
    await expect(fields).toHaveCount(6);
    const boxes = await Promise.all((await fields.all()).map((f) => f.boundingBox()));
    boxes.forEach((box, i) => {
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      if (i > 0) expect(box!.y).toBeGreaterThan(boxes[i - 1]!.y);
    });
  });
}

test('on a phone, a requested file and every interview reply scroll into view', async ({ page }) => {
  const caseDef = CASE_POOL.find((c) => c.isShort && c.documentRequests.length > 1)!;
  const [person] = caseDef.people;
  await page.setViewportSize({ width: 390, height: 844 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.getByRole('button', { name: /REQUEST FILE/i }).last().click();
  await expect(
    page.locator(`[data-doc-id="${caseDef.documentRequests.at(-1)!.documentId}"]`)
  ).toBeInViewport({ ratio: 1 });

  await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
  await page.getByRole('button', { name: 'BOOK INTERVIEW', exact: true }).click();
  for (const question of person.questions) {
    await page.getByRole('button', { name: question.prompt }).click();
    await expect(page.locator('.interview-entry').last()).toBeInViewport({ ratio: 1 });
  }
});

for (const width of [390, 1280]) {
  test(`${width}px wide: scrolling past the end of an open file leaves the desk where it was`, async ({
    page,
    browserName,
    isMobile,
  }) => {
    test.skip(browserName === 'webkit' && isMobile, 'Playwright has no mouse wheel in mobile WebKit');
    await page.setViewportSize({ width, height: 800 });
    await pinCaseInStorage(page, CASE_POOL.find((c) => c.isShort)!.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    const file = page.locator('[data-doc-id]').nth(1);
    await file.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await file.click();
    const sheet = page.locator('.sheet-backdrop');
    await expect(sheet).toBeVisible();
    const desk = await page.evaluate(() => window.scrollY);
    expect(desk).toBeGreaterThan(0);
    await page.mouse.move(width / 2, 400);
    // Up from the top, down to the end and on past it.
    for (const distance of [-900, 5000, 900]) {
      await page.mouse.wheel(0, distance);
      await page.waitForTimeout(150);
      expect(await page.evaluate(() => window.scrollY)).toBe(desk);
    }
    expect(await sheet.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  });

  test(`${width}px wide: the PINNED badge covers no text in a table row`, async ({ page }) => {
    const caseDef = CASE_POOL[0];
    await page.setViewportSize({ width, height: 800 });
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    const rows = page.locator('.register__row[data-pin-id]');
    let checked = 0;
    let covered = 0;
    for (const id of caseDef.initialDocumentIds) {
      await page.locator(`[data-doc-id="${id}"]`).click();
      await expect(page.locator('.white-sheet')).toBeVisible();
      for (const row of await rows.all()) await row.click();
      await expect(page.locator('.register__row.is-pinned')).toHaveCount(await rows.count());
      checked += await rows.count();
      covered += await rows.evaluateAll((all) =>
        all.filter((row) => {
          const badge = row.querySelector('.pin-badge-affordance')!;
          const box = badge.getBoundingClientRect();
          const text = document.createRange();
          return [...row.children].some((cell) => {
            if (cell === badge) return false;
            text.selectNodeContents(cell);
            return [...text.getClientRects()].some(
              (r) => r.right > box.left && r.left < box.right && r.bottom > box.top + 0.5 && r.top < box.bottom
            );
          });
        }).length
      );
      await page.keyboard.press('Escape');
    }
    expect(checked).toBeGreaterThan(0);
    expect(covered).toBe(0);
  });
}

test('any key skips the filing animation', async ({ page }) => {
  await pinCaseInStorage(page, CASE_POOL[0].id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  await chooseVerdict(page);
  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
  const reveal = page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/i });
  await expect(reveal).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(reveal).toBeVisible({ timeout: 500 });
});

test('the track record keeps the first run and ignores replays', async ({ page }) => {
  const caseDef = CASE_POOL[0];
  const { recommended } = decodeCaseSolution(caseDef.encodedSolution).verdict;
  const optionIndex = { approve: 0, approve_with_conditions: 1, reject: 2 };
  const file = async (verdictIndex: number) => {
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
    await chooseVerdict(page, verdictIndex);
    await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
    await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
    return readDebriefNormalizedScore(page);
  };

  await page.goto('/');
  const tile = page.locator(`[data-case-id="${caseDef.id}"]`);
  await tile.click();
  const first = await file(optionIndex[recommended]);
  await page.getByRole('button', { name: 'PLAY AGAIN' }).click();
  await page.getByRole('button', { name: 'KEEP IT' }).click();
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
  await page.getByRole('button', { name: 'PLAY AGAIN' }).click();
  await page.getByRole('button', { name: 'DELETE AND PLAY AGAIN' }).click();
  const second = await file((optionIndex[recommended] + 1) % 3);
  expect(second).not.toBe(first);

  await page.getByRole('button', { name: /ALL CASES/i }).click();
  await expect(tile).toContainText(`FIRST RUN: ${first}`);
  await expect(page.getByText(`AVERAGE SCORE: ${first} / 100`)).toBeVisible();
  await tile.click();
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
});

for (const width of [375, 1280]) {
  test(`${width}px wide: a result is copied, or shown to copy by hand when the clipboard is blocked`, async ({
    page,
    context,
    browserName,
  }) => {
    const caseDef = CASE_POOL[0];
    await page.setViewportSize({ width, height: 800 });
    // WebKit has no clipboard-write permission, and needs none after a click.
    await context.grantPermissions(
      browserName === 'webkit' ? ['clipboard-read'] : ['clipboard-read', 'clipboard-write']
    );
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
    await chooseVerdict(page);
    await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
    await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
    const score = await readDebriefNormalizedScore(page);
    const total = decodeCaseSolution(caseDef.encodedSolution).findings.length;
    const expected = [
      `PaperMint: ${caseDef.title}`,
      `Score: ${score} / 100`,
      `Problems caught: 0 of ${total}`,
      'Wrong accusations: 0',
      'https://nn1rae.github.io/papermint/',
    ].join('\n');

    const copy = page.getByRole('button', { name: 'COPY MY RESULT' });
    const byHand = page.getByRole('textbox', { name: 'Your result, to copy by hand' });
    await copy.click();
    await expect(page.getByText('Result copied.')).toBeInViewport();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
    await expect(byHand).toHaveCount(0);

    await page.evaluate(() => {
      navigator.clipboard.writeText = () => Promise.reject(new DOMException('', 'NotAllowedError'));
    });
    await copy.click();
    await expect(page.getByText('Your browser blocked the copy.')).toBeVisible();
    await expect(page.getByText('Result copied.')).toHaveCount(0);
    await expect(byHand).toHaveValue(expected);
    await expect(byHand).toBeFocused();
    await expect(byHand).toBeInViewport({ ratio: 1 });
    expect(
      await byHand.evaluate((el: HTMLTextAreaElement) => el.value.slice(el.selectionStart, el.selectionEnd))
    ).toBe(expected);
    // Every line is on screen without scrolling inside the box.
    expect(await byHand.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(0);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/debrief-${width}.png` });
  });
}

test('unsaved findings survive, and losing work needs a yes', async ({ page }) => {
  const caseDef = CASE_POOL[0];
  const docId = caseDef.initialDocumentIds[0];
  const dialog = page.locator('dialog');
  const sheet = page.locator('.white-sheet');
  const openTab = (name: RegExp) => page.locator('.nav-tab', { hasText: name }).click();
  const attached = page.locator('form button[aria-pressed="true"]', { hasText: 'ATTACHED' });

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.locator(`[data-doc-id="${docId}"]`).click();
  const lines = sheet.locator('[data-pin-id]');
  for (const i of [0, 1, 2]) await lines.nth(i).click();
  // Nothing hangs on this pin yet, so it goes without a question.
  await lines.nth(2).click();
  await expect(dialog).toHaveCount(0);
  await expect(sheet.locator('[aria-pressed="true"]')).toHaveCount(2);
  await page.keyboard.press('Escape');

  await openTab(/FINDINGS/);
  const free = page.locator('form button[aria-pressed="false"]', { hasText: '[' });
  await free.first().click();
  await free.first().click();
  await page.locator('#claim-part-select').selectOption({ index: 2 });
  const claim = await page.locator('#claim-part-select').inputValue();
  await openTab(/DESK/);
  await openTab(/FINDINGS/);
  await page.reload();
  await openTab(/FINDINGS/);
  await expect(page.locator('#claim-part-select')).toHaveValue(claim);
  await expect(attached).toHaveCount(2);
  await page.getByRole('button', { name: '2. VERDICT' }).click();
  await expect(page.getByText('THE UNSAVED FINDING IN THE BUILDER WILL NOT BE SENT.')).toBeVisible();
  await page.getByRole('button', { name: /1\. FINDINGS/ }).click();

  await expect(page.getByRole('button', { name: 'ADD FINDING TO REPORT' })).toBeDisabled();
  await page.locator('#evidence-part-select').selectOption({ index: 1 });
  await rateFinding(page);
  await page.getByRole('button', { name: 'ADD FINDING TO REPORT' }).click();
  await expect(attached).toHaveCount(0);
  await expect(page.getByText('Finding 1 saved.')).toBeInViewport();
  await free.first().click();
  await page.getByRole('button', { name: 'EDIT', exact: true }).click();
  await expect(dialog).toContainText('Replace your unfinished finding?');
  await dialog.getByRole('button', { name: 'KEEP IT' }).click();
  await expect(attached).toHaveCount(1);
  await page.getByRole('button', { name: 'CLEAR FORM' }).click();

  await openTab(/DESK/);
  await page.locator(`[data-doc-id="${docId}"]`).click();
  await lines.first().click();
  await expect(dialog).toContainText('Finding #1 will lose this evidence.');
  await expect(dialog.getByRole('button', { name: 'KEEP IT' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(sheet).toBeVisible();
  await expect(lines.first()).toHaveAttribute('aria-pressed', 'true');
  await lines.first().click();
  await dialog.getByRole('button', { name: 'UNPIN' }).click();
  await expect(lines.first()).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('Escape');

  await openTab(/FINDINGS/);
  await expect(page.getByText('NEEDS AT LEAST 2 PINS')).toBeVisible();
  await page.getByRole('button', { name: 'REMOVE', exact: true }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await dialog.getByRole('button', { name: 'REMOVE' }).click();
  await expect(page.getByText('No findings recorded yet.')).toBeVisible();
});

test('the player is told when the browser refuses to save', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('full', 'QuotaExceededError');
    };
  });
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('Your progress is not being saved.');
});

test('a finished case comes back by email during a later one, once', async ({ page }) => {
  const first = CASE_POOL.find((c) => decodeCaseSolution(c.encodedSolution).aftermath)!;
  const { approve } = decodeCaseSolution(first.encodedSolution).aftermath!;
  const later = CASE_POOL.filter((c) => c.id !== first.id && !c.isShort).slice(-2);
  const bar = page.locator('.aftermath-bar');
  const spendSlots = async () => {
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    for (let i = 0; i < 3; i++) {
      await page.getByRole('button', { name: /REQUEST FILE/i }).first().click();
    }
  };

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await page.locator(`[data-case-id="${first.id}"]`).click();
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  await chooseVerdict(page);
  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
  await readDebriefNormalizedScore(page);
  await expect(page.getByText('What Happened After Your First Report')).toHaveCount(0);
  await page.getByRole('button', { name: /ALL CASES/i }).click();

  await page.locator(`[data-case-id="${later[0].id}"]`).click();
  await spendSlots();
  await expect(bar).toContainText(approve.subject);
  await page.reload();
  await bar.getByRole('button', { name: 'READ EMAIL' }).click();
  const email = page.getByRole('dialog');
  await expect(email).toContainText(approve.body[0]);
  await expect(page.locator('#aftermath-subject')).toBeInViewport({ ratio: 1 });
  await expect(email).toContainText('You did not raise this problem.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.keyboard.press('Escape');
  await expect(email).toHaveCount(0);
  await expect(bar).toHaveCount(0);

  await openMenu(page);
  await page.getByRole('button', { name: 'BRIEF', exact: true }).click();
  await page.getByRole('button', { name: /ALL CASES/i }).click();
  await page.locator(`[data-case-id="${later[1].id}"]`).click();
  await spendSlots();
  await expect(bar).toHaveCount(0);

  await openMenu(page);
  await page.getByRole('button', { name: 'BRIEF', exact: true }).click();
  await page.getByRole('button', { name: /ALL CASES/i }).click();
  await page.locator(`[data-case-id="${first.id}"]`).click();
  await expect(page.getByText('What Happened After Your First Report')).toBeVisible();
  await expect(page.getByText(approve.body[0])).toBeVisible();
});

/** Changes the saved game of the open case, then reloads it. */
async function patchSave(page: Page, caseId: string, patch: Record<string, unknown>) {
  await page.evaluate(
    ([id, changes]) => {
      const key = `due-diligence:state:v1:${id}`;
      const saved = JSON.parse(window.localStorage.getItem(key)!);
      window.localStorage.setItem(key, JSON.stringify({ ...saved, ...changes }));
    },
    [caseId, patch] as const
  );
  await page.reload();
}

for (const width of [360, 1280]) {
  test(`${width}px wide: someone leaves midweek, and an aftermath email waits its turn`, async ({
    page,
  }) => {
    const caseDef = CASE_POOL.find((c) => c.midweek?.kind === 'departure')!;
    const event = caseDef.midweek!;
    if (event.kind !== 'departure') throw new Error('unreachable');
    const person = caseDef.people.find((p) => p.id === event.personId)!;
    const earlier = CASE_POOL.find(
      (c) => c.id !== caseDef.id && decodeCaseSolution(c.encodedSolution).aftermath
    )!;
    const { approve } = decodeCaseSolution(earlier.encodedSolution).aftermath!;
    const bar = page.locator('.aftermath-bar');
    const card = page.locator('.color-tile', { hasText: person.name }).first();
    const requestFile = async () => {
      await page.getByRole('button', { name: /EVIDENCE DESK/i }).first().click();
      await page.getByRole('button', { name: /REQUEST FILE/i }).first().click();
    };

    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.locator(`[data-case-id="${caseDef.id}"]`).click();
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await page.evaluate(
      ([id]) =>
        window.localStorage.setItem(
          'papermint:case-results:v1',
          JSON.stringify({
            [id]: {
              score: 0,
              caught: 0,
              totalFindings: 0,
              wronglyAccused: 0,
              confidence: {
                hunch: { heldUp: 0, total: 0 },
                likely: { heldUp: 0, total: 0 },
                certain: { heldUp: 0, total: 0 },
              },
              verdict: 'approve',
            },
          })
        ),
      [earlier.id]
    );
    await patchSave(page, caseDef.id, { slotsSpent: 5 });

    await expect(bar).toHaveCount(0);
    await requestFile();
    await expect(bar).toHaveCount(1);
    await expect(bar).toContainText(event.email.subject);
    await page.reload();
    // Put off, it can still be read from the log.
    await bar.getByRole('button', { name: 'LATER' }).click();
    await expect(bar).toHaveCount(0);
    await page.locator('.storystream-item').getByRole('button', { name: 'Read email' }).click();
    await expect(page.getByRole('dialog')).toContainText(event.email.body[0]);
    await expect(page.locator('#midweek-subject')).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.keyboard.press('Escape');
    await expect(bar).toHaveCount(0);

    await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
    await expect(card).toContainText('Can be booked until the end of Wednesday.');
    await expect(card.getByRole('button', { name: /BOOK INTERVIEW/i })).toBeEnabled();

    await requestFile();
    await expect(bar).toContainText(approve.subject);
    await bar.getByRole('button', { name: 'LATER' }).click();
    await expect(bar).toHaveCount(0);
    await patchSave(page, caseDef.id, { slotsSpent: 9 });
    await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
    await expect(card).toContainText('Has left for the week.');
    await expect(card.getByRole('button', { name: 'NOT AVAILABLE' })).toBeDisabled();
    await card.click();
    await expect(page.getByRole('button', { name: 'BOOK INTERVIEW', exact: true })).toHaveCount(0);

    // The put-off email about the earlier case waits unread in the inbox.
    await openMenu(page);
    await page.getByRole('button', { name: 'BRIEF', exact: true }).click();
    await page.getByRole('button', { name: /ALL CASES/i }).click();
    await page.locator('.inbox-list').getByRole('button', { name: approve.subject }).click();
    await expect(page.getByRole('dialog')).toContainText(approve.body[0]);
  });
}

test('a late file is listed only once its email arrives, and old saves list it from the start', async ({
  page,
}) => {
  const caseDef = CASE_POOL.find((c) => c.midweek?.kind === 'late_file')!;
  const event = caseDef.midweek!;
  if (event.kind !== 'late_file') throw new Error('unreachable');
  const request = caseDef.documentRequests.find((r) => r.id === event.requestId)!;
  const tile = page.locator('.request-tile', { hasText: request.title });
  const bar = page.locator('.aftermath-bar');

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await expect(tile).toHaveCount(0);
  await patchSave(page, caseDef.id, { slotsSpent: 5 });
  await expect(tile).toHaveCount(0);
  await page.getByRole('button', { name: /REQUEST FILE/i }).first().click();
  await expect(bar).toContainText(event.email.subject);
  await tile.getByRole('button', { name: /REQUEST FILE/i }).click();
  await expect(page.locator(`[data-doc-id="${request.documentId}"]`)).toBeVisible();

  // A save from before events existed has no such field.
  await patchSave(page, caseDef.id, {
    slotsSpent: 5,
    midweek: undefined,
    completedRequestIds: [],
    unlockedDocumentIds: caseDef.initialDocumentIds,
  });
  await expect(tile).toHaveCount(1);
  await page.getByRole('button', { name: /REQUEST FILE/i }).first().click();
  await expect(bar).toHaveCount(0);
});

for (const width of [360, 1280]) {
  test(`${width}px wide: a public search costs a slot, and its results can be pinned and shown`, async ({
    page,
  }) => {
    const caseDef = CASE_POOL.find((c) => c.documentRequests.some((r) => r.isPublicSearch))!;
    const searches = caseDef.documentRequests.filter((r) => r.isPublicSearch);
    const { [searches.length - 1]: search } = searches;
    const doc = caseDef.documents.find((d) => d.id === search.documentId)!;
    if (doc.kind !== 'register') throw new Error('unreachable');
    const pin = doc.rows[0].cells[0];
    const section = page.locator('section[aria-labelledby="public-search-heading"]');
    const noSidewaysScroll = async () =>
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width
      );

    await page.setViewportSize({ width, height: 800 });
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    // A case in progress from before searches existed: one booked person, no new fields.
    const person = caseDef.people[0];
    await patchSave(page, caseDef.id, { slotsSpent: 2, unlockedPersonIds: [person.id] });
    await expect(section.locator('.request-tile')).toHaveCount(searches.length);
    await noSidewaysScroll();

    await section
      .locator('.request-tile', { hasText: search.title })
      .getByRole('button', { name: 'SEARCH (-1 SLOT)' })
      .click();
    await expect(section.locator('.request-tile')).toHaveCount(searches.length - 1);
    await expect(page.getByText(`Searched ${search.title}`)).toBeVisible();

    await page.locator(`[data-doc-id="${doc.id}"]`).click();
    await expect(page.locator('.white-sheet')).not.toContainText(
      /unverified|different company|press release|out of date/i
    );
    await noSidewaysScroll();
    await page.locator(`[data-pin-id="${pin.pinId}"]`).click();
    await page.getByRole('button', { name: /^CLOSE/i }).click();

    await page.reload();
    await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
    await page.locator('.color-tile', { hasText: person.name }).first().click();
    await page.getByLabel('Choose a pinned item to present').selectOption(pin.pinId);
    await page.getByRole('button', { name: /SHOW PINNED EVIDENCE/i }).click();
    await expect(page.locator('section[aria-labelledby="active-interview-heading"]')).toContainText(
      person.defaultPinReaction
    );
  });
}

test('up to three clauses can be picked, kept over a reload and marked in the debrief', async ({
  page,
}) => {
  const caseDef = CASE_POOL[0];
  const { clauses } = decodeCaseSolution(caseDef.encodedSolution);
  const text = (id: string) => caseDef.clauses!.find((c) => c.id === id)!.text;
  const strong = clauses!.filter((c) => c.findingId);
  const weak = clauses!.filter((c) => !c.findingId);
  const picks = [strong[0], strong[1], weak[0]];

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  await page.getByRole('button', { name: '2. VERDICT' }).click();
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /SUBMIT FINAL REPORT/i })).toBeDisabled();
  // Measured from the top of the page, because a click can scroll it.
  const textBoxTop = () =>
    page.locator('#rationale-textarea').evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  const before = await textBoxTop();
  await page.getByRole('radio', { name: /APPROVE WITH CONDITIONS/i }).click();
  await expect(page.getByRole('group', { name: /BINDING CONDITIONS/ })).toBeVisible();
  expect(Math.abs((await textBoxTop()) - before)).toBeLessThan(3);
  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await expect(page.getByRole('alert')).toContainText('YOU PICKED NO CONDITIONS');
  await page.getByRole('button', { name: 'BACK', exact: true }).click();

  const list = page.getByRole('group', { name: /BINDING CONDITIONS/ });
  const shown = await list.getByRole('button').allTextContents();
  expect(shown).toEqual([...shown].sort((a, b) => a.localeCompare(b, 'en')));
  for (const c of picks) await list.getByRole('button', { name: text(c.clauseId) }).click();
  await expect(list).toContainText('3 OF 3 PICKED');
  await expect(list.getByRole('button', { name: text(weak[1].clauseId) })).toBeDisabled();
  await expect(list).not.toContainText(weak[0].explanation);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);

  await page.reload();
  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  await page.getByRole('button', { name: '2. VERDICT' }).click();
  await expect(list.locator('[aria-pressed="true"]')).toHaveCount(3);

  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
  await readDebriefNormalizedScore(page);
  const debrief = page.getByTestId('debrief-clauses');
  for (const c of [...picks, strong[2]]) await expect(debrief).toContainText(c.explanation);
  await expect(debrief).not.toContainText(weak[1].explanation);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

/** Books the first short interview with a timed reaction, with a pin from two of its documents. */
async function openTimedInterview(page: Page) {
  const caseDef = CASE_POOL.find(
    (c) => c.isShort && c.people.some((p) => p.pinReactions.some((r) => r.early))
  )!;
  const person = caseDef.people.find((p) => p.pinReactions.some((r) => r.early))!;
  const reaction = person.pinReactions.find((r) => r.early)!;
  const early = reaction.early!;
  const question = person.questions.find((q) => q.id === early.questionId)!;
  const registry = buildPinRegistry(caseDef);
  const sourceOf = (id: string) => registry.get(id)!.sourceId;
  const initial = reaction.triggerPinIds.filter((id) =>
    caseDef.initialDocumentIds.includes(sourceOf(id))
  );
  const firstPin = registry.get(initial[0])!.pinId;
  const secondPin = registry.get(initial.find((id) => sourceOf(id) !== sourceOf(firstPin))!)!.pinId;

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  for (const id of [firstPin, secondPin]) {
    await page.locator(`[data-doc-id="${sourceOf(id)}"]`).click();
    await page.locator(`[data-pin-id="${id}"]`).click();
    await page.getByRole('button', { name: /^CLOSE/i }).click();
  }
  await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
  await page.getByRole('button', { name: 'BOOK INTERVIEW', exact: true }).click();

  const room = page.locator('section[aria-labelledby="active-interview-heading"]');
  const show = async (pinId: string) => {
    await page.getByLabel('Choose a pinned item to present').selectOption(pinId);
    await page.getByRole('button', { name: /SHOW PINNED EVIDENCE/i }).click();
  };
  return { reaction, early, question, firstPin, secondPin, room, show };
}

test('evidence shown after the question gets the full reply, and the debrief has no complaint', async ({
  page,
}) => {
  const { reaction, early, question, firstPin, room, show } = await openTimedInterview(page);
  await page.getByRole('button', { name: question.prompt }).click();
  await show(firstPin);
  await expect(room).toContainText(reaction.reaction);
  await expect(room).not.toContainText(early.reaction);

  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  await chooseVerdict(page);
  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
  await readDebriefNormalizedScore(page);
  await expect(page.getByTestId('debrief-early-evidence')).toHaveCount(0);
});

test('evidence shown too early gets a different reply, and another document recovers it', async ({
  page,
}) => {
  const { reaction, early, question, firstPin, secondPin, room, show } =
    await openTimedInterview(page);
  await show(firstPin);
  await expect(room).toContainText(early.reaction);
  await expect(room).not.toContainText(/too early/i);
  await expect(room.locator(`[data-pin-id="${early.reactionPinId}"]`)).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
  await page.getByRole('button', { name: question.prompt }).click();
  // Nothing new to say, so the same neutral line comes back at every press, and it cannot be pinned.
  const neutral = room.locator('.interview-entry', { hasText: NOTHING_TO_ADD });
  for (const count of [1, 2]) {
    await show(firstPin);
    await expect(neutral).toHaveCount(count);
    await expect(neutral.last()).toBeInViewport({ ratio: 1 });
  }
  await expect(neutral.locator('[data-pin-id]')).toHaveCount(0);
  await expect(room).not.toContainText(reaction.reaction);
  await show(secondPin);
  await expect(room).toContainText(reaction.reaction);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);

  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  await chooseVerdict(page);
  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
  await readDebriefNormalizedScore(page);
  const debrief = page.getByTestId('debrief-early-evidence');
  await expect(debrief).toContainText(question.prompt);
  await expect(debrief).toContainText('You recovered with another document');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('statement menus are alphabetical, so position never links matching parts', async ({ page }) => {
  await pinCaseInStorage(page, CASE_POOL[0].id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  for (const id of ['#claim-part-select', '#evidence-part-select', '#impact-part-select']) {
    const [empty, ...texts] = await page.locator(`${id} option`).allTextContents();
    expect(empty).toBe('Choose…');
    await expect(page.locator(id)).toHaveValue('');
    expect(texts.length).toBeGreaterThan(1);
    expect(texts).toEqual([...texts].sort((a, b) => a.localeCompare(b, 'en')));
  }
});

CASE_POOL.forEach((caseDef, caseIndex) => {
  const label = `Case #${caseIndex + 1}`;

  test(`${label}: pre-debrief DOM contains no spoilers or markers separating key evidence`, async ({
    page,
  }) => {
    const solution = decodeCaseSolution(caseDef.encodedSolution);
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await expect(page.getByRole('heading', { name: 'Evidence on Your Desk' })).toBeVisible();

    const docCards = page.locator('[data-doc-id]');
    const cardCount = await docCards.count();
    expect(cardCount).toBe(caseDef.initialDocumentIds.length);

    for (let i = 0; i < cardCount; i++) {
      const className = await docCards.nth(i).getAttribute('class');
      expect(className).toBe('doc-tile');
    }

    const html = await page.content();
    const storageDump = await page.evaluate(() => JSON.stringify(window.localStorage));
    expect(html).not.toContain(solution.verdict.modelRationale.slice(0, 45));
    expect(storageDump).not.toContain(solution.verdict.modelRationale.slice(0, 45));

    for (const docId of caseDef.initialDocumentIds) {
      await page.locator(`[data-doc-id="${docId}"]`).click();
      const mismatchCount = await page.evaluate(() => {
        const pins = Array.from(document.querySelectorAll('.white-sheet [data-pin-id]'));
        let mismatches = 0;
        for (const el of pins) {
          const peers = pins.filter(
            (p) => p.tagName === el.tagName && p.parentElement === el.parentElement
          );
          if (
            peers.length > 1 &&
            (el.getAttribute('class') ?? '') !== (peers[0].getAttribute('class') ?? '')
          ) {
            mismatches++;
          }
        }
        return mismatches;
      });
      expect(mismatchCount).toBe(0);
      await page.getByRole('button', { name: /^CLOSE/i }).click();
    }
  });

  test(`${label}: careful run scores clearly higher than lazy and accuse-everything runs`, async ({
    browser,
  }) => {
    const plan = planCarefulPlaythrough(caseDef);
    const pinRegistry = buildPinRegistry(caseDef);

    // --- RUN 1: Careful Run ---
    const carefulCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const carefulPage = await carefulCtx.newPage();
    await pinCaseInStorage(carefulPage, caseDef.id);
    await carefulPage.goto('/');
    await carefulPage.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();

    for (const reqId of plan.docRequestIds) {
      const req = caseDef.documentRequests.find((r) => r.id === reqId)!;
      const tile = carefulPage.locator('.request-tile', { hasText: req.title });
      await tile.getByRole('button', { name: /REQUEST FILE|SEARCH/ }).click();
    }

    const docPinsByDoc = new Map<string, string[]>();
    for (const item of plan.pinsToCollect) {
      if (!item.sourceId.startsWith('interview:')) {
        const list = docPinsByDoc.get(item.sourceId) ?? [];
        list.push(item.pinId);
        docPinsByDoc.set(item.sourceId, list);
      }
    }

    for (const [docId, pinIds] of docPinsByDoc.entries()) {
      await carefulPage.locator(`[data-doc-id="${docId}"]`).click();
      // Two cells of one register row are one pin.
      for (const pid of new Set(pinIds.map((id) => pinRegistry.get(id)!.pinId))) {
        await carefulPage.locator(`[data-pin-id="${pid}"]`).click();
      }
      await carefulPage.getByRole('button', { name: /^CLOSE/i }).click();
    }

    if (plan.personIds.length > 0) {
      await carefulPage.getByRole('button', { name: /^INTERVIEWS/i }).click();
      for (const personId of plan.personIds) {
        const person = caseDef.people.find((p) => p.id === personId)!;
        await carefulPage.locator('.color-tile', { hasText: person.name }).first().click();
        await carefulPage.getByRole('button', { name: 'BOOK INTERVIEW', exact: true }).click();

        for (const q of plan.questionsToAsk.filter((x) => x.personId === personId)) {
          const qObj = person.questions.find((item) => item.id === q.questionId)!;
          await carefulPage.getByRole('button', { name: qObj.prompt }).click();
        }

        for (const r of plan.reactionsToTrigger.filter((x) => x.personId === personId)) {
          await carefulPage
            .getByLabel('Choose a pinned item to present')
            .selectOption(pinRegistry.get(r.triggerPinId)!.pinId);
          await carefulPage.getByRole('button', { name: /SHOW PINNED EVIDENCE/i }).click();
        }

        for (const item of plan.pinsToCollect.filter(
          (x) => x.sourceId === `interview:${personId}`
        )) {
          await carefulPage.locator(`[data-pin-id="${item.pinId}"]`).click();
        }
      }
    }

    await carefulPage.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();

    for (const f of plan.findingsToSubmit) {
      for (const pid of f.pinIds) {
        const meta = pinRegistry.get(pid)!;
        await carefulPage
          .locator('form button[aria-pressed="false"]', {
            hasText: pinLabel(meta),
          })
          .first()
          .click();
      }
      await carefulPage.locator('#claim-part-select').selectOption(f.claimPartId);
      await carefulPage.locator('#evidence-part-select').selectOption(f.evidencePartId);
      await carefulPage.locator('#impact-part-select').selectOption(f.impactPartId);

      const likelihoodGroup = carefulPage
        .locator('span.mono-kicker', { hasText: '3A. LIKELIHOOD' })
        .locator('..');
      await likelihoodGroup
        .getByRole('button', { name: new RegExp(`^${f.likelihood}$`, 'i') })
        .click();

      const impactGroup = carefulPage
        .locator('span.mono-kicker', { hasText: '3B. IMPACT' })
        .locator('..');
      await impactGroup
        .getByRole('button', { name: new RegExp(`^${f.impact}$`, 'i') })
        .click();

      await carefulPage.locator('#csf-function-select').selectOption(f.csfFunction);
      await carefulPage.getByRole('button', { name: /^CERTAIN/ }).click();
      await carefulPage.getByRole('button', { name: /ADD FINDING TO REPORT/i }).click();
    }

    await carefulPage.getByRole('button', { name: '2. VERDICT' }).click();
    if (plan.verdict === 'approve') {
      await carefulPage.getByRole('radio', { name: /Controls meet risk appetite/i }).click();
    } else if (plan.verdict === 'approve_with_conditions') {
      await carefulPage.getByRole('radio', { name: /APPROVE WITH CONDITIONS/i }).click();
    } else {
      await carefulPage.getByRole('radio', { name: /REJECT/i }).click();
    }

    if (plan.verdict === 'approve_with_conditions') {
      await carefulPage.getByText('NOTE ON CONDITIONS').click();
      await carefulPage
        .locator('#conditions-textarea')
        .fill('Binding remediation conditions gated prior to production go-live.');
      const strongIds = decodeCaseSolution(caseDef.encodedSolution)
        .clauses!.filter((c) => c.findingId)
        .slice(0, 3)
        .map((c) => c.clauseId);
      for (const clause of caseDef.clauses!.filter((c) => strongIds.includes(c.id))) {
        await carefulPage.getByRole('button', { name: clause.text }).click();
      }
    }
    await carefulPage
      .locator('#rationale-textarea')
      .fill('Comprehensive evidence-backed risk recommendation following document and interview review.');

    await carefulPage.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
    await carefulPage.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
    const carefulScore = await readDebriefNormalizedScore(carefulPage);
    // A backup refuses what it cannot read, so it must be able to read a real playthrough.
    const played = await carefulPage.evaluate(() => ({ ...window.localStorage }));
    expect(createBackup(played).complete).toBe(true);
    await carefulCtx.close();

    // --- RUN 2: Lazy Run ---
    const lazyCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const lazyPage = await lazyCtx.newPage();
    await pinCaseInStorage(lazyPage, caseDef.id);
    await lazyPage.goto('/');
    await lazyPage.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await lazyPage.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
    await chooseVerdict(lazyPage);
    await lazyPage.locator('#rationale-textarea').fill('Paperwork looks clean; approving as-is.');
    await lazyPage.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
    await lazyPage.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
    const lazyScore = await readDebriefNormalizedScore(lazyPage);
    await lazyCtx.close();

    // --- RUN 3: Accuse-Everything Run ---
    const accuseCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const accusePage = await accuseCtx.newPage();
    await pinCaseInStorage(accusePage, caseDef.id);
    await accusePage.goto('/');
    await accusePage.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();

    for (const docId of caseDef.initialDocumentIds.slice(0, 2)) {
      await accusePage.locator(`[data-doc-id="${docId}"]`).click();
      await accusePage.locator('.white-sheet [data-pin-id]').first().click();
      await accusePage.getByRole('button', { name: /^CLOSE/i }).click();
    }

    await accusePage.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
    for (let i = 0; i < caseDef.statementParts.claims.length; i++) {
      const claim = caseDef.statementParts.claims[i];
      const ev =
        caseDef.statementParts.evidence[i % caseDef.statementParts.evidence.length];
      const imp =
        caseDef.statementParts.impacts[i % caseDef.statementParts.impacts.length];

      const pinBtns = accusePage.locator('form button[aria-pressed="false"]');
      await pinBtns.nth(0).click();
      await pinBtns.nth(0).click();

      await accusePage.locator('#claim-part-select').selectOption(claim.id);
      await accusePage.locator('#evidence-part-select').selectOption(ev.id);
      await rateFinding(accusePage);
      await accusePage.locator('#impact-part-select').selectOption(imp.id);
      await accusePage.getByRole('button', { name: /ADD FINDING TO REPORT/i }).click();
    }

    await chooseVerdict(accusePage, 2);
    await accusePage.locator('#rationale-textarea').fill('Accusing supplier of every possible issue.');
    await accusePage.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
    await accusePage.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
    const accuseAllScore = await readDebriefNormalizedScore(accusePage);
    await accuseCtx.close();

    console.log(
      `${label} Playwright 3-way normalized scores — careful: ${carefulScore}/100, lazy: ${lazyScore}/100, accuse-all: ${accuseAllScore}/100`
    );

    expect(carefulScore).toBeGreaterThanOrEqual(90);
    // With a clean supplier, approving without a finding is the careful run.
    if (plan.findingsToSubmit.length > 0) expect(carefulScore).toBeGreaterThan(lazyScore + 40);
    expect(carefulScore).toBeGreaterThan(accuseAllScore + 35);
  });
});

test('settings are kept, and clearing the data removes only what the game saved', async ({ page }) => {
  await page.goto('/');
  // Saved by a version that had only a sound button.
  await page.evaluate(() => {
    window.localStorage.setItem('due-diligence:sound:v1', 'false');
    window.localStorage.setItem('papermint:completed-case-ids:v1', '["x"]');
    window.localStorage.setItem('another-site', 'keep');
  });
  await page.reload();
  const settings = page.getByRole('button', { name: 'SETTINGS' });
  await settings.click();
  await expect(page.getByLabel('Sound')).not.toBeChecked();
  await expect(page.getByLabel('Volume')).toBeDisabled();
  await page.getByLabel('Sound').check();
  await page.getByLabel('Volume').fill('40');
  await page.getByLabel('Room atmosphere').uncheck();
  await page.getByLabel('Reduce motion').check();
  await page.getByLabel('Larger text').check();

  await page.reload();
  await expect(page.locator('html')).toHaveClass('reduce-motion large-text');
  await settings.click();
  await expect(page.getByLabel('Sound')).toBeChecked();
  await expect(page.getByLabel('Room atmosphere')).not.toBeChecked();
  await expect(page.getByLabel('Volume')).toHaveValue('40');

  await page.getByRole('button', { name: 'CLEAR DATA' }).click();
  await page.getByRole('button', { name: 'KEEP IT' }).click();
  await expect(page.getByLabel('Volume')).toHaveValue('40');
  await page.getByRole('button', { name: 'CLEAR DATA' }).click();
  await page.getByRole('button', { name: 'DELETE EVERYTHING' }).click();
  await expect(page.locator('html')).not.toHaveClass(/large-text/);
  const left = await page.evaluate(() => ({ ...window.localStorage }));
  expect(left).toMatchObject({ 'another-site': 'keep' });
  expect(left).not.toHaveProperty('papermint:completed-case-ids:v1');
  expect(left).not.toHaveProperty('papermint:settings:v1');
  expect(left).not.toHaveProperty('due-diligence:sound:v1');
});

test('a backup is saved and restored by keyboard on a phone, and bad files change nothing', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  const read = () =>
    page.evaluate(() => {
      const saved: Record<string, string> = { ...window.localStorage };
      delete saved['papermint:last-seen:v1'];
      return saved;
    });
  const openSettings = () => page.getByRole('button', { name: 'SETTINGS' }).click();
  const restore = page.getByRole('button', { name: 'RESTORE A BACKUP' });
  const pick = async (file: string | { name: string; mimeType: string; buffer: Buffer }) => {
    const chooser = page.waitForEvent('filechooser');
    await restore.press('Enter');
    await (await chooser).setFiles(file);
  };

  await page.evaluate(() => window.localStorage.setItem('papermint:intake-best:v1', '12'));
  await openSettings();
  await page.getByLabel('Larger text').check();
  const saved = await read();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'SAVE A BACKUP' }).press('Enter');
  const path = await (await download).path();
  await expect(page.getByText('Your backup is in your downloads.')).toBeVisible();
  const dialog = page.getByRole('dialog', { name: 'Settings' });
  expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true);

  await page.evaluate(() => window.localStorage.setItem('papermint:intake-best:v1', '3'));
  await page.getByLabel('Larger text').uncheck();
  const current = await read();

  await pick({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"app":') });
  await expect(page.getByRole('alert')).toContainText('This file is damaged');
  const mixed = { app: 'papermint', version: 1, data: { ...saved, 'another-site': 'x' } };
  await pick({
    name: 'mixed.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(mixed)),
  });
  await expect(page.getByRole('alert')).toContainText('not from PaperMint');
  expect(await read()).toEqual(current);

  await pick(path);
  await expect(page.getByRole('button', { name: 'KEEP IT' })).toBeFocused();
  await page.keyboard.press('Enter');
  expect(await read()).toEqual(current);

  // The storage fails once, on the second write.
  await page.evaluate(() => {
    const real = Storage.prototype.setItem;
    let writes = 0;
    Storage.prototype.setItem = function (key, value) {
      if (++writes === 2) throw new DOMException('full', 'QuotaExceededError');
      real.call(this, key, value);
    };
  });
  await pick(path);
  await page.getByRole('button', { name: 'REPLACE EVERYTHING' }).press('Enter');
  await expect(page.getByRole('alert')).toContainText('Your progress has not changed.');
  expect(await read()).toEqual(current);

  await pick(path);
  await page.getByRole('button', { name: 'REPLACE EVERYTHING' }).press('Enter');
  await expect(page.locator('html')).toHaveClass(/large-text/);
  expect(await read()).toEqual(saved);
});

test('terms explain themselves on hover, and a plan reaches the debrief and the printed report', async ({
  page,
}) => {
  // On a phone, TERMS and SETTINGS are inside the MORE menu.
  await page.setViewportSize({ width: 1280, height: 720 });
  // Missed problems make a pattern only in a case that has plenty of them.
  const caseDef = CASE_POOL.find(
    (c) => decodeCaseSolution(c.encodedSolution).findings.length >= 8
  )!;
  const [sf] = decodeCaseSolution(caseDef.encodedSolution).findings;
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();

  await page.locator(`[data-doc-id="${caseDef.initialDocumentIds[0]}"]`).click();
  const lines = page.locator('.white-sheet [data-pin-id]');
  await lines.nth(0).click();
  await lines.nth(1).click();
  await page.locator('.white-sheet [data-term]').first().hover();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);

  await page.getByRole('button', { name: 'TERMS', exact: true }).click();
  await expect(page.locator('dialog')).toContainText('Self-assessment questionnaire');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).toHaveCount(0);

  await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
  const free = page.locator('form button[aria-pressed="false"]', { hasText: '[' });
  await free.first().click();
  await free.first().click();
  await page.locator('#claim-part-select').selectOption(sf.claimPartId);
  await page.locator('#evidence-part-select').selectOption(sf.evidencePartId);
  await rateFinding(page);
  await page.getByText('5. WHAT SHOULD HAPPEN NEXT?').click();
  await page.locator('#treatment-select').selectOption('mitigate');
  await page.locator('#owner-select').selectOption('supplier');
  await page.getByRole('button', { name: 'ADD FINDING TO REPORT' }).click();
  await chooseVerdict(page);
  await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
  await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
  await readDebriefNormalizedScore(page);

  const debrief = page.getByTestId('debrief-screen');
  await expect(debrief).toContainText(sf.likelihoodReason);
  await expect(debrief).toContainText(sf.impactReason);
  await expect(debrief).toContainText('The owner should be somebody inside the client.');

  const report = page.getByTestId('risk-report');
  await expect(report).toBeHidden();
  await page.emulateMedia({ media: 'print' });
  await expect(report).toBeVisible();
  await expect(debrief).toBeHidden();
  await expect(report.locator('tbody tr')).toHaveCount(1);
  await expect(report).toContainText('The supplier');
  await page.emulateMedia({ media: 'screen' });

  // One case has several missed problems, which is enough to show a pattern.
  await page.getByRole('button', { name: /ALL CASES/i }).click();
  await expect(page.getByTestId('weak-spots')).toContainText('You missed');
});

for (const width of [360, 1280]) {
  test(`${width}px wide: finished cases bring a promotion, souvenirs and email`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const record = page.getByRole('region', { name: 'Your Track Record' });
    const inbox = page.getByRole('region', { name: 'Emails From Past Clients' });
    const souvenirs = record.getByRole('list', { name: 'Souvenirs from your clients' });
    const finish = async (caseId: string) => {
      await page.locator(`[data-case-id="${caseId}"]`).click();
      await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
      await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
      await chooseVerdict(page);
      await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
      await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
      const filed = await page
        .locator('.filing__front')
        .evaluate((el) => getComputedStyle(el).backgroundColor);
      await readDebriefNormalizedScore(page);
      return filed;
    };
    const [first, second] = CASE_POOL.filter((c) => c.isShort);

    await expect(record).toHaveCount(0);
    await expect(page.getByText('Welcome to PaperMint.')).toBeVisible();
    await finish(first.id);
    await expect(page.getByTestId('debrief-career')).toContainText('JOB: Trainee Analyst');
    await page.getByRole('button', { name: /ALL CASES/i }).click();
    await expect(page.getByText('Welcome to PaperMint.')).toHaveCount(0);
    await expect(souvenirs.getByRole('listitem')).toHaveCount(1);
    await expect(inbox).toHaveCount(0);

    const drawerColour = await page
      .locator(`[data-case-id="${second.id}"] .case-folder__body`)
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(await finish(second.id)).toBe(drawerColour);
    await expect(page.getByTestId('debrief-career')).toContainText('PROMOTED TO: Junior Analyst');
    await page.getByRole('button', { name: /ALL CASES/i }).click();
    await expect(record).toContainText('JOB: Junior Analyst');
    await expect(souvenirs.getByRole('listitem')).toHaveCount(2);
    const top = async (region: Locator) => (await region.boundingBox())!.y;
    // Unread news comes before the record, and keeps its place while it is read.
    expect(await top(inbox)).toBeLessThan(await top(record));
    await inbox.getByRole('button', { name: /unread/i }).click();
    await expect(page.getByRole('dialog')).toContainText(first.managerName);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(await top(inbox)).toBeLessThan(await top(record));
    await page.reload();
    await expect(inbox.getByRole('button', { name: /opened/i })).toHaveCount(1);
    expect(await top(inbox)).toBeGreaterThan(await top(record));
    await page.getByRole('link', { name: /FULL CASES/ }).click();
    await expect(page.getByRole('heading', { name: 'Full Cases' })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

/** Marks cases as finished before the game loads. */
async function finishCases(page: Page, caseIds: string[]) {
  await page.addInitScript((ids) => {
    if (window.localStorage.getItem('papermint:case-results:v1')) return;
    const none = { heldUp: 0, total: 0 };
    const result = {
      score: 50,
      caught: 0,
      totalFindings: 1,
      wronglyAccused: 0,
      confidence: { hunch: none, likely: none, certain: none },
    };
    window.localStorage.setItem(
      'papermint:case-results:v1',
      JSON.stringify(Object.fromEntries(ids.map((id) => [id, result])))
    );
    window.localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify(ids));
  }, caseIds);
}

for (const width of [360, 1280]) {
  const fits = async (page: Page) =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

  test(`${width}px wide: findings are judged one at a time, then the next case is offered`, async ({
    page,
  }) => {
    const [first, second, third] = CASE_POOL.filter((c) => c.isShort);
    const [sf] = decodeCaseSolution(second.encodedSolution).findings;
    await page.setViewportSize({ width, height: 800 });
    await finishCases(page, [first.id]);
    await pinCaseInStorage(page, second.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await expect(page.getByLabel('File search')).toHaveCount(0);
    await page.locator('[data-doc-id]').first().click();
    const lines = page.locator('.white-sheet [data-pin-id]');
    await lines.nth(0).click();
    await lines.nth(1).click();
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: /FINDINGS & VERDICT/i }).click();
    const wrongClaim = second.statementParts.claims.find((c) => c.id !== sf.claimPartId)!;
    const wrongEvidence = second.statementParts.evidence.find((e) => e.id !== sf.evidencePartId)!;
    for (const [claim, evidence] of [
      [sf.claimPartId, sf.evidencePartId],
      [wrongClaim.id, wrongEvidence.id],
    ]) {
      const free = page.locator('form button[aria-pressed="false"]', { hasText: '[' });
      await free.first().click();
      await free.first().click();
      await page.locator('#claim-part-select').selectOption(claim);
      await page.locator('#evidence-part-select').selectOption(evidence);
      await rateFinding(page);
      await page.getByRole('button', { name: 'ADD FINDING TO REPORT' }).click();
    }
    await chooseVerdict(page);
    await page.getByRole('button', { name: /SUBMIT FINAL REPORT/i }).click();
    await page.getByRole('button', { name: /CONFIRM & SEAL REPORT/i }).click();
    await page.getByRole('button', { name: /REVEAL COMMITTEE DEBRIEF/i }).click();

    const review = page.locator('.review');
    await expect(review).toContainText('FINDING 1 OF 2');
    await expect(review.locator('.review__stamp')).toHaveCount(0);
    const button = review.locator('.review__next');
    const place = async () => (await button.boundingBox())!.y;
    const before = await place();
    await expect(review).not.toContainText('/ 100');
    await expect(review.locator('.review__stamp')).toHaveText('NOT QUITE');
    await fits(page);
    await expect(button).toHaveText('NEXT FINDING →');
    expect(await place()).toBe(before);
    await button.click();
    await expect(review).toContainText('FINDING 2 OF 2');
    // A click during the pause stamps at once instead of moving on.
    await review.getByRole('button', { name: 'STAMP IT' }).click();
    await expect(review.locator('.review__stamp')).toHaveCount(1);
    await review.getByRole('button', { name: /SEE YOUR SCORE/ }).click();

    await expect(page.getByTestId('debrief-career')).toContainText('New on your desk: File search.');
    const next = page.locator('#next-case');
    await expect(next).toContainText(third.briefLeadText);
    await fits(page);
    await expect(next.locator(`[data-case-id="${third.id}"]`)).toBeVisible();
    await page.getByRole('button', { name: 'NEXT CASE →' }).click();
    await expect(page.locator('.case-opening')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
    await expect(page.getByLabel('File search')).toBeVisible();
  });

  test(`${width}px wide: earned tools cover opened files only, and jump to the line`, async ({ page }) => {
    const caseDef = CASE_POOL[0];
    const [docId, otherId] = caseDef.initialDocumentIds;
    const other = caseDef.documents.find((d) => d.id === otherId)!;
    const line = [...buildPinRegistry(caseDef).values()].find(
      (p) => p.sourceId === docId && p.text.length > 40
    )!;
    await page.setViewportSize({ width, height: 800 });
    await finishCases(page, CASE_POOL.slice(1, 11).map((c) => c.id));
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();

    await page.getByLabel('File search').fill(line.text.slice(0, 40));
    await expect(page.getByText('No line in your opened files says that.')).toBeVisible();
    await expect(page.locator('.desk-tools summary')).toContainText('0 dates');

    await page.locator(`[data-doc-id="${docId}"]`).click();
    await expect(page.getByLabel('Open another file beside this one')).toHaveCount(0);
    await page.keyboard.press('Escape');
    const hit = page.locator('.desk-tools__lines button', { hasText: line.text.slice(0, 40) }).first();
    await expect(hit).toBeVisible();
    await page.locator('.desk-tools summary').click();
    await expect(page.locator('.desk-tools summary')).not.toContainText(' 0 dates');
    await fits(page);

    await page.locator(`[data-doc-id="${otherId}"]`).click();
    await page.keyboard.press('Escape');
    await hit.click();
    await expect(page.locator(`[data-pin-id="${line.pinId}"]`)).toBeFocused();
    await page.getByLabel('Open another file beside this one').selectOption(otherId);
    const beside = page.getByTestId('sheet-beside');
    await expect(beside).toContainText(other.title);
    await beside.locator('[data-pin-id]').first().click();
    await expect(beside.locator('[aria-pressed="true"]')).toHaveCount(1);
    await fits(page);
    await beside.getByRole('button', { name: 'PUT BACK' }).click();
    await expect(beside).toHaveCount(0);
  });

  test(`${width}px wide: the intake tray adds rules, ends after three mistakes and keeps the best`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.getByRole('button', { name: 'START A SHIFT' }).click();
    const form = page.locator('.intake__form');
    const value = (label: string) =>
      form.locator('li button', { hasText: label }).locator('strong').textContent();
    /** Works out the bad line from the form alone, while only the first two rules are in force. */
    const badLine = async () => {
      const today = (await form.getByText(/TODAY IS/).textContent())!.replace('TODAY IS ', '');
      const until = (await value('ISO 27001 certificate'))!.replace('Valid until ', '');
      if (Date.parse(until) < Date.parse(today)) return 'ISO 27001 certificate';
      const supplier = await form.locator('h2').textContent();
      return (await value('Certificate issued to')) === supplier ? null : 'Certificate issued to';
    };
    const answer = async (line: string | null) =>
      line
        ? form.locator('li button', { hasText: line }).click()
        : form.getByRole('button', { name: 'PASS THIS FILE' }).click();

    await expect(page.locator('.intake__rules li')).toHaveCount(2);
    for (let sorted = 1; sorted <= 4; sorted++) {
      await answer(await badLine());
      await expect(page.getByText(`SORTED: ${sorted}`)).toBeVisible();
      await expect(form.locator('[aria-disabled="true"]')).toHaveCount(0);
    }
    await expect(page.locator('.intake__rules li')).toHaveCount(3);
    await expect(page.locator('.intake__rule--new')).toContainText(INTAKE_RULES[2].text);
    await fits(page);

    for (let mistakes = 0; mistakes < 3; ) {
      const lines = form.locator('li button');
      // At most one line is bad, so the first two lines cannot both be right.
      await lines.nth(0).click();
      await expect(form.locator('[aria-disabled="true"]').first()).toBeVisible();
      if (await form.getByRole('alert').isVisible()) {
        mistakes++;
        await expect(page.getByText(`MISTAKES: ${mistakes} OF 3`)).toBeVisible();
        await form.getByRole('alert').getByRole('button').click();
      } else {
        await expect(form.locator('[aria-disabled="true"]')).toHaveCount(0);
      }
    }
    await expect(page.getByText('SHIFT OVER')).toBeVisible();
    await fits(page);
    const score = await page.locator('.intake__end .display-hero').textContent();
    await page.getByRole('button', { name: /ALL CASES/i }).click();
    await expect(page.getByText(`YOUR BEST: ${score}`)).toBeVisible();
  });
}

test('the room goes quiet for a new statement, once, and not for a shrug', async ({ page }) => {
  const caseDef = CASE_POOL.find((c) => c.isShort && c.people.some((p) => p.pinReactions.length))!;
  const person = caseDef.people.find((p) => p.pinReactions.length)!;
  const registry = buildPinRegistry(caseDef);
  const triggers = new Set(person.pinReactions.flatMap((r) => r.triggerPinIds));
  const initial = [...registry.values()].filter((p) => caseDef.initialDocumentIds.includes(p.sourceId));
  const isTrigger = (p: (typeof initial)[number]) =>
    (p.cellIds ?? [p.pinId]).some((id) => triggers.has(id));
  const dull = initial.find((p) => !isTrigger(p))!;
  const telling = initial.find(isTrigger)!;
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  for (const pin of [dull, telling]) {
    await page.locator(`[data-doc-id="${pin.sourceId}"]`).click();
    await page.locator(`[data-pin-id="${pin.pinId}"]`).click();
    await page.keyboard.press('Escape');
  }
  await page.getByRole('button', { name: /^INTERVIEWS/i }).click();
  await page.locator('.color-tile', { hasText: person.name }).first().click();
  await page.getByRole('button', { name: 'BOOK INTERVIEW', exact: true }).click();
  const hush = page.locator('.room-hush');
  const show = async (pinId: string) => {
    await page.getByLabel('Choose a pinned item to present').selectOption(pinId);
    await page.getByRole('button', { name: /SHOW PINNED EVIDENCE/i }).click();
  };
  await show(dull.pinId);
  await expect(page.getByText(person.defaultPinReaction)).toBeVisible();
  await expect(hush).toHaveCount(0);
  await show(telling.pinId);
  await expect(hush).toHaveCount(1);
  await expect(hush).toHaveCount(0);
});

for (const width of [360, 1280]) {
  test(`${width}px wide: the startup leaf lands on the logo, and plays again only after time away`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const startup = page.locator('.startup');
    const heading = page.getByRole('heading', { name: 'PAPERMINT' });
    await expect(heading).toBeVisible();
    await expect(startup).toHaveCount(0);

    // The page writes the time as it closes, so the old time has to go in as the next one opens.
    await page.addInitScript(() => {
      if (window.name === 'back-already') return;
      window.name = 'back-already';
      window.localStorage.setItem('papermint:last-seen:v1', String(Date.now() - 31 * 60 * 1000));
    });
    await page.reload();
    await expect(startup).toBeVisible();
    const miss = await page.evaluate(async () => {
      const box = (el: Element) => el.getBoundingClientRect();
      const logo = document.querySelector('.opening-masthead [data-mint-logo]')!;
      while (!document.querySelector('.startup__sprig')) await new Promise(requestAnimationFrame);
      const sprig = document.querySelector('.startup__sprig')!;
      sprig.getAnimations({ subtree: true }).forEach((a) => {
        a.pause();
        a.currentTime = Number(a.effect!.getComputedTiming().endTime) - 0.1;
      });
      const [a, b] = [box(sprig), box(logo)];
      return Math.max(Math.abs(a.left - b.left), Math.abs(a.top - b.top), Math.abs(a.width - b.width));
    });
    expect(miss).toBeLessThan(1.5);
    await page.keyboard.press('Escape');
    await expect(startup).toHaveCount(0);
    await page.reload();
    await expect(heading).toBeVisible();
    await expect(startup).toHaveCount(0);
    await page.goto('/#intro');
    await page.reload();
    await expect(startup).toBeVisible();
  });
}

test('a press skips the startup leaf', async ({ page }) => {
  await page.goto('/#intro');
  await expect(page.locator('.startup__sprig')).toBeVisible();
  await page.mouse.click(200, 200);
  await expect(page.locator('.startup')).toHaveCount(0, { timeout: 500 });
});

test('the startup leaf leaves by itself, and never comes with less motion', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.removeItem('papermint:last-seen:v1'));
  await page.goto('/');
  await expect(page.locator('.startup')).toBeVisible();
  await expect(page.locator('.startup')).toHaveCount(0, { timeout: 8000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'PAPERMINT' })).toBeVisible();
  await expect(page.locator('.startup')).toHaveCount(0);
});

test('choices, writing, sections and dialogs make a sound, and the room can be switched off', async ({
  page,
}) => {
  // On a phone, TERMS and SETTINGS are inside the MORE menu.
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.addInitScript(() => {
    const w = window as unknown as { started: number };
    w.started = 0;
    // Every sound begins with one of these, whether it is a tone or a noise.
    const createGain = AudioContext.prototype.createGain;
    AudioContext.prototype.createGain = function () {
      w.started++;
      return createGain.call(this);
    };
  });
  const started = () => page.evaluate(() => (window as unknown as { started: number }).started);
  await pinCaseInStorage(page, CASE_POOL[0].id);
  await page.goto('/');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();

  // The clock ticks with nobody touching anything, until the room is switched off.
  const before = await started();
  await expect.poll(started, { timeout: 5000 }).toBeGreaterThan(before + 3);
  await page.getByRole('button', { name: 'SETTINGS' }).click();
  await page.getByLabel('Room atmosphere').uncheck();
  await page.getByRole('button', { name: 'CLOSE', exact: true }).click();
  await page.waitForTimeout(300);
  const quiet = await started();
  await page.waitForTimeout(1500);
  expect(await started()).toBe(quiet);

  const makesSound = async (act: () => Promise<unknown>) => {
    const count = await started();
    await act();
    await expect.poll(started, { timeout: 1000 }).toBeGreaterThan(count);
  };
  for (const tab of [/BOARD/, /^INTERVIEWS/, /FINDINGS & VERDICT/]) {
    await makesSound(() => page.locator('.nav-tab', { hasText: tab }).click());
  }
  await page.getByRole('button', { name: '2. VERDICT' }).click();
  await makesSound(() => page.getByRole('radio', { name: /REJECT/i }).click());
  await makesSound(() => page.locator('#rationale-textarea').pressSequentially('a'));
  await makesSound(() => page.getByRole('button', { name: 'TERMS' }).click());
  await makesSound(() => page.keyboard.press('Escape'));
});

test('hidden things can be found, stay found, and show above an open dialog', async ({ page }) => {
  const note = page.locator('.secret-note');
  const shelf = page.locator('.secret-shelf');
  await page.goto('/');
  await expect(shelf).toHaveCount(0);

  await page.locator('.ladybird').click();
  await expect(note).toContainText('1 OF 10');
  await page.locator('.office-cat').click();
  await expect(note).toContainText('2 OF 10');
  await page.locator('.office-cat').click();
  await expect(note).toContainText('STILL HERE · 2 OF 10');

  await page.getByRole('button', { name: 'SETTINGS' }).click();
  await page.getByRole('button', { name: 'radiator' }).click();
  await expect(note).toContainText('Clank.');
  const onTop = await note.evaluate((el) => {
    const { left, top, width, height } = el.getBoundingClientRect();
    return el.matches(':popover-open') && width > 0 && top >= 0 && left >= 0 && height > 0;
  });
  expect(onTop).toBe(true);

  await page.reload();
  await expect(shelf.getByRole('listitem')).toHaveCount(3);

  await page.getByRole('button', { name: 'START A SHIFT' }).click();
  await page.getByRole('button', { name: 'A folded corner' }).click();
  await expect(note).toContainText('4 OF 10');
  await expect(page.getByText('MISTAKES: 0 OF 3')).toBeVisible();
  await page.getByRole('button', { name: /ALL CASES/i }).click();

  // Finds that take several clicks on the way into a case.
  const pile = CASE_POOL.find((c) => c.initialDocumentIds.length > 3)!;
  await page.locator(`[data-case-id="${pile.id}"]`).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'UNDERNEATH' }).click();
  await expect(note).toContainText('5 OF 10');
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  for (let i = 0; i < 5; i++) await page.locator('.cozy-prop-btn').click();
  await expect(note).toContainText('6 OF 10');
  for (let i = 0; i < 3; i++) await page.locator('.day-strip .hidden-button').click();
  await expect(note).toContainText('7 OF 10');
});

for (const width of [360, 1280]) {
  test(`${width}px wide: souvenirs can be clicked, thrown and introduced to each other`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await finishCases(page, [
      'varnwick-claimflow-2026',
      'fettlemere-2027',
      'tansy-row-limebox-2027',
      'whiskerlight-suites-2027',
    ]);
    await page.goto('/');
    const shelf = page.locator('.souvenir-shelf');
    const souvenir = (name: RegExp) => shelf.getByRole('button', { name });
    const middle = async (name: RegExp) => {
      const box = (await souvenir(name).boundingBox())!;
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    };
    await expect(shelf).toContainText(`FRIENDS FOUND: 0 OF ${FRIENDS.length}`);

    await souvenir(/reading glass/).click();
    await expect(shelf.getByRole('status')).toContainText('pay her');
    await expect(souvenir(/reading glass/)).toHaveAttribute('aria-pressed', 'true');
    await souvenir(/reading glass/).click();
    await expect(souvenir(/reading glass/)).toHaveAttribute('aria-pressed', 'false');
    await souvenir(/Vicar/).focus();
    const before = await middle(/Vicar/);
    await page.keyboard.press('ArrowUp');
    await expect.poll(async () => (await middle(/Vicar/)).y).toBeLessThan(before.y - 10);

    // Carried over the others and let go, the Alderman lands on Duchess.
    await shelf.scrollIntoViewIfNeeded();
    const cat = await middle(/Alderman/);
    const dish = await middle(/Marmalade/);
    const top = (await shelf.boundingBox())!.y + 20;
    await page.mouse.move(cat.x, cat.y);
    await page.mouse.down();
    await page.mouse.move(cat.x, top, { steps: 10 });
    await page.mouse.move(dish.x, top, { steps: 10 });
    await page.waitForTimeout(500);
    await page.mouse.up();
    await expect(shelf).toContainText('He is stuffed, thank you.');
    await expect(shelf).toContainText(`FRIENDS FOUND: 1 OF ${FRIENDS.length}`);

    await page.reload();
    await expect(shelf).toContainText(`FRIENDS FOUND: 1 OF ${FRIENDS.length}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

/** The names of the case files that the page asks for. */
function watchCaseFiles(page: Page): string[] {
  const files: string[] = [];
  page.on('request', (r) => {
    const name = /\/assets\/((?:case|short|realCase)\w*)-[^/]+\.js$/.exec(r.url())?.[1];
    if (name) files.push(name);
  });
  return files;
}

test('the case list needs no case files, and opening a case downloads only that one', async ({ page }) => {
  const files = watchCaseFiles(page);
  const told = CASE_POOL.filter((c) => decodeCaseSolution(c.encodedSolution).aftermath);
  await finishCases(page, CASE_POOL.map((c) => c.id));
  await page.addInitScript((ids) => {
    const key = 'papermint:case-results:v1';
    const results = JSON.parse(window.localStorage.getItem(key)!);
    const missed = { csf: 'PR' };
    for (const id of ids) {
      Object.assign(results[id], { verdict: 'approve', aftermathTold: true, judgements: [missed] });
    }
    window.localStorage.setItem(key, JSON.stringify(results));
  }, told.map((c) => c.id));
  await page.goto('/');
  await expect(page.locator('[data-case-id]')).toHaveCount(CASE_POOL.length);
  await expect(page.getByText('JOB: Managing Partner')).toBeVisible();
  await expect(page.getByTestId('weak-spots')).toContainText(`You missed ${told.length} of ${told.length}`);
  await expect(page.locator('.souvenir-shelf').getByRole('listitem')).toHaveCount(CASE_POOL.length);
  await expect(page.locator('.inbox-list').getByRole('listitem')).toHaveCount(told.length);
  await page.locator('.inbox-list').getByRole('button').last().click();
  const { approve } = decodeCaseSolution(told[0].encodedSolution).aftermath!;
  await expect(page.getByRole('dialog')).toContainText(approve.body[0]);
  await page.keyboard.press('Escape');
  await page.waitForLoadState('networkidle');
  expect(files).toEqual([]);

  await page.locator(`[data-case-id="${CASE_POOL[1].id}"]`).click();
  await expect(page.locator('.opening-quote')).toContainText(CASE_POOL[1].briefLeadText);
  expect(files).toEqual(['case02']);
});

test('a case that does not load can be left or tried again, and a reload resumes it', async ({ page }) => {
  const caseDef = CASE_POOL[1];
  const tile = page.locator(`[data-case-id="${caseDef.id}"]`);
  const caseFile = '**/assets/case02-*.js';
  const failed = page.getByRole('alert').filter({ hasText: 'This case did not load.' });
  await page.route(caseFile, (route) => route.abort());
  await page.goto('/');
  await tile.click();
  await expect(failed).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /ALL CASES/i }).click();
  await expect(tile).toContainText('NEW');
  await tile.click();
  await expect(failed).toBeVisible();
  await page.keyboard.press('Escape');

  // The second time, the file is only slow.
  await page.unroute(caseFile);
  let send = () => {};
  const held = new Promise<void>((resolve) => (send = resolve));
  await page.route(caseFile, async (route) => {
    await held;
    await route.continue();
  });
  await page.getByRole('button', { name: 'TRY AGAIN' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Opening the folder…' })).toBeVisible();
  await expect(page.getByRole('heading', { name: caseDef.title })).toBeVisible();
  await expect(failed).toHaveCount(0);
  send();
  await page.getByRole('button', { name: /ENTER INVESTIGATION DESK/i }).click();
  await page.locator('[data-doc-id]').first().click();
  await page.locator('.white-sheet [data-pin-id]').first().click();
  await page.keyboard.press('Escape');

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Evidence on Your Desk' })).toBeVisible();
  await expect(page.getByRole('button', { name: /EVIDENCE BOARD/i })).toContainText('1');
});
