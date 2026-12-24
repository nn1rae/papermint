const MET_KEY = 'papermint:friends:v1';

/** Every souvenir gets on with exactly one other. They react when the player brings them together. */
export const FRIENDS = [
  { id: 'savings', pair: ['varnwick-claimflow-2026', 'kevin-thrupling-it-2027'], text: 'The golf ball goes straight in the slot. A hole in one, and it is not coming out.' },
  { id: 'watering', pair: ['keldmoor-weirpulse-2026', 'haverthwick-bellglass-2027'], text: 'The tap drips. The seedling stands up a little straighter.' },
  { id: 'light', pair: ['merrowby-lanternpost-2026', 'long-patience-leadsman-2028'], text: 'The cable just reaches the lantern. It has always been a candle, but it is polite about it.' },
  { id: 'access', pair: ['clatterfield-thrum-2026', 'latchmoor-gates-2027'], text: 'The llama puts the wristband on. It now has access to all areas, and it knows.' },
  { id: 'time', pair: ['skarrow-nightfold-2026', 'fettlemere-2027'], text: 'The church asks the clock for the time. The clock is right, twice a day.' },
  { id: 'dinner', pair: ['tansy-row-limebox-2027', 'whiskerlight-suites-2027'], text: 'The cat looks into the dish. The cat looks at you. The dish is empty.' },
  { id: 'departure', pair: ['whimbrel-eiderdown-2027', 'kindlewick-2027'], text: 'The bell rings. The badger straightens his hat and waves off a train that is not there.' },
  { id: 'tasting', pair: ['kilnavrach-gauger-2027', 'duskwarden-2027'], text: 'The cheese leans on the cask. A tasting committee has been formed. It has no minutes.' },
  { id: 'delivery', pair: ['weathervane-alight-2027', 'heftmoor-clearance-2027'], text: 'The pigeon takes the key. It will be back by Thursday, wind permitting.' },
  { id: 'loan', pair: ['ropewalk-headword-2027', 'tetherby-2027'], text: 'The gnome looks up “loan”. He closes the dictionary again, rather quickly.' },
  { id: 'juggling', pair: ['sawdust-ledger-2027', 'hoppertide-feeders-2027'], text: 'The club goes up, and the mango goes up. Only one of them should come down hard.' },
  { id: 'seaside', pair: ['tidemark-tills-2027', 'hollerby-bookings-2027'], text: 'The bauble hangs itself on the stick of rock. Christmas has come to the pier.' },
] as const;

export type Friends = (typeof FRIENDS)[number];
export type FriendsId = Friends['id'];

export const findFriends = (a: string, b: string): Friends | undefined =>
  FRIENDS.find(({ pair }) => (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a));

export function loadMet(): FriendsId[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(MET_KEY) ?? '[]');
    return Array.isArray(saved) ? FRIENDS.map((f) => f.id).filter((id) => saved.includes(id)) : [];
  } catch {
    return [];
  }
}

export function saveMet(met: readonly FriendsId[]): void {
  try {
    window.localStorage.setItem(MET_KEY, JSON.stringify(met));
  } catch {
    // Ignore storage errors
  }
}
