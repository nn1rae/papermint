import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL, FRIDAY } from '../../case/all';
import { MAIN_GAME } from '../../case/index';
import { createBackup } from '../../src/engine/backup';
import { pickNextCase } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { lineThatStates, MAX_CLAUSES } from '../../src/engine/evaluator';
import { INTAKE_RULES } from '../../src/engine/intake';
import { NOTHING_TO_ADD, TEA_SIPS } from '../../src/engine/interview';
import { FULL_PAGES } from '../../src/engine/loosePages';
import { getMidweekSlot } from '../../src/engine/midweek';
import { buildPinRegistry, pinPlace } from '../../src/engine/pinRegistry';
import type { CaseDefinition, NistCsfFunction, SolutionClause } from '../../src/engine/types';
import {
  bookMeeting,
  chooseVerdict,
  clipLine,
  clipPins,
  deskHeading,
  fileReport,
  fillGap,
  freeDecidingLine,
  hearCommittee,
  leaveCase,
  linesToPin,
  openLetterBook,
  openMenu,
  openTab,
  pauseAnimations,
  pickUp,
  rateFinding,
  readScore,
  requestFile,
  saveFinding,
  sayHowSure,
  showBoardAsList,
  showPaper,
  startWork,
  turnOutDrawer,
  findCase,
} from './play';

const mainCases = CASE_POOL.slice(0, MAIN_GAME.length);
const firstFull = mainCases.find(c => !c.isShort)!;

interface PlannedPlaythrough {
  docRequestIds: string[];
  personIds: string[];
  questionsToAsk: { personId: string; questionId: string }[];
  reactionsToTrigger: { personId: string; triggerPinId: string }[];
  pinsToCollect: { sourceId: string; pinId: string }[];
  findingsToSubmit: {
    pinIds: string[];
    claimPartId: string;
    evidencePartId: string;
    impactPartId: string;
    likelihood: 'low' | 'medium' | 'high';
    impact: 'low' | 'medium' | 'high';
    csfFunction: NistCsfFunction;
  }[];
  verdict: 'approve' | 'approve_with_conditions' | 'reject';
  clauseIds: string[];
  decidingLine: ReturnType<typeof freeDecidingLine>;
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

  /** One acquisition from each list, once for each set of actions that it takes. */
  const combine = (lists: PinAcquisition[][][]) =>
    lists.reduce<PinAcquisition[][]>((sets, options) => {
      const byActions = new Map<string, PinAcquisition[]>();
      for (const set of sets.flatMap((a) => options.map((b) => [...a, ...b]))) {
        const key = [...new Set(set.flatMap((acq) => acq.actions))].sort().join();
        if (!byActions.has(key)) byActions.set(key, set);
      }
      return [...byActions.values()];
    }, [[]]);

  const perFindingPairs: PinAcquisition[][][] = solution.findings.map((sf) => {
    if (sf.proof) {
      return combine(
        sf.proof.filter((part) => !part.optional).map((part) =>
          part.routes.flatMap((route) =>
            combine(route.map((line) => line.flatMap((id) => { const acq = resolvePin(id); return acq ? [[acq]] : []; })))
          )
        )
      );
    }
    const groupBest: PinAcquisition[] = [];
    // One line is enough from a source without pairs.
    for (const grp of sf.evidenceGroups.filter((g) => !g.pairs)) {
      for (const pid of grp.pinIds) {
        const acq = resolvePin(pid);
        if (acq) {
          groupBest.push(acq);
          break;
        }
      }
    }
    const pairs: PinAcquisition[][] = [];
    for (let i = 0; i < groupBest.length; i++) {
      for (let j = i + 1; j < groupBest.length; j++) {
        if (groupBest[i].sourceId !== groupBest[j].sourceId) {
          pairs.push([groupBest[i], groupBest[j]]);
        }
      }
    }
    return pairs;
  });

  // With nothing to find, the careful run shows each control at work from two sources.
  if (solution.findings.length === 0) {
    for (const { relatedPinIds } of solution.workingControls) {
      const lines = relatedPinIds.flatMap((id) => resolvePin(id) ?? []);
      perFindingPairs.push(
        lines.flatMap((a, i) => lines.slice(i + 1).filter((b) => b.sourceId !== a.sourceId).map((b) => [a, b]))
      );
    }
  }

  let bestCost = Number.POSITIVE_INFINITY;
  let bestChoice: PinAcquisition[][] = [];

  const costOf = (acts: Set<string>) => {
    let total = 0;
    for (const a of acts) total += actionCost.get(a) ?? 0;
    return total;
  };

  const search = (
    idx: number,
    chosenActions: Set<string>,
    chosenPairs: PinAcquisition[][]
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
      for (const a of pair.flatMap((acq) => acq.actions)) nextActs.add(a);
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

  for (const chosen of bestChoice) {
    for (const acq of chosen) {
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

  const decidingLine = freeDecidingLine(caseDef);
  if (decidingLine) pinsMap.set(decidingLine.pinId, decidingLine);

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
    pinIds: [...new Set(bestChoice[idx].map((acq) => pinRegistry.get(acq.pinId)!.pinId))],
    claimPartId: sf.claimPartId,
    evidencePartId: sf.evidencePartId,
    impactPartId: sf.impactPartId,
    likelihood: sf.likelihood,
    impact: sf.impact,
    csfFunction: sf.csfFunction,
  }));

  // Reserve places for essential conditions, then cover the worst risks first.
  const priority = (clause: SolutionClause) => {
    if (clause.without) return 2;
    const finding = solution.findings.find((f) => f.id === clause.findingId);
    return finding?.likelihood === 'high' && finding.impact === 'high' ? 1 : 0;
  };
  const clauseIds = (solution.clauses ?? [])
    .filter((c) => c.findingId)
    .sort((a, b) => priority(b) - priority(a))
    .slice(0, MAX_CLAUSES)
    .map((c) => c.clauseId);

  return {
    docRequestIds,
    personIds,
    questionsToAsk: Array.from(questionsMap.values()),
    reactionsToTrigger: Array.from(reactionsMap.values()),
    pinsToCollect: Array.from(pinsMap.values()),
    findingsToSubmit,
    verdict: solution.verdict.recommended,
    clauseIds,
    decidingLine,
  };
}

async function pinCaseInStorage(page: Page, caseId: string): Promise<void> {
  await page.addInitScript((id) => {
    window.localStorage.setItem('papermint:active-case-id:v1', id);
  }, caseId);
}

test('at every width no view scrolls sideways, and nothing covers a tab', async ({ page }) => {
  await pinCaseInStorage(page, firstFull.id);
  await page.goto('/');
  await startWork(page);
  const tabs = page.locator('.nav-tab');
  // Both sides of every width at which the bar changes
  for (const width of [320, 359, 360, 759, 760, 899, 900, 1159, 1160, 1279, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const tab of await tabs.all()) {
      await tab.click();
      await expect(tab).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    const last = (await tabs.last().boundingBox())!;
    const slots = (await page.locator('.slot-meter').boundingBox())!;
    expect(last.x + last.width, `the bar at ${width}px`).toBeLessThanOrEqual(slots.x);
  }
});

for (const [width, height] of [
  [390, 844],
  [871, 967],
  [1280, 720],
]) {
  test(`${width}px wide: after every answer, both the person and the reply are in view`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await pinCaseInStorage(page, firstFull.id);
    await page.goto('/');
    await startWork(page);
    await openTab(page, 'Interviews');
    await bookMeeting(page);
    const bar = (await page.locator('.app-header').boundingBox())!;
    for (const question of await page.locator('.ask__question').all()) {
      await question.click();
      const reply = page.locator('.interview-entry').last();
      const endIsVisible = () =>
        reply.evaluate((entry) => {
          const { left, width: wide, bottom } = entry.getBoundingClientRect();
          return entry.contains(document.elementFromPoint(left + wide / 2, bottom - 10));
        });
      await expect.poll(endIsVisible).toBe(true);
      // The bar may cover its first pixels, which are wall.
      expect((await page.locator('.scene').boundingBox())!.y).toBeGreaterThan(bar.height - 4);
    }
  });
}

for (const width of [360, 800, 1280]) {
  test(`${width}px wide: opening a meeting room jumps to it, clear of the header`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await pinCaseInStorage(page, firstFull.id);
    await page.goto('/');
    await startWork(page);
    await openTab(page, 'Interviews');
    // From the header (or screen top) to the room, with a little air between them; 0 too when the page cannot scroll any
    // further, or shows everything already.
    const gap = () =>
      page.evaluate(() => {
        const room = document.querySelector('section[aria-labelledby="active-interview-heading"]')!;
        const header = document.querySelector('.app-header')!.getBoundingClientRect().bottom;
        const distance = room.getBoundingClientRect().top - Math.max(0, header);
        const { scrollHeight } = document.documentElement;
        const atEnd = window.scrollY + window.innerHeight >= scrollHeight - 2;
        const hasMoved = window.scrollY > 0 || scrollHeight <= window.innerHeight + 2;
        return hasMoved && atEnd && distance > 0 ? 0 : distance;
      });
    const expectRoom = async () => {
      await expect.poll(async () => Math.abs((await gap()) - 8)).toBeLessThan(10);
      await expect(page.locator('#active-interview-heading')).toBeInViewport({ ratio: 1 });
    };

    // The invitation first, and then the meeting itself.
    for (const open of [
      () => page.locator('.visitor').nth(1).click(),
      () => bookMeeting(page),
      () => page.locator('.visitor').nth(1).click(),
    ]) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await open();
      await expectRoom();
    }
  });
}

for (const width of [360, 1280]) {
  test(`${width}px wide: every case can be chosen, left and resumed`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.locator('[data-case-id]')).toHaveCount(MAIN_GAME.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    for (const caseDef of mainCases) {
      await (await findCase(page, caseDef.id)).click();
      await expect(page.locator('.case-opening')).toBeVisible();
      await pauseAnimations(page);
      await page.keyboard.press('Escape');
      await expect(page.locator('.case-opening')).toHaveCount(0);
      await expect(page.locator('.brief__words')).toContainText(caseDef.briefLeadText);
      await page.getByRole('button', { name: 'All cases' }).click();
    }

    const tile = page.locator(`[data-case-id="${CASE_POOL[1].id}"]`);
    await expect(tile).not.toContainText('In progress');
    await tile.click();
    await startWork(page);
    await page.locator('[data-doc-id]').first().click();
    await page.getByRole('button', { name: /^Close/ }).click();
    await page.reload();
    await expect(deskHeading(page)).toBeVisible();
    await leaveCase(page);
    await expect(tile).toContainText('In progress');
    // The rest wait underneath it.
    await expect(page.getByRole('button', { name: `Go through the pile (${MAIN_GAME.length - 1})` })).toBeVisible();
    await page.reload();
    await expect(tile).toContainText('In progress');
  });
}

