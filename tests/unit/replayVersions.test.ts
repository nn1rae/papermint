import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CASE_POOL } from '../../case/all';
import { REPLAY_LOADERS } from '../../case/index';
import { loadCase, PLAYABLE_CASES } from '../../src/activeCase';
import { readFreshTile, readTile } from '../../src/components/CaseSelect';
import { createBackup, parseBackup, restoreBackup } from '../../src/engine/backup';
import { ACTIVE_CASE_STORAGE_KEY, loadActiveCase, saveActiveCaseId } from '../../src/engine/caseSelector';
import { decodeCaseSolution } from '../../src/engine/codec';
import { evaluateCaseSubmission, exportInvestigationMarkdown } from '../../src/engine/evaluator';
import { buildPinRegistry } from '../../src/engine/pinRegistry';
import {
  caseSlot, createInitialGameState, loadGameState, loadSavedGame, readDamagedSave,
  saveGameState, STORAGE_PREFIX,
} from '../../src/engine/storage';
import type { GameState, PlayerSubmission } from '../../src/engine/types';

// Borrow different papers so using the original by accident is observable, even before publication.
vi.mock('../../case/index', async (importOriginal) => {
  const registry = await importOriginal<typeof import('../../case/index')>();
  const [original, papers] = await Promise.all(registry.CASE_LOADERS.slice(0, 2).map(load => load()));
  return {
    ...registry,
    REPLAY_LOADERS: [{
      caseId: original.id, version: 2,
      load: vi.fn(async () => ({ ...papers, id: original.id, replayVersion: 2 })),
    }],
  };
});

const [original, papers] = CASE_POOL;
const [summary] = PLAYABLE_CASES;
const id = original.id;
const fresh = { ...papers, id, replayVersion: 2 };
const originalKey = STORAGE_PREFIX + id;
const freshKey = STORAGE_PREFIX + caseSlot(id, 2);

