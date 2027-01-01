import {
  ACTIVE_CASE_STORAGE_KEY,
  CASE_RESULTS_STORAGE_KEY,
  COMPLETED_CASES_STORAGE_KEY,
} from './caseSelector';
import { downloadFile } from './download';
import { CSF_FUNCTION_NAMES } from './frameworks';
import { FRIENDS_KEY, SHELF_DISPLAY_KEY } from './friends';
import { INTAKE_BEST_KEY, INTAKE_SHIFT_KEY, isIntakeShift } from './intake';
import { PLACES_PREFIX } from './places';
import { KEY_KEY, SECRETS_KEY } from './secrets';
import { LAST_SEEN_KEY, parseCaseSlot, SETTINGS_KEY, SOUND_PREF_KEY, STORAGE_PREFIX } from './storage';
import { isOwnStamp, OWN_STAMP_KEY } from './ownStamp';
import { SAID_KEY, TEAS_KEY } from './week';
import { REVIEW_CITATIONS, REVIEW_DECISIONS } from './types';
import { DUE_DATES, RISK_OWNERS, TREATMENTS } from './treatment';

const APP = 'papermint';
const VERSION = 1;
const MAX_FILE_BYTES = 20 * 1024 * 1024;

type Check = (value: unknown) => boolean;
/** The game's saved data, key by key, exactly as the browser stores it. */
export type SavedData = Record<string, string>;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const text: Check = (v) => typeof v === 'string';
const num: Check = (v) => Number.isFinite(v);
const flag: Check = (v) => typeof v === 'boolean';
const oneOf = (...allowed: unknown[]): Check => (v) => allowed.includes(v);
const list = (item: Check): Check => (v) => Array.isArray(v) && v.every(item);
const mapOf = (item: Check): Check => (v) => isObject(v) && Object.values(v).every(item);
/** Fields in `optional` can be missing, because older versions of the game did not save them. */
const shape =
  (required: Record<string, Check>, optional: Record<string, Check> = {}): Check =>
  (v) =>
    isObject(v) &&
    Object.entries(required).every(([key, check]) => check(v[key])) &&
    Object.entries(optional).every(([key, check]) => v[key] === undefined || check(v[key]));

const level = oneOf('low', 'medium', 'high');
const confidence = oneOf('hunch', 'likely', 'certain');
const verdict = oneOf('approve', 'approve_with_conditions', 'reject');
const csf = oneOf(...Object.keys(CSF_FUNCTION_NAMES));
const place = { x: num, y: num };

const finding = {
  id: text,
  pinIds: list(text),
  claimPartId: text,
  evidencePartId: text,
  impactPartId: text,
  likelihood: level,
  impact: level,
  csfFunction: csf,
};
const findingExtras = {
  name: text,
  confidence,
  treatment: oneOf(...Object.keys(TREATMENTS)),
  owner: oneOf(...Object.keys(RISK_OWNERS)),
  due: oneOf(...Object.keys(DUE_DATES)),
  residual: level,
};

const briefFinding = { id: text, brief: oneOf(true), pinIds: list(text), evidencePartId: text, confidence };
const keptPage = shape(
  {},
  { ...finding, ...findingExtras, id: oneOf(undefined), pinIds: oneOf(undefined), evidencePartId: oneOf(undefined) }
);
const savedFinding: Check = (v) =>
  isObject(v) && v.brief !== undefined ? shape(briefFinding, { name: text, kept: keptPage })(v) : shape(finding, findingExtras)(v);

const findingDraft = shape({}, { ...finding, ...findingExtras, page: text, brief: flag, insteadOf: text });

const gameState = shape(
  {
    caseId: text,
    hasCompletedIntro: flag,
    slotsSpent: num,
    unlockedDocumentIds: list(text),
    openedDocumentIds: list(text),
    completedRequestIds: list(text),
    unlockedPersonIds: list(text),
    askedQuestionIds: list(text),
    triggeredReactionKeys: list(text),
    transcripts: mapOf(
      list(
        shape(
          { id: text, personId: text, speakerPrompt: text, response: text, slotIndex: num },
          {
            presentedPinId: text,
            presentedPinExcerpt: text,
            responsePinId: text,
            responseContextLabel: text,
          }
        )
      )
    ),
    pins: list(
      shape({
        ...place,
        pinId: text,
        sourceId: text,
        sourceCode: text,
        sourceTitle: text,
        contextLabel: text,
        text,
        groupId: (v) => v === null || text(v),
        note: text,
        pinnedAtSlot: num,
      })
    ),
    groups: list(shape({ ...place, id: text, title: text, accent: text, width: num, height: num })),
    connections: list(shape({ id: text, fromPinId: text, toPinId: text, label: text })),
    findings: list(savedFinding),
    timelineLog: list(
      shape(
        { id: text, slotIndex: num, timestampLabel: text, kicker: text, headline: text },
        { detail: text, accent: text }
      )
    ),
    draftConditions: text,
    draftRationale: text,
    submission: (v) =>
      v === null ||
      shape(
        { verdict, conditions: text, rationale: text, submittedAtSlot: num },
        { clauseIds: list(text), decidingPinId: text, boardPinIds: list(text), answer: shape({ findingId: text }, { pinId: text, word: oneOf('likely', 'certain') }), scoringVersion: num }
      )(v),
  },
  {
    draftFinding: findingDraft,
    loosePages: list(findingDraft),
    draftVerdict: verdict,
    draftClauseIds: list(text),
    draftDecidingPinId: text,
    aftermathCaseId: text,
    aftermathRead: flag,
    aftermathLater: flag,
    midweek: oneOf('pending', 'unread', 'read'),
    caller: oneOf('up', 'away', 'noor'),
    hasTea: flag,
    mugOn: text,
    mugRings: list(text),
    tidied: list(text),
    objectLeft: (v) => v === null || num(v),
    pinHoles: list(shape(place)),
    rubbedOut: list(verdict),
    faceDown: list(text),
  }
);

