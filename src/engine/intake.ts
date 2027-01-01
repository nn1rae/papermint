import { seededRandom } from './audio/variation';

export const MAX_MISTAKES = 3;
const STARTING_RULES = 2;
const FILES_PER_RULE = 4;
/** By this many files, faults are as hard to see as they get. */
const HARDEST_AT = 40;
export const INTAKE_BEST_KEY = 'papermint:intake-best:v1';
export const INTAKE_SHIFT_KEY = 'papermint:intake-shift:v1';

type Rng = () => number;

interface Draw {
  rng: Rng;
  today: Date;
  supplier: string;
  lookalike: string;
  /** From 0 to 1. Faults get closer to the limit as this rises. */
  difficulty: number;
}

interface IntakeRule {
  id: string;
  /** The line that this rule adds to each form. */
  label: string;
  /** Our own part. On its own when no data protection law asks for anything like it. */
  text: string;
  /** What UK data protection law asks for, in short. Our part follows it in the same sentence. */
  law?: string;
  /** Said after a mistake, where our part is easily taken for the law. */
  note?: string;
  good: (draw: Draw) => string;
  bad: (draw: Draw) => string;
}

export interface IntakeFile {
  supplier: string;
  service: string;
  lines: { ruleId: string; label: string; value: string }[];
  /** At most one line breaks a rule. */
  brokenRuleId: string | null;
}

const pick = <T>(rng: Rng, list: readonly T[]): T => list[Math.floor(rng() * list.length)];

export const formatDay = (day: Date) =>
  day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const dayFrom = (today: Date, offset: number) =>
  formatDay(new Date(today.getTime() + offset * 86_400_000));

/** Days between a date and its limit: anything up to `far` at first, close to `near` later. */
const margin = ({ rng, difficulty }: Draw, near: number, far: number) =>
  near + Math.floor(rng() * (far - near) * (1 - 0.9 * difficulty));

const plainOrTricky = ({ rng, difficulty }: Draw, plain: string[], tricky: string[]) =>
  pick(rng, rng() < difficulty ? tricky : plain);