test('the edge beside the tab of a folder opens that folder, and no folder covers another', async ({ page }) => {
  await page.goto('/');
  const next = page.locator(`[data-case-id="${CASE_POOL[1].id}"]`);
  await next.scrollIntoViewIfNeeded();
  const box = (await next.boundingBox())!;
  const overlaps = await page.locator('[data-case-id]').evaluateAll((folders) => {
    const boxes = folders.map((folder) => folder.getBoundingClientRect());
    return boxes.some((a, i) =>
      boxes.some(
        (b, j) => j > i && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
      )
    );
  });
  expect(overlaps).toBe(false);
  await page.mouse.click(box.x + 10, box.y + 6);
  await expect(page.locator('.brief__words')).toContainText(CASE_POOL[1].briefLeadText);
});

test('the ultraviolet lamp follows the pointer, and its writing stays on the desk', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const lamp = page.locator('.uv-lamp');
  await expect(lamp).toBeVisible();
  // Where the lamp and its writing are on the page, for a pointer at a point on the screen
  const point = (type: string, x: number, y: number) =>
    page.evaluate(
      ([type, x, y]) => {
        window.dispatchEvent(
          new PointerEvent('pointermove', { pointerType: type, clientX: x, clientY: y })
        );
      },
      [type, x, y] as const
    );
  const places = () =>
    lamp.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const words = el.firstElementChild!.getBoundingClientRect();
      return {
        x: box.x + 100,
        y: box.y + 100,
        // The writing repeats every 380 by 320 pixels.
        wordsX: (((words.x + window.scrollX) % 380) + 380) % 380,
        wordsY: (((words.y + window.scrollY) % 320) + 320) % 320,
      };
    });

  await point('touch', 100, 300);
  const first = await places();
  expect(first).toMatchObject({ x: 100, y: 300 });
  await point('touch', 333, 471);
  expect(await places()).toEqual({ ...first, x: 333, y: 471 });
  // After a touch the lamp scrolls with the desk. A mouse keeps it under the pointer.
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }));
  await expect.poll(places).toEqual({ ...first, x: 333, y: 271 });
  await point('mouse', 120, 400);
  await page.evaluate(() => window.scrollTo({ top: 330, behavior: 'instant' }));
  await expect.poll(places).toEqual({ ...first, x: 120, y: 400 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('phone tables fit the screen, and the brief opens over the desk', async ({ page }) => {
  const caseDef = CASE_POOL.find(
    (c) => c.isShort && c.documents.some((d) => d.kind === 'questionnaire')
  )!;
  await page.setViewportSize({ width: 390, height: 844 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  await expect(page.getByText('Your first case, in three steps')).toBeVisible();
  for (const docId of caseDef.initialDocumentIds) {
    await page.locator(`[data-doc-id="${docId}"]`).click();
    const hidden = await page
      .locator('.saq-table-wrap, .log-table-wrap, .register')
      .evaluateAll((tables) => tables.filter((t) => t.scrollWidth > t.clientWidth + 1).length);
    expect(hidden).toBe(0);
    await page.keyboard.press('Escape');
    // The lamp shines only on the case selection, not on the desk of a case.
    await expect(page.locator('.uv-lamp')).toBeHidden();
  }
  await page.evaluate(() => window.scrollTo(0, 600));
  const header = await page.locator('.app-header').boundingBox();
  expect(header).toMatchObject({ y: 0 });
  expect(header!.height).toBeLessThan(60);
  await openMenu(page);
  await page.getByRole('button', { name: 'Brief', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText(caseDef.briefLeadText);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(deskHeading(page)).toBeVisible();
});

test('on a phone, the header is one row and its menu works from the keyboard', async ({
  page,
  browserName,
}) => {
  // Safari only stops at buttons with Option held down, unless the player changes a setting.
  const tabKey = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.setViewportSize({ width: 390, height: 844 });
  await pinCaseInStorage(page, firstFull.id);
  await page.goto('/');
  await startWork(page);
  const header = page.locator('.app-header');
  expect((await header.boundingBox())!.height).toBeLessThan(60);
  await expect(page.locator('.nav-tab').filter({ visible: true })).toHaveCount(4);
  await expect(page.locator('.slot-meter')).toBeInViewport({ ratio: 1 });

  const more = page.getByRole('button', { name: 'More', exact: true });
  const settings = header.getByRole('button', { name: 'Settings' });
  const items = ['Brief', 'Terms', 'Export', 'Settings', 'All cases'];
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
    await startWork(page);
    const logId = caseDef.initialDocumentIds.find((id) => isLog(caseDef, id))!;
    await page.locator(`[data-doc-id="${logId}"]`).click();
    await expect(page.locator('.white-sheet__toolbar').getByText('Tap', { exact: true })).toBeVisible();
    await expect(page.getByText('[Esc]')).toBeHidden();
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

test('on a phone, a requested file does not move the page, and every interview reply scrolls into view', async ({ page }) => {
  // Below a longer list, the new file can land above the screen.
  const caseDef = CASE_POOL.find((c) => c.isShort && c.documentRequests.length === 2)!;
  const [person] = caseDef.people;
  await page.setViewportSize({ width: 390, height: 844 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  const slip = page.locator('.slip').filter({ hasText: caseDef.documentRequests.at(-1)!.title });
  await slip.scrollIntoViewIfNeeded();
  const before = (await slip.boundingBox())!.y;
  await slip.getByRole('button', { name: 'Request file' }).click();
  await expect(page.locator(`[data-doc-id="${caseDef.documentRequests.at(-1)!.documentId}"]`)).toBeInViewport();
  expect(Math.abs((await slip.boundingBox())!.y - before)).toBeLessThan(2);

  await openTab(page, 'Interviews');
  await bookMeeting(page);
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
    await startWork(page);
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
    const caseDef = firstFull;
    await page.setViewportSize({ width, height: 800 });
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await startWork(page);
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
  await pinCaseInStorage(page, firstFull.id);
  await page.goto('/');
  await startWork(page);
  await chooseVerdict(page);
  await fileReport(page);
  const reveal = page.getByRole('button', { name: 'Hear what the committee says' });
  await expect(reveal).toBeHidden();
  await pauseAnimations(page);
  await expect(reveal).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(reveal).toBeVisible();
});

test('the track record keeps the first run and ignores replays', async ({ page }) => {
  const caseDef = firstFull;
  const { recommended } = decodeCaseSolution(caseDef.encodedSolution).verdict;
  const optionIndex = { approve: 0, approve_with_conditions: 1, reject: 2 };
  const file = async (verdictIndex: number) => {
    await startWork(page);
    await chooseVerdict(page, verdictIndex);
    await fileReport(page);
    return readScore(page);
  };

  await page.goto('/');
  await (await findCase(page, caseDef.id)).click();
  const first = await file(optionIndex[recommended]);
  await page.getByRole('button', { name: 'Play again', exact: true }).click();
  await page.getByRole('button', { name: 'Keep it' }).click();
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
  await page.getByRole('button', { name: 'Play again', exact: true }).click();
  await page.getByRole('button', { name: 'Delete and play again' }).click();
  const second = await file(optionIndex.approve);
  expect(second).not.toBe(first);

  await page.getByRole('button', { name: 'All cases' }).click();
  await expect(await findCase(page, caseDef.id)).toContainText(`First run: ${first}`);
  await pickUp(page, 'pass');
  await expect(page.locator('.pass__figures')).toContainText(`Average score${first}`);
  await (await findCase(page, caseDef.id)).click();
  await expect(page.getByTestId('debrief-screen')).toBeVisible();
});

for (const width of [375, 1280]) {
  test(`${width}px wide: a result is copied, or shown to copy by hand when the clipboard is blocked`, async ({
    page,
    context,
    browserName,
  }) => {
    const caseDef = firstFull;
    await page.setViewportSize({ width, height: 800 });
    // WebKit has no clipboard-write permission, and needs none after a click.
    await context.grantPermissions(
      browserName === 'webkit' ? ['clipboard-read'] : ['clipboard-read', 'clipboard-write']
    );
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await startWork(page);
    await chooseVerdict(page);
    await fileReport(page);
    const score = await readScore(page);
    const expected = [
      `PaperMint: ${caseDef.title}`,
      `Score: ${score} / 100`,
      'Wrong accusations: 0',
      'https://nn1rae.github.io/papermint/',
    ].join('\n');

    const copy = page.getByRole('button', { name: 'Copy my result' });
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
  const caseDef = firstFull;
  const docId = caseDef.initialDocumentIds[0];
  const dialog = page.locator('dialog');
  const sheet = page.locator('.white-sheet');
  const clips = page.locator('.clip');

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  await page.locator(`[data-doc-id="${docId}"]`).click();
  const lines = sheet.locator('[data-pin-id]');
  for (const i of [0, 1, 2]) await lines.nth(i).click();
  // Nothing hangs on this pin yet, so it goes without a question.
  await lines.nth(2).click();
  await expect(dialog).toHaveCount(0);
  await expect(sheet.locator('[aria-pressed="true"]')).toHaveCount(2);
  await page.keyboard.press('Escape');

  await openTab(page, 'Report');
  await clipPins(page);
  const claim = caseDef.statementParts.claims[1].text;
  await fillGap(page, 'evidence', caseDef.statementParts.evidence[0].text);
  await fillGap(page, 'claim', claim);
  await openTab(page, 'Desk');
  await openTab(page, 'Report');
  await page.reload();
  await openTab(page, 'Report');
  await expect(page.locator('#gap-claim')).toContainText(claim);
  await expect(clips).toHaveCount(2);
  await chooseVerdict(page);
  await page.getByRole('button', { name: 'File the report' }).click();
  await expect(page.getByText('Your draft is not in the report, and stays out.')).toBeVisible();
  await page.getByRole('button', { name: 'Not yet' }).click();
  await page.locator('.report__tab', { hasText: 'Page A' }).click();

  const save = page.getByRole('button', { name: 'Add to the report' });
  await expect(save).toBeDisabled();
  await fillGap(page, 'impact', caseDef.statementParts.impacts[0].text);
  await rateFinding(page);
  await expect(page.getByText('Still needed')).toHaveCount(0);
  await save.click();
  await expect(page.getByText('Finding 1 is in the report.')).toBeInViewport();
  await page.getByRole('button', { name: 'Write another' }).click();
  // The button is gone, so the heading of the new page gets the focus.
  await expect(page.getByRole('heading', { name: 'Page A' })).toBeFocused();
  await expect(clips).toHaveCount(0);
  await clipPins(page, 1);
  await page.locator('.report__tab').first().click();
  await page.getByRole('button', { name: 'Change', exact: true }).click();
  // Page A lies beside the change, so nothing is lost.
  await expect(dialog).toHaveCount(0);
  await expect(clips).toHaveCount(2);
  await page.getByRole('button', { name: 'Cancel the change' }).click();
  await page.locator('.report__tab', { hasText: 'Page A' }).click();
  await expect(clips).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear the page' }).click();
  await expect(clips).toHaveCount(0);

  await openTab(page, 'Desk');
  await page.locator(`[data-doc-id="${docId}"]`).click();
  await lines.first().click();
  await expect(dialog).toContainText('Finding 1 will lose this evidence.');
  await expect(dialog.getByRole('button', { name: 'Keep it' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(sheet).toBeVisible();
  await expect(lines.first()).toHaveAttribute('aria-pressed', 'true');
  await lines.first().click();
  await dialog.getByRole('button', { name: 'Unpin it' }).click();
  await expect(lines.first()).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('Escape');

  await openTab(page, 'Report');
  await page.locator('.report__tab').first().click();
  await expect(clips).toHaveCount(1);
  await page.getByRole('button', { name: 'Take out', exact: true }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await dialog.getByRole('button', { name: 'Take it out' }).click();
  await expect(page.locator('.report__tab')).toHaveText(['New page', 'Verdict']);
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
  const first = mainCases.find((c) => decodeCaseSolution(c.encodedSolution).aftermath)!;
  const { approve } = decodeCaseSolution(first.encodedSolution).aftermath!;
  // Three files must not reach the midweek news, which comes before the email.
  const later = mainCases.filter(
    (c) =>
      c.id !== first.id &&
      !c.isShort &&
      c.documentRequests.slice(0, 3).reduce((sum, r) => sum + r.slotCost, 0) < getMidweekSlot(c.schedule)
  ).slice(-2);
  const bar = page.locator('.aftermath-bar');
  const spendSlots = async () => {
    await startWork(page);
    for (let i = 0; i < 3; i++) await requestFile(page);
  };

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await (await findCase(page, first.id)).click();
  await startWork(page);
  await chooseVerdict(page);
  await fileReport(page);
  await readScore(page);
  await expect(page.getByText('What happened after your first report')).toHaveCount(0);
  await page.getByRole('button', { name: 'All cases' }).click();

  await (await findCase(page, later[0].id)).click();
  await spendSlots();
  await expect(bar).toContainText(approve.subject);
  await page.reload();
  await bar.getByRole('button', { name: 'Read email' }).click();
  const email = page.getByRole('dialog');
  await expect(email).toContainText(approve.body[0]);
  await expect(page.locator('#aftermath-subject')).toBeInViewport({ ratio: 1 });
  await expect(email).toContainText('You did not raise this problem.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.keyboard.press('Escape');
  await expect(email).toHaveCount(0);
  await expect(bar).toHaveCount(0);

  await leaveCase(page);
  await (await findCase(page, later[1].id)).click();
  await spendSlots();
  await expect(bar).toHaveCount(0);

  await leaveCase(page);
  await (await findCase(page, first.id)).click();
  await expect(page.getByText('What happened after your first report')).toBeVisible();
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
  test(`${width}px wide: rapid case switches keep mail out of its own replay`, async ({ page }) => {
    const [replay, next] = CASE_POOL.filter((c) =>
      !c.isShort && decodeCaseSolution(c.encodedSolution).aftermath &&
      c.documentRequests.slice(0, 3).reduce((sum, r) => sum + r.slotCost, 0) < getMidweekSlot(c.schedule)
    );
    const { approve } = decodeCaseSolution(replay.encodedSolution).aftermath!;
    const tile = (id: string) => findCase(page, id);
    const bar = page.locator('.aftermath-bar');
    const mail = page.locator('.inbox-list button');
    const spend = async (id: string) => {
      await (await tile(id)).click();
      await startWork(page);
      for (let i = 0; i < 3; i++) await requestFile(page);
    };

    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate((id) => {
      const tally = { heldUp: 0, total: 0 };
      localStorage.setItem('papermint:completed-case-ids:v1', JSON.stringify([id]));
      localStorage.setItem('papermint:case-results:v1', JSON.stringify({
        [id]: {
          score: 0, caught: 0, totalFindings: 0, wronglyAccused: 0, verdict: 'approve',
          confidence: { hunch: tally, likely: tally, certain: tally },
        },
      }));
    }, replay.id);
    await page.reload();
    await spend(replay.id);
    await expect(bar).toHaveCount(0);
    await leaveCase(page);
    await expect(await tile(next.id)).toBeVisible();
    await expect(page.locator('#desk-post')).toHaveCount(0);

    // Leave as soon as the delivery-triggering request completes.
    await spend(next.id);
    await leaveCase(page);
    await (await tile(replay.id)).click();
    await expect(deskHeading(page)).toBeVisible();
    await expect(bar).toHaveCount(0);
    await leaveCase(page);
    await (await tile(next.id)).click();
    await expect(bar).toContainText(approve.subject);
    await bar.getByRole('button', { name: 'Later' }).click();
    await leaveCase(page);
    await page.reload();
    await openLetterBook(page);
    await expect(mail).toHaveCount(1);
    await expect(mail).toContainText(approve.subject);
    await expect(mail).toContainText('Sealed');
  });

  test(`${width}px wide: someone leaves midweek, and an aftermath email waits its turn`, async ({
    page,
  }) => {
    const caseDef = CASE_POOL.find((c) => c.midweek?.kind === 'departure')!;
    const event = caseDef.midweek!;
    if (event.kind !== 'departure') throw new Error('unreachable');
    const person = caseDef.people.find((p) => p.id === event.personId)!;
    // Queue in reverse registry order so the oldest report must win.
    const [newer, earlier] = CASE_POOL.filter(
      (c) => c.id !== caseDef.id && decodeCaseSolution(c.encodedSolution).aftermath
    );
    const { approve } = decodeCaseSolution(earlier.encodedSolution).aftermath!;
    const bar = page.locator('.aftermath-bar');
    const visitor = page.locator('.visitor', { hasText: person.name });
    const room = page.locator('section[aria-labelledby="active-interview-heading"]');
    const meet = page.getByRole('button', { name: /^Book a meeting/ });

    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await (await findCase(page, caseDef.id)).click();
    await startWork(page);
    await page.evaluate(([first, second]) => {
      const tally = { heldUp: 0, total: 0 };
      const result = {
        score: 0, caught: 0, totalFindings: 0, wronglyAccused: 0,
        confidence: { hunch: tally, likely: tally, certain: tally },
        verdict: 'approve',
      };
      localStorage.setItem('papermint:case-results:v1', JSON.stringify({ [first]: result, [second]: result }));
    }, [earlier.id, newer.id]);
    await patchSave(page, caseDef.id, { slotsSpent: 5 });

    await expect(bar).toHaveCount(0);
    await openTab(page, 'Interviews');
    await expect(visitor).not.toContainText('Leaves');
    await openTab(page, 'Desk');
    await requestFile(page);
    await expect(bar).toHaveCount(1);
    await expect(bar).toContainText(event.email.subject);
    await page.reload();
    // Put off, it can still be read from the planner.
    await bar.getByRole('button', { name: 'Later' }).click();
    await expect(bar).toHaveCount(0);
    await page.locator('.planner').getByRole('button', { name: /^Email: / }).click();
    await expect(page.getByRole('dialog')).toContainText(event.email.body[0]);
    await expect(page.locator('#midweek-subject')).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.keyboard.press('Escape');
    await expect(bar).toHaveCount(0);

    await openTab(page, 'Interviews');
    await expect(visitor).toContainText(/Leaves Wednesday, \d slots?/);
    const role = (await visitor.locator('.visitor__role').boundingBox())!;
    const state = (await visitor.locator('.visitor__state').boundingBox())!;
    expect(state.y).toBeGreaterThanOrEqual(role.y + role.height);
    expect((await visitor.locator('.visitor__name').boundingBox())!.x).toBe(role.x);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await visitor.click();
    await expect(room).toContainText('Can be booked until the end of Wednesday.');
    await expect(meet).toBeEnabled();

    await openTab(page, 'Desk');
    await requestFile(page);
    await expect(bar).toContainText(approve.subject);
    await bar.getByRole('button', { name: 'Later' }).click();
    await expect(bar).toHaveCount(0);
    await patchSave(page, caseDef.id, { slotsSpent: 9 });
    await openTab(page, 'Interviews');
    await expect(visitor).toContainText('Has left');
    await visitor.click();
    await expect(room).toContainText('has left for the week');
    await expect(meet).toHaveCount(0);

    // The put-off email about the earlier case waits unread in the inbox.
    await leaveCase(page);
    await openLetterBook(page);
    await expect(page.locator('.inbox-list button')).toHaveCount(1);
    await expect(page.locator('.inbox-list button')).toContainText('Sealed');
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
  const slip = page.locator('.slip', { hasText: request.title });
  const bar = page.locator('.aftermath-bar');

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  await expect(slip).toHaveCount(0);
  await patchSave(page, caseDef.id, { slotsSpent: 5 });
  await expect(slip).toHaveCount(0);
  await requestFile(page);
  await expect(bar).toContainText(event.email.subject);
  await slip.getByRole('button', { name: 'Request file' }).click();
  await expect(page.locator(`[data-doc-id="${request.documentId}"]`)).toBeVisible();

  // A save from before events existed has no such field.
  await patchSave(page, caseDef.id, {
    slotsSpent: 5,
    midweek: undefined,
    completedRequestIds: [],
    unlockedDocumentIds: caseDef.initialDocumentIds,
  });
  await expect(slip).toHaveCount(1);
  await requestFile(page);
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
    await startWork(page);
    // A case in progress from before searches existed: one booked person, no new fields.
    const person = caseDef.people[0];
    await patchSave(page, caseDef.id, { slotsSpent: 2, unlockedPersonIds: [person.id] });
    await expect(section.locator('.slip')).toHaveCount(searches.length);
    await noSidewaysScroll();

    const slip = section.locator('.slip', { hasText: search.title });
    await expect(slip).toContainText('1 slot');
    await slip.getByRole('button', { name: 'Search' }).click();
    // It keeps its place, and now opens the file.
    await expect(slip.getByRole('button', { name: 'Open file' })).toBeVisible();
    await expect(section.locator('.slip')).toHaveCount(searches.length);
    await expect(page.locator('.planner')).toContainText(`Searched ${search.title}`);

    await page.locator(`[data-doc-id="${doc.id}"]`).click();
    await expect(page.locator('.white-sheet')).not.toContainText(
      /unverified|different company|press release|out of date/i
    );
    await noSidewaysScroll();
    await page.locator(`[data-pin-id="${pin.pinId}"]`).click();
    await page.getByRole('button', { name: /^Close/ }).click();

    await page.reload();
    await openTab(page, 'Interviews');
    await page.locator('.visitor', { hasText: person.name }).click();
    await page.locator('.show .strip').click();
    await expect(page.locator('section[aria-labelledby="active-interview-heading"]')).toContainText(
      person.defaultPinReaction
    );
  });
}

test('up to three clauses can be picked, kept over a reload and marked in the debrief', async ({
  page,
}) => {
  const caseDef = firstFull;
  const { clauses } = decodeCaseSolution(caseDef.encodedSolution);
  const text = (id: string) => caseDef.clauses!.find((c) => c.id === id)!.text;
  const strong = clauses!.filter((c) => c.findingId);
  const weak = clauses!.filter((c) => !c.findingId);
  const picks = [strong[0], strong[1], weak[0]];

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  await openTab(page, 'Report');
  await page.locator('.report__tab--verdict').click();
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0);
  const send = page.getByRole('button', { name: 'File the report' });
  await expect(send).toBeDisabled();
  // Measured from the top of the page, because a click can scroll it.
  const textBoxTop = () =>
    page.locator('#rationale-textarea').evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  const before = await textBoxTop();
  await page.getByRole('radio', { name: /Approve with conditions/i }).click();
  const list = page.getByRole('group', { name: /On these conditions/ });
  await expect(list).toBeVisible();
  expect(Math.abs((await textBoxTop()) - before)).toBeLessThan(3);
  await send.click();
  await expect(page.getByRole('alert')).toContainText(['You picked no conditions', 'your board does not show that you checked']);
  await page.getByRole('button', { name: 'Not yet' }).click();

  const shown = await list.getByRole('button').allTextContents();
  expect(shown).toEqual([...shown].sort((a, b) => a.localeCompare(b, 'en')));
  for (const c of picks) await list.getByRole('button', { name: text(c.clauseId) }).click();
  await expect(list).toContainText('(3 of 3)');
  await expect(list.getByRole('button', { name: text(weak[1].clauseId) })).toBeDisabled();
  await expect(list).not.toContainText(weak[0].explanation);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);

  await page.reload();
  await openTab(page, 'Report');
  await page.locator('.report__tab--verdict').click();
  await expect(list.locator('[aria-pressed="true"]')).toHaveCount(3);

  await fileReport(page);
  await readScore(page);
  const debrief = page.getByTestId('debrief-clauses');
  for (const c of [...picks, strong[2]]) await expect(debrief).toContainText(c.explanation);
  await expect(debrief).not.toContainText(weak[1].explanation);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

/** Books the first short interview with a timed reaction, with a pin from two of its documents. */
async function openTimedInterview(page: Page) {
  const { caseDef, person, reaction, registry, initial } = CASE_POOL.filter((c) => c.isShort)
    .flatMap((caseDef) => {
      const registry = buildPinRegistry(caseDef);
      return caseDef.people.flatMap((person) =>
        person.pinReactions
          .filter((r) => r.early)
          .map((reaction) => ({
            caseDef,
            person,
            reaction,
            registry,
            initial: reaction.triggerPinIds.filter((id) =>
              caseDef.initialDocumentIds.includes(registry.get(id)!.sourceId)
            ),
          }))
      );
    })
    .find(({ registry, initial }) => new Set(initial.map((id) => registry.get(id)!.sourceId)).size > 1)!;
  const early = reaction.early!;
  const question = person.questions.find((q) => q.id === early.questionId)!;
  const sourceOf = (id: string) => registry.get(id)!.sourceId;
  const firstPin = registry.get(initial[0])!.pinId;
  const secondPin = registry.get(initial.find((id) => sourceOf(id) !== sourceOf(firstPin))!)!.pinId;

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  for (const id of [firstPin, secondPin]) {
    await page.locator(`[data-doc-id="${sourceOf(id)}"]`).click();
    await page.locator(`[data-pin-id="${id}"]`).click();
    await page.getByRole('button', { name: /^Close/ }).click();
  }
  await openTab(page, 'Interviews');
  await bookMeeting(page);

  const room = page.locator('section[aria-labelledby="active-interview-heading"]');
  const show = (pinId: string) => showPaper(page, registry.get(pinId)!.text);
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

  await chooseVerdict(page);
  await fileReport(page);
  await readScore(page);
  await expect(page.getByTestId('debrief-early-evidence')).toHaveCount(0);
});

test('a second paper shown too early gets new words, and only the first dodge can be pinned', async ({ page }) => {
  const { early, firstPin, secondPin, room, show } = await openTimedInterview(page);
  await show(firstPin);
  await show(secondPin);
  const replies = room.locator('.interview-entry');
  await expect(replies).toHaveCount(2);
  await expect(replies.first()).toContainText(early.reaction);
  await expect(replies.last()).not.toContainText(early.reaction);
  await expect(room.locator(`[data-pin-id="${early.reactionPinId}"]`)).toHaveCount(1);
  await expect(replies.last().locator('[data-pin-id]')).toHaveCount(0);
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
  await openTab(page, 'Interviews');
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

  await chooseVerdict(page);
  await fileReport(page);
  await readScore(page);
  const debrief = page.getByTestId('debrief-early-evidence');
  await expect(debrief).toContainText(question.prompt);
  await expect(debrief).toContainText('You recovered with another document');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('on a phone, a string that reached a problem nobody wrote down is shown without paying for it', async ({ page }) => {
  const { caseDef, ends } = CASE_POOL.filter((c) => c.isShort)
    .flatMap((caseDef) => {
      const registry = buildPinRegistry(caseDef);
      return decodeCaseSolution(caseDef.encodedSolution).findings.map((sf) => ({
        caseDef,
        // One line from each source, because a string within one file joins nothing.
        ends: [...new Map(linesToPin(caseDef, sf).map((l) => [l.sourceId, registry.get(l.rawPinId)!])).values()]
          .filter((meta) => caseDef.initialDocumentIds.includes(meta.sourceId)),
      }));
    })
    .find(({ ends }) => ends.length > 1)!;

  await page.setViewportSize({ width: 360, height: 800 });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  for (const { sourceId, pinId } of ends.slice(0, 2)) {
    await page.locator(`[data-doc-id="${sourceId}"]`).click();
    await page.locator(`[data-pin-id="${pinId}"]`).click();
    await page.getByRole('button', { name: /^Close/ }).click();
  }
  await openTab(page, 'Board');
  await showBoardAsList(page);
  await page.getByText('Note, group and strings').first().click();
  await page.getByLabel(/^Tie .* to another pin$/).first().selectOption({ index: 1 });
  await expect(page.getByText('2 pins, 1 string, 0 in findings.')).toBeVisible();

  await chooseVerdict(page);
  await fileReport(page);
  await readScore(page);
  await expect(page.locator('.marked__stamp--seen')).toHaveCount(1);
  await expect(page.locator('.cover__count')).toContainText('You spotted 1 more');
  await expect(page.getByTestId('debrief-career')).not.toContainText('£');
  await expect(page.getByTestId('debrief-career')).not.toContainText('for string');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('the strips lie in the order of the alphabet, so position never links matching parts', async ({ page }) => {
  await pinCaseInStorage(page, firstFull.id);
  await page.goto('/');
  await startWork(page);
  await openTab(page, 'Report');
  for (const gap of ['#gap-evidence', '#gap-claim', '#gap-impact']) {
    await page.locator(gap).click();
    if (gap === '#gap-evidence') await turnOutDrawer(page);
    await expect(page.locator('.tray .strip[aria-pressed="true"]')).toHaveCount(0);
    const texts = await page.locator('.tray .strip__text').allTextContents();
    expect(texts.length).toBeGreaterThan(1);
    expect(texts).toEqual([...texts].sort((a, b) => a.localeCompare(b, 'en')));
    // The other two drawers open after this.
    if (gap === '#gap-evidence') await page.locator('.tray .strip').first().click();
  }
});

[...CASE_POOL, FRIDAY].forEach((caseDef, caseIndex) => {
  const label = `Case #${caseIndex + 1}`;

  test(`${label}: pre-debrief DOM contains no spoilers or markers separating key evidence`, async ({
    page,
  }) => {
    const solution = decodeCaseSolution(caseDef.encodedSolution);
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await startWork(page);
    await expect(deskHeading(page)).toBeVisible();

    const docCards = page.locator('[data-doc-id]');
    const cardCount = await docCards.count();
    expect(cardCount).toBe(caseDef.initialDocumentIds.length);

    for (let i = 0; i < cardCount; i++) {
      // The look goes by the kind of file, which says nothing about what is in it.
      const { kind } = caseDef.documents.find((d) => d.id === caseDef.initialDocumentIds[i])!;
      await expect(docCards.nth(i)).toHaveAttribute('class', `paper paper--${kind}`);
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
      await page.getByRole('button', { name: /^Close/ }).click();
    }
  });

  const tag = caseDef.isShort ? '@playthrough-short' : '@playthrough-full';
  test(`${label}: careful run scores clearly higher than lazy and accuse-everything runs`, { tag }, async ({ browser }) => {
    // The full case plays three times and can exceed two minutes on a shared runner.
    if (!caseDef.isShort) test.slow();
    const plan = planCarefulPlaythrough(caseDef);
    const pinRegistry = buildPinRegistry(caseDef);
    // Hundreds of clicks, and each would wait for an animation to end. Other tests play with motion.
    const calm = { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' } as const;

    // --- RUN 1: Careful Run ---
    const carefulCtx = await browser.newContext(calm);
    const carefulPage = await carefulCtx.newPage();
    await pinCaseInStorage(carefulPage, caseDef.id);
    await carefulPage.goto('/');
    await startWork(carefulPage);

    for (const reqId of plan.docRequestIds) {
      const req = caseDef.documentRequests.find((r) => r.id === reqId)!;
      const slip = carefulPage.locator('.slip', { hasText: req.title });
      await slip.getByRole('button', { name: /^(Request file|Search)$/ }).click();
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
      await carefulPage.getByRole('button', { name: /^Close/ }).click();
    }

    if (plan.personIds.length > 0) {
      await openTab(carefulPage, 'Interviews');
      for (const personId of plan.personIds) {
        const person = caseDef.people.find((p) => p.id === personId)!;
        await bookMeeting(carefulPage, caseDef.people.length > 1 ? person.name : undefined);

        for (const q of plan.questionsToAsk.filter((x) => x.personId === personId)) {
          const qObj = person.questions.find((item) => item.id === q.questionId)!;
          await carefulPage.getByRole('button', { name: qObj.prompt }).click();
        }

        for (const r of plan.reactionsToTrigger.filter((x) => x.personId === personId)) {
          await showPaper(carefulPage, pinRegistry.get(r.triggerPinId)!.text);
        }

        for (const item of plan.pinsToCollect.filter(
          (x) => x.sourceId === `interview:${personId}`
        )) {
          await carefulPage.locator(`[data-pin-id="${item.pinId}"]`).click();
        }
      }
    }

    await openTab(carefulPage, 'Report');

    for (const [i, f] of plan.findingsToSubmit.entries()) {
      const inBrief = !caseDef.isShort && i >= FULL_PAGES;
      const words = (list: 'claims' | 'evidence' | 'impacts', id: string) =>
        caseDef.statementParts[list].find((part) => part.id === id)!.text;
      await carefulPage.locator('.report__tab', { hasText: /^New (finding|page)$/ }).click();
      await fillGap(carefulPage, 'evidence', words('evidence', f.evidencePartId));
      if (!inBrief) await fillGap(carefulPage, 'claim', words('claims', f.claimPartId));
      if (!inBrief) await fillGap(carefulPage, 'impact', words('impacts', f.impactPartId));
      await carefulPage.locator('#gap-pins').click();
      for (const pid of f.pinIds) {
        const meta = pinRegistry.get(pid)!;
        await carefulPage
          .locator('.tray .strip[aria-pressed="false"]', { hasText: `${meta.sourceCode} ${pinPlace(meta)}` })
          .filter({ hasText: meta.text })
          .first()
          .click();
      }
      // A careful player says “certain” only with a line that states the fact.
      const sf = decodeCaseSolution(caseDef.encodedSolution).findings.find((s) => s.evidencePartId === f.evidencePartId)!;
      const word = lineThatStates(caseDef, pinRegistry, sf, f, 16, []) ? 'likely' : 'certain';
      if (inBrief) await sayHowSure(carefulPage, word);
      else await rateFinding(carefulPage, f.likelihood, f.impact, f.csfFunction, word);
      await saveFinding(carefulPage);
    }

    const order = ['approve', 'approve_with_conditions', 'reject'];
    await chooseVerdict(carefulPage, order.indexOf(plan.verdict));
    if (plan.verdict === 'approve_with_conditions') {
      await carefulPage.getByText('A note on the conditions').click();
      await carefulPage
        .locator('#conditions-textarea')
        .fill('Binding remediation conditions gated prior to production go-live.');
      for (const clause of caseDef.clauses!.filter((c) => plan.clauseIds.includes(c.id))) {
        await carefulPage.getByRole('button', { name: clause.text }).click();
      }
    }
    if (plan.decidingLine) await clipLine(carefulPage, plan.decidingLine.text);
    await carefulPage
      .locator('#rationale-textarea')
      .fill('Comprehensive evidence-backed risk recommendation following document and interview review.');

    await fileReport(carefulPage);
    const carefulScore = await readScore(carefulPage);
    // A backup refuses what it cannot read, so it must be able to read a real playthrough.
    const played = await carefulPage.evaluate(() => ({ ...window.localStorage }));
    expect(createBackup(played).complete).toBe(true);
    await carefulCtx.close();

    // --- RUN 2: Lazy Run ---
    const lazyCtx = await browser.newContext(calm);
    const lazyPage = await lazyCtx.newPage();
    await pinCaseInStorage(lazyPage, caseDef.id);
    await lazyPage.goto('/');
    await startWork(lazyPage);
    await chooseVerdict(lazyPage);
    await lazyPage.locator('#rationale-textarea').fill('Paperwork looks clean; approving as-is.');
    await fileReport(lazyPage);
    const lazyScore = await readScore(lazyPage);
    await lazyCtx.close();

    // --- RUN 3: Accuse-Everything Run ---
    const accuseCtx = await browser.newContext(calm);
    const accusePage = await accuseCtx.newPage();
    await pinCaseInStorage(accusePage, caseDef.id);
    await accusePage.goto('/');
    await startWork(accusePage);

    for (const docId of caseDef.initialDocumentIds.slice(0, 2)) {
      await accusePage.locator(`[data-doc-id="${docId}"]`).click();
      await accusePage.locator('.white-sheet [data-pin-id]').first().click();
      await accusePage.getByRole('button', { name: /^Close/ }).click();
    }

    await openTab(accusePage, 'Report');
    for (let i = 0; i < caseDef.statementParts.claims.length; i++) {
      const claim = caseDef.statementParts.claims[i];
      const inBrief = !caseDef.isShort && i >= FULL_PAGES;
      const ev =
        caseDef.statementParts.evidence[i % caseDef.statementParts.evidence.length];
      const imp =
        caseDef.statementParts.impacts[i % caseDef.statementParts.impacts.length];

      await accusePage.locator('.report__tab', { hasText: /^New (finding|page)$/ }).click();
      await clipPins(accusePage);
      await fillGap(accusePage, 'evidence', ev.text);
      if (!inBrief) await fillGap(accusePage, 'claim', claim.text);
      if (!inBrief) await fillGap(accusePage, 'impact', imp.text);
      if (inBrief) await sayHowSure(accusePage);
      else await rateFinding(accusePage);
      await saveFinding(accusePage);
    }

    await chooseVerdict(accusePage, 2);
    await accusePage.locator('#rationale-textarea').fill('Accusing supplier of every possible issue.');
    await fileReport(accusePage);
    const accuseAllScore = await readScore(accusePage);
    await accuseCtx.close();

    console.log(
      `${label} Playwright 3-way normalized scores — careful: ${carefulScore}/100, lazy: ${lazyScore}/100, accuse-all: ${accuseAllScore}/100`
    );

    expect(carefulScore).toBeGreaterThanOrEqual(90);
    // With a clean supplier too: the right verdict earns little from somebody who opened nothing.
    expect(carefulScore).toBeGreaterThan(lazyScore + 40);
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
  const settings = page.getByRole('button', { name: 'Settings' });
  await settings.click();
  await expect(page.getByLabel('Sound')).not.toBeChecked();
  await expect(page.getByLabel('Volume')).toBeDisabled();
  await page.getByLabel('Sound').check();
  await page.getByLabel('Volume').fill('40');
  await page.getByLabel('Room atmosphere').uncheck();
  await page.getByLabel('Reduce motion').check();
  await page.getByLabel('Larger text').check();
  await page.getByLabel('Simpler graphics').check();

  await page.reload();
  await expect(page.locator('html')).toHaveClass('reduce-motion large-text low-graphics');
  await settings.click();
  await expect(page.getByLabel('Sound')).toBeChecked();
  await expect(page.getByLabel('Room atmosphere')).not.toBeChecked();
  await expect(page.getByLabel('Volume')).toHaveValue('40');

  await page.getByRole('button', { name: 'Clear data' }).click();
  await page.getByRole('button', { name: 'Keep it' }).click();
  await expect(page.getByLabel('Volume')).toHaveValue('40');
  await page.getByRole('button', { name: 'Clear data' }).click();
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await expect(page.locator('html')).not.toHaveClass(/large-text|low-graphics/);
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
  const openSettings = () => page.getByRole('button', { name: 'Settings' }).click();
  const restore = page.getByRole('button', { name: 'Restore a backup' });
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
  await page.getByRole('button', { name: 'Save a backup' }).press('Enter');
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
  await expect(page.getByRole('button', { name: 'Keep it' })).toBeFocused();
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
  await page.getByRole('button', { name: 'Replace everything' }).press('Enter');
  await expect(page.getByRole('alert')).toContainText('Your progress has not changed.');
  expect(await read()).toEqual(current);

  await pick(path);
  await page.getByRole('button', { name: 'Replace everything' }).press('Enter');
  await expect(page.locator('html')).toHaveClass(/large-text/);
  expect(await read()).toEqual(saved);
});

test('terms explain themselves on hover, and a plan reaches the debrief and the printed report', async ({
  page,
}) => {
  // On a phone, Terms and Settings are inside the menu.
  await page.setViewportSize({ width: 1280, height: 720 });
  // Its first file uses a term, and it has enough problems for the missed ones to make a pattern.
  const caseDef = CASE_POOL.find((c) => c.id === 'clatterfield-thrum-2026')!;
  const [sf] = decodeCaseSolution(caseDef.encodedSolution).findings;
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);

  await page.locator(`[data-doc-id="${caseDef.initialDocumentIds[0]}"]`).click();
  const lines = page.locator('.white-sheet [data-pin-id]');
  await lines.nth(0).click();
  await lines.nth(1).click();
  await page.locator('.white-sheet [data-term]').first().hover();
  await expect(page.getByRole('tooltip')).toBeVisible();
  // A scroll event alone does not close the card. A scroll that moves the word does.
  const backdrop = page.locator('.sheet-backdrop');
  await backdrop.evaluate((el) => el.dispatchEvent(new Event('scroll')));
  await expect(page.getByRole('tooltip')).toBeVisible();
  await backdrop.evaluate((el) => el.scrollBy(0, el.scrollTop > 0 ? -40 : 40));
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await page.mouse.move(0, 0);
  await page.locator('.white-sheet [data-term]').first().hover();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);

  await page.getByRole('button', { name: 'Terms', exact: true }).click();
  await expect(page.locator('dialog')).toContainText('Self-assessment questionnaire');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).toHaveCount(0);

  await openTab(page, 'Report');
  const { claims, evidence, impacts } = caseDef.statementParts;
  await clipPins(page);
  await fillGap(page, 'evidence', evidence.find((e) => e.id === sf.evidencePartId)!.text);
  await fillGap(page, 'claim', claims.find((c) => c.id === sf.claimPartId)!.text);
  await fillGap(page, 'impact', impacts[0].text);
  await rateFinding(page);
  await page.getByText('What should happen next?').click();
  await page.locator('#treatment-select').selectOption('mitigate');
  await page.locator('#owner-select').selectOption('supplier');
  await saveFinding(page);
  await chooseVerdict(page);
  await fileReport(page);
  await readScore(page);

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
  await page.getByRole('button', { name: 'All cases' }).click();
  await pickUp(page, 'pass');
  await expect(page.getByTestId('weak-spots')).toContainText('You missed');
});

for (const width of [360, 1280]) {
  test(`${width}px wide: finished cases bring a promotion, souvenirs and email`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const record = page.getByRole('region', { name: 'Your track record' });
    const inbox = page.getByRole('region', { name: 'The post' });
    const souvenirs = page.getByRole('list', { name: 'Souvenirs from your clients' });
    const finish = async (caseId: string) => {
      await (await findCase(page, caseId)).click();
      await startWork(page);
      await chooseVerdict(page);
      await fileReport(page);
      const filed = await page
        .locator('.filing__front')
        .evaluate((el) => getComputedStyle(el).backgroundColor);
      await readScore(page);
      return filed;
    };
    const [first, second] = CASE_POOL.filter((c) => c.isShort);

    await expect(record).toHaveCount(0);
    await expect(page.getByText('Welcome to PaperMint.')).toBeVisible();
    await finish(first.id);
    await expect(page.getByTestId('debrief-career')).toContainText('Trainee Analyst');
    await page.getByRole('button', { name: 'All cases' }).click();
    await expect(page.getByText('Welcome to PaperMint.')).toHaveCount(0);
    await expect(souvenirs.getByRole('listitem')).toHaveCount(1);
    await expect(page.locator('#desk-post')).toHaveCount(0);
    await expect(page.locator('.office-desk')).toContainText('It is not a shelf.');

    // On an unsolved stamp, the hole paints the paper around itself so the cut stays see-through.
    const drawerColour = await (await findCase(page, second.id))
      .locator('.cover-picture > .cover-picture__hole')
      .evaluate((el) => getComputedStyle(el).boxShadow.match(/rgb\([^)]+\)(?= 0px 0px 0px \d+px)/)?.[0]);
    expect(drawerColour).toBeTruthy();
    expect(await finish(second.id)).toBe(drawerColour);
    await expect(page.getByTestId('debrief-career')).toContainText('Promoted to Junior Analyst');
    await page.getByRole('button', { name: 'All cases' }).click();
    await pickUp(page, 'pass');
    await expect(record).toContainText('Junior Analyst');
    await expect(souvenirs.getByRole('listitem')).toHaveCount(2);
    // A sealed letter lies on top of the pile, and is open the next time.
    const post = page.locator('#desk-post');
    await expect(post).toHaveAccessibleName('The post: 1 sealed');
    await post.click();
    await expect(record).toHaveCount(0);
    const letter = inbox.locator('.post-tray button');
    await expect(letter).toContainText('Sealed');
    await letter.click();
    await expect(page.getByRole('dialog')).toContainText(first.managerName);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(inbox.getByText('Sealed', { exact: true })).toHaveCount(0);
    await page.reload();
    await openLetterBook(page);
    await expect(inbox.locator('.inbox-list button')).toContainText('Opened');
    await pickUp(page, 'folders');
    await expect(page.getByRole('heading', { name: 'The pile' })).toBeInViewport();
    await expect(page.locator('.in-hand [data-case-id]')).toHaveCount(MAIN_GAME.length - 3);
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
    const [first, second] = mainCases.filter((c) => c.isShort);
    const [sf] = decodeCaseSolution(second.encodedSolution).findings;
    await page.setViewportSize({ width, height: 800 });
    await finishCases(page, [first.id]);
    await pinCaseInStorage(page, second.id);
    await page.goto('/');
    await startWork(page);
    await expect(page.getByLabel('File search')).toHaveCount(0);
    await page.locator('[data-doc-id]').first().click();
    const lines = page.locator('.white-sheet [data-pin-id]');
    await lines.nth(0).click();
    await lines.nth(1).click();
    await page.keyboard.press('Escape');

    await openTab(page, 'Report');
    const { claims, evidence: shows } = second.statementParts;
    for (const [claim, evidence] of [
      [claims.find((c) => c.id === sf.claimPartId)!.text, shows.find((e) => e.id === sf.evidencePartId)!.text],
      [claims.find((c) => c.id !== sf.claimPartId)!.text, shows.find((e) => e.id !== sf.evidencePartId)!.text],
    ]) {
      await page.locator('.report__tab', { hasText: /^New (finding|page)$/ }).click();
      await clipPins(page);
      await fillGap(page, 'evidence', evidence);
      await fillGap(page, 'claim', claim);
      await fillGap(page, 'impact', second.statementParts.impacts[0].text);
      await rateFinding(page);
      await saveFinding(page);
    }
    await chooseVerdict(page);
    await fileReport(page);
    await hearCommittee(page);

    const review = page.locator('.review');
    await expect(review).toContainText('Finding 1 of 2');
    await expect(review.locator('.review__stamp')).toHaveCount(0);
    const button = review.locator('.review__next');
    const place = async () => (await button.boundingBox())!.y;
    const before = await place();
    await expect(review).not.toContainText('/ 100');
    await expect(review.locator('.review__stamp')).toHaveText('Not quite');
    await fits(page);
    await expect(button).toHaveText('Next finding');
    expect(await place()).toBe(before);
    await button.click();
    await expect(review).toContainText('Finding 2 of 2');
    // A click during the pause stamps at once instead of moving on.
    await review.getByRole('button', { name: 'Stamp it' }).click();
    await expect(review.locator('.review__stamp')).toHaveCount(1);
    await review.getByRole('button', { name: 'See your score' }).click();

    await expect(page.getByTestId('debrief-career')).toContainText('New on your desk: File search.');
    const scoreText = (await page.getByTestId('debrief-score').textContent()) ?? '';
    const expectedScore = Number(/Score:\s*(\d+)/.exec(scoreText)![1]);
    const expectedNext = pickNextCase(mainCases, second, [first.id, second.id], expectedScore)!;
    const next = page.locator('#next-case');
    await expect(next).toContainText(expectedNext.briefLeadText);
    await fits(page);
    await expect(next.locator(`[data-case-id="${expectedNext.id}"]`)).toBeVisible();
    // Reloading the debrief never rerolls the offered Next case.
    await page.reload();
    await expect(page.locator('#next-case').locator(`[data-case-id="${expectedNext.id}"]`)).toBeVisible();
    await page.getByRole('button', { name: 'Next case' }).click();
    await expect(page.locator('.case-opening')).toBeVisible();
    await page.keyboard.press('Escape');
    await startWork(page);
    await expect(page.getByLabel('File search')).toBeVisible();
  });

  test(`${width}px wide: earned tools cover opened files only, and jump to the line`, async ({ page }) => {
    const caseDef = firstFull;
    const [docId, otherId] = caseDef.initialDocumentIds;
    const other = caseDef.documents.find((d) => d.id === otherId)!;
    const line = [...buildPinRegistry(caseDef).values()].find(
      (p) => p.sourceId === docId && p.text.length > 40
    )!;
    await page.setViewportSize({ width, height: 800 });
    await finishCases(page, mainCases.filter(c => c !== caseDef).slice(0, 10).map((c) => c.id));
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await startWork(page);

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
    await beside.getByRole('button', { name: 'Put back' }).click();
    await expect(beside).toHaveCount(0);
  });

  for (const done of [1, 5]) {
    test(`${width}px wide: after ${done} finished, two files open together in ${done < 5 ? 'full cases only' : 'every case'}`, async ({ page }) => {
      const short = CASE_POOL.filter((c) => c.isShort);
      const cases = [CASE_POOL.find((c) => !c.isShort)!, short[done]];
      await page.setViewportSize({ width, height: 800 });
      await finishCases(page, short.slice(0, done).map((c) => c.id));
      await page.goto('/');
      for (const caseDef of cases) {
        await (await findCase(page, caseDef.id)).click();
        await startWork(page);
        const [firstId, secondId] = caseDef.initialDocumentIds;
        const select = page.getByLabel('Open another file beside this one');
        await page.locator(`[data-doc-id="${firstId}"]`).click();
        await expect(page.locator('.white-sheet')).toHaveCount(1);
        await expect(select).toHaveCount(0);
        await page.keyboard.press('Escape');
        await page.locator(`[data-doc-id="${secondId}"]`).click();
        await expect(page.locator('.white-sheet')).toHaveCount(1);
        if (caseDef.isShort && done < 5) {
          await expect(select).toHaveCount(0);
        } else {
          await select.selectOption(firstId);
          await expect(page.locator('.white-sheet')).toHaveCount(2);
          for (const sheet of await page.locator('.white-sheet').all()) {
            await sheet.locator('[data-pin-id]').first().click();
            await expect(sheet.locator('[aria-pressed="true"]')).toHaveCount(1);
          }
          await fits(page);
        }
        await page.keyboard.press('Escape');
        await leaveCase(page);
      }
    });
  }

  test(`${width}px wide: the intake tray adds rules, ends after three mistakes and keeps the best`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Start a shift' }).click();
    const form = page.locator('.intake__form');
    const status = page.locator('.intake__top');
    const value = (label: string) =>
      form.locator('li button', { hasText: label }).locator('strong').textContent();
    /** Works out the bad line from the form alone, while only the first two rules are in force. */
    const badLine = async () => {
      const today = (await form.getByText(/^Today is/).textContent())!.replace('Today is ', '');
      const until = (await value('ISO 27001 certificate'))!.replace('Valid until ', '');
      if (Date.parse(until) < Date.parse(today)) return 'ISO 27001 certificate';
      const supplier = await form.locator('h2').textContent();
      return (await value('Certificate issued to')) === supplier ? null : 'Certificate issued to';
    };
    const answer = async (line: string | null) =>
      line
        ? form.locator('li button', { hasText: line }).click()
        : form.getByRole('button', { name: 'Pass this file' }).click();

    await expect(page.locator('.intake__rules li')).toHaveCount(2);
    for (let sorted = 1; sorted <= 4; sorted++) {
      await answer(await badLine());
      await expect(status).toContainText(`Sorted ${sorted},`);
      await expect(form.locator('[aria-disabled="true"]')).toHaveCount(0);
    }
    await expect(page.locator('.intake__rules li')).toHaveCount(3);
    await expect(page.locator('.intake__rule--new')).toContainText(INTAKE_RULES[2].text);
    const paper = form.locator('.intake__paper');
    const before = await paper.innerText();
    await page.getByRole('button', { name: 'All cases' }).click();
    await page.reload();
    await page.getByRole('button', { name: 'Open the tray' }).click();
    await expect(page.getByRole('button', { name: 'Start fresh' })).toBeVisible();
    await fits(page);
    await page.getByRole('button', { name: 'Resume shift' }).click();
    await expect(status).toContainText('Sorted 4, best 4. Mistakes: 0 of 3');
    await expect(page.locator('.intake__rules li')).toHaveCount(3);
    expect(await paper.innerText()).toBe(before);
    await fits(page);

    for (let mistakes = 0; mistakes < 3; ) {
      const lines = form.locator('li button');
      // At most one line is bad, so the first two lines cannot both be right.
      await lines.nth(0).click();
      await expect(form.locator('[aria-disabled="true"]').first()).toBeVisible();
      if (await form.getByRole('alert').isVisible()) {
        mistakes++;
        await expect(status).toContainText(`Mistakes: ${mistakes} of 3`);
        await form.getByRole('alert').getByRole('button').click();
      } else {
        await expect(form.locator('[aria-disabled="true"]')).toHaveCount(0);
      }
    }
    await expect(page.getByText('Shift over')).toBeVisible();
    await fits(page);
    const score = await page.locator('.intake__end .display-hero').textContent();
    await page.getByRole('button', { name: 'All cases' }).click();
    await expect(page.getByText(`Your best: ${score}`)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Start a shift' })).toBeVisible();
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
  await startWork(page);
  for (const pin of [dull, telling]) {
    await page.locator(`[data-doc-id="${pin.sourceId}"]`).click();
    await page.locator(`[data-pin-id="${pin.pinId}"]`).click();
    await page.keyboard.press('Escape');
  }
  await openTab(page, 'Interviews');
  await bookMeeting(page, caseDef.people.length > 1 ? person.name : undefined);
  const hush = page.locator('.room-hush');
  await showPaper(page, dull.text);
  await expect(page.getByText(person.defaultPinReaction)).toBeVisible();
  await expect(hush).toHaveCount(0);
  await showPaper(page, telling.text);
  await expect(hush).toHaveCount(1);
  await expect(hush).toHaveCount(0);
});

test('the light follows the working day, and a new day shows its card', async ({ page }) => {
  const caseDef = CASE_POOL.find((c) => !c.isShort && c.documentRequests[0].slotCost === 1)!;
  const { days, slotsPerDay } = caseDef.schedule;
  const room = page.locator('html');
  const card = page.locator('.day-card');
  const ask = page.getByRole('button', { name: 'Request file' });
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  await expect(room).toHaveAttribute('data-light', 'morning');

  await patchSave(page, caseDef.id, { slotsSpent: slotsPerDay - 1 });
  await expect(room).toHaveAttribute('data-light', 'evening');
  const asked = await ask.count();
  await ask.first().click();
  await expect(card).toContainText(days[1], { ignoreCase: true });
  // The key only sends the card away. It does not press the button that has the focus under it.
  await page.keyboard.press('Enter');
  await expect(card).toHaveCount(0);
  await expect(page.locator('.white-sheet')).toHaveCount(0);
  await expect(ask).toHaveCount(asked - 1);
  await expect(room).toHaveAttribute('data-light', 'morning');
  await expect(page.locator('.planner [aria-current="date"]')).toContainText(days[1], { ignoreCase: true });

  // The player can choose the light, and it stays after a reload.
  await openMenu(page);
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByLabel('Light in the office').selectOption('evening');
  await page.reload();
  await expect(room).toHaveAttribute('data-light', 'evening');
});

for (const isLast of [false, true]) {
  test(`a meeting that ends ${isLast ? 'the last day' : 'a day'} is not covered, and the card comes on leaving it`, async ({ page }) => {
    const caseDef = CASE_POOL.find((c) => !c.isShort && c.people[0].slotCost === 1)!;
    const { days, slotsPerDay } = caseDef.schedule;
    const card = page.locator('.day-card');
    await pinCaseInStorage(page, caseDef.id);
    await page.goto('/');
    await startWork(page);
    await patchSave(page, caseDef.id, { slotsSpent: (isLast ? days.length : 1) * slotsPerDay - 1 });
    await openTab(page, 'Interviews');
    await bookMeeting(page, caseDef.people[0].name);
    // Longer than the 700 ms before a card.
    await page.waitForTimeout(1200);
    await expect(card).toHaveCount(0);
    await page.getByRole('button', { name: caseDef.people[0].questions[0].prompt }).click();

    await openTab(page, isLast ? 'Report' : 'Desk');
    await expect(card).toContainText(isLast ? 'Time is up' : days[1], { ignoreCase: true });
    await page.keyboard.press('Enter');
    await expect(card).toHaveCount(0);
    await openTab(page, 'Interviews');
    await openTab(page, 'Board');
    await expect(card).toHaveCount(0);
  });
}

test('the tea lasts for five papers that bring out nothing, and the next day brings a fresh cup', async ({
  page,
}) => {
  const caseDef = CASE_POOL.find((c) => !c.isShort)!;
  const [person] = caseDef.people;
  const triggers = new Set(person.pinReactions.flatMap((r) => r.triggerPinIds));
  const dull = [...buildPinRegistry(caseDef).values()].find(
    (p) =>
      caseDef.initialDocumentIds.includes(p.sourceId) &&
      !(p.cellIds ?? [p.pinId]).some((id) => triggers.has(id))
  )!;
  await pinCaseInStorage(page, caseDef.id);
  await page.goto('/');
  await startWork(page);
  await page.locator(`[data-doc-id="${dull.sourceId}"]`).click();
  await page.locator(`[data-pin-id="${dull.pinId}"]`).click();
  await page.keyboard.press('Escape');
  await openTab(page, 'Interviews');
  await bookMeeting(page);
  for (let left = TEA_SIPS; left > 0; left--) {
    await expect(page.getByRole('img', { name: `Tea: ${left} of ${TEA_SIPS} sips left` })).toBeVisible();
    await showPaper(page, dull.text);
  }
  await expect(page.getByRole('heading', { name: 'The tea is finished' })).toBeVisible();
  await expect(page.locator('.show .strip')).toHaveCount(0);
  await expect(page.locator('#active-interview-heading')).toBeFocused();
  // Questions are still welcome.
  await page.getByRole('button', { name: person.questions[0].prompt }).click();
  await expect(page.locator('.interview-entry').last()).toContainText(person.questions[0].response);

  await patchSave(page, caseDef.id, { slotsSpent: caseDef.schedule.slotsPerDay });
  await openTab(page, 'Interviews');
  await expect(page.getByRole('img', { name: `Tea: ${TEA_SIPS} of ${TEA_SIPS} sips left` })).toBeVisible();
  await expect(page.locator('.show .strip')).toHaveCount(1);
});

for (const width of [360, 1280]) {
  test(`${width}px wide: the startup leaf lands on the logo, and plays again only after time away`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const startup = page.locator('.startup');
    const heading = page.getByRole('heading', { name: 'PaperMint' });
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
      const logo = document.querySelector('.home__head [data-mint-logo]')!;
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
  await pauseAnimations(page);
  await page.mouse.click(200, 200);
  await expect(page.locator('.startup')).toHaveCount(0);
});

test('the startup leaf leaves by itself, and never comes with less motion', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.removeItem('papermint:last-seen:v1'));
  await page.goto('/');
  await expect(page.locator('.startup')).toBeVisible();
  await expect(page.locator('.startup')).toHaveCount(0, { timeout: 8000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'PaperMint' })).toBeVisible();
  await expect(page.locator('.startup')).toHaveCount(0);
});

test('choices, writing, sections and dialogs make a sound, and the room can be switched off', async ({
  page,
}) => {
  // On a phone, Terms and Settings are inside the menu.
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
  await pinCaseInStorage(page, firstFull.id);
  await page.goto('/');
  await startWork(page);

  // Room atmosphere starts when enabled, stops cleanly when switched off, and never ticks while idle.
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByLabel('Room atmosphere').uncheck();
  await page.waitForTimeout(200);
  const whileOff = await started();
  await page.getByLabel('Room atmosphere').check();
  await expect.poll(started, { timeout: 2000 }).toBeGreaterThan(whileOff + 3);
  await page.getByLabel('Room atmosphere').uncheck();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.waitForTimeout(300);
  const quiet = await started();
  await page.waitForTimeout(1500);
  expect(await started()).toBe(quiet);

  const makesSound = async (act: () => Promise<unknown>) => {
    const count = await started();
    await act();
    await expect.poll(started).toBeGreaterThan(count);
  };
  for (const tab of ['Board', 'Interviews', 'Report'] as const) {
    await makesSound(() => openTab(page, tab));
  }
  await page.locator('.report__tab--verdict').click();
  await makesSound(() => page.getByRole('radio', { name: /Reject/ }).click());
  await makesSound(() => page.locator('#rationale-textarea').pressSequentially('a'));
  await makesSound(() => page.getByRole('button', { name: 'Terms' }).click());
  await makesSound(() => page.keyboard.press('Escape'));
});

test('hidden things can be found, stay found, and show above an open dialog', async ({ page }) => {
  const note = page.locator('.secret-note');
  const shelf = page.locator('.secret-shelf');
  await page.goto('/');
  await expect(shelf).toHaveCount(0);

  await page.locator('.ladybird').click();
  await expect(note).toContainText('A ladybird in the mint');
  await expect(note).not.toContainText('of 10');
  await expect(note).not.toContainText('You found something');
  await page.locator('.office-cat').click();
  await expect(note).toContainText('Ledger, the office cat');
  await expect(note).not.toContainText('of 10');
  await page.locator('.office-cat').click();
  await expect(note).toContainText('Still here');
  await expect(note).not.toContainText('of 10');

  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'radiator' }).click();
  await expect(note).toContainText('Clank.');
  const onTop = await note.evaluate((el) => {
    const { left, top, width, height } = el.getBoundingClientRect();
    return el.matches(':popover-open') && width > 0 && top >= 0 && left >= 0 && height > 0;
  });
  expect(onTop).toBe(true);

  await page.reload();
  await expect(shelf.getByRole('listitem')).toHaveCount(3);
  await expect(shelf).not.toContainText('of 10');
  await expect(shelf).not.toContainText('Ask Noor for a hint');

  await page.getByRole('button', { name: 'Start a shift' }).click();
  await page.getByRole('button', { name: 'A folded corner' }).click();
  await expect(note).toContainText('Wilbur’s doodle');
  await expect(note).not.toContainText('of 10');
  await expect(page.locator('.intake__top')).toContainText('Mistakes: 0 of 3');
  await page.getByRole('button', { name: 'All cases' }).click();

  // Finds that take several clicks on the way into a case.
  const pile = CASE_POOL.find((c) => c.initialDocumentIds.length > 3)!;
  await (await findCase(page, pile.id)).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'underneath' }).click();
  await expect(note).toContainText('Half a crossword');
  await expect(note).not.toContainText('of 10');
  await startWork(page);
  for (let i = 0; i < 5; i++) await page.locator('.cozy-prop-btn').click();
  await expect(note).toContainText('Wilbur’s pound');
  await expect(note).not.toContainText('of 10');
  for (let i = 0; i < 3; i++) await page.locator('.planner .hidden-button').click();
  await expect(note).toContainText('An early deadline');
  await expect(note).not.toContainText('of 10');
});

for (const width of [360, 1280]) {
  test(`${width}px wide: souvenirs can be clicked, thrown and introduced to each other`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await finishCases(page, [
      'clatterfield-thrum-2026',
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
    // The shelf says nothing until somebody touches it.
    await expect(shelf.locator('.souvenir-shelf__status')).toBeEmpty();

    await souvenir(/Gerald, the big goat/).click();
    await expect(shelf.getByRole('status')).toContainText('eaten your ticket');
    await expect(souvenir(/Gerald, the big goat/)).toHaveAttribute('aria-pressed', 'true');
    await souvenir(/Gerald, the big goat/).click();
    await expect(souvenir(/Gerald, the big goat/)).toHaveAttribute('aria-pressed', 'false');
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

    await page.reload();

    // Opening the Curio cabinet reveals the Friends notes record and lets players curate the shelf.
    await shelf.getByRole('button', { name: /Curio cabinet/ }).click();
    const cabinet = page.getByRole('dialog', { name: 'Curio cabinet' });
    await expect(cabinet).toBeVisible();
    await expect(cabinet).toContainText('Friends found: 1.');
    await cabinet.getByRole('tab', { name: /Friends notes/ }).click();
    await expect(cabinet).toContainText('He is stuffed, thank you.');
    await cabinet.getByRole('tab', { name: /Cabinet & ledge/ }).click();
    await cabinet.getByRole('button', { name: /Remove .*Gerald, the big goat.* from your shelf/i }).click();
    await cabinet.getByRole('button', { name: 'Close' }).click();
    await expect(shelf.getByRole('list', { name: 'Souvenirs from your clients' }).getByRole('listitem')).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test('the curio cabinet names no pair, and answers a wrong guess with three cubbies', async ({ page }) => {
  await finishCases(page, [
    'clatterfield-thrum-2026',
    'fettlemere-2027',
    'skarrow-nightfold-2026',
    'tansy-row-limebox-2027',
    'whiskerlight-suites-2027',
    'kilnavrach-gauger-2027',
  ]);
  await page.goto('/');
  await page.locator('.souvenir-shelf').getByRole('button', { name: /Curio cabinet/ }).click();
  const cabinet = page.getByRole('dialog', { name: 'Curio cabinet' });
  const cubby = (id: string) => cabinet.locator(`[data-cubby="${id}"] .curio-cubby__pick`);
  const stirring = cabinet.locator('.curio-cubby--stirs');
  const introduce = cabinet.getByRole('button', { name: 'Introduce them' });
  await cabinet.getByRole('button', { name: 'Tidy ledge' }).click();

  // Neither one keepsake nor two strangers give anything away until they are introduced.
  await cubby('clatterfield-thrum-2026').click();
  await cubby('tansy-row-limebox-2027').click();
  await expect(introduce).toBeVisible();
  await expect(stirring).toHaveCount(0);
  await introduce.click();
  await expect(cabinet.getByRole('status')).toContainText('He would not mind watching somebody who does. Somebody in the cubbies');
  await expect(stirring).toHaveCount(3);
  await expect(cabinet.locator('[data-cubby="whiskerlight-suites-2027"]')).toHaveClass(/stirs/);

  // A second wrong guess leaves the same keepsake looking, with its wish in sight.
  await cubby('clatterfield-thrum-2026').click();
  await cubby('skarrow-nightfold-2026').click();
  await expect(cabinet.getByRole('status')).toContainText('The Alderman has not eaten');
  await introduce.click();
  await expect(cabinet.getByRole('status')).toContainText('They are polite about it. The Alderman');
  await expect(cabinet.locator('[data-cubby="whiskerlight-suites-2027"]')).toHaveClass(/stirs/);

  // A friend that has not come in yet stirs nothing.
  await cabinet.getByRole('button', { name: 'Tidy ledge' }).click();
  await cubby('clatterfield-thrum-2026').click();
  await cubby('kilnavrach-gauger-2027').click();
  await introduce.click();
  await expect(cabinet.getByRole('status')).toContainText('Nobody like that has come in yet.');
  await expect(stirring).toHaveCount(0);

  await cabinet.getByRole('button', { name: 'Tidy ledge' }).click();
  await cubby('tansy-row-limebox-2027').click();
  await cubby('whiskerlight-suites-2027').click();
  await introduce.click();
  await expect(cabinet.getByRole('status')).toContainText('He is stuffed, thank you.');
  await expect(introduce).toHaveCount(0);
});

/** The names of the case files that the page asks for. */
function watchCaseFiles(page: Page): string[] {
  const files: string[] = [];
  page.on('request', (r) => {
    const name = /\/assets\/((?:case|short|realCase)\w*)-[^/]+\.js$/.exec(r.url())?.[1];
    if (name) files.push(name);
  });
  return files;
}

/** The case in `case/case04.ts` */
const CASE_04_ID = 'clatterfield-thrum-2026';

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
  await pickUp(page, 'archive');
  // And the last case, which the main game has earned
  await expect(page.locator('[data-case-id]')).toHaveCount(CASE_POOL.length - MAIN_GAME.length + 1);
  await pickUp(page, 'week');
  await expect(page.locator('.office-week [data-case-id]')).toHaveCount(MAIN_GAME.length);
  await pickUp(page, 'pass');
  await expect(page.locator('.pass')).toContainText('Managing Partner');
  await expect(page.getByTestId('weak-spots')).toContainText(`You missed ${told.length} of ${told.length}`);
  await expect(
    page.getByRole('list', { name: 'Souvenirs from your clients' }).getByRole('listitem')
  ).toHaveCount(4);
  await page.locator('.souvenir-shelf').getByRole('button', { name: /Curio cabinet/ }).click();
  await expect(
    page.getByRole('list', { name: 'All collected souvenirs' }).getByRole('listitem')
  ).toHaveCount(CASE_POOL.length);
  await page.keyboard.press('Escape');
  await openLetterBook(page);
  await expect(page.locator('.inbox-list').getByRole('listitem')).toHaveCount(told.length);
  await page.waitForLoadState('networkidle');
  expect(files).toEqual([]);

  // Opening a letter with a review fetches only that case's chunk on demand.
  const ghost = told.find(c => c.id === 'dapplemere-beckon-2028')!;
  const { approve } = decodeCaseSolution(ghost.encodedSolution).aftermath!;
  await page.locator('.inbox-list button').filter({ hasText: approve.subject }).click();
  await expect(page.getByRole('dialog')).toContainText(approve.body[0]);
  await page.keyboard.press('Escape');
  await page.waitForLoadState('networkidle');
  expect(files).toEqual(['case15']);

  // The papers brought in by the letter can still be opened without a connection.
  await page.context().setOffline(true);
  await (await findCase(page, ghost.id)).press('Enter');
  await page.keyboard.press('Escape');
  await expect(page.locator('.brief__words')).toBeVisible();
  await leaveCase(page);
  await page.context().setOffline(false);

  await pickUp(page, 'archive');
  await (await findCase(page, CASE_04_ID)).click();
  await expect(page.locator('.brief__words')).toBeVisible();
  expect(files).toEqual(['case15', 'case04']);
});

test('a case that does not load can be left or tried again, and a reload resumes it', async ({ page }) => {
  const caseDef = CASE_POOL.find((c) => c.id === CASE_04_ID)!;
  const tile = page.locator(`[data-case-id="${caseDef.id}"]`);
  const caseFile = '**/assets/case04-*.js';
  const failed = page.getByRole('alert').filter({ hasText: 'This case did not load.' });
  // Open the archive so case04 is available from the case list.
  await finishCases(page, mainCases.map((c) => c.id));
  await page.route(caseFile, (route) => route.abort());
  await page.goto('/');
  await pickUp(page, 'archive');
  await tile.click();
  await expect(failed).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'All cases' }).click();
  await expect(tile).not.toContainText('In progress');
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
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Opening the folder…' })).toBeVisible();
  await expect(page.getByRole('heading', { name: caseDef.title })).toBeVisible();
  await expect(failed).toHaveCount(0);
  send();
  await startWork(page);
  await page.locator('[data-doc-id]').first().click();
  await page.locator('.white-sheet [data-pin-id]').first().click();
  await page.keyboard.press('Escape');

  await page.reload();
  await expect(deskHeading(page)).toBeVisible();
  await expect(page.locator('.nav-tab', { hasText: 'Board' })).toContainText('1');
});
