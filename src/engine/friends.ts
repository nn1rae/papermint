export const FRIENDS_KEY = 'papermint:friends:v1';
export const SHELF_DISPLAY_KEY = 'papermint:shelf-display:v1';
/** How many keepsakes sit out on the home desk ledge before the rest wait in the cabinet. */
export const MAX_LEDGE = 4;

/**
 * Every souvenir gets on with exactly one other. They react when the player brings them together.
 */
export const FRIENDS = [
  { id: 'switchboard', pair: ['kevin-thrupling-it-2027', 'hollerby-bookings-2027'], text: 'The telephone rings, and Kevin picks it up. Neither of them is quite who it says on the label. They get on immediately.' },
  { id: 'standing', pair: ['haverthwick-bellglass-2027', 'brindlecombe-howdo-2028'], text: 'The flower looks over the brim of the hat box. Clive does not blink. She respects a colleague who knows how to stand still.' },
  { id: 'tide', pair: ['long-patience-leadsman-2028', 'wrackholm-ebbward-2028'], text: 'The tin and the hut both keep their own counsel about the sea. Neither of them trusts a number that somebody copied down in a hurry.' },
  { id: 'access', pair: ['clatterfield-thrum-2026', 'latchmoor-gates-2027'], text: 'Gerald, this is Gerald. They look at each other for some time. Neither of them is a fire door.' },
  { id: 'time', pair: ['skarrow-nightfold-2026', 'fettlemere-2027'], text: 'The Vicar does not read the label. He walks up and looks at the helmet. It is there. He recommends the method.' },
  { id: 'dinner', pair: ['tansy-row-limebox-2027', 'whiskerlight-suites-2027'], text: 'Duchess offers the Alderman some sausage. He is stuffed, thank you.' },
  { id: 'departure', pair: ['whimbrel-eiderdown-2027', 'kindlewick-2027'], text: 'The fog lifts, and the train goes over the viaduct. The door plate says B. For once, nobody gets off at the wrong one.' },
  { id: 'tasting', pair: ['kilnavrach-gauger-2027', 'duskwarden-2027'], text: 'The cheese says hello to the whisky. A tasting committee has been formed. It has no minutes.' },
  { id: 'delivery', pair: ['weathervane-alight-2027', 'heftmoor-clearance-2027'], text: 'The wardrobe rustles. The thimble offers to mend something. It has waited years for somebody to ask.' },
  { id: 'loan', pair: ['ropewalk-headword-2027', 'tetherby-2027'], text: 'Mrs Dibble reads the slip. Then she turns it over and reads the back. More people should.' },
  { id: 'juggling', pair: ['sawdust-ledger-2027', 'hoppertide-feeders-2027'], text: 'The Colonel reads the safety book out loud, in Winnie’s voice. All five tests pass.' },
  { id: 'staff', pair: ['whoseley-gorilla-2028', 'wickersedge-2028'], text: 'Nobody remembers hiring George. Nobody remembers hiring the Keeper. Each of them thought that the other one was in charge.' },
  { id: 'soil', pair: ['tithewright-rowkeeper-2028', 'tuftally-2028'], text: 'The worm would like a word about the soil. The marrow is mostly newspaper. It has no comment.' },
  { id: 'lamp', pair: ['dapplemere-beckon-2028', 'osierworks-paperfleet-2028'], text: 'The House of Shades likes the dark. Boat nineteen has brought a light. The lady in the green anorak goes home by boat.' },
  { id: 'sweet', pair: ['featherfrank-2028', 'hawkerby-awning-2029'], text: 'Agatha wakes up and tries the end of the rock. Then she tries the middle. It says the same. She approves of that in a thing, and goes back to sleep.' },
  { id: 'handwriting', pair: ['varnwick-claimflow-2026', 'merrowby-lanternpost-2026'], text: 'The reading glass offers to help with the doctor’s handwriting. The letter says it would sooner wait for the patient. The glass turns face down.' },
  { id: 'spare', pair: ['keldmoor-weirpulse-2026', 'tidemark-tills-2027'], text: 'Wilf tries his old key in the field box. It fits. He puts the kettle on and writes another letter to Personnel.' },
  { id: 'finale', pair: ['vesperline-skystave-2028', 'tuttiwell-standlight-2028'], text: 'The shell goes up in red. The bass finishes its note. By the time it takes another breath, everybody else is on the bus.' },
  { id: 'errand', pair: ['bellstock-pullcord-2028', 'cobbletrack-laneslip-2028'], text: 'The bell rings six o’clock, and the book parcel waits by the vestry door. Nobody shares the greenhouse code, and nobody forgets their spectacles.' },
  { id: 'warmth', pair: ['cisternwick-weirtally-2028', 'brimwick-pouchtally-2028'], text: 'The thermometer checks the yellow pouch and declares it thirty-four and a half degrees. Inside is a peppermint, slightly soft, and nobody’s home address.' },
  { id: 'ledger', pair: ['whinshaw-spokeward-2028', 'oatshaw-cofferwick-2028'], text: 'The failover router checks Mr Marmot’s passbook at 03:18. It refuses the four thousand Class B votes at the door, and leaves the boiler loan encrypted.' },
  { id: 'table', pair: ['marrowbeck-cradlebell-2028', 'woldshire-mootfolio-2028'], text: 'The red pendant checks the signal across the mediation table in eleven seconds. It refuses to record the row about the leylandii hedge, and leaves both key-safe codes locked on their own side.' },
  { id: 'glass', pair: ['glimhurst-peeper-2029', 'wragthorpe-thrice-2029'], text: 'The lid goes up, and the box looks at the bear. The bear looks back. His are Gimlett’s as well. It is going to be a long evening, and neither of them is going to blink.' },
  { id: 'tins', pair: ['pellowby-homeward-2029', 'tattlesea-evensheet-2030'], text: 'The tobacco tin asks the cough sweet tin what it has got. Eleven of something small, it says. The tobacco tin has only one, but it is a sock. They agree not to rattle after dark.' },
  { id: 'seats', pair: ['nowthwaite-everstile-2031', 'tabwhistle-beginners-2029'], text: 'The horse asks if the ticket is for one or for two. The ticket has only ever been asked about luggage. They agree that the front half will look out of the window, and will tell the back half about Nowthwaite. It should not take long.' },
  { id: 'message', pair: ['paperquip-groan-2030', 'sockett-edgewise-2031'], text: 'The cracker offers Norfolk one end. Norfolk has been kept, and it has been posted, but nobody has ever asked it to pull. There is a bang. When the smoke clears, the slip has landed in the North Sea, and Norfolk is reading it. It thinks that nine is about right.' },
  { id: 'count', pair: ['rulebeck-turnup-2031', 'crimpstow-undercrust-2032'], text: 'The tape measure offers to find out how far it is round the dove. She counts for it. One, two, three, four. The tape measure explains that it goes up to sixty. The dove has heard of people like that.' },
  { id: 'answer', pair: ['tarryfield-cobble-2032', 'dunnockby-passingtrade-2033'], text: 'The teacake tells the slate that it has the conversation of a wet step. The slate thinks this over, and writes, YES. Nobody has ever agreed with the teacake before. It moves up, to make room on the plate.' },
  { id: 'search', pair: ['quayle-lastout-2033', 'ditchett-plainsay-2033'], text: 'The pike tells the hat that it once weighed forty-one pounds, and was lost in the maze for eleven years. The hat has never lost anybody for more than a night. It goes back in to look for the rest of him.' },
  { id: 'visitor', pair: ['thrussell-placecard-2034', 'dilworth-dropaline-2035'], text: 'The dish cover asks the clock whom it is expecting. Somebody, says the clock, between eight and one. The dish cover has been waiting to be asked for nineteen years. It says that one more morning will be no trouble at all.' },
] as const;

