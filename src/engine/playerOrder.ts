/** The cases of the pile, in the order that the player put them in */
export const PILE_ORDER_KEY = 'papermint:pile-order:v1';

/** What the player never had in their order comes last, in the order that it has here. */
export function inOrder<T>(things: readonly T[], order: readonly string[], idOf: (thing: T) => string): T[] {
  const place = (thing: T) => {
    const at = order.indexOf(idOf(thing));
    return at < 0 ? order.length : at;
  };
  return [...things].sort((a, b) => place(a) - place(b));
}

export function loadPileOrder(): string[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(PILE_ORDER_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function savePileOrder(ids: readonly string[]): void {
  try {
    window.localStorage.setItem(PILE_ORDER_KEY, JSON.stringify(ids));
  } catch {
    // The order lasts until the page closes.
  }
}
