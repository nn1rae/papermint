import { flag, list, mapOf, num, oneOf, shape, text } from './saveChecks';
import { caseSlot, STORAGE_PREFIX } from './storage';

/** Where the player was in each case. A case opens as well without it. */
export const PLACES_PREFIX = 'papermint:places:v1:';

/** A line says where the player was, even when the window has another width. */
export interface Spot {
  top: number;
  line?: string;
  /** From the top of the part that scrolls to the top of that line */
  offset?: number;
}

export interface TrayPlace {
  filter?: string;
  top?: number;
  newestFirst?: boolean;
  hideUsed?: boolean;
  inPile?: boolean;
  /** The word that the player underlined in their proof */
  word?: string;
  /** The cutting that the player asked with as a whole. It stands in for the word. */
  line?: string;
}

/** A bookmark for this draft only. */
export interface FindingPlace {
  gap?: string;
  trays: Record<string, TrayPlace>;
  /** The pages that the player turned out the whole evidence drawer for */
  turnedOut?: string[];
}

export const freshPage = (): FindingPlace => ({
  trays: { 'gap-claim': {}, 'gap-evidence': {}, 'gap-impact': {}, 'gap-pins': {} },
});

export interface BoardPlace {
  filter?: string;
  hideUsed?: boolean;
  inPile?: boolean;
  selection?: string[];
  mode?: 'canvas' | 'list';
  zoom?: number;
  top?: number;
  canvas?: { top: number; left: number };
  /** The card whose source the player went to see */
  cameFrom?: string;
}

export interface ReportPlace {
  finding?: FindingPlace;
  deciding?: TrayPlace & { open?: boolean };
  page?: string;
  /** How far down each page was */
  tops: Record<string, number>;
}

const tabs = ['desk', 'board', 'interviews', 'findings'] as const;
export type WorkspaceTab = (typeof tabs)[number];

export interface Places {
  tab?: WorkspaceTab;
  documentId?: string;
  highlightPinId?: string;
  comparison: { id?: string; spot?: Spot; top?: number };
  fileSearch: { query?: string; top?: number };
  interviewTray: TrayPlace;
  desk?: Spot;
  interviews?: Spot;
  personId?: string;
  /** Files and interview records, by the source that their pins name */
  sources: Record<string, { spot?: Spot; touched?: string }>;
  board: BoardPlace;
  report: ReportPlace;
}

const noPlaces = (): Places => ({
  sources: {},
  board: {},
  report: { tops: {}, deciding: {} },
  comparison: {},
  fileSearch: {},
  interviewTray: {},
});

// Check both local bookmarks and imported backups before using them to open a screen.
const spot = shape({ top: num }, { line: text, offset: num });
const trayFields = { filter: text, top: num, newestFirst: flag, hideUsed: flag, inPile: flag, word: text, line: text };
const tray = shape({}, trayFields);
const finding = shape(
  { trays: shape({ 'gap-pins': tray, 'gap-evidence': tray, 'gap-claim': tray, 'gap-impact': tray }) },
  { gap: oneOf(...Object.keys(freshPage().trays)), turnedOut: list(text) }
);
export const isPlaces = shape(
  {
    sources: mapOf(shape({}, { spot, touched: text })),
    board: shape({}, {
      mode: oneOf('canvas', 'list'), zoom: num, top: num, canvas: shape({ top: num, left: num }),
      cameFrom: text, filter: text, hideUsed: flag, inPile: flag, selection: list(text),
    }),
    report: shape({ tops: mapOf(num) }, { page: text, finding, deciding: shape({}, { ...trayFields, open: flag }) }),
  },
  {
    tab: oneOf(...tabs), documentId: text, highlightPinId: text, desk: spot, interviews: spot, personId: text,
    comparison: shape({}, { id: text, spot, top: num }),
    fileSearch: shape({}, { query: text, top: num }),
    interviewTray: tray,
  }
);

export function loadPlaces(caseId: string, replayVersion?: number): Places {
  try {
    const saved = JSON.parse(window.localStorage.getItem(PLACES_PREFIX + caseSlot(caseId, replayVersion)) ?? '{}');
    const places: Places = { ...noPlaces(), ...saved };
    if (!isPlaces(places)) return noPlaces();
    places.report.deciding ??= {};
    // A board from a computer does not fit on a phone.
    if (window.innerWidth < 768) delete places.board.mode;
    return places;
  } catch {
    return noPlaces();
  }
}

/** The places of a case that has not begun, or is filed, are of no use. */
export function openPlaces(caseId: string, replayVersion: number | undefined, isOpen: boolean): Places {
  return isOpen ? loadPlaces(caseId, replayVersion) : noPlaces();
}

export function savePlaces(places: Places | null, caseId: string, replayVersion?: number): void {
  const slot = caseSlot(caseId, replayVersion);
  const key = PLACES_PREFIX + slot;
  try {
    // Deleting all progress reloads the page, and nothing may come back on the way out.
    if (places && window.localStorage.getItem(STORAGE_PREFIX + slot) === null) return;
    if (places) window.localStorage.setItem(key, JSON.stringify(places));
    else window.localStorage.removeItem(key);
  } catch {
    // The player only has to find the line again.
  }
}

export const findLine = (page: Element | null | undefined, pinId?: string) =>
  (pinId && page?.querySelector<HTMLElement>(`[data-pin-id="${CSS.escape(pinId)}"]`)) || null;

/** A paper may still be sliding in. If it scrolls itself, its edge already includes that movement. */
const readingEdge = (box: Element | null, page: Element) =>
  (box?.getBoundingClientRect().top ?? 0) + (box === page ? 0 : new DOMMatrix(getComputedStyle(page).transform).m42);

/** Without a `box`, the window scrolls. Without a `page`, there are no lines to go by. */
export function readSpot(box: Element | null, page?: Element | null): Spot {
  const top = (box ?? document.documentElement).scrollTop;
  if (top <= 0 || !page) return { top: Math.max(0, top) };
  const edge = readingEdge(box, page);
  for (const line of page.querySelectorAll<HTMLElement>('[data-pin-id]')) {
    const rect = line.getBoundingClientRect();
    if (rect.bottom > edge) return { top, line: line.dataset.pinId, offset: rect.top - edge };
  }
  return { top };
}

export function goToSpot(spot: Spot | undefined, box: Element | null, page?: Element | null): void {
  const scroller = box ?? document.documentElement;
  scroller.scrollTop = spot?.top ?? 0;
  const line = findLine(page, spot?.line);
  if (!page || !line) return;
  const align = () => {
    scroller.scrollTop += line.getBoundingClientRect().top - readingEdge(box, page) - (spot?.offset ?? 0);
  };
  align();
  // After a reload the fallback font can wrap a heading onto an extra line.
  // Correct that once, unless the reader has already moved on.
  if (document.fonts?.status === 'loading') {
    const top = scroller.scrollTop;
    void document.fonts.ready.then(() => {
      if (line.isConnected && scroller.scrollTop === top) align();
    });
  }
}
