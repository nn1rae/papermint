import type { CSSProperties } from 'react';
import { stableHash } from './caseSelector';
import type { CaseDefinition } from './types';

/** How many looks `papers.css` has for each kind of file. Look 0 is the plain one in `theme.css`. */
export const LOOKS = 4;

type Papers = Pick<CaseDefinition, 'id' | 'documents'>;

/**
 * The classes for the paper of a file. The case and the kind pick the first look, and each further file of
 * that kind takes the next one. So a file always looks the same, files that follow each other never do,
 * and the paper says nothing about what is written there. An interview has the plain paper of our own record.
 */
export function stationery({ id, documents }: Papers, docId?: string): string {
  const doc = documents.find((d) => d.id === docId);
  if (!doc) return 'kind--interview';
  const place = documents.filter((d) => d.kind === doc.kind).indexOf(doc);
  return `kind--${doc.kind} look--${((stableHash(`${id} ${doc.kind}`) >>> 8) + place) % LOOKS}`;
}

/**
 * Somebody stuck each sticker on by hand, so no two files have it in the same place. The place comes from
 * the case and the file alone: it never moves, and it says nothing about what is written there.
 */
export function stickerPlace(caseId: string, docId: string) {
  const seed = (stableHash(`${caseId} ${docId}`) % 9973) + 1;
  const part = (n: number) => Math.abs(Math.sin(seed * n) * 1000) % 1;
  const up = part(1);
  return {
    '--up': up.toFixed(2),
    // Low on the paper, the status line stands to the left of it.
    '--across': (part(2) * (up > 0.55 ? 0.5 : 0.1)).toFixed(2),
    '--askew': `${(part(3) * 28 - 14).toFixed(0)}deg`,
    '--slide': `${(part(4) * 96).toFixed(0)}px`,
  } as CSSProperties;
}
