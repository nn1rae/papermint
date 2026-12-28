import type { CaseDefinition, CaseSchedule, GameState } from './types';

export const STORAGE_PREFIX = 'due-diligence:state:v1:';
export const SOUND_PREF_KEY = 'due-diligence:sound:v1';
export const SETTINGS_KEY = 'papermint:settings:v1';
export const LAST_SEEN_KEY = 'papermint:last-seen:v1';
const NEW_SESSION_AFTER_MS = 30 * 60 * 1000;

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
        kicker: 'Assignment logged',
        headline: `${caseDef.supplierName} assessment opened`,
        detail: `${caseDef.initialDocumentIds.length} files placed on your desk. Decision due ${caseDef.decisionDeadlineSummary}.`,
        accent: 'mint',
      },
    ],
    draftConditions: '',
    draftRationale: '',
    submission: null,
    hasTea: true,
    ...(caseDef.midweek && { midweek: 'pending' }),
  };
}

const LISTS = [
  'unlockedDocumentIds',
  'openedDocumentIds',
  'completedRequestIds',
  'unlockedPersonIds',
  'askedQuestionIds',
  'triggeredReactionKeys',
  'groups',
  'connections',
  'findings',
  'timelineLog',
] as const;
const isList = (value: unknown) => Array.isArray(value) && value.every((item) => item != null);

/** The saved game of a case, or null when there is none that can be used. */
export function loadSavedGame(caseId: string): GameState | null {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${caseId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    // Only what would crash the game counts as damage. `loadGameState` fills in missing parts.
    const usable =
      parsed?.caseId === caseId &&
      isList(parsed.pins) &&
      LISTS.every((key) => parsed[key] === undefined || isList(parsed[key])) &&
      parsed.transcripts !== null;
    return usable ? parsed : null;
  } catch {
    return null;
  }
}

/** The save of a case as the browser stored it, when there is one that cannot be used. */
export function readDamagedSave(caseId: string): string | null {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${caseId}`);
    return raw && !loadSavedGame(caseId) ? raw : null;
  } catch {
    return null;
  }
}

/** Fills in anything that the save is missing, or the case could not be opened at all. */
export function loadGameState(caseDef: CaseDefinition): GameState {
  const fresh = createInitialGameState(caseDef);
  const saved = loadSavedGame(caseDef.id);
  // A save without `midweek` is from before events, and must not get one.
  return saved ? { ...fresh, midweek: undefined, ...saved } : fresh;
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
  /** The quiet office in the background. */
  ambience: boolean;
  /** Quiet invented voices when interviewees speak. Optional for backward compatibility. */
  interviewVoices?: boolean;
  reduceMotion: boolean;
  largeText: boolean;
  /** Less to draw, for slow devices. */
  lowGraphics: boolean;
  /** 'follow' goes with the working day of the open case. */
  light: 'follow' | 'morning' | 'evening';
}

export function loadSettings(): Settings {
  const defaults: Settings = {
    soundOn: true,
    volume: 1,
    ambience: true,
    interviewVoices: true,
    reduceMotion: false,
    largeText: false,
    lowGraphics: false,
    light: 'follow',
  };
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

/** True on a first visit, or when the game has been closed for a while. A quick reload is neither. */
export function isNewSession(): boolean {
  // Opening the game with #intro always plays the startup, to see it again.
  if (window.location.hash === '#intro') return true;
  try {
    const lastSeen = Number(window.localStorage.getItem(LAST_SEEN_KEY));
    return Date.now() - lastSeen > NEW_SESSION_AFTER_MS;
  } catch {
    return true;
  }
}

/** Returns false when the browser refuses to store anything, like `saveGameState`. */
export function markSeen(): boolean {
  try {
    window.localStorage.setItem(LAST_SEEN_KEY, String(Date.now()));
    return true;
  } catch {
    return false;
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
