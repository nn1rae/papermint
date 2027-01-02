import type { CaseResult } from './caseSelector';
import type { Colleague, ColleagueNote } from './career';
import { findOldPage } from './oldPage';

export type HabitId =
  | 'false_alarms'
  | 'overconfidence'
  | 'incomplete_proof'
  | 'weak_conditions'
  | 'missed_issues'
  | 'impact_low'
  | 'impact_high'
  | 'likelihood_low'
  | 'likelihood_high'
  | 'csf_misfile'
  | 'board_unfiled'
  | 'underconfidence';

export type HabitStatus = 'repeat' | 'improved';

export interface HabitSignal {
  habitId: HabitId;
  status: HabitStatus;
  /** Number of earlier cases with a slip before the current report (or before the clean streak). */
  priorSlipCases: number;
  /** Number of consecutive relevant clean cases ending with the current report (for 'improved'). */
  cleanStreakCases: number;
}

interface HabitMeasurement {
  opportunities: number;
  slips: number;
  /** The opposite rating error also breaks a run of accurate calls. */
  oppositeError?: boolean;
}

interface HabitSpec {
  id: HabitId;
  minShare: number;
  measure: (result: CaseResult) => HabitMeasurement;
}

const MIN_PRIOR_CASES = 2;
const MIN_IMPROVEMENT_CASES = 2;

const ratedJudgements = (result: CaseResult) =>
  (result.judgements ?? []).flatMap((j) => (j.rated ? [{ expected: j.csf, rated: j.rated }] : []));

function ratingHabit(axis: 'impact' | 'likelihood', direction: 'low' | 'high'): HabitSpec {
  const sign = direction === 'low' ? -1 : 1;
  return {
    id: `${axis}_${direction}`,
    minShare: 1 / 3,
    measure: (result) => {
      const rated = ratedJudgements(result);
      return {
        opportunities: rated.length,
        slips: rated.filter((j) => j.rated[axis] * sign > 0).length,
        oppositeError: rated.some((j) => j.rated[axis] * sign < 0),
      };
    },
  };
}

/**
 * Ordered from most costly/structural habits to subtler calibration habits.
 * Every measure returns `{ opportunities: 0, slips: 0 }` when a case had no comparable issue,
 * so unrelated cases, clean suppliers or sparse old saves never fabricate a pattern or improvement.
 */