const spot = shape({ top: num }, { line: text, offset: num });
const places = shape(
  {
    sources: mapOf(shape({}, { spot, touched: text })),
    board: shape(
      {},
      { mode: oneOf('canvas', 'list'), zoom: num, top: num, canvas: shape({ top: num, left: num }), cameFrom: text }
    ),
    report: shape({ tops: mapOf(num) }, { page: text }),
  },
  { desk: spot, interviews: spot, personId: text }
);

const tally = shape({ heldUp: num, total: num });
const reviewChoices = { citation: oneOf(...REVIEW_CITATIONS), decision: oneOf(...REVIEW_DECISIONS) };
const reviewDraft = shape({}, { ...reviewChoices, filed: oneOf(false) });
const reviewFiled = shape({ ...reviewChoices, filed: oneOf(true) });
const alignment = oneOf('recommended', 'arguable', 'misaligned');
const findingStatus = oneOf('caught', 'misjudged', 'wrong');
const caseResult = shape(
  {
    score: num,
    caught: num,
    totalFindings: num,
    wronglyAccused: num,
    confidence: shape({ hunch: tally, likely: tally, certain: tally }),
  },
  {
    verdict,
    verdictAlignment: alignment,
    verdictStands: flag,
    clauseGaps: num,
    rightlyLikely: num,
    incompleteProof: num,
    capped: flag,
    untested: flag,
    raised: list(shape({ findingId: text }, { confidence })),
    clauseIds: list(text),
    conditionNote: text,
    rationale: text,
    firstFindings: list(
      shape(
        { evidencePartId: text, pinIds: list(text), status: findingStatus },
        { claimPartId: text, findingId: text, confidence }
      )
    ),
    aftermathTold: flag,
    aftermathRead: flag,
    review: (v) => reviewDraft(v) || reviewFiled(v),
    laterTold: flag,
    laterRead: flag,
    judgements: list(shape({ csf }, { rated: shape({ likelihood: num, impact: num, csf }), brief: oneOf(true) })),
    strings: num,
    linkedIssueMissed: flag,
    rank: num,
  }
);

const json =
  (check: Check): ((raw: string) => boolean) =>
  (raw) => {
    try {
      return check(JSON.parse(raw));
    } catch {
      return false;
    }
  };
const wholeNumber = (raw: string) => /^\d+$/.test(raw);

