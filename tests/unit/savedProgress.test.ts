import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import {
  loadCaseResults,
  loadCompletedCaseIds,
  recordFirstResult,
} from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission } from '../../src/engine/evaluator';
import {
  createInitialGameState,
  loadGameState,
  readDamagedSave,
  STORAGE_PREFIX,
} from '../../src/engine/storage';
import type { GameState, PlayerSubmission, VerdictChoice } from '../../src/engine/types';

const [caseDef, other] = CASE_POOL;
const RESULTS = 'papermint:case-results:v1';
let store: Map<string, string>;

const record = (verdict: VerdictChoice, strings?: number) => {
  const submission: PlayerSubmission = {
    verdict,
    conditions: '',
    rationale: '',
    submittedAtSlot: 0,
    scoringVersion: 5,
  };
  const solution = decodeCaseSolution(caseDef.encodedSolution);
  return recordFirstResult(
    caseDef.id,
    evaluateCaseSubmission(caseDef, solution, [], submission),
    submission,
    strings
  );
};

describe('Saved progress', () => {
  beforeEach(() => {
    store = new Map();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the first score of a case even when the list of finished cases is gone', () => {
    record('approve', 1);
    const first = store.get(RESULTS);
    expect(loadCaseResults()[caseDef.id].strings).toBe(1);
    expect(loadCompletedCaseIds()).toEqual([]);
    // A replay knows the answers, so its strings do not count either.
    record('reject', 5);
    expect(store.get(RESULTS)).toBe(first);
  });

  it('skips a damaged result, and keeps the others', () => {
    record('approve');
    const good = loadCaseResults()[caseDef.id];
    for (const bad of [null, {}, 'x', { ...good, confidence: {} }]) {
      store.set(RESULTS, JSON.stringify({ [other.id]: bad, [caseDef.id]: good }));
      expect(loadCaseResults()).toEqual({ [caseDef.id]: good });
    }
  });

  it('fills in what a save is missing, but never adds an event to a save from before events', () => {
    const eventCase = CASE_POOL.find((c) => c.midweek)!;
    const full: GameState = { ...createInitialGameState(eventCase), slotsSpent: 2, draftRationale: 'kept' };
    for (const key of Object.keys(full) as (keyof GameState)[]) {
      if (key === 'caseId' || key === 'pins') continue;
      // JSON leaves out anything undefined.
      store.set(`${STORAGE_PREFIX}${eventCase.id}`, JSON.stringify({ ...full, [key]: undefined }));
      const loaded = loadGameState(eventCase);
      if (key === 'midweek') expect(loaded.midweek).toBeUndefined();
      else expect(loaded[key], key).toEqual(createInitialGameState(eventCase)[key]);
      if (key !== 'draftRationale') expect(loaded.draftRationale).toBe('kept');
    }
  });

  it('tells an unreadable save from a missing, older or playable one', () => {
    const key = `${STORAGE_PREFIX}${caseDef.id}`;
    const full = createInitialGameState(caseDef);
    expect(readDamagedSave(caseDef.id)).toBeNull();
    for (const fine of [full, { ...full, findings: undefined, transcripts: undefined }]) {
      store.set(key, JSON.stringify(fine));
      expect(readDamagedSave(caseDef.id)).toBeNull();
    }
    const bad = [
      JSON.stringify(full).slice(0, -9),
      'null',
      ...[{ caseId: 'x' }, { pins: [null] }, { findings: {} }, { transcripts: null }].map((patch) =>
        JSON.stringify({ ...full, ...patch })
      ),
    ];
    for (const raw of bad) {
      store.set(key, raw);
      expect(readDamagedSave(caseDef.id), raw.slice(-60)).toBe(raw);
    }
  });
});