const HABIT_SPECS: readonly HabitSpec[] = [
  {
    id: 'false_alarms',
    minShare: 0.5,
    measure: (r) => {
      if (r.wronglyAccused > 0) return { opportunities: 1, slips: 1 };
      const reportedReal = r.raised?.length ?? r.caught;
      // Leaving a broken supplier blank is not evidence of careful restraint;
      // approving a clean supplier cleanly or reporting real findings without false alarms is.
      // Nor is calling a clean one sound without a look at its controls.
      if ((r.totalFindings === 0 && !r.untested) || reportedReal > 0) return { opportunities: 1, slips: 0 };
      return { opportunities: 0, slips: 0 };
    },
  },
  {
    id: 'overconfidence',
    minShare: 0.4,
    measure: (r) => {
      const total = r.confidence.certain.total;
      const slips = Math.max(0, total - r.confidence.certain.heldUp);
      return { opportunities: total, slips };
    },
  },
  {
    id: 'incomplete_proof',
    minShare: 0.4,
    measure: (r) => {
      if (r.incompleteProof === undefined || r.totalFindings === 0) {
        return { opportunities: 0, slips: 0 };
      }
      const reportedReal = r.raised ? r.raised.length : r.caught + r.incompleteProof;
      return { opportunities: reportedReal, slips: r.incompleteProof };
    },
  },
  {
    id: 'weak_conditions',
    minShare: 0.5,
    measure: (r) => {
      if (r.verdict !== 'approve_with_conditions' || r.clauseGaps === undefined || r.totalFindings === 0) {
        return { opportunities: 0, slips: 0 };
      }
      return { opportunities: 1, slips: r.clauseGaps > 0 ? 1 : 0 };
    },
  },
  {
    id: 'missed_issues',
    minShare: 0.4,
    measure: (r) => {
      if (r.totalFindings === 0) return { opportunities: 0, slips: 0 };
      // Older scores count only full catches. A partial finding may also have raised the issue.
      const found = r.raised?.length ?? r.judgements?.filter((j) => j.rated).length ??
        (r.caught === r.totalFindings ? r.caught : undefined);
      if (found === undefined) return { opportunities: 0, slips: 0 };
      return { opportunities: r.totalFindings, slips: Math.max(0, r.totalFindings - found) };
    },
  },
  ratingHabit('impact', 'low'),
  ratingHabit('impact', 'high'),
  ratingHabit('likelihood', 'low'),
  ratingHabit('likelihood', 'high'),
  {
    id: 'csf_misfile',
    minShare: 0.4,
    measure: (r) => {
      const rated = ratedJudgements(r);
      return {
        opportunities: rated.length,
        slips: rated.filter((j) => j.rated.csf !== j.expected).length,
      };
    },
  },
  {
    id: 'board_unfiled',
    minShare: 0.5,
    measure: (r) => {
      if (r.linkedIssueMissed === undefined) {
        return { opportunities: 0, slips: 0 };
      }
      return { opportunities: 1, slips: r.linkedIssueMissed ? 1 : 0 };
    },
  },
  {
    id: 'underconfidence',
    minShare: 0.5,
    measure: (r) => {
      const { hunch, likely, certain } = r.confidence;
      const heldUp = hunch.heldUp + likely.heldUp + certain.heldUp;
      if (heldUp === 0) return { opportunities: 0, slips: 0 };
      const heldBack = certain.heldUp === 0 ? hunch.heldUp + likely.heldUp - (r.rightlyLikely ?? 0) : hunch.heldUp;
      return { opportunities: heldUp, slips: heldBack };
    },
  },
];

function tallySlice(spec: HabitSpec, slice: readonly CaseResult[]) {
  let casesWithOpp = 0;
  let casesWithSlip = 0;
  let opportunities = 0;
  let slips = 0;
  for (const r of slice) {
    const m = spec.measure(r);
    if (m.opportunities > 0) casesWithOpp += 1;
    if (m.slips > 0) casesWithSlip += 1;
    opportunities += m.opportunities;
    slips += m.slips;
  }
  return { casesWithOpp, casesWithSlip, opportunities, slips };
}

function hasPattern(spec: HabitSpec, slice: readonly CaseResult[]): { matched: boolean; slipCases: number } {
  const { casesWithOpp, casesWithSlip, opportunities, slips } = tallySlice(spec, slice);
  const matched =
    casesWithOpp >= MIN_PRIOR_CASES &&
    casesWithSlip >= MIN_PRIOR_CASES &&
    opportunities >= MIN_PRIOR_CASES &&
    slips / opportunities >= spec.minShare;
  return { matched, slipCases: casesWithSlip };
}

function detectHabit(spec: HabitSpec, finished: readonly CaseResult[]): HabitSignal | null {
  if (finished.length < MIN_PRIOR_CASES + 1) return null;
  const current = finished[finished.length - 1];
  const prior = finished.slice(0, -1);
  const cur = spec.measure(current);
  // A report with no comparable opportunity supplies neither a repeat nor evidence of improvement.
  if (cur.opportunities === 0) return null;

  if (cur.slips > 0) {
    const pattern = hasPattern(spec, prior);
    if (!pattern.matched) return null;
    return {
      habitId: spec.id,
      status: 'repeat',
      priorSlipCases: pattern.slipCases,
      cleanStreakCases: 0,
    };
  }

  if (cur.oppositeError) return null;

  // Current report had a relevant opportunity and zero slips. Check whether an earlier
  // established pattern has now been followed by sufficient clean subsequent evidence.
  let lastSlipIdx = -1;
  for (let i = prior.length - 1; i >= 0; i--) {
    const previous = spec.measure(prior[i]);
    if (previous.slips > 0 || previous.oppositeError) {
      lastSlipIdx = i;
      break;
    }
  }
  if (lastSlipIdx < 0) return null;

  const beforeFix = prior.slice(0, lastSlipIdx + 1);
  const pattern = hasPattern(spec, beforeFix);
  if (!pattern.matched) return null;

  const afterFix = [...prior.slice(lastSlipIdx + 1), current];
  const afterTally = tallySlice(spec, afterFix);
  // Fire once when the clean streak reaches the required subsequent threshold, so a single
  // clean report never claims improvement and later reports do not repeat the praise forever.
  if (afterTally.casesWithOpp !== MIN_IMPROVEMENT_CASES || afterTally.opportunities < MIN_IMPROVEMENT_CASES) {
    return null;
  }

  return {
    habitId: spec.id,
    status: 'improved',
    priorSlipCases: pattern.slipCases,
    cleanStreakCases: afterTally.casesWithOpp,
  };
}

