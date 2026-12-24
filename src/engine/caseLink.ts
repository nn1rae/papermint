const CASE_HASH = '#case=';

/** The address of this copy of the game, with a case for it to open. The server never sees the part after "#". */
export const caseLink = (caseId: string) =>
  `${window.location.href.split(/[?#]/)[0]}${CASE_HASH}${caseId}`;

/**
 * The case ID in the address, which may not exist, or null when the address is not a case link.
 * It is taken out of the address, so a later reload resumes the player's own case instead.
 */
export function takeLinkedCaseId(): string | null {
  const { hash, pathname, search } = window.location;
  if (!hash.startsWith('#case')) return null;
  window.history.replaceState(null, '', pathname + search);
  return hash.slice(CASE_HASH.length);
}
