import type { CaseDefinition, CaseSchedule, GameState } from './types';

const STORAGE_PREFIX = 'due-diligence:state:v1:';
const SOUND_PREF_KEY = 'due-diligence:sound:v1';
const SETTINGS_KEY = 'papermint:settings:v1';

export function getTotalSlots(schedule: CaseSchedule): number {
  return schedule.days.length * schedule.slotsPerDay;
}

export function formatSlotTimestamp(schedule: CaseSchedule, slotIndex: number): string {
  const total = getTotalSlots(schedule);
  if (slotIndex >= total) {
    const lastDay = schedule.days[schedule.days.length - 1] ?? 'FRIDAY';
    return `${lastDay} · DEADLINE`;
  }
  const dayIdx = Math.min(
    schedule.days.length - 1,
    Math.floor(slotIndex / schedule.slotsPerDay)
  );
  const slotInDay = slotIndex % schedule.slotsPerDay;
  const dayName = schedule.days[dayIdx] ?? `DAY ${dayIdx + 1}`;
  const slotLabel = schedule.slotLabels[slotInDay] ?? `SLOT ${slotInDay + 1}`;
  return `${dayName} · ${slotLabel}`;
}

export function getDayIndex(schedule: CaseSchedule, slotIndex: number): number {
  const total = getTotalSlots(schedule);
  const clamped = Math.min(slotIndex, Math.max(0, total - 1));
  return Math.floor(clamped / schedule.slotsPerDay);
}

export function createInitialGameState(caseDef: CaseDefinition): GameState {
  const startLabel = formatSlotTimestamp(caseDef.schedule, 0);
  return {
    caseId: caseDef.id,
    hasCompletedIntro: false,
    slotsSpent: 0,
    unlockedDocumentIds: [...caseDef.initialDocumentIds],
    openedDocumentIds: [],
    completedRequestIds: [],
    unlockedPersonIds: [],
    askedQuestionIds: [],
    triggeredReactionKeys: [],
    transcripts: {},
    pins: [],
    groups: [],
    connections: [],
    findings: [],
    timelineLog: [
      {
        id: 'log-init-01',
        slotIndex: 0,
        timestampLabel: startLabel,
        kicker: 'ASSIGNMENT LOGGED',
        headline: `${caseDef.supplierName} assessment opened`,
        detail: `${caseDef.initialDocumentIds.length} initial submission files placed on desk. Decision due ${caseDef.decisionDeadlineSummary}.`,
        accent: 'mint',
      },
    ],
    draftVerdict: 'approve_with_conditions',
    draftConditions: '',
    draftRationale: '',
    submission: null,
    ...(caseDef.midweek && { midweek: 'pending' }),
  };
}

export function loadGameState(caseDef: CaseDefinition): GameState {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${caseDef.id}`);
    if (!raw) return createInitialGameState(caseDef);
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || parsed.caseId !== caseDef.id || !Array.isArray(parsed.pins)) {
      return createInitialGameState(caseDef);
    }
    return parsed;
  } catch {
    return createInitialGameState(caseDef);
  }
}

/** Returns false when the browser refuses to store the game, so the player can be warned. */
export function saveGameState(state: GameState): boolean {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${state.caseId}`, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export interface Settings {
  soundOn: boolean;
  /** From 0 to 1. */
  volume: number;
  reduceMotion: boolean;
  largeText: boolean;
}

export function loadSettings(): Settings {
  const defaults = { soundOn: true, volume: 1, reduceMotion: false, largeText: false };
  try {
    return {
      ...defaults,
      // The sound choice was saved under its own key before there were settings.
      soundOn: window.localStorage.getItem(SOUND_PREF_KEY) !== 'false',
      ...JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? '{}'),
    };
  } catch {
    return defaults;
  }
}

export function saveSettings(settings: Settings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors
  }
}

/** Removes only this game's keys, because other sites on the same origin share the storage. */
export function clearSavedData(): void {
  try {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith('due-diligence:') || key.startsWith('papermint:'))
      .forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Ignore storage errors
  }
}
