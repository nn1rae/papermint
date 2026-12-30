/**
 * Noor’s unofficial index. Give each archive box at least one stamp.
 * Use 'biscuits' (favourite), 'laugh', 'flask' (paperwork), 'headache' (hard)
 * or 'record' (lower priority). Leave the id alone, even if the title changes.
 *
 * Example for a fictional case
 * 'sample-id': { stamps: ['biscuits', 'laugh'], note: 'Wilbur read this one to the kettle.' },
 *
 * Notes are optional, in Noor’s voice, and visible before play. No clues, please.
 * Group the loaders in case/index.ts by the first stamp on each box.
 */
export type ArchiveStamp = 'biscuits' | 'laugh' | 'flask' | 'headache' | 'record';

export interface ArchiveEntry {
  stamps: readonly ArchiveStamp[];
  note?: string;
  reply?: { from: 'Wilbur' | 'Selwyn'; text: string };
}

export const ARCHIVE_INDEX: Readonly<Record<string, ArchiveEntry | undefined>> = {
  // The Good Biscuits
  'dilworth-dropaline-2035': { stamps: ['biscuits'] },                        // My Late Husband Can Do Thursday
  'wragthorpe-thrice-2029': { stamps: ['biscuits', 'laugh', 'flask'] },       // The Bear Has Never Been Outbid
  'vesperline-skystave-2028': { stamps: ['biscuits', 'flask', 'headache'] },  // The Last Firework Is Always Red
  'long-patience-leadsman-2028': { stamps: ['biscuits', 'headache'] },        // The Long Patience
  'brindlecombe-howdo-2028': { stamps: ['biscuits', 'laugh', 'flask'] },      // Clive Worked Thirty-One Hours on Tuesday
  'pellowby-homeward-2029': { stamps: ['biscuits', 'flask'] },                // The Brigadier Goes Dancing on Saturdays
  'hollerby-bookings-2027': { stamps: ['biscuits', 'laugh'] },                // Father Christmas Has Changed His Bank Details
  'whimbrel-eiderdown-2027': { stamps: ['biscuits', 'headache'] },            // The Whimbrel Stands in Snow
  'bellstock-pullcord-2028': { stamps: ['biscuits'] },                        // Twelve Strangers Hold the Belfry Key
  'ropewalk-headword-2027': { stamps: ['biscuits', 'headache', 'flask'] },    // As Far as Zythum
  'thrussell-placecard-2034': { stamps: ['biscuits', 'headache', 'flask'] },  // Mr Tiplady Would Like to Stop Being Murdered
  'varnwick-claimflow-2026': { stamps: ['biscuits'] },                        // Nineteen Days Behind
  'skarrow-nightfold-2026': { stamps: ['biscuits', 'headache'] },             // The Clock in Magazine C
  'sockett-edgewise-2031': { stamps: ['biscuits'] },                          // Norfolk Is Missing Again
  'dunnockby-passingtrade-2033': { stamps: ['biscuits', 'laugh', 'flask'] },  // We Came Here to Be Insulted

  // For a Laugh
  'hoppertide-feeders-2027': { stamps: ['laugh'] },                           // The Parrot Has Been Spoken To
  'tansy-row-limebox-2027': { stamps: ['laugh', 'flask', 'headache'] },       // The Alderman Is Watching
  'kindlewick-2027': { stamps: ['laugh'] },                                   // Ask the Badger About Refunds
  'tetherby-2027': { stamps: ['laugh'] },                                     // The Gnomes Are Not Ours to Give Back
  'tithewright-rowkeeper-2028': { stamps: ['laugh', 'flask'] },               // The Marrow Is Under Guard
  'tarryfield-cobble-2032': { stamps: ['laugh', 'flask'] },                   // The Hermit Is Not Supposed to Answer
  'latchmoor-gates-2027': { stamps: ['laugh'] },                              // Gerald Is Not a Fire Door
  'rulebeck-turnup-2031': { stamps: ['laugh', 'flask'] },                     // The Bishop Has the Jockey’s Trousers
  'whiskerlight-suites-2027': { stamps: ['laugh'] },                          // The Sausage Incident
  'duskwarden-2027': { stamps: ['laugh'] },                                   // The Cheese Is Just Saying Hello
  'fettlemere-2027': { stamps: ['laugh'] },                                   // We Only Moved the Church
  'tuftally-2028': { stamps: ['laugh', 'flask', 'headache'] },                // The Worms Were Not Consulted
  'ditchett-plainsay-2033': { stamps: ['laugh', 'headache'] },                // The Vicar Has Failed the Lie Detector

  // Bring a Flask
  'wrackholm-ebbward-2028': { stamps: ['flask'] },                            // The Road Is There Twice a Day
  'crimpstow-undercrust-2032': { stamps: ['flask', 'laugh'] },                // The Dove Can Only Count to Four
  'weathervane-alight-2027': { stamps: ['flask', 'headache'] },               // Seven Hundred Miles to Breakfast
  'kilnavrach-gauger-2027': { stamps: ['flask', 'headache'] },                // What the Angels Left
  'haverthwick-bellglass-2027': { stamps: ['flask', 'headache'] },            // She Opens When She Likes

  // Proper Headaches
  'quayle-lastout-2033': { stamps: ['headache', 'flask'] },                   // There Are Minus Four People in the Maze
  'osierworks-paperfleet-2028': { stamps: ['headache'] },                     // The Dragon Is Boat Nineteen
  'cisternwick-weirtally-2028': { stamps: ['headache'] },                     // The Deep End Went Quiet on Sunday
  'hawkerby-awning-2029': { stamps: ['headache'] },                           // Forty-Nine All the Way Through
  'brimwick-pouchtally-2028': { stamps: ['headache'] },                       // Four Hundred and Ten Rows to Frankfurt
  'clatterfield-thrum-2026': { stamps: ['headache'] },                        // Gates Open in a Fortnight
  'oatshaw-cofferwick-2028': { stamps: ['headache'] },                        // A Boiler Loan for Mr Marmot
  'woldshire-mootfolio-2028': { stamps: ['headache'] },                       // Two Sides of the Table

  // For the Record
  'tidemark-tills-2027': { stamps: ['record'] },                              // The Leaving Do
  'keldmoor-weirpulse-2026': { stamps: ['record', 'headache'] },              // One Hundred and Forty-Two Boxes
  'sawdust-ledger-2027': { stamps: ['record'] },                              // First Monday of the Month
  'merrowby-lanternpost-2026': { stamps: ['record'] },                        // Your Results Are Ready
  'heftmoor-clearance-2027': { stamps: ['record'] },                          // The Wardrobe Was Locked When We Sold It
  'marrowbeck-cradlebell-2028': { stamps: ['record'] },                       // Before the Copper Goes
  'whinshaw-spokeward-2028': { stamps: ['record'] },                          // Two Hundred and Fourteen at Three in the Morning
};
