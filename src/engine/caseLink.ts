const CASE_HASH = '#case=';

/** Each case has a small page of its own here, so that its link has its own preview. The build makes the page. */
export const casePath = (caseId: string) => `case/${caseId}/`;

/** The address of a case in this copy of the game. */
export const caseLink = (caseId: string) => new URL(casePath(caseId), window.location.href).href;

/** Where that page sends the player. Links from before the pages look like this too. */
export const caseHash = (caseId: string) => `${CASE_HASH}${caseId}`;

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