/** Every key that the game saves, apart from the cases in progress, which have two keys each. */
const KEYS = new Map<string, (raw: string) => boolean>([
  [CASE_RESULTS_STORAGE_KEY, json(mapOf(caseResult))],
  [COMPLETED_CASES_STORAGE_KEY, json(list(text))],
  [ACTIVE_CASE_STORAGE_KEY, (raw) => parseCaseSlot(raw) !== null],
  [FRIENDS_KEY, json(list(text))],
  [SHELF_DISPLAY_KEY, json(list(text))],
  [SECRETS_KEY, json(list(text))],
  [KEY_KEY, (raw) => raw === 'true'],
  [TEAS_KEY, json(list(num))],
  [SAID_KEY, json(shape({}, { mishap: text, sugar: text, retold: text }))],
  [OWN_STAMP_KEY, json(isOwnStamp)],
  [INTAKE_BEST_KEY, wholeNumber],
  [INTAKE_SHIFT_KEY, json(isIntakeShift)],
  [LAST_SEEN_KEY, wholeNumber],
  [SOUND_PREF_KEY, (raw) => raw === 'true' || raw === 'false'],
  [
    SETTINGS_KEY,
    json(
      shape(
        {},
        {
          soundOn: flag,
          volume: (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1,
          deskVolume: (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1,
          ambience: flag,
          ambienceVolume: (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1,
          outsideSounds: oneOf('all', 'no-thunder', 'inside'),
          interviewVoices: flag,
          voiceVolume: (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1,
          softerPeaks: flag,
          reduceMotion: flag,
          largeText: flag,
          lowGraphics: flag,
          light: oneOf('follow', 'morning', 'evening'),
          noorStamps: flag,
        }
      )
    ),
  ],
]);

const isCaseKey = (key: string) =>
  key.startsWith(STORAGE_PREFIX) && key.length > STORAGE_PREFIX.length;
const isPlacesKey = (key: string) => key.startsWith(PLACES_PREFIX) && key.length > PLACES_PREFIX.length;
export const isGameKey = (key: string) => KEYS.has(key) || isCaseKey(key) || isPlacesKey(key);

function isReadable(key: string, raw: string): boolean {
  if (isPlacesKey(key)) return parseCaseSlot(key.slice(PLACES_PREFIX.length)) !== null && json(places)(raw);
  if (!isCaseKey(key)) return KEYS.get(key)!(raw);
  const slot = parseCaseSlot(key.slice(STORAGE_PREFIX.length));
  return slot !== null && json((v) => isObject(v) && v.caseId === slot.caseId &&
    v.replayVersion === slot.replayVersion && gameState(v))(raw);
}

function readSaved(): SavedData {
  const storage = window.localStorage;
  return Object.fromEntries(
    Array.from({ length: storage.length }, (_, i) => storage.key(i)!)
      .filter(isGameKey)
      .map((key) => [key, storage.getItem(key)!])
  );
}

/**
 * Leaves out anything that `parseBackup` would refuse, so that a backup can always be restored.
 * `complete` is false when something was left out.
 */
export function createBackup(saved: SavedData = readSaved()): { file: string; complete: boolean } {
  const all = Object.entries(saved);
  const readable = all.filter(([key, raw]) => isReadable(key, raw));
  return {
    file: JSON.stringify({ app: APP, version: VERSION, data: Object.fromEntries(readable) }, null, 2),
    complete: readable.length === all.length,
  };
}

/** Returns false when a damaged part of the saved data was left out. */
export function downloadBackup(saved?: SavedData): boolean {
  const { file, complete } = createBackup(saved);
  const day = new Date().toLocaleDateString('sv-SE');
  downloadFile(`papermint-backup-${day}.json`, file, 'application/json');
  return complete;
}

/** Checks the whole file and stores nothing. Throws an error with a message for the player. */
export function parseBackup(file: string): SavedData {
  let backup: unknown;
  try {
    backup = JSON.parse(file);
  } catch {
    throw new Error('This file is damaged, or it is not a PaperMint backup.');
  }
  if (!isObject(backup) || backup.app !== APP || !isObject(backup.data)) {
    throw new Error('This file is not a PaperMint backup.');
  }
  if (backup.version !== VERSION) {
    throw new Error('This backup comes from a different version of the game.');
  }
  const entries = Object.entries(backup.data);
  if (!entries.every(([key]) => isGameKey(key))) {
    throw new Error('This file has data in it that is not from PaperMint.');
  }
  if (
    entries.length === 0 ||
    !entries.every(([key, raw]) => typeof raw === 'string' && isReadable(key, raw))
  ) {
    throw new Error('This backup is damaged. Part of it is missing or cannot be read.');
  }
  return backup.data as SavedData;
}

export async function readBackupFile(file: File): Promise<SavedData> {
  if (file.size > MAX_FILE_BYTES) throw new Error('This file is too big to be a PaperMint backup.');
  let content: string;
  try {
    content = await file.text();
  } catch {
    throw new Error('Your device could not open this file.');
  }
  return parseBackup(content);
}

/** Replaces the saved data, or puts it all back and throws an error with a message for the player. */
export function restoreBackup(data: SavedData): void {
  let before: SavedData;
  try {
    before = readSaved();
  } catch {
    throw new Error('This browser is blocking the game’s storage. Your progress has not changed.');
  }
  const written: string[] = [];
  try {
    for (const [key, raw] of Object.entries(data)) {
      window.localStorage.setItem(key, raw);
      written.push(key);
    }
    // Last, so that a failed write has not deleted anything.
    for (const key of Object.keys(before)) {
      if (!(key in data)) window.localStorage.removeItem(key);
    }
  } catch {
    try {
      // Newest first: each step returns to a state that fitted in the storage a moment ago.
      for (const key of written.reverse()) {
        if (key in before) window.localStorage.setItem(key, before[key]);
        else window.localStorage.removeItem(key);
      }
    } catch {
      downloadBackup(before);
      throw new Error(
        'This browser’s storage stopped working halfway, and some of your progress here was replaced. Your earlier progress has been downloaded as a backup. Restore that file to get it back.'
      );
    }
    throw new Error(
      'The backup does not fit in this browser’s storage, or the storage is blocked. Your progress has not changed.'
    );
  }
}
