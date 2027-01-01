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

export interface BoardPlace {
  mode?: 'canvas' | 'list';
  zoom?: number;
  top?: number;
  canvas?: { top: number; left: number };
  /** The card whose source the player went to see */
  cameFrom?: string;
}

export interface ReportPlace {
  page?: string;
  /** How far down each page was */
  tops: Record<string, number>;
}

export interface Places {
  desk?: Spot;
  interviews?: Spot;
  personId?: string;
  /** Files and interview records, by the source that their pins name */
  sources: Record<string, { spot?: Spot; touched?: string }>;
  board: BoardPlace;
  report: ReportPlace;
}

const noPlaces = (): Places => ({ sources: {}, board: {}, report: { tops: {} } });

export function loadPlaces(caseId: string, replayVersion?: number): Places {
  try {
    const saved = JSON.parse(window.localStorage.getItem(PLACES_PREFIX + caseSlot(caseId, replayVersion)) ?? '{}');
    const places: Places = { ...noPlaces(), ...saved };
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

/** A paper that is still sliding in is not yet where it will lie. */
const slideOf = (page: Element) => new DOMMatrix(getComputedStyle(page).transform).m42;

/** Without a `box`, the window scrolls. Without a `page`, there are no lines to go by. */
export function readSpot(box: Element | null, page?: Element | null): Spot {
  const top = (box ?? document.documentElement).scrollTop;
  if (top <= 0 || !page) return { top: Math.max(0, top) };
  const edge = (box?.getBoundingClientRect().top ?? 0) + slideOf(page);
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
  const edge = (box?.getBoundingClientRect().top ?? 0) + slideOf(page);
  scroller.scrollTop += line.getBoundingClientRect().top - edge - (spot?.offset ?? 0);
}
