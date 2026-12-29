import { expect, test, type Page } from '@playwright/test';
import { CASE_POOL } from '../../case/all';
import { CASE_18 } from '../../case/case18';
import { REPLAY_LOADERS } from '../../case/index';
import { SHORT_19 } from '../../case/short19';
import { SHORT_20 } from '../../case/short20';
import { SHORT_24 } from '../../case/short24';
import {
  CASE_RESULTS_STORAGE_KEY,
  COMPLETED_CASES_STORAGE_KEY,
  type CaseResult,
} from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { FRIENDS, FRIENDS_KEY } from '../../src/engine/friends';
import { caseSlot, createInitialGameState, STORAGE_PREFIX } from '../../src/engine/storage';
import { chooseVerdict, deskHeading, fileReport, leaveCase, readScore, startWork } from './play';

const tally = { heldUp: 1, total: 1 };
const finishedResult = (verdict: CaseResult['verdict'] = 'approve'): CaseResult => ({
  score: 100,
  caught: 1,
  totalFindings: 1,
  wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  verdict,
  aftermathTold: true,
  aftermathRead: true,
});

function watchChunks(page: Page): string[] {
  const loaded: string[] = [];
  page.on('request', (req) => {
    const match = /\/assets\/((?:case|short|realCase)\w*)-[^/]+\.js$/.exec(req.url());
    if (match) loaded.push(match[1]);
  });
  return loaded;
}

test('cached and interrupted loading, stale-load cancellation, damaged fresh-version recovery and link isolation', async ({
  page,
}) => {
  test.slow();
  const fresh20 = await REPLAY_LOADERS.find((r) => r.caseId === SHORT_20.id)!.load();
  const origSlot = caseSlot(SHORT_20.id);
  const freshSlot = caseSlot(SHORT_20.id, 1);

  const origState = {
    ...createInitialGameState(SHORT_20),
    hasCompletedIntro: true,
    draftRationale: 'Original papers draft.',
  };
  const freshState = {
    ...createInitialGameState(fresh20),
    hasCompletedIntro: true,
    draftRationale: 'Fresh papers draft.',
  };

  await page.goto('/');
  await page.evaluate(
    ([cKey, rKey, prefix, id1, id2, sOrig, sFresh, vOrig, vFresh, result]) => {
      localStorage.setItem(cKey, JSON.stringify([id1, id2]));
      localStorage.setItem(rKey, JSON.stringify({ [id1]: result, [id2]: result }));
      localStorage.setItem(prefix + sOrig, JSON.stringify(vOrig));
      localStorage.setItem(prefix + sFresh, JSON.stringify(vFresh));
    },
    [
      COMPLETED_CASES_STORAGE_KEY,
      CASE_RESULTS_STORAGE_KEY,
      STORAGE_PREFIX,
      SHORT_20.id,
      CASE_18.id,
      origSlot,
      freshSlot,
      origState,
      freshState,
      finishedResult(),
    ] as const
  );
  await page.reload();

  // 1. Open original version first so its module and state are cached, then return to All cases.
  await page.locator(`[data-case-id="${origSlot}"]`).click();
  await page.keyboard.press('Escape');
  await expect(deskHeading(page)).toBeVisible();
  await leaveCase(page);

  // 2. Abort fresh-version chunk download: must never fall back to the cached original papers.
  const fresh20Pattern = '**/assets/short20v1-*.js';
  await page.route(fresh20Pattern, (route) => route.abort());
  await page.locator(`[data-case-id="${freshSlot}"]`).click();
  await expect(page.getByRole('heading', { name: `${SHORT_20.title} · Fresh version` })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('This version did not load. Your save is safe.');
  expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_PREFIX + origSlot)).toContain(
    'Original papers draft.'
  );
  expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_PREFIX + freshSlot)).toContain(
    'Fresh papers draft.'
  );

  // 3. Unblock with a delay and click Try again -> reloads into fresh version with its own saved draft.
  await page.unroute(fresh20Pattern);
  let releaseFresh20 = () => {};
  const holdFresh20 = new Promise<void>((resolve) => {
    releaseFresh20 = resolve;
  });
  await page.route(fresh20Pattern, async (route) => {
    await holdFresh20;
    await route.continue();
  });
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Opening the folder…' })).toBeVisible();
  releaseFresh20();
  await expect(deskHeading(page)).toBeVisible();
  await expect(page.locator('main')).toContainText('Fresh version');
  await page.unroute(fresh20Pattern);

  // 4. Slow fresh load interrupted by a direct link to the original never lets the stale chunk hijack.
  await leaveCase(page);
  const fresh18Pattern = '**/assets/case18v1-*.js';
  let releaseFresh18 = () => {};
  const holdFresh18 = new Promise<void>((resolve) => {
    releaseFresh18 = resolve;
  });
  await page.route(fresh18Pattern, async (route) => {
    await holdFresh18;
    await route.continue();
  });
  await page.getByRole('button', { name: `Try a fresh version of ${CASE_18.title}` }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Opening the folder…' })).toBeVisible();
  await page.evaluate((id) => {
    window.location.hash = `case=${id}`;
  }, CASE_18.id);
  await expect(page.locator('.brief__words')).toContainText(CASE_18.briefLeadText);
  releaseFresh18();
  await page.waitForTimeout(200);
  await expect(page.locator('.brief__words')).toContainText(CASE_18.briefLeadText);
  await expect(page.getByText('Fresh version', { exact: true })).toHaveCount(0);
  await page.unroute(fresh18Pattern);

  // 5. Damaged fresh-version save shows DamagedSave and recovers without disturbing the original save.
  await leaveCase(page);
  await page.evaluate(
    (k) => localStorage.setItem(k, '{"caseId":"cobbletrack-laneslip-2028","replayVersion":1'),
    STORAGE_PREFIX + freshSlot
  );
  await page.reload();
  await page.getByRole('button', { name: `Try a fresh version of ${SHORT_20.title}` }).click();
  await expect(page.getByRole('heading', { name: 'This save cannot be read' })).toBeVisible();
  await expect(page.locator('main')).toContainText(`${SHORT_20.title} · Fresh version`);
  await page.getByRole('button', { name: 'Start again', exact: true }).click();
  await page.getByRole('button', { name: 'Delete and start again' }).click();
  await expect(page.locator('.brief__words')).toContainText(fresh20.briefLeadText);
  expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_PREFIX + origSlot)).toContain(
    'Original papers draft.'
  );

  // 6. Replay-suffixed URL hash is never treated as a valid direct case link.
  await leaveCase(page);
  await page.goto(`/#case=${freshSlot}`);
  await expect(page.getByText('That link does not match any case.')).toBeVisible();
});