/** All verified habit signals for the last case in `finished` (in completion order). */
export function detectHabits(finished: readonly CaseResult[]): HabitSignal[] {
  const signals: HabitSignal[] = [];
  for (const spec of HABIT_SPECS) {
    const signal = detectHabit(spec, finished);
    if (signal) signals.push(signal);
  }
  return signals;
}

export interface ColleagueCast {
  selwyn: Colleague;
  noor: Colleague;
  wilbur: Colleague;
}

type HabitCopy = Record<HabitId, { repeat: ColleagueNote[]; improved: ColleagueNote[] }>;

function buildHabitCopy({ selwyn, noor, wilbur }: ColleagueCast): HabitCopy {
  return {
    false_alarms: {
      repeat: [
        {
          from: wilbur,
          text: 'You have sent a false alarm across the desk in a few folders now. I did the same my first winter — every odd sentence looked like a cover-up until I started asking what ordinary mistake would explain it.',
        },
        {
          from: selwyn,
          text: 'That is several reports with an accusation the papers did not prove. Ask what the file actually establishes before you write a supplier’s name in red ink.',
        },
      ],
      improved: [
        {
          from: wilbur,
          text: 'Two more folders without a single false alarm. Earlier on you were chasing every shadow in the margin; now you are letting the benign papers stay quiet.',
        },
        {
          from: selwyn,
          text: 'You have sent me two more reports without a stray accusation. That restraint takes longer to learn than most analysts admit.',
        },
      ],
    },
    overconfidence: {
      repeat: [
        {
          from: selwyn,
          text: 'You keep marking findings “certain” when the file only carries half the weight. Certainty is a promise to the client; check whether a second source really closes the door.',
        },
        {
          from: wilbur,
          text: 'I used to put “certain” on everything so I sounded sure of myself, right up until a supplier’s solicitor read one back to me. Keeping a shaky point at “likely” is not weakness.',
        },
      ],
      improved: [
        {
          from: selwyn,
          text: 'In the last two reports where you used “certain”, every such finding held up. You stopped betting the firm’s name on half-built findings, and it shows.',
        },
      ],
    },
    incomplete_proof: {
      repeat: [
        {
          from: selwyn,
          text: 'This is not the first folder where you spotted a real flaw and filed it without two supporting sources. Ask yourself what the report actually proves if the supplier answers back with a polite denial.',
        },
        {
          from: wilbur,
          text: 'I spent six months filing one-source findings because I hated spending another slot to confirm what I already knew. Selwyn sent every one of them back with a paperclip and a sigh.',
        },
      ],
      improved: [
        {
          from: selwyn,
          text: 'In two more reports you backed every real issue you raised with two independent sources. Earlier on you were filing half-pinned leads; now the paperwork can survive a challenge.',
        },
      ],
    },
    weak_conditions: {
      repeat: [
        {
          from: noor,
          text: 'You have approved with conditions several times without giving the client terms they can actually enforce on Monday morning. Ask what the client is meant to check before they sign.',
        },
        {
          from: selwyn,
          text: 'Conditional approval only protects the client when the clauses nail down the exact defects you proved. Vague terms read like permission to carry on as before.',
        },
      ],
      improved: [
        {
          from: noor,
          text: 'Two conditional reports running with sharp, workable clauses the client can actually put in a contract. Earlier terms left them guessing; these give them something to hold onto.',
        },
      ],
    },
    missed_issues: {
      repeat: [
        {
          from: wilbur,
          text: 'Another folder with a real problem left behind in the papers. When I kept missing the second flaw, it was because I stopped looking as soon as I found the loud one.',
        },
        {
          from: selwyn,
          text: 'Several reports now have left a provable defect off the page. Before you seal the folder, read the supplier’s proudest claim once more and check whether any record actually contradicts it.',
        },
      ],
      improved: [
        {
          from: wilbur,
          text: 'You raised every issue in the last two folders that had any. I used to miss one as regularly as the last bus.',
        },
      ],
    },
    impact_low: {
      repeat: [
        {
          from: noor,
          text: 'You keep rating the harm gently across these folders. Picture the person on the client’s side who has to answer the phone when it fails, and ask what their Tuesday looks like.',
        },
        {
          from: selwyn,
          text: 'That is several folders where your impact rating understated the damage. A polite supplier makes a serious failure sound tidy; judge the harm, not the tone of voice.',
        },
      ],
      improved: [
        {
          from: noor,
          text: 'Your impact ratings matched ours in the last two reports where you made that call. The client can see what is at stake.',
        },
      ],
    },
    impact_high: {
      repeat: [
        {
          from: selwyn,
          text: 'You have marked impact high in several reports where the real damage was narrower. If every flaw sounds like a catastrophe, the client stops hearing you when one genuinely is.',
        },
        {
          from: noor,
          text: 'When every finding arrives stamped urgent, the client’s manager has to decide which three fires to ignore first. Save the top shelf for failures that truly stop the business.',
        },
      ],
      improved: [
        {
          from: selwyn,
          text: 'Two more reports with measured impact ratings. Keeping proportion when a supplier annoys you is half the craft.',
        },
      ],
    },
    likelihood_low: {
      repeat: [
        {
          from: selwyn,
          text: 'Across several cases now you have treated a recurring weakness as unlikely. Ask what actually stands in its way today — not what the policy hopes will happen.',
        },
        {
          from: wilbur,
          text: 'I used to rate likelihood low whenever a supplier promised it was a one-off. Turned out “one-off” mostly meant “first time we asked to see the log”.',
        },
      ],
      improved: [
        {
          from: selwyn,
          text: 'Two more reports where your likelihood calls matched what the controls actually stop. Earlier you were giving flimsy promises too much benefit of the doubt.',
        },
      ],
    },
    likelihood_high: {
      repeat: [
        {
          from: wilbur,
          text: 'You have been calling things likely when there are still real hurdles in the way. I went through a spell of expecting the roof to fall in every Tuesday too.',
        },
        {
          from: noor,
          text: 'If everything looks about to happen tomorrow, the client spends their budget patching the wrong door first. Count what already slows the failure down.',
        },
      ],
      improved: [
        {
          from: wilbur,
          text: 'Your last two sets of likelihood ratings agreed with ours. I still expect the roof to fall in every Tuesday.',
        },
      ],
    },
    csf_misfile: {
      repeat: [
        {
          from: wilbur,
          text: 'The NIST CSF function has tripped you up in a few folders now. I kept filing detection gaps under Protect until I pinned the six one-line verbs above my monitor.',
        },
        {
          from: noor,
          text: 'Clients hand our CSF tags straight to different teams — legal, operations, security. Filing a gap under the right verb means it lands on the desk that can actually fix it.',
        },
      ],
      improved: [
        {
          from: wilbur,
          text: 'Every real issue you classified in your last two sets of findings landed in the right NIST CSF drawer. Looks like those six verbs have finally stuck.',
        },
      ],
    },
    board_unfiled: {
      repeat: [
        {
          from: noor,
          text: 'More than once now you have tied the right papers together on your board and never put them in the report. The client only gets the pages you seal, not the string on your wall.',
        },
        {
          from: wilbur,
          text: 'I used to leave my best string sitting on the board because I ran out of nerve to write it up. Selwyn still looks at the board afterwards. He gives no marks for string, only that quiet look that says he wanted the finding.',
        },
      ],
      improved: [
        {
          from: noor,
          text: 'Twice now you have put every real issue you linked on the board into the report. The client gets to see what the string was for.',
        },
      ],
    },
    underconfidence: {
      repeat: [
        {
          from: wilbur,
          text: 'You keep proving findings cleanly and then hedging them below “certain”. I did the same for months in case Selwyn caught me out — turns out he mostly wanted to know when I had the receipts.',
        },
        {
          from: selwyn,
          text: 'Across several folders your proof has been stronger than your nerve. When two independent records say the same thing plainly, say you are certain and stand behind it.',
        },
      ],
      improved: [
        {
          from: wilbur,
          text: 'Two more reports where you backed solid two-source proof with “certain”. Much better than hiding good work behind a cautious hedge.',
        },
      ],
    },
  };
}

