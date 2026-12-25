/** What the office was up to overnight. Never about a case, so it can never be a hint. */
const GOSSIP = [
  'Wilbur has written his name on the good biscuits. The tin was full yesterday.',
  'Somebody watered the mint. Noor is asking who, in a very calm voice.',
  'The lift is mended. Noor still takes the stairs.',
  'Selwyn found his glasses. They were on Selwyn.',
  'The kettle has a new label: “Not a toy”. Nobody will say why.',
  'The printer wants magenta again. We have never printed anything in magenta.',
  'Wilbur came in early to beat the rush. There are four of us.',
  'It rained in the stationery cupboard. The paper clips are being brave.',
  'Selwyn has bought a second stapler, in case the first one gets ideas.',
  'The pigeon is back on the window ledge. Noor has given it a file number.',
  'The clock in the hall is four minutes slow. It has been since 1988.',
  'Noor has hidden the good pens. This is a test.',
  'Wilbur says he has never lost a file. We are looking for the file that proves it.',
];

const DEADLINE_LINE = 'The committee has sat down, and has brought its own biscuits.';

/** The same line for the same morning, so that a reload does not change the past. */
export function gossipFor(caseId: string, day: number, isDeadline: boolean): string {
  if (isDeadline) return DEADLINE_LINE;
  const start = [...caseId].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  return GOSSIP[(start + day) % GOSSIP.length];
}
