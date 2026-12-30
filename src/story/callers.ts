import type { Look } from '../engine/types';

export type CallerAnswer = 'up' | 'away' | 'noor';

export interface BookRow {
  name: string;
  /** Under the name, as they wrote it. */
  firm?: string;
  about: string;
  in: string;
  out: string;
  ink: 'blue' | 'black' | 'green';
}

export interface Caller {
  caseId: string;
  /** The word from the office on Tuesday morning. Whoever calls on Thursday has to fit it. */
  news: string;
  /** From Noor, who is downstairs. */
  note: string;
  who: string;
  says: string;
  look: Look;
  hasBadge?: true;
  /** The visitors' book from Monday to Thursday. The last row is the caller's own. */
  rows: readonly [BookRow, BookRow, BookRow, BookRow];
  /** What everybody hears on Friday morning. */
  after: Record<CallerAnswer, string>;
}

/**
 * People who come up the stairs on a Thursday, once each, in some full cases. They are never about the case.
 * The news and the book are enough to judge every one of them. A badge is no help: honest people have one too.
 */
export const CALLERS: readonly Caller[] = [
  {
    caseId: 'dapplemere-beckon-2028',
    news: 'The lift is mended. Noor still takes the stairs.',
    note: 'There is a man downstairs about the lift.',
    who: 'A man with a hard hat and a very good lanyard',
    says: '“Morning. Come to mend the lift. You’ll all have been on the stairs, I expect.”',
    look: { skin: 2, hair: 'short', tone: 'brown', top: 'hivis', colour: 'orange', hat: 'hard', beard: 'stubble', extra: 'lanyard' },
    hasBadge: true,
    rows: [
      { name: 'C. Dunnock', firm: 'Thrusk Lifts', about: 'Lift. New door motor. Runs', in: '10.05', out: '11.40', ink: 'blue' },
      { name: 'Post', about: 'Parcels, two', in: '9.10', out: '9.12', ink: 'black' },
      { name: 'Len', about: 'Windows', in: '8.30', out: 'by the window', ink: 'green' },
      { name: 'R. Tansley', firm: 'Thrusk Lifts', about: 'To mend the lift', in: '10.20', out: '', ink: 'black' },
    ],
    after: {
      up: 'The man who came to mend the lift has gone, and so has the petty cash tin. It had a button in it.',
      away: 'Thrusk Lifts rang back. They have never had a Tansley, and would like to know what he looked like.',
      noor: 'A man came about the lift. Noor told him that it was mended, and sent him down in it.',
    },
  },
  {
    caseId: 'glimhurst-peeper-2029',
    news: 'The pigeon is back on the window ledge. Noor has given it a file number. It is 412.',
    note: 'There is a man downstairs with a ladder.',
    who: 'A man with egg on his jumper',
    says: '“I’ve left my badge on the bus. It’s about four-one-two.”',
    look: { skin: 4, hair: 'curls', tone: 'grey', top: 'jumper', colour: 'mustard', beard: 'full', lines: true, face: 'round' },
    rows: [
      { name: 'P. Gant', firm: 'Council, birds', about: 'W. Rook’s pigeon. It was out', in: '14.00', out: '14.10', ink: 'blue' },
      { name: 'Post', about: 'One letter, for next door', in: '9.15', out: '9.16', ink: 'black' },
      { name: 'Len', about: 'Windows. Went round the bird', in: '8.40', out: 'by the window', ink: 'green' },
      { name: 'P. Gant', firm: 'forgot badge, sorry', about: 'Same pigeon', in: '10.40', out: '', ink: 'blue' },
    ],
    after: {
      up: 'Mr Gant watched the pigeon for an hour. He says that it is in excellent order.',
      away: 'Mr Gant found his badge. He has sent us a form about how he was treated. Noor has given it a file number.',
      noor: 'Noor let the pigeon man up. She held his ladder, and told him that there was no pigeon.',
    },
  },
  {
    caseId: 'tattlesea-evensheet-2030',
    news: 'It rained in the stationery cupboard. The paper clips are being brave.',
    note: 'There is a young woman downstairs with one slate.',
    who: 'A young woman with no van',
    says: '“Mum’s done her back in, so you’ve got me. She said the cupboard, and to mind the paper clips.”',
    look: { skin: 3, hair: 'plait', tone: 'auburn', top: 'overalls', colour: 'blue' },
    rows: [
      { name: 'Ida Quillet', firm: 'Quillet Roofs', about: 'Cupboard. Slate gone. Back Thursday', in: '15.30', out: '16.10', ink: 'black' },
      { name: 'Post', about: 'Biscuits, the good ones', in: '9.05', out: '9.20', ink: 'black' },
      { name: 'Len', about: 'Windows. Wet already', in: '8.30', out: 'by the window', ink: 'green' },
      { name: 'Fern Quillet', firm: 'Quillet Roofs', about: 'Mum’s slate', in: '9.40', out: '', ink: 'blue' },
    ],
    after: {
      up: 'The stationery cupboard is dry. Miss Quillet dried the paper clips as well, one at a time.',
      away: 'It rained in the stationery cupboard again. There is a slate on the stairs, with a drawing of where it goes.',
      noor: 'Noor let Miss Quillet up. The roof took ten minutes, and the tea took an hour.',
    },
  },
  {
    caseId: 'nowthwaite-everstile-2031',
    news: 'Both fire extinguishers have been looked at. One of them had been holding a door open since 2009.',
    note: 'There is an inspector downstairs. She is in a hurry.',
    who: 'A woman with a clipboard',
    says: '“Fire Safety Directorate. I need to see every room. It’s only a formality, everybody signs.”',
    look: { skin: 1, hair: 'bun', tone: 'auburn', top: 'suit', colour: 'navy', specs: 'square', extra: 'lanyard' },
    hasBadge: true,
    rows: [
      { name: 'J. Orme', firm: 'Fellgate Fire', about: 'Extinguishers, both. Next due in June', in: '11.00', out: '11.25', ink: 'blue' },
      { name: 'Post', about: 'Nothing today. Said hello', in: '9.10', out: '9.25', ink: 'black' },
      { name: 'Len', about: 'Windows, inside', in: '8.30', out: '9.15', ink: 'green' },
      { name: 'D. Vane', firm: 'Fire Safety Directorate', about: 'All rooms', in: '10.15', out: '', ink: 'black' },
    ],
    after: {
      up: 'There is a card under your cup. “Ms Haddad pays me once a year to try to get in. You were very kind. D. Vane.”',
      away: 'Ms Vane has sent a bill for one morning of not getting in. Noor says that it is the best money we spend.',
      noor: 'Noor turned the inspector away. Then she ran down after her, and paid her.',
    },
  },
  {
    caseId: 'tansy-row-limebox-2027',
    news: 'The printer wants magenta again. We have never printed anything in magenta.',
    note: 'There is a man downstairs with a lot of boxes.',
    who: 'A man with a trolley and a form',
    says: '“Twelve magenta, all ordered and agreed. I only need a name on the form. Any name.”',
    look: { skin: 5, hair: 'crop', tone: 'black', top: 'polo', colour: 'red', hat: 'cap', face: 'square' },
    rows: [
      { name: 'K. Oddie', firm: 'Penhurrow Copiers', about: 'Printer. Black only, as ever', in: '13.15', out: '13.50', ink: 'blue' },
      { name: 'Post', about: 'Catalogues, sorry', in: '9.10', out: '9.12', ink: 'black' },
      { name: 'Len', about: 'Windows', in: '8.35', out: 'by the window', ink: 'green' },
      { name: 'Daz', firm: 'Deliveries', about: 'Magenta, 12 boxes', in: '11.05', out: '', ink: 'black' },
    ],
    after: {
      up: 'There are twelve boxes of magenta in the hall, and a bill with your name on it. Noor has sent them all back.',
      away: 'The man with the magenta tried the first floor instead. The first floor has rung to ask us what magenta is.',
      noor: 'Noor asked who had ordered the magenta. The man said that it was a Mr Paper.',
    },
  },
  {
    caseId: 'long-patience-leadsman-2028',
    news: 'Somebody watered the mint. Noor is asking who, in a very calm voice.',
    note: 'There is a woman downstairs who will not say what it is about.',
    who: 'A woman with a mop, and a pass for another floor',
    says: '“I’ve got your mop. And I think I may have done something to your plant.”',
    look: { skin: 6, hair: 'afro', tone: 'black', top: 'uniform', colour: 'green', extra: 'lanyard' },
    hasBadge: true,
    rows: [
      { name: 'Bea', firm: 'Cleaning, first floor', about: 'Borrowing your mop', in: '17.30', out: '17.45', ink: 'blue' },
      { name: 'Post', about: 'One parcel, rattling', in: '9.10', out: '9.14', ink: 'black' },
      { name: 'Len', about: 'Windows', in: '8.30', out: 'by the window', ink: 'green' },
      { name: 'Bea', firm: 'me again', about: 'Mop. And the plant, sorry', in: '8.50', out: '', ink: 'blue' },
    ],
    after: {
      up: 'Bea has brought back the mop, and owned up to the mint. Noor has thanked her, in a very calm voice.',
      away: 'There is a mop outside the door, with a card on it. “Sorry about the plant. Bea.”',
      noor: 'Noor let Bea up. They have talked about the mint, and it will not happen again.',
    },
  },
  {
    caseId: 'keldmoor-weirpulse-2026',
    news: 'Wilbur came in early to beat the rush. There are four of us.',
    note: 'There is a man downstairs who says that he works here.',
    who: 'A man in a new shirt',
    says: '“First day! They said second floor, and to ask for Barbara.”',
    look: { skin: 3, hair: 'side', tone: 'blond', top: 'shirt', colour: 'blue', specs: 'round' },
    rows: [
      { name: 'Post', about: 'Parcels, two', in: '9.10', out: '9.12', ink: 'black' },
      { name: 'W. Rook', firm: 'I work here', about: 'Practising. N.H. says not to', in: '7.20', out: '7.21', ink: 'blue' },
      { name: 'Len', about: 'Windows', in: '8.30', out: 'by the window', ink: 'green' },
      { name: 'Toby Arkle', firm: 'here!', about: 'My first day', in: '8.55', out: '', ink: 'blue' },
    ],
    after: {
      up: 'The new man worked until lunch. He wanted the paper merchant next door. Selwyn was sorry to lose him.',
      away: 'The new man found the paper merchant next door. Barbara has sent us a ream, to say thank you.',
      noor: 'Noor walked the new man next door, and introduced him to Barbara.',
    },
  },
];