function buildArguableNotes({ selwyn, noor, wilbur }: ColleagueCast): ColleagueNote[] {
  return [
    {
      from: noor,
      kind: 'disagreement',
      text: 'The committee’s mark stands, and they had their reasons for preferring another verdict. Still, I have seen practical clients make that exact call work when they keep a close eye on the supplier.',
    },
    {
      from: wilbur,
      kind: 'disagreement',
      text: 'I made the same arguable call on a similar file once, and Selwyn still teases me about it. The committee’s mark is fair, even though two reasonable analysts can read the balance differently.',
    },
    {
      from: selwyn,
      kind: 'disagreement',
      text: 'Your verdict was defensible and the committee credited it accordingly. For my own part I still lean towards the stricter line — a client rarely regrets asking for fewer assumptions.',
    },
  ];
}

export interface ColleagueNoteOptions {
  /** Habit topics already shown on another surface (such as "What to work on") so they are not repeated. */
  excludeHabitTopics?: ReadonlySet<HabitId>;
}

/**
 * Picks a colleague memory or perspective when prior first-run history or an arguable verdict
 * gives Selwyn, Noor or Wilbur something specific to add. Returns null to fall back to the
 * rotating base career notes.
 */
export function selectMemoryNote(
  finished: readonly CaseResult[],
  cast: ColleagueCast,
  options?: ColleagueNoteOptions
): ColleagueNote | null {
  if (finished.length === 0) return null;
  const copy = buildHabitCopy(cast);
  const excluded = options?.excludeHabitTopics;

  // An old page already says this, in the player's own words.
  const isSaid = findOldPage(finished) !== undefined;
  const signals = detectHabits(finished).filter(
    (s) => !isSaid || (s.habitId !== 'false_alarms' && s.habitId !== 'overconfidence')
  );

  // 1. Verified improvement always speaks first when earned by sufficient subsequent evidence.
  const improved = signals.find((s) => s.status === 'improved');
  if (improved) {
    const variants = copy[improved.habitId].improved;
    const picked = variants[improved.priorSlipCases % variants.length];
    return { ...picked, kind: 'improvement', topic: improved.habitId };
  }

  // 2. Repeated habit from at least two comparable prior opportunities, skipping any topic
  //    already highlighted on the same screen (e.g. "What to work on").
  const repeat = signals.find((s) => s.status === 'repeat' && !excluded?.has(s.habitId));
  if (repeat) {
    const variants = copy[repeat.habitId].repeat;
    const turn = Math.max(0, repeat.priorSlipCases - MIN_PRIOR_CASES);
    const picked = variants[turn % variants.length];
    return { ...picked, kind: 'habit', topic: repeat.habitId };
  }

  // 3. Professional disagreement without contradicting the marks when the verdict was arguable
  //    (and there were no false alarms overshadowing the report). One that stood in full lost nothing to argue about.
  const isArgued = (r: CaseResult) =>
    r.verdictAlignment === 'arguable' && !r.verdictStands && r.wronglyAccused === 0;
  if (isArgued(finished[finished.length - 1])) {
    const arguableNotes = buildArguableNotes(cast);
    const turn = finished.filter(isArgued).length - 1;
    return arguableNotes[Math.max(0, turn) % arguableNotes.length];
  }

  return null;
}