describe('Fresh versions', () => {
  beforeEach(() => {
    const items = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      get length() { return items.size; },
      key: (index: number) => [...items.keys()][index],
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => items.set(key, value),
      clear: () => items.clear(),
    });
    vi.clearAllMocks();
  });
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the published loader and save as the default and offers a separate choice only after completion', async () => {
    expect(await loadCase(id)).toBe(original);
    saveActiveCaseId(id);
    expect(localStorage.getItem(ACTIVE_CASE_STORAGE_KEY)).toBe(id);
    expect(loadActiveCase(PLAYABLE_CASES)).toBe(summary);
    expect(readFreshTile(PLAYABLE_CASES, summary, [], {})).toBeUndefined();
    const tile = readFreshTile(PLAYABLE_CASES, summary, [id], {});
    expect(tile?.caseDef).toEqual({ ...summary, replayVersion: 2 });
    expect(REPLAY_LOADERS[0].load).not.toHaveBeenCalled();
    expect(await loadCase(id, 2)).toEqual(fresh);
    expect(await loadCase(id)).toBe(original);
  });

  it('refuses missing, stale or misrouted downloads without falling back to the original', async () => {
    saveActiveCaseId(id, 7);
    expect(loadActiveCase(PLAYABLE_CASES)?.replayVersion).toBe(7);
    await expect(loadCase(id, 7)).rejects.toThrow();
    for (const wrong of [original, { ...fresh, id: papers.id }, { ...fresh, replayVersion: 3 }]) {
      vi.mocked(REPLAY_LOADERS[0].load).mockResolvedValueOnce(wrong);
      await expect(loadCase(id, 2)).rejects.toThrow();
    }
  });

  it('round trips concurrent boards, interviews, drafts, evidence links and a scored report', async () => {
    const legacy = { ...createInitialGameState(original), hasCompletedIntro: true, draftRationale: 'Earlier' };
    expect(legacy).not.toHaveProperty('replayVersion');
    saveGameState(legacy);
    const pins = [...buildPinRegistry(fresh).values()].slice(0, 2).map((pin, x) => ({
      ...pin, x, y: 20, groupId: null, note: 'Compare both', pinnedAtSlot: 0,
    }));
    const [a, b] = pins.map(p => p.pinId);
    const person = fresh.people[0];
    const state: GameState = {
      ...createInitialGameState(fresh), hasCompletedIntro: true, slotsSpent: 1, pins,
      draftFinding: { pinIds: [a, b], claimPartId: fresh.statementParts.claims[0].id },
      draftRationale: 'Later', unlockedPersonIds: [person.id],
      connections: [{ id: 's', fromPinId: a, toPinId: b, label: 'Compare' }],
      transcripts: { [person.id]: [{
        id: 't', personId: person.id, speakerPrompt: 'Hello', response: person.openingLine,
        slotIndex: 0, presentedPinId: a,
      }] },
    };
    saveGameState(state);
    saveActiveCaseId(id, 2);
    const tile = readTile(PLAYABLE_CASES, summary, [id], {});
    expect(tile.inProgress && readFreshTile(PLAYABLE_CASES, summary, [id], {})?.inProgress).toBe(true);
    const backup = createBackup();
    expect(backup.complete).toBe(true);
    localStorage.clear();
    restoreBackup(parseBackup(backup.file));
    const active = loadActiveCase(PLAYABLE_CASES)!;
    const resumed = await loadCase(active.id, active.replayVersion);
    const loaded = loadGameState(resumed);
    expect(loaded).toEqual(state);
    expect(loadGameState(original)).toEqual(legacy);
    const notes = exportInvestigationMarkdown(resumed, loaded);
    expect(notes).toContain('Fresh version');
    expect(notes).toContain(pins[0].text);
    expect(notes).toContain('Later');
    expect(notes).not.toContain('Earlier');
    const submission: PlayerSubmission = {
      verdict: 'approve', conditions: '', rationale: loaded.draftRationale, submittedAtSlot: 1, scoringVersion: 4,
    };
    saveGameState({ ...loaded, submission });
    const filed = createBackup();
    localStorage.clear();
    restoreBackup(parseBackup(filed.file));
    const restored = loadGameState(resumed);
    expect(restored.submission).toEqual(submission);
    expect(evaluateCaseSubmission(resumed, decodeCaseSolution(resumed.encodedSolution), [], restored.submission!))
      .toEqual(evaluateCaseSubmission(papers, decodeCaseSolution(papers.encodedSolution), [], submission));
    expect(readFreshTile(PLAYABLE_CASES, summary, [id], {})?.done).toBe(true);
    saveGameState(createInitialGameState(resumed));
    expect(loadGameState(original)).toEqual(legacy);
    expect(loadGameState(resumed).pins).toHaveLength(0);
  });

  it('quarantines mismatched saves and rejects mixed-up backup keys', () => {
    const raw = JSON.stringify(createInitialGameState(fresh));
    localStorage.setItem(originalKey, raw);
    expect(readDamagedSave(id)).toBe(raw);
    expect(loadSavedGame(id)).toBeNull();
    expect(createBackup().complete).toBe(false);
    localStorage.clear();
    saveGameState(createInitialGameState(fresh));
    const backup = JSON.parse(createBackup().file);
    for (const replayVersion of [undefined, null, 0, '2', 3]) {
      const wrong = JSON.stringify({ ...JSON.parse(raw), replayVersion });
      localStorage.setItem(freshKey, wrong);
      expect(readDamagedSave(id, 2)).toBe(wrong);
      backup.data[freshKey] = wrong;
      expect(() => parseBackup(JSON.stringify(backup))).toThrow(/damaged/);
    }
    for (const suffix of ['@', '@0', '@-1', '@2@3', '@2.5', '@02']) {
      localStorage.setItem(ACTIVE_CASE_STORAGE_KEY, id + suffix);
      expect(loadActiveCase(PLAYABLE_CASES)).toBeNull();
    }
  });
});