/** In the order in which they come into force. */
export const INTAKE_RULES: readonly IntakeRule[] = [
  {
    id: 'certificate',
    label: 'ISO 27001 certificate',
    text: 'The certificate must still be valid today.',
    good: (d) => `Valid until ${dayFrom(d.today, margin(d, 2, 500))}`,
    bad: (d) => `Valid until ${dayFrom(d.today, -margin(d, 1, 300))}`,
  },
  {
    id: 'holder',
    label: 'Certificate issued to',
    text: 'The certificate must name the supplier exactly.',
    good: (d) => `${d.supplier} Ltd`,
    bad: (d) =>
      plainOrTricky(d, [`${d.supplier} Holdings Ltd`, `${d.supplier} Group Ltd`], [`${d.lookalike} Ltd`]),
  },
  {
    id: 'pentest',
    label: 'Last penetration test',
    law: 'Test security regularly:',
    text: 'a penetration test less than a year old.',
    good: (d) => dayFrom(d.today, margin(d, 10, 330) - 365),
    bad: (d) => dayFrom(d.today, -365 - margin(d, 8, 400)),
  },
  {
    id: 'location',
    label: 'Where the data is kept',
    law: 'Keep personal data protected:',
    text: 'in the UK or the EEA (the EU, Iceland, Liechtenstein and Norway).',
    note: 'That list is ours. The law also allows some other countries, such as Switzerland.',
    good: (d) =>
      plainOrTricky(
        d,
        ['Leeds, UK', 'Cardiff, UK', 'Dublin, Ireland', 'Utrecht, Netherlands', 'Lyon, France'],
        ['Boston, Lincolnshire, UK', 'Washington, Tyne and Wear, UK', 'Vaduz, Liechtenstein', 'Oslo, Norway']
      ),
    bad: (d) =>
      plainOrTricky(
        d,
        ['Denver, USA', 'Singapore', 'São Paulo, Brazil', 'Osaka, Japan'],
        ['London, Ontario, Canada', 'Dublin, Ohio, USA', 'Zurich, Switzerland', 'Cambridge, Massachusetts, USA']
      ),
  },
  {
    id: 'mfa',
    label: 'Admins with two-step login',
    law: 'Security must fit the risk:',
    text: 'every admin uses two-step login.',
    good: ({ rng }) => {
      const admins = 3 + Math.floor(rng() * 40);
      return `${admins} of ${admins}`;
    },
    bad: (d) => {
      const admins = 12 + Math.floor(d.rng() * 31);
      return `${admins - margin(d, 1, 10)} of ${admins}`;
    },
  },
  {
    id: 'breach',
    label: 'Will report a breach within',
    law: 'Report a breach without undue delay:',
    text: 'to the client within 72 hours.',
    note: 'That number is ours. In the law, 72 hours is the client’s own deadline for telling the regulator.',
    good: (d) => plainOrTricky(d, ['24 hours', '48 hours', '1 day'], ['72 hours', '3 days']),
    bad: (d) => plainOrTricky(d, ['2 weeks', '10 days', '30 days'], ['4 days', '96 hours', '80 hours']),
  },
  {
    id: 'restore',
    label: 'Last backup restore test',
    law: 'Be able to restore data:',
    text: 'a backup restored as a test in the last six months.',
    good: (d) => dayFrom(d.today, margin(d, 10, 170) - 180),
    bad: (d) => dayFrom(d.today, -184 - margin(d, 8, 300)),
  },
  {
    id: 'subcontractors',
    label: 'Subcontractors',
    law: 'No subcontractor without the client’s permission:',
    text: 'every one named.',
    good: ({ rng }) => {
      const used = 1 + Math.floor(rng() * 9);
      return `${used} used, ${used} named`;
    },
    bad: (d) => {
      const used = 6 + Math.floor(d.rng() * 5);
      return `${used} used, ${used - margin(d, 1, 6)} named`;
    },
  },
  {
    id: 'signed',
    label: 'Form signed on',
    text: 'A form cannot be signed on a day that has not happened yet.',
    good: (d) => dayFrom(d.today, -margin(d, 1, 60)),
    bad: (d) => dayFrom(d.today, margin(d, 1, 60)),
  },
];

const SUPPLIERS = [
  ['Tarnbrook', 'Tarnbrock'],
  ['Pellworth', 'Pelworth'],
  ['Osmerley', 'Osmerly'],
  ['Quillfeather', 'Quillfether'],
  ['Brindlecote', 'Brindlecoat'],
  ['Hartsnape', 'Hartsnap'],
  ['Mossingham', 'Mossinghan'],
  ['Dunnocksby', 'Dunnockby'],
  ['Fennimarsh', 'Fenimarsh'],
  ['Wickersley Vane', 'Wickersley Vale'],
  ['Copperthwaite', 'Copperthwaits'],
  ['Larkrigg', 'Larkrig'],
] as const;

/** As many as there are suppliers, so that each supplier keeps its service when it comes round again. */
const SERVICES = [
  'Payroll for a chain of garden centres',
  'Ticket sales for a miniature railway',
  'Door entry for a block of flats',
  'Appointment reminders for a dentist',
  'Online ordering for a pie shop',
  'Staff rotas for a swimming pool',
  'Membership records for a chess club',
  'Meter readings for a caravan park',
  'Visitor sign-in for a biscuit factory',
  'Parcel tracking for a model shop',
  'Boat hire for a park lake',
  'Alarm calls for a country hotel',
];

const shuffled = <T>(rng: Rng, list: readonly T[]): T[] => {
  const pile = [...list];
  for (let i = pile.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pile[i], pile[j]] = [pile[j], pile[i]];
  }
  return pile;
};

/** The whole rule as one sentence. */
export const ruleSentence = ({ law, text }: Pick<IntakeRule, 'law' | 'text'>) =>
  law ? `${law} ${text}` : text;

