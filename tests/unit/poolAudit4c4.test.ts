import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { CASE_LOADERS, REPLAY_LOADERS } from '../../case/index';
import { loadCase, PLAYABLE_CASES } from '../../src/activeCase';
import { COVERS } from '../../src/components/covers';
import { SOUVENIRS } from '../../src/components/souvenirArt';
import { deliverOutstandingMail, readAftermath, readInbox } from '../../src/engine/aftermath';
import { DESK_TOOLS, latestNote, raiseFor, readCareer, readCareerStep } from '../../src/engine/career';
import { caseLink, takeLinkedCaseId } from '../../src/engine/caseLink';
import {
  loadCaseResults,
  markCaseCompleted,
  pickNextCase,
  pickRandomCase,
  recordFirstResult,
  type CaseResult,
} from '../../src/engine/caseSelector';
import { summariseCase } from '../../src/engine/caseSummary';
import { decodeCaseSolution } from '../../src/engine/codec';
import { listDates } from '../../src/engine/deskTools';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import { findFriends, FRIENDS, FRIENDS_KEY, loadMet } from '../../src/engine/friends';
import { caseSlot } from '../../src/engine/storage';
import { validateCase } from '../../src/engine/validator';
import type { CaseDefinition, PlayerFinding, PlayerSubmission } from '../../src/engine/types';

const REPLAY_CASES = await Promise.all(REPLAY_LOADERS.map((r) => r.load()));
const ALL_PAPERS: readonly CaseDefinition[] = [...CASE_POOL, ...REPLAY_CASES];

const ORIGINAL_34_COUNT = 34;
const ORIGINAL_17_PAIRS = [
  ['savings', 'varnwick-claimflow-2026', 'kevin-thrupling-it-2027'],
  ['watering', 'keldmoor-weirpulse-2026', 'haverthwick-bellglass-2027'],
  ['light', 'merrowby-lanternpost-2026', 'long-patience-leadsman-2028'],
  ['access', 'clatterfield-thrum-2026', 'latchmoor-gates-2027'],
  ['time', 'skarrow-nightfold-2026', 'fettlemere-2027'],
  ['dinner', 'tansy-row-limebox-2027', 'whiskerlight-suites-2027'],
  ['departure', 'whimbrel-eiderdown-2027', 'kindlewick-2027'],
  ['tasting', 'kilnavrach-gauger-2027', 'duskwarden-2027'],
  ['delivery', 'weathervane-alight-2027', 'heftmoor-clearance-2027'],
  ['loan', 'ropewalk-headword-2027', 'tetherby-2027'],
  ['juggling', 'sawdust-ledger-2027', 'hoppertide-feeders-2027'],
  ['seaside', 'tidemark-tills-2027', 'hollerby-bookings-2027'],
  ['staff', 'whoseley-gorilla-2028', 'wickersedge-2028'],
  ['soil', 'tithewright-rowkeeper-2028', 'tuftally-2028'],
  ['lamp', 'dapplemere-beckon-2028', 'osierworks-paperfleet-2028'],
  ['signal', 'wrackholm-ebbward-2028', 'vesperline-skystave-2028'],
  ['lullaby', 'featherfrank-2028', 'tuttiwell-standlight-2028'],
] as const;

const MONTHS: Record<string, number> = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  jan: 1, feb: 2, mar: 3, apr: 4, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};
const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const;

const daysInMonth = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate();

const tally = { heldUp: 1, total: 1 };
const makeResult = (score = 100, patch: Partial<CaseResult> = {}): CaseResult => ({
  score,
  caught: 1,
  totalFindings: 1,
  wronglyAccused: 0,
  confidence: { hunch: tally, likely: tally, certain: tally },
  verdict: 'approve',
  aftermathTold: true,
  aftermathRead: true,
  ...patch,
});

const perfectFindingsFor = (caseDef: CaseDefinition): PlayerFinding[] =>
  decodeCaseSolution(caseDef.encodedSolution).findings.map((sf, idx) => ({
    id: `audit-${idx}`,
    pinIds: sf.evidenceGroups.slice(0, 2).map((g) => g.pinIds[0]),
    claimPartId: sf.claimPartId,
    evidencePartId: sf.evidencePartId,
    impactPartId: sf.impactPartId,
    likelihood: sf.likelihood,
    impact: sf.impact,
    csfFunction: sf.csfFunction,
    confidence: 'certain',
  }));