export type Friends = (typeof FRIENDS)[number];
export type FriendsId = Friends['id'];

export const findFriends = (a: string, b: string): Friends | undefined =>
  FRIENDS.find(({ pair }) => (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a));

export const friendOf = (id: string): { friends: Friends; other: string } | undefined => {
  const friends = FRIENDS.find(({ pair }) => pair[0] === id || pair[1] === id);
  if (!friends) return undefined;
  return { friends, other: friends.pair[0] === id ? friends.pair[1] : friends.pair[0] };
};

/**
 * The three neighbouring cubbies that stir after a wrong guess. One of them holds the friend.
 * They stay the same for the same keepsake, so guessing again does not narrow them down.
 */
export function stirringFor(id: string, owned: readonly string[], met: readonly FriendsId[]): string[] {
  const waiting = owned.filter((other) => {
    const pair = friendOf(other);
    return other !== id && pair && !met.includes(pair.friends.id);
  });
  const at = waiting.indexOf(friendOf(id)?.other ?? '');
  if (at < 0) return [];
  const start = Math.max(0, Math.min(at - (at % 3), waiting.length - 3));
  return waiting.slice(start, start + 3);
}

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

/** True while two of the player's souvenirs are friends who have not met. */
export function hasFriendsToMeet(owned: readonly string[], met: readonly FriendsId[]): boolean {
  return FRIENDS.some((f) => !met.includes(f.id) && f.pair.every((id) => owned.includes(id)));
}

/** Picks up to MAX_LEDGE souvenirs for the home ledge: saved favourites, or the latest arrivals. */
export function resolveLedge(owned: readonly string[], saved: readonly string[] | null): string[] {
  if (owned.length === 0) return [];
  if (saved) {
    const kept = [...new Set(saved)].filter((id) => owned.includes(id)).slice(0, MAX_LEDGE);
    if (kept.length > 0) return kept;
  }
  return owned.slice(-MAX_LEDGE);
}

/** Adds or removes one souvenir from the home ledge, keeping at least one on display. */
export function toggleShelfPin(
  owned: readonly string[],
  current: readonly string[],
  id: string
): string[] {
  if (!owned.includes(id)) return [...current];
  if (current.includes(id)) {
    return current.length > 1 ? current.filter((other) => other !== id) : [...current];
  }
  return [...current, id].slice(-MAX_LEDGE);
}

export function loadShelfDisplay(): string[] | null {
  try {
    const raw = window.localStorage.getItem(SHELF_DISPLAY_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every((id) => typeof id === 'string') ? parsed : null;
  } catch {
    return null;
  }
}

export function saveShelfDisplay(ids: readonly string[]): void {
  try {
    window.localStorage.setItem(SHELF_DISPLAY_KEY, JSON.stringify(ids.slice(0, MAX_LEDGE)));
  } catch {
    // Ignore storage errors
  }
}