for (const width of [360, 1280]) {
  test.describe(`Previously completed career, last folder and built-UI neutrality · ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, hasTouch: width === 360 });

    test('preserves a 34-case Managing Partner career, opens new content after promotion and finishes the 42nd folder', async ({
      page,
    }) => {
      test.slow();
      const original34 = CASE_POOL.slice(0, 34);
      const added8Ids = CASE_POOL.slice(34).map((c) => c.id);
      const old17Friends = FRIENDS.slice(0, 17).map((f) => f.id);
      const results34 = Object.fromEntries(original34.map((c) => [c.id, finishedResult()]));

      await page.goto('/');
      await page.evaluate(
        ([cKey, rKey, fKey, ids, results, friends]) => {
          localStorage.setItem(cKey, JSON.stringify(ids));
          localStorage.setItem(rKey, JSON.stringify(results));
          localStorage.setItem(fKey, JSON.stringify(friends));
        },
        [
          COMPLETED_CASES_STORAGE_KEY,
          CASE_RESULTS_STORAGE_KEY,
          FRIENDS_KEY,
          original34.map((c) => c.id),
          results34,
          old17Friends,
        ] as const
      );
      await page.reload();

      // 1. Pre-Task-4 Managing Partner keeps title, £90,000 salary, 34 souvenirs and all 17 original pairs.
      const pass = page.locator('.pass');
      await expect(pass).toContainText('Managing Partner');
      await expect(pass).toContainText('£90,000');
      await expect(page.locator('.souvenir-shelf [data-souvenir]')).toHaveCount(34);
      await expect(page.locator('.souvenir-shelf')).toContainText(`Friends found: 17 of ${FRIENDS.length}.`);
      await expect(page.locator('.career__notes')).not.toContainText('last folder in the cabinet');

      // 2. Pick one for me surfaces one of the 8 new unfinished folders.
      await page.getByRole('button', { name: 'Pick one for me' }).click();
      await page.keyboard.press('Escape');
      await expect(page.locator('.brief__words')).toBeVisible();
      const pickedId = await page.evaluate(() => localStorage.getItem('papermint:active-case-id:v1'));
      expect(added8Ids).toContain(pickedId);
      await leaveCase(page);

      // 3. Finish a new case after promotion (short19): stays Managing Partner, gains souvenir & raise, unlocks fresh version.
      await page.locator(`[data-case-id="${SHORT_19.id}"]`).click();
      await page.keyboard.press('Escape');
      await startWork(page);
      await chooseVerdict(page, 0);
      await fileReport(page);
      await readScore(page);
      await expect(page.getByTestId('debrief-career')).toContainText('Managing Partner');
      await expect(page.getByTestId('debrief-career')).toContainText('£90,500');
      await expect(page.getByRole('button', { name: `Try a fresh version of ${SHORT_19.title}` })).toBeVisible();
      await leaveCase(page);
      await expect(page.locator('.souvenir-shelf [data-souvenir]')).toHaveCount(35);

      // 4. Complete the 42nd (last) folder when 41 are finished.
      const first41 = CASE_POOL.filter((c) => c.id !== SHORT_24.id);
      const results41 = Object.fromEntries(first41.map((c) => [c.id, finishedResult()]));
      await page.evaluate(
        ([cKey, rKey, ids, results]) => {
          localStorage.setItem(cKey, JSON.stringify(ids));
          localStorage.setItem(rKey, JSON.stringify(results));
        },
        [
          COMPLETED_CASES_STORAGE_KEY,
          CASE_RESULTS_STORAGE_KEY,
          first41.map((c) => c.id),
          results41,
        ] as const
      );
      await page.reload();
      await page.getByRole('button', { name: 'Pick one for me' }).click();
      await page.keyboard.press('Escape');
      await expect(page.locator('.brief__words')).toContainText(SHORT_24.briefLeadText);
      await startWork(page);
      await chooseVerdict(page, 2);
      await fileReport(page);
      await readScore(page);
      // No next case after the last folder.
      await expect(page.getByRole('heading', { name: 'Next case' })).toHaveCount(0);
      await leaveCase(page);

      await expect(page.locator('.career__notes')).toContainText(
        'That was the last folder in the cabinet. I have checked behind it.'
      );
      await expect(page.locator('.souvenir-shelf [data-souvenir]')).toHaveCount(CASE_POOL.length);
      await expect(page.locator('.inbox-list button')).toHaveCount(CASE_POOL.length);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  });
}

test('built UI preserves lazy chunk isolation and pre-debrief DOM neutrality across sound, faulty and fresh cases', async ({
  page,
}) => {
  const chunks = watchChunks(page);
  await page.goto('/');
  await page.evaluate(
    ([cKey, rKey, id, result]) => {
      localStorage.setItem(cKey, JSON.stringify([id]));
      localStorage.setItem(rKey, JSON.stringify({ [id]: result }));
    },
    [COMPLETED_CASES_STORAGE_KEY, CASE_RESULTS_STORAGE_KEY, SHORT_20.id, finishedResult()] as const
  );
  await page.reload();
  chunks.length = 0;

  // Drawer shows all 42 investigations with zero lazy case or replay chunks loaded upfront.
  await expect(page.locator('[data-case-id]')).toHaveCount(CASE_POOL.length);
  await page.waitForLoadState('networkidle');
  expect(chunks).toEqual([]);

  // Sound and faulty folders share identical structure and neutral attributes in the built drawer.
  const folderSignature = async (id: string) =>
    page.locator(`[data-case-id="${id}"]`).evaluate((el) => ({
      className: el.className,
      attrs: el.getAttributeNames().filter((a) => a !== 'data-case-id').sort(),
    }));
  expect(await folderSignature(SHORT_19.id)).toEqual(await folderSignature(SHORT_24.id));

  // Verify live document DOM neutrality and separate chunk downloads for sound, faulty and fresh replay editions.
  const fresh20 = await REPLAY_LOADERS.find((r) => r.caseId === SHORT_20.id)!.load();
  const inspectCase = async (
    target: { id: string; replayVersion?: number; expectedChunk: string },
    findingPinIds: Set<string>
  ) => {
    if (target.replayVersion) {
      await page.getByRole('button', { name: `Try a fresh version of ${SHORT_20.title}` }).click();
    } else {
      await page.locator(`[data-case-id="${target.id}"]`).click();
      await page.keyboard.press('Escape');
    }
    await startWork(page);
    expect(chunks).toContain(target.expectedChunk);

    await page.locator('[data-doc-id]').first().click();
    const sheetPins = await page.locator('.white-sheet [data-pin-id]').evaluateAll((els) =>
      els.map((el) => ({
        pinId: el.getAttribute('data-pin-id')!,
        className: el.className,
        attrs: el.getAttributeNames().sort(),
        tag: el.tagName,
      }))
    );
    expect(sheetPins.length).toBeGreaterThan(0);
    for (const pin of sheetPins) {
      expect(pin.pinId).not.toMatch(/clue|finding|important|hint|secret|answer|herring/i);
      for (const attr of pin.attrs) {
        expect(attr).not.toMatch(/clue|finding|important|hint|secret|answer|herring/i);
      }
    }
    const important = sheetPins.filter((p) => findingPinIds.has(p.pinId));
    const routine = sheetPins.filter((p) => !findingPinIds.has(p.pinId));
    if (important.length > 0 && routine.length > 0) {
      const sameTagRoutine = routine.find((r) => r.tag === important[0].tag);
      if (sameTagRoutine) {
        expect(important[0].className).toBe(sameTagRoutine.className);
        expect(important[0].attrs).toEqual(sameTagRoutine.attrs);
      }
    }
    await page.keyboard.press('Escape');
    await leaveCase(page);
  };

  await inspectCase({ id: SHORT_19.id, expectedChunk: 'short19' }, new Set());
  await inspectCase(
    { id: SHORT_20.id, expectedChunk: 'short20' },
    new Set(decodeCaseSolution(SHORT_20.encodedSolution).findings.flatMap((f) => f.evidenceGroups.flatMap((g) => g.pinIds)))
  );
  await inspectCase(
    { id: SHORT_20.id, replayVersion: 1, expectedChunk: 'short20v1' },
    new Set(decodeCaseSolution(fresh20.encodedSolution).findings.flatMap((f) => f.evidenceGroups.flatMap((g) => g.pinIds)))
  );
  expect(chunks).toEqual(['short19', 'short20', 'short20v1']);
});