describe('Task 4C.4 whole-pool audit', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      get length() { return store.size; },
      key: (i: number) => [...store.keys()][i] ?? null,
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
      removeItem: (key: string) => void store.delete(key),
      clear: () => void store.clear(),
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('verifies 42 original investigations and six separate replay editions against the current registry', async () => {
    expect(CASE_LOADERS.length).toBeGreaterThanOrEqual(42);
    expect(CASE_POOL).toHaveLength(CASE_LOADERS.length);
    expect(PLAYABLE_CASES).toHaveLength(CASE_POOL.length);
    expect(CASE_POOL.filter((c) => c.isShort).length).toBeGreaterThanOrEqual(24);
    expect(CASE_POOL.filter((c) => !c.isShort).length).toBeGreaterThanOrEqual(18);
    expect(new Set(CASE_POOL.map((c) => c.id)).size).toBe(CASE_POOL.length);

    expect(REPLAY_LOADERS.length).toBeGreaterThanOrEqual(6);
    expect(REPLAY_CASES).toHaveLength(REPLAY_LOADERS.length);
    expect(REPLAY_CASES.filter((c) => c.isShort).length).toBeGreaterThanOrEqual(4);
    expect(REPLAY_CASES.filter((c) => !c.isShort).length).toBeGreaterThanOrEqual(2);
    expect(new Set(REPLAY_LOADERS.map((r) => caseSlot(r.caseId, r.version))).size).toBe(REPLAY_LOADERS.length);

    const poolById = new Map(CASE_POOL.map((c) => [c.id, c]));
    for (const c of CASE_POOL) {
      expect(c.replayVersion, c.id).toBeUndefined();
      expect(await loadCase(c.id)).toBe(c);
      expect(COVERS[c.id], c.id).toBeDefined();
      expect(SOUVENIRS[c.id], c.id).toBeDefined();
      const summary = summariseCase(c);
      expect(summary.encodedAftermath, c.id).toBeTruthy();
      const sol = decodeCaseSolution(c.encodedSolution);
      const hasInteractiveReturn = Boolean(
        sol.aftermath?.review || (sol.enquiry && Object.values(sol.enquiry).some((e) => e.question))
      );
      expect(hasInteractiveReturn, c.id).toBe(true);
    }

    for (const entry of REPLAY_LOADERS) {
      const original = poolById.get(entry.caseId);
      expect(original, entry.caseId).toBeDefined();
      const fresh = await loadCase(entry.caseId, entry.version);
      expect(fresh.id).toBe(entry.caseId);
      expect(fresh.replayVersion).toBe(entry.version);
      expect(fresh).not.toBe(original);
      const sol = decodeCaseSolution(fresh.encodedSolution);
      expect(sol.aftermath, entry.caseId).toBeUndefined();
      expect(sol.enquiry, entry.caseId).toBeUndefined();
    }
  });

  it('enforces validator, role, slot and structural parity constraints on every original and replay edition', () => {
    const shortClauseCounts = new Set<number>();
    const fullClauseCounts = new Set<number>();

    for (const c of ALL_PAPERS) {
      const tag = caseSlot(c.id, c.replayVersion);
      const result = validateCase(c);
      expect(result.valid, `${tag}: ${result.errors.join(' | ')}`).toBe(true);
      expect(result.spareSlotsOnOptimalRoute, tag).toBeGreaterThanOrEqual(2);
      expect(result.totalOptionalActionCost, tag).toBeGreaterThan(result.totalSlots);

      expect(c.title.trim().length, tag).toBeGreaterThan(0);
      expect(c.clientOrganisation.trim().length, tag).toBeGreaterThan(0);
      expect(c.clientSector.trim().length, tag).toBeGreaterThan(0);
      expect(c.supplierName.trim().length, tag).toBeGreaterThan(0);
      expect(c.proposedService.trim().length, tag).toBeGreaterThan(0);
      expect(c.managerName.trim().length, tag).toBeGreaterThan(0);
      expect(c.managerRole.trim().length, tag).toBeGreaterThan(0);

      expect(c.schedule.days).toHaveLength(c.isShort ? 1 : 5);
      expect(c.schedule.slotLabels).toHaveLength(c.schedule.slotsPerDay);
      expect(result.totalSlots).toBe(c.schedule.days.length * c.schedule.slotsPerDay);

      expect(new Set(c.people.map((p) => p.id)).size, tag).toBe(c.people.length);
      expect(new Set(c.people.map((p) => p.name)).size, tag).toBe(c.people.length);
      for (const person of c.people) {
        expect(Number.isInteger(person.slotCost) && person.slotCost >= 1, `${tag}:${person.id}`).toBe(true);
        expect(person.name.trim().length, `${tag}:${person.id}`).toBeGreaterThan(0);
        expect(person.role.trim().length, `${tag}:${person.id}`).toBeGreaterThan(0);
        expect(person.organisation.trim().length, `${tag}:${person.id}`).toBeGreaterThan(0);
        expect(person.location.trim().length, `${tag}:${person.id}`).toBeGreaterThan(0);
        expect(person.openingLine.trim().length, `${tag}:${person.id}`).toBeGreaterThan(0);
        expect(person.defaultPinReaction.trim().length, `${tag}:${person.id}`).toBeGreaterThan(0);
      }

      expect(new Set(c.documentRequests.map((r) => r.id)).size, tag).toBe(c.documentRequests.length);
      expect(new Set(c.documentRequests.map((r) => r.documentId)).size, tag).toBe(c.documentRequests.length);
      for (const req of c.documentRequests) {
        expect(Number.isInteger(req.slotCost) && req.slotCost >= 1, `${tag}:${req.id}`).toBe(true);
        expect(req.title.trim().length, `${tag}:${req.id}`).toBeGreaterThan(0);
        expect(req.providerName.trim().length, `${tag}:${req.id}`).toBeGreaterThan(0);
      }

      const clauseTexts = (c.clauses ?? []).map((cl) => cl.text);
      expect(clauseTexts, tag).toEqual([...clauseTexts].sort((a, b) => a.localeCompare(b)));
      if (c.isShort) shortClauseCounts.add(clauseTexts.length);
      else fullClauseCounts.add(clauseTexts.length);

      for (const doc of c.documents) {
        if (doc.kind !== 'diagram') continue;
        const nodes = new Map(doc.nodes.map((n) => [n.id, n]));
        for (const zone of doc.zones) {
          const cx = zone.x + zone.width / 2;
          const cy = zone.y + zone.height / 2;
          for (const edge of doc.edges) {
            const from = nodes.get(edge.fromNodeId);
            const to = nodes.get(edge.toNodeId);
            if (!from || !to) continue;
            const midX = (from.x + from.width + to.x) / 2;
            const midY = (from.y + from.height / 2 + to.y + to.height / 2) / 2;
            const width = Math.max(edge.label.length * 6.6, edge.protocol.length * 6) + 14;
            const overlapsCenter =
              cx >= midX - width / 2 && cx <= midX + width / 2 && cy >= midY - 18 && cy <= midY + 15;
            expect(overlapsCenter, `${tag}/${doc.id}: edge ${edge.id} covers zone ${zone.id} centre`).toBe(false);
          }
        }
      }
    }

    expect(shortClauseCounts.size).toBe(1);
    expect(fullClauseCounts.size).toBe(1);
  });

  it('verifies calendar chronology and desk timeline extraction across all 48 investigations', () => {
    const newAndReplays = [...CASE_POOL.slice(ORIGINAL_34_COUNT), ...REPLAY_CASES];

    for (const c of ALL_PAPERS) {
      const tag = caseSlot(c.id, c.replayVersion);
      for (const doc of c.documents) {
        const text = JSON.stringify(doc);
        for (const match of text.matchAll(/\b(20\d\d)-(\d{2})-(\d{2})\b/g)) {
          const [, y, m, d] = match.map(Number);
          expect(m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m), `${tag}/${doc.id}: ${match[0]}`).toBe(true);
        }
        for (const match of text.matchAll(
          /\b(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(20\d\d)\b/gi
        )) {
          const day = Number(match[1]);
          const month = MONTHS[match[2].toLowerCase()];
          const year = Number(match[3]);
          expect(month && day >= 1 && day <= daysInMonth(year, month), `${tag}/${doc.id}: ${match[0]}`).toBe(true);
        }
      }

      const timeline = listDates(c.documents);
      for (let i = 1; i < timeline.length; i++) {
        expect(timeline[i].day >= timeline[i - 1].day, tag).toBe(true);
      }
    }

    const weekdayRe =
      /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),?\s+(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(20\d\d)\b/gi;
    for (const c of newAndReplays) {
      const tag = caseSlot(c.id, c.replayVersion);
      const sol = decodeCaseSolution(c.encodedSolution);
      const text = JSON.stringify({ ...c, encodedSolution: '', sol });
      for (const match of text.matchAll(weekdayRe)) {
        const stated = match[1].toLowerCase();
        const day = Number(match[2]);
        const month = MONTHS[match[3].toLowerCase()];
        const year = Number(match[4]);
        const actual = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
        expect(actual, `${tag}: ${match[0]}`).toBe(stated);
      }
    }
  });

  it('keeps direct links clean for all original cases and refuses replay-suffixed links', () => {
    const playableIds = new Set(PLAYABLE_CASES.map((c) => c.id));
    for (const c of CASE_POOL) {
      expect(c.id).toMatch(/^[a-z0-9-]+$/);
      window.history.replaceState(null, '', '/');
      const link = caseLink(c.id);
      const hash = new URL(link).hash;
      expect(hash).toBe(`#case=${c.id}`);
      window.history.replaceState(null, '', `/${hash}`);
      expect(takeLinkedCaseId()).toBe(c.id);
      expect(window.location.hash).toBe('');
    }
    for (const entry of REPLAY_LOADERS) {
      const suffixed = caseSlot(entry.caseId, entry.version);
      expect(playableIds.has(suffixed)).toBe(false);
    }
  });

  it('compares the quick-case verdict mix in aggregate against the 18-case baseline', () => {
    const shortPool = CASE_POOL.filter((c) => c.isShort);
    const baseline = shortPool.slice(0, 18);

    const countMix = (list: readonly CaseDefinition[]) => {
      const mix = { approve: 0, approve_with_conditions: 0, reject: 0, sound: 0 };
      for (const c of list) {
        const sol = decodeCaseSolution(c.encodedSolution);
        mix[sol.verdict.recommended]++;
        if (sol.findings.length === 0) mix.sound++;
      }
      return mix;
    };

    const before = countMix(baseline);
    const after = countMix(shortPool);

    // Original baseline had 15/18 recommending conditional approval and only 1 sound supplier.
    expect(before).toEqual({ approve: 1, approve_with_conditions: 15, reject: 2, sound: 1 });
    // Expanded quick pool lowers the dominant verdict share and adds sound suppliers and rejections.
    expect(after.sound).toBeGreaterThanOrEqual(4);
    expect(after.reject).toBeGreaterThanOrEqual(5);
    expect(after.approve_with_conditions / shortPool.length).toBeLessThan(before.approve_with_conditions / baseline.length);

    // Replay editions mix changed and unchanged recommended verdicts so players cannot assume inversion.
    let changed = 0;
    let unchanged = 0;
    for (const fresh of REPLAY_CASES) {
      const original = CASE_POOL.find((c) => c.id === fresh.id)!;
      const beforeVerdict = decodeCaseSolution(original.encodedSolution).verdict.recommended;
      const afterVerdict = decodeCaseSolution(fresh.encodedSolution).verdict.recommended;
      if (beforeVerdict === afterVerdict) unchanged++;
      else changed++;
    }
    expect(changed).toBeGreaterThanOrEqual(2);
    expect(unchanged).toBeGreaterThanOrEqual(2);
  });

  it('preserves all 17 existing souvenir pairs and pairs every case in the current registry', () => {
    expect(FRIENDS.length * 2).toBe(CASE_POOL.length);
    const allPairIds = FRIENDS.flatMap((f) => [...f.pair]);
    expect(new Set(allPairIds).size).toBe(CASE_POOL.length);
    for (const c of CASE_POOL) {
      expect(allPairIds).toContain(c.id);
    }

    for (const [id, a, b] of ORIGINAL_17_PAIRS) {
      const pair = findFriends(a, b);
      expect(pair?.id, id).toBe(id);
      expect(findFriends(b, a)?.id, id).toBe(id);
    }

    const oldMet = ORIGINAL_17_PAIRS.map(([id]) => id);
    localStorage.setItem(FRIENDS_KEY, JSON.stringify(oldMet));
    expect(loadMet()).toEqual(oldMet);
  });

  it('handles previously completed 34-case careers, new content after promotion and the 42nd last folder', () => {
    const original34 = PLAYABLE_CASES.slice(0, ORIGINAL_34_COUNT);
    const added = PLAYABLE_CASES.slice(ORIGINAL_34_COUNT);
    expect(added.length).toBeGreaterThanOrEqual(8);

    const results34 = Object.fromEntries(original34.map((c) => [c.id, makeResult(100)]));
    const career34 = readCareer(PLAYABLE_CASES, results34);
    expect(career34).toMatchObject({
      title: 'Managing Partner',
      salary: 90_000,
      solved: 34,
      tools: Object.keys(DESK_TOOLS),
      next: undefined,
    });
    // Eight new folders remain, so Noor does not call the cabinet empty yet.
    expect(latestNote(PLAYABLE_CASES, results34)?.text).not.toContain('last folder in the cabinet');

    // Both selectors surface the newly added folders for a previously completed career.
    const completed34 = original34.map((c) => c.id);
    const addedIds = new Set(added.map((c) => c.id));
    expect(addedIds.has(pickNextCase(PLAYABLE_CASES, original34[0], completed34, 95)!.id)).toBe(true);
    expect(addedIds.has(pickRandomCase(PLAYABLE_CASES, { completedIds: completed34, rng: () => 0.3 }).id)).toBe(true);

    // Completing new content after promotion keeps Managing Partner, grants no duplicate promotion/tool, and pays the raise.
    const newCase = added[0];
    const results35 = { ...results34, [newCase.id]: makeResult(100) };
    const step35 = readCareerStep(PLAYABLE_CASES, results35, newCase.id)!;
    expect(step35.promotedTo).toBeUndefined();
    expect(step35.newTool).toBeUndefined();
    expect(step35.raise).toBe(raiseFor(newCase, makeResult(100)));
    expect(step35.career.title).toBe('Managing Partner');
    expect(step35.career.salary).toBe(90_000 + step35.raise);

    // Last folder (41 of 42 completed): completing the final folder delivers its client email immediately.
    const allButLast = PLAYABLE_CASES.slice(0, -1);
    const lastSummary = PLAYABLE_CASES.at(-1)!;
    const lastFull = CASE_POOL.find((c) => c.id === lastSummary.id)!;
    const lastSolution = decodeCaseSolution(lastFull.encodedSolution);

    for (const c of allButLast) {
      const full = CASE_POOL.find((x) => x.id === c.id)!;
      const sol = decodeCaseSolution(full.encodedSolution);
      const submission: PlayerSubmission = {
        verdict: sol.verdict.recommended,
        conditions: '',
        rationale: 'Completed earlier.',
        submittedAtSlot: 1,
        scoringVersion: 5,
      };
      const ev = evaluateCaseSubmission(full, sol, [], submission);
      expect(recordFirstResult(c.id, ev, submission, 0, PLAYABLE_CASES)).toBe(true);
      markCaseCompleted(c.id);
    }

    const done41 = allButLast.map((c) => c.id);
    expect(pickNextCase(PLAYABLE_CASES, allButLast[0], done41, 100)?.id).toBe(lastSummary.id);
    expect(pickNextCase(PLAYABLE_CASES, allButLast[0], done41, 10)?.id).toBe(lastSummary.id);
    expect(pickRandomCase(PLAYABLE_CASES, { completedIds: done41, rng: () => 0.5 }).id).toBe(lastSummary.id);

    const lastSubmission: PlayerSubmission = {
      verdict: lastSolution.verdict.recommended,
      conditions: '',
      rationale: 'Final folder report.',
      submittedAtSlot: 2,
      scoringVersion: 5,
      clauseIds:
        lastSolution.verdict.recommended === 'approve_with_conditions'
          ? lastSolution.clauses!.filter((cl) => cl.findingId).slice(0, 3).map((cl) => cl.clauseId)
          : undefined,
    };
    const lastEval = evaluateCaseSubmission(lastFull, lastSolution, perfectFindingsFor(lastFull), lastSubmission);
    expect(lastEval.normalizedScore).toBe(100);
    expect(recordFirstResult(lastFull.id, lastEval, lastSubmission, 0, PLAYABLE_CASES)).toBe(true);
    markCaseCompleted(lastFull.id);

    const results42 = loadCaseResults();
    expect(results42[lastFull.id]?.aftermathTold).toBe(true);
    expect(readAftermath(lastSummary, results42[lastFull.id])).not.toBeNull();
    deliverOutstandingMail(PLAYABLE_CASES);
    expect(readInbox(PLAYABLE_CASES)).toHaveLength(PLAYABLE_CASES.length);
    expect(latestNote(PLAYABLE_CASES, results42)?.text).toBe(
      'That was the last folder in the cabinet. I have checked behind it.'
    );
    expect(pickNextCase(PLAYABLE_CASES, lastSummary, PLAYABLE_CASES.map((c) => c.id), 100)).toBeNull();
    expect(
      pickRandomCase(PLAYABLE_CASES, {
        completedIds: PLAYABLE_CASES.map((c) => c.id),
        rng: () => 0.5,
      }).id
    ).not.toBe(lastSummary.id);
  });
});