/** The rules in force after sorting `done` files. */
export const rulesAfter = (done: number) =>
  INTAKE_RULES.slice(0, STARTING_RULES + Math.floor(done / FILES_PER_RULE));

export const pickToday = (rng: Rng = Math.random) =>
  new Date(Date.UTC(2027, 0, 1 + Math.floor(rng() * 365)));

/** Suppliers come in the order given, and nobody returns until all of them have been. */
export function makeFile(
  done: number,
  today: Date,
  rng: Rng = Math.random,
  suppliers: readonly (typeof SUPPLIERS)[number][] = SUPPLIERS,
  services: readonly string[] = SERVICES
): IntakeFile {
  const rules = rulesAfter(done);
  const [supplier, lookalike] = suppliers[done % suppliers.length];
  // The supplier and the service were drawn here once. Skipping a draw would change the answers in saved shifts.
  rng();
  const draw = { rng, today, supplier, lookalike, difficulty: Math.min(1, done / HARDEST_AT) };
  const broken = rng() < 0.6 ? pick(rng, rules) : null;
  rng();
  return {
    supplier: `${supplier} Ltd`,
    service: services[done % services.length],
    lines: rules.map((rule) => ({
      ruleId: rule.id,
      label: rule.label,
      value: rule === broken ? rule.bad(draw) : rule.good(draw),
    })),
    brokenRuleId: broken?.id ?? null,
  };
}

/** Says why a choice was wrong, or returns null when it was right. A null choice passes the file. */
export function explainMistake(file: IntakeFile, choice: string | null): string | null {
  if (choice === file.brokenRuleId) return null;
  const broken = INTAKE_RULES.find((rule) => rule.id === file.brokenRuleId);
  if (!broken) return 'That line is fine, and so is the rest of the file. It should have passed.';
  const start = choice ? 'That line is fine.' : 'This file should not have passed.';
  const note = broken.note ? ` ${broken.note}` : '';
  return `${start} Look at “${broken.label}”. ${ruleSentence(broken)}${note}`;
}

/** Save the draw, not the form or its solution. A pass under review is an explicit null. */
export interface IntakeShift {
  seed: number;
  bestBefore: number;
  score: number;
  mistakes: number;
  wrongChoice?: string | null;
}

export function intakeForm(seed: number, done: number) {
  const shift = seededRandom(seed);
  const today = pickToday(shift);
  const suppliers = shuffled(shift, SUPPLIERS);
  const services = shuffled(shift, SERVICES);
  return { today, file: makeFile(done, today, seededRandom(seed + done + 1), suppliers, services) };
}

const count = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0;

export function isIntakeShift(value: unknown): value is IntakeShift {
  const { seed, score, mistakes, bestBefore, wrongChoice } = (value ?? {}) as Partial<IntakeShift>;
  if (!count(seed) || seed > 0xffffffff || !count(bestBefore) || !count(score) ||
      !count(mistakes) || mistakes >= MAX_MISTAKES || !count(score + mistakes) || score + mistakes === 0) {
    return false;
  }
  if (wrongChoice === undefined) return true;
  if (!mistakes) return false;
  const { file } = intakeForm(seed, score + mistakes - 1);
  return (wrongChoice === null || file.lines.some((line) => line.ruleId === wrongChoice)) &&
    wrongChoice !== file.brokenRuleId;
}

export function loadIntakeShift(): IntakeShift | null {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(INTAKE_SHIFT_KEY) ?? 'null');
    return isIntakeShift(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveIntakeShift(shift: IntakeShift | null): boolean {
  try {
    if (shift) window.localStorage.setItem(INTAKE_SHIFT_KEY, JSON.stringify(shift));
    else window.localStorage.removeItem(INTAKE_SHIFT_KEY);
    return true;
  } catch {
    return false;
  }
}

export function loadIntakeBest(): number {
  try {
    return Number(window.localStorage.getItem(INTAKE_BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

export function saveIntakeBest(best: number): void {
  try {
    window.localStorage.setItem(INTAKE_BEST_KEY, String(best));
  } catch {
    // Ignore storage errors
  }
}
