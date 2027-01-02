import type { CSSProperties } from 'react';
import { stableHash } from './caseSelector';
import type { CaseDefinition } from './types';

/** How many looks `papers.css` has for each kind of file. Look 0 is the plain one in `theme.css`. */
export const LOOKS = 4;
/** How many foils `foils.css` has for the stickers and the ribbons. Foil 0 is the silver hologram in `theme.css`. */
export const FOILS = 6;

type Papers = Pick<CaseDefinition, 'id' | 'documents'>;

/**
 * The classes for the paper of a file and for the foil on it. The case and the kind pick the first look, and
 * each further file of that kind takes the next one. The foil goes by the same rule, on its own. So a file always
 * looks the same, files that follow each other never do, and neither says anything about what is written there.
 * An interview has the plain paper of our own record.
 */
export function stationery({ id, documents }: Papers, docId?: string): string {
  const doc = documents.find((d) => d.id === docId);
  if (!doc) return 'kind--interview';
  const place = documents.filter((d) => d.kind === doc.kind).indexOf(doc);
  const next = (salt: string, looks: number) => ((stableHash(`${id} ${salt}${doc.kind}`) >>> 8) + place) % looks;
  return `kind--${doc.kind} look--${next('', LOOKS)} foil--${next('foil ', FOILS)}`;
}

/** The same numbers between 0 and 1 for the same text, each time. */
const partsFrom = (text: string) => {
  const seed = (stableHash(text) % 9973) + 1;
  return (n: number) => Math.abs(Math.sin(seed * n) * 1000) % 1;
};

/**
 * Somebody stuck each sticker on by hand, so no two files have it in the same place. The place comes from
 * the case and the file alone: it never moves, and it says nothing about what is written there.
 */
export function stickerPlace(caseId: string, docId: string) {
  const part = partsFrom(`${caseId} ${docId}`);
  const up = part(1);
  return {
    '--up': up.toFixed(2),
    // Low on the paper, the status line stands to the left of it.
    '--across': (part(2) * (up > 0.55 ? 0.5 : 0.1)).toFixed(2),
    '--askew': `${(part(3) * 28 - 14).toFixed(0)}deg`,
    '--slide': `${(part(4) * 96).toFixed(0)}px`,
  } as CSSProperties;
}

/**
 * How a file lies on the desk, and the player's own marks on it. All of it belongs to the file, so nothing
 * changes when another file comes. A file that the player has read was put down again, a little to the other side.
 */
export function lieOf(caseId: string, docId: string, isRead: boolean) {
  const part = partsFrom(`${caseId} ${docId} lies`);
  const first = part(1) * 1.6 - 0.8;
  const lean = isRead ? first - (first < 0 ? -1 : 1) * (0.7 + part(2) * 0.6) : first;
  return {
    '--lies': `${lean.toFixed(2)}deg`,
    '--pressed': `${(part(3) * 14 - 6).toFixed(1)}deg`,
    '--tick': `var(--tick-${1 + Math.floor(part(4) * 3)})`,
  } as CSSProperties;
}
