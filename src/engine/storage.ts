import type { OutsideSounds } from './audio';
import type { CaseDefinition, CaseSchedule, GameState } from './types';

export const STORAGE_PREFIX = 'due-diligence:state:v1:';
export const SOUND_PREF_KEY = 'due-diligence:sound:v1';
export const SETTINGS_KEY = 'papermint:settings:v1';
export const LAST_SEEN_KEY = 'papermint:last-seen:v1';
const NEW_SESSION_AFTER_MS = 30 * 60 * 1000;

export function getTotalSlots(schedule: CaseSchedule): number {
  return schedule.days.length * schedule.slotsPerDay;
}

export function slotLabelAt(schedule: CaseSchedule, slotIndex: number): string {
  const slot = slotIndex % schedule.slotsPerDay;
  const finalDay = slotIndex >= getTotalSlots(schedule) - schedule.slotsPerDay;
  return (finalDay && schedule.finalDayLabels?.[slot]) || schedule.slotLabels[slot] || `SLOT ${slot + 1}`;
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
  const dayName = schedule.days[dayIdx] ?? `DAY ${dayIdx + 1}`;
  return `${dayName} · ${slotLabelAt(schedule, slotIndex)}`;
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
    ...(caseDef.replayVersion !== undefined && { replayVersion: caseDef.replayVersion }),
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
  'loosePages',
  'timelineLog',
  'mugRings',
  'tidied',
  'pinHoles',
  'rubbedOut',
  'faceDown',
  'deskOrder',
] as const;
const isList = (value: unknown) => Array.isArray(value) && value.every((item) => item != null);

/** Keep original keys intact. The same suffix identifies the active folder and its board. */
export function caseSlot(caseId: string, replayVersion?: number): string {
  return replayVersion === undefined ? caseId : `${caseId}@${replayVersion}`;
}

export function parseCaseSlot(slot: string): Pick<GameState, 'caseId' | 'replayVersion'> | null {
  const [caseId, version] = slot.split('@');
  if (!caseId) return null;
  if (version === undefined) return { caseId };
  const replayVersion = Number(version);
  if (!Number.isSafeInteger(replayVersion) || replayVersion <= 0 || slot !== caseSlot(caseId, replayVersion)) {
    return null;
  }
  return { caseId, replayVersion };
}

/** The saved game of a case, or null when there is none that can be used. */
export function loadSavedGame(caseId: string, replayVersion?: number): GameState | null {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${caseSlot(caseId, replayVersion)}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    // The papers must match. `loadGameState` can fill in other missing parts of an old save.
    const usable =
      parsed?.caseId === caseId && parsed.replayVersion === replayVersion &&
      isList(parsed.pins) &&
      LISTS.every((key) => parsed[key] === undefined || isList(parsed[key])) &&
      parsed.transcripts !== null;
    return usable ? parsed : null;
  } catch {
    return null;
  }
}

/** The save of a case as the browser stored it, when there is one that cannot be used. */
export function readDamagedSave(caseId: string, replayVersion?: number): string | null {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${caseSlot(caseId, replayVersion)}`);
    return raw && !loadSavedGame(caseId, replayVersion) ? raw : null;
  } catch {
    return null;
  }
}

/** Fills in anything that the save is missing, or the case could not be opened at all. */
export function loadGameState(caseDef: CaseDefinition): GameState {
  const fresh = createInitialGameState(caseDef);
  const saved = loadSavedGame(caseDef.id, caseDef.replayVersion);
  // A save without `midweek` is from before events, and must not get one.
  return saved ? { ...fresh, midweek: undefined, ...saved } : fresh;
}

/** Returns false when the browser refuses to store the game, so the player can be warned. */
export function saveGameState(state: GameState): boolean {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${caseSlot(state.caseId, state.replayVersion)}`, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export interface Settings {
  soundOn: boolean;
  /** From 0 to 1. */
  volume: number;
  /** Paper, pens, pins and stamps (0 to 1). Optional for backward compatibility. */
  deskVolume?: number;
  /** The quiet office in the background. */
  ambience: boolean;
  /** Room atmosphere loudness (0 to 1). Optional for backward compatibility. */
  ambienceVolume?: number;
  /** What carries through the window when ambience is on. Optional for backward compatibility. */
  outsideSounds?: OutsideSounds;
  /** Quiet invented voices when interviewees speak. Optional for backward compatibility. */
  interviewVoices?: boolean;
  /** Interview voice loudness (0 to 1). Optional for backward compatibility. */
  voiceVolume?: number;
  /** Trims heavy stamps and close thunder for quiet or headphone listening. */
  softerPeaks?: boolean;
  reduceMotion: boolean;
  largeText: boolean;
  /** Less to draw, for slow devices. */
  lowGraphics: boolean;
  /** 'follow' goes with the working day of the open case. */
  light: 'follow' | 'morning' | 'evening';
  /** Noor stamps the reports, so nothing waits for a stamp. Left out until the player has seen her offer. */
  noorStamps?: boolean;
}

export const DEFAULT_SETTINGS: Readonly<Settings> = {
  soundOn: true,
  volume: 1,
  deskVolume: 1,
  ambience: true,
  ambienceVolume: 1,
  outsideSounds: 'all',
  interviewVoices: true,
  voiceVolume: 1,
  softerPeaks: false,
  reduceMotion: false,
  largeText: false,
  lowGraphics: false,
  light: 'follow',
};

export function isDefaultSettings(settings: Settings): boolean {
  return (
    settings.soundOn === DEFAULT_SETTINGS.soundOn &&
    settings.volume === DEFAULT_SETTINGS.volume &&
    (settings.deskVolume ?? 1) === 1 &&
    settings.ambience === DEFAULT_SETTINGS.ambience &&
    (settings.ambienceVolume ?? 1) === 1 &&
    (settings.outsideSounds ?? 'all') === 'all' &&
    (settings.interviewVoices ?? true) === true &&
    (settings.voiceVolume ?? 1) === 1 &&
    (settings.softerPeaks ?? false) === false &&
    settings.reduceMotion === DEFAULT_SETTINGS.reduceMotion &&
    settings.largeText === DEFAULT_SETTINGS.largeText &&
    settings.lowGraphics === DEFAULT_SETTINGS.lowGraphics &&
    settings.light === DEFAULT_SETTINGS.light &&
    (settings.noorStamps ?? false) === false
  );
}

export function loadSettings(): Settings {
  const defaults: Settings = { ...DEFAULT_SETTINGS };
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
