/**
 * Noor’s unofficial index. Fill in as many or as few boxes as you like.
 * Use 'biscuits' (favourite), 'laugh', 'flask' (paperwork), 'headache' (hard)
 * or 'record' (lower priority). Leave the id alone, even if the title changes.
 *
 * Example for a fictional case
 * 'sample-id': { stamps: ['biscuits', 'laugh'], note: 'Wilbur read this one to the kettle.' },
 *
 * Notes are optional, in Noor’s voice, and visible before play. No clues, please.
 * A missing entry or an empty list leaves the box on the ordinary shelf.
 */
export type ArchiveStamp = 'biscuits' | 'laugh' | 'flask' | 'headache' | 'record';

export interface ArchiveEntry {
  stamps: readonly ArchiveStamp[];
  note?: string;
  reply?: { from: 'Wilbur' | 'Selwyn'; text: string };
}

export const ARCHIVE_INDEX: Readonly<Record<string, ArchiveEntry | undefined>> = {
  'tansy-row-limebox-2027': { stamps: [] },        // The Alderman Is Watching
  'skarrow-nightfold-2026': { stamps: [] },        // The Clock in Magazine C
  'whimbrel-eiderdown-2027': { stamps: [] },       // The Whimbrel Stands in Snow
  'wrackholm-ebbward-2028': { stamps: [] },        // The Road Is There Twice a Day
  'kilnavrach-gauger-2027': { stamps: [] },        // What the Angels Left
  'haverthwick-bellglass-2027': { stamps: [] },    // She Opens When She Likes
  'clatterfield-thrum-2026': { stamps: [] },       // Gates Open in a Fortnight
  'long-patience-leadsman-2028': { stamps: [] },   // The Long Patience
  'ropewalk-headword-2027': { stamps: [] },        // As Far as Zythum
  'whiskerlight-suites-2027': { stamps: [] },      // The Sausage Incident
  'tuftally-2028': { stamps: [] },                 // The Worms Were Not Consulted
  'kindlewick-2027': { stamps: [] },               // Ask the Badger About Refunds
  'duskwarden-2027': { stamps: [] },               // The Cheese Is Just Saying Hello
  'tetherby-2027': { stamps: [] },                 // The Gnomes Are Not Ours to Give Back
  'latchmoor-gates-2027': { stamps: [] },          // Gerald Is Not a Fire Door
  'fettlemere-2027': { stamps: [] },               // We Only Moved the Church
  'osierworks-paperfleet-2028': { stamps: [] },    // The Dragon Is Boat Nineteen
  'sawdust-ledger-2027': { stamps: [] },           // First Monday of the Month
  'hoppertide-feeders-2027': { stamps: [] },       // The Parrot Has Been Spoken To
  'hawkerby-awning-2029': { stamps: [] },          // Forty-Nine All the Way Through
  'varnwick-claimflow-2026': { stamps: [] },       // Nineteen Days Behind
  'keldmoor-weirpulse-2026': { stamps: [] },       // One Hundred and Forty-Two Boxes
  'merrowby-lanternpost-2026': { stamps: [] },     // Your Results Are Ready
  'marrowbeck-cradlebell-2028': { stamps: [] },    // Before the Copper Goes
  'woldshire-mootfolio-2028': { stamps: [] },      // Two Sides of the Table
  'tidemark-tills-2027': { stamps: [] },           // The Leaving Do
  'vesperline-skystave-2028': { stamps: [] },      // The Last Firework Is Always Red
  'bellstock-pullcord-2028': { stamps: [] },       // Twelve Strangers Hold the Belfry Key
  'cobbletrack-laneslip-2028': { stamps: [] },     // Leave the Books in the Greenhouse
  'cisternwick-weirtally-2028': { stamps: [] },    // The Deep End Went Quiet on Sunday
  'brimwick-pouchtally-2028': { stamps: [] },      // Four Hundred and Ten Rows to Frankfurt
  'whinshaw-spokeward-2028': { stamps: [] },       // Two Hundred and Fourteen at Three in the Morning
  'oatshaw-cofferwick-2028': { stamps: [] },       // A Boiler Loan for Mr Marmot
  'wragthorpe-thrice-2029': { stamps: [] },        // The Bear Has Never Been Outbid
  'pellowby-homeward-2029': { stamps: [] },        // The Brigadier Goes Dancing on Saturdays
  'tattlesea-evensheet-2030': { stamps: [] },      // Nobody Has Died Since Pancake Day
  'nowthwaite-everstile-2031': { stamps: [] },     // There Is a Bus to Nowthwaite
  'tabwhistle-beginners-2029': { stamps: [] },     // The Horse Is Not Speaking to Itself
  'paperquip-groan-2030': { stamps: [] },          // Derek, Please Ring Your Mother
  'sockett-edgewise-2031': { stamps: [] },         // Norfolk Is Missing Again
  'rulebeck-turnup-2031': { stamps: [] },          // The Bishop Has the Jockey’s Trousers
  'crimpstow-undercrust-2032': { stamps: [] },     // The Dove Can Only Count to Four
  'tarryfield-cobble-2032': { stamps: [] },        // The Hermit Is Not Supposed to Answer
  'dunnockby-passingtrade-2033': { stamps: [] },   // We Came Here to Be Insulted
  'quayle-lastout-2033': { stamps: [] },           // There Are Minus Four People in the Maze
  'ditchett-plainsay-2033': { stamps: [] },        // The Vicar Has Failed the Lie Detector
  'thrussell-placecard-2034': { stamps: [] },      // Mr Tiplady Would Like to Stop Being Murdered
  'dilworth-dropaline-2035': { stamps: [] },       // My Late Husband Can Do Thursday
};
