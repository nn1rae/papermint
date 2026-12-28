export const FRIENDS_KEY = 'papermint:friends:v1';

/** Every souvenir gets on with exactly one other. They react when the player brings them together. */
export const FRIENDS = [
  { id: 'savings', pair: ['varnwick-claimflow-2026', 'kevin-thrupling-it-2027'], text: 'The glass takes a good look at Kevin. It counts three of him, and asks Kevin to sign for all three.' },
  { id: 'watering', pair: ['keldmoor-weirpulse-2026', 'haverthwick-bellglass-2027'], text: 'The box takes the flower’s measurements. It says nothing about the blocks. It is learning tact.' },
  { id: 'light', pair: ['merrowby-lanternpost-2026', 'long-patience-leadsman-2028'], text: 'The letter waits. The tin waits with it. Neither of them has ever hurried a hard conversation.' },
  { id: 'access', pair: ['clatterfield-thrum-2026', 'latchmoor-gates-2027'], text: 'Gerald, this is Gerald. They look at each other for some time. Neither of them is a fire door.' },
  { id: 'time', pair: ['skarrow-nightfold-2026', 'fettlemere-2027'], text: 'The Vicar does not read the label. He walks up and looks at the helmet. It is there. He recommends the method.' },
  { id: 'dinner', pair: ['tansy-row-limebox-2027', 'whiskerlight-suites-2027'], text: 'Duchess offers the Alderman some sausage. He is stuffed, thank you.' },
  { id: 'departure', pair: ['whimbrel-eiderdown-2027', 'kindlewick-2027'], text: 'The fog lifts, and the train goes over the viaduct. The door plate says B. For once, nobody gets off at the wrong one.' },
  { id: 'tasting', pair: ['kilnavrach-gauger-2027', 'duskwarden-2027'], text: 'The cheese says hello to the whisky. A tasting committee has been formed. It has no minutes.' },
  { id: 'delivery', pair: ['weathervane-alight-2027', 'heftmoor-clearance-2027'], text: 'The wardrobe rustles. The thimble offers to mend something. It has waited years for somebody to ask.' },
  { id: 'loan', pair: ['ropewalk-headword-2027', 'tetherby-2027'], text: 'Mrs Dibble reads the slip. Then she turns it over and reads the back. More people should.' },
  { id: 'juggling', pair: ['sawdust-ledger-2027', 'hoppertide-feeders-2027'], text: 'The Colonel reads the safety book out loud, in Winnie’s voice. All five tests pass.' },
  { id: 'seaside', pair: ['tidemark-tills-2027', 'hollerby-bookings-2027'], text: 'The telephone rings for Wilf. He lets it ring. He has retired.' },
  { id: 'staff', pair: ['whoseley-gorilla-2028', 'wickersedge-2028'], text: 'Nobody remembers hiring George. Nobody remembers hiring the Keeper. Each of them thought that the other one was in charge.' },
  { id: 'soil', pair: ['tithewright-rowkeeper-2028', 'tuftally-2028'], text: 'The worm would like a word about the soil. The marrow is mostly newspaper. It has no comment.' },
  { id: 'lamp', pair: ['dapplemere-beckon-2028', 'osierworks-paperfleet-2028'], text: 'The House of Shades likes the dark. Boat nineteen has brought a light. The lady in the green anorak goes home by boat.' },
  { id: 'signal', pair: ['wrackholm-ebbward-2028', 'vesperline-skystave-2028'], text: 'The hut says it with a lamp, all night. The shell says it once, in red. They both mean that it is time to come home.' },
  { id: 'lullaby', pair: ['featherfrank-2028', 'tuttiwell-standlight-2028'], text: 'The bass plays the only lullaby low enough for Agatha. She is asleep before the second note. The first one was very long.' },
  { id: 'errand', pair: ['bellstock-pullcord-2028', 'cobbletrack-laneslip-2028'], text: 'The bell rings six o’clock, and the book parcel waits by the vestry door. Nobody shares the greenhouse code, and nobody forgets their spectacles.' },
  { id: 'warmth', pair: ['cisternwick-weirtally-2028', 'brimwick-pouchtally-2028'], text: 'The thermometer checks the yellow pouch and declares it thirty-four and a half degrees. Inside is a peppermint, slightly soft, and nobody’s home address.' },
  { id: 'ledger', pair: ['whinshaw-spokeward-2028', 'oatshaw-cofferwick-2028'], text: 'The failover router checks Mr Marmot’s passbook at 03:18. It refuses the four thousand Class B votes at the door, and leaves the boiler loan encrypted.' },
  { id: 'table', pair: ['marrowbeck-cradlebell-2028', 'woldshire-mootfolio-2028'], text: 'The red pendant checks the signal across the mediation table in eleven seconds. It refuses to record the row about the leylandii hedge, and leaves both key-safe codes locked on their own side.' },
] as const;

export type Friends = (typeof FRIENDS)[number];
export type FriendsId = Friends['id'];

export const findFriends = (a: string, b: string): Friends | undefined =>
  FRIENDS.find(({ pair }) => (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a));

export function loadMet(): FriendsId[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(FRIENDS_KEY) ?? '[]');
    return Array.isArray(saved) ? FRIENDS.map((f) => f.id).filter((id) => saved.includes(id)) : [];
  } catch {
    return [];
  }
}

export function saveMet(met: readonly FriendsId[]): void {
  try {
    window.localStorage.setItem(FRIENDS_KEY, JSON.stringify(met));
  } catch {
    // Ignore storage errors
  }
}
