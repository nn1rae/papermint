import { stableHash } from './caseSelector';
import { CSF_FUNCTION_NAMES } from './frameworks';
import { buildPinRegistry, pinLabel, pinPlace } from './pinRegistry';
import { DUE_DATES, RISK_OWNERS, TREATMENTS } from './treatment';
import type {
  BoardConnection,
  BoardPin,
  CaseDefinition,
  CaseSolution,
  Confidence,
  DecidingLine,
  GameState,
  PlayerFinding,
  NistCsfFunction,
  PlayerSubmission,
  ProofPart,
  RiskLevel,
  SolutionEvidenceGroup,
  SolutionWorkingControl,
  SolutionClause,
  SolutionFinding,
  StatementOption,
  VerdictChoice,
} from './types';

type PinRegistry = ReturnType<typeof buildPinRegistry>;

export interface CaughtDeductions {
  /** Points below MAX_FINDING_POINTS because confidence was 'likely' or 'hunch'. */
  confidence: number;
  /** Points lost for 'It matters because' not matching (0 or 2). */
  impactStatement: number;
  /** Points lost for NIST CSF function mismatch (0 or 2). */
  csfFunction: number;
  /** Likelihood steps off (0 or 1 on a caught finding). */
  likelihoodDistance: number;
  /** Impact steps off (0 or 1 on a caught finding). */
  impactDistance: number;
  /** Total points lost for rating distance (0 or 1 on v1–v3; 0, 3 or 6 on v4+). */
  ratingPoints: number;
  /** Points attributable to likelihood alone (0 on v1–v3 when both ratings were off by 1). */
  likelihoodPoints: number;
  /** Points attributable to impact alone (0 on v1–v3 when both ratings were off by 1). */
  impactPoints: number;
}

export interface CaughtFindingResult {
  solutionFinding: SolutionFinding;
  playerFinding: PlayerFinding;
  pointsAwarded: number;
  notes: string[];
  deductions: CaughtDeductions;
  /** The pins prove it, and no line among them states it. */
  isInference?: boolean;
}

export interface MisjudgedBreakdown {
  claimMatch: boolean;
  evidencePartMatch: boolean;
  impactPartMatch: boolean;
  matchedGroupCount: number;
  /** Whether the pins were enough for the whole problem. */
  proven: boolean;
  /** Facts that the pins did show. Always 0 where the case does not list them. */
  factsShown: number;
  likelihoodDistance: number;
  impactDistance: number;
  csfExact: boolean;
  ratingCost: number;
  creditBeforeConfidence: number;
  confidenceCut: number;
}

export interface MisjudgedFindingResult {
  solutionFinding: SolutionFinding;
  playerFinding: PlayerFinding;
  pointsAwarded: number;
  issues: string[];
  breakdown: MisjudgedBreakdown;
}

export interface WrongAccusationResult {
  playerFinding: PlayerFinding;
  penaltyPoints: number;
  reason: string;
  matchedFalseAlarmTitle?: string;
  matchedWorkingControlTitle?: string;
  kind: 'false_alarm' | 'working_control' | 'unsupported';
}

/** A second finding about a problem that another finding already reported. Costs nothing. */
export interface DuplicateFindingResult {
  solutionFinding: SolutionFinding;
  playerFinding: PlayerFinding;
}

export interface EvaluationScoring {
  version: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16;
  isClean: boolean;
  rawPoints: number;
  flooredAtZero: boolean;
  uncappedScore: number;
  baseVerdictPoints: number;
  clauseDeduction: number;
  strongClausesPicked?: number;
  weakClausesPicked?: number;
  missingClausesCount?: number;
  unsupportedVerdictCut: number;
}

export interface DebriefEvaluation {
  totalScore: number;
  maxPossibleScore: number;
  normalizedScore: number;
  /** The score before the cap for a misaligned verdict. Missing when the cap changed nothing. */
  cappedFrom?: number;
  verdictPoints: number;
  maxVerdictPoints: number;
  verdictAlignment: 'recommended' | 'arguable' | 'misaligned';
  /** The committee would have said something else, and the verdict earned everything all the same. */
  verdictStands: boolean;
  /** Points lost because no line carries a verdict that can be defended. */
  lineCut: number;
  /** Points for finding nothing where there was nothing to find. Missing in any other case, and before version 12. */
  blankPagePoints?: number;
  /** On a clean supplier, the controls that the board shows at work. Missing in any other case, and before version 14. */
  testedControls?: SolutionWorkingControl[];
  /** Points that the blank page lost because the board does not show every control at work. */
  untestedCut: number;
  /** The report calls a clean supplier sound, and nothing in it shows that anybody looked. */
  isUntested: boolean;
  /** What the case says for the line that the verdict stands on. Missing when the line does not carry it. */
  decidingLine?: DecidingLine;
  /** The conditions that the advice cannot do without, and that the player left out. */
  essentialsLeftOut: SolutionClause[];
  /** Problems that the player proved and that no chosen condition covers. An essential left out is not repeated here. */
  leftOpen: SolutionFinding[];
  /** Those of them that were high for both ratings, while a place was free or went to something smaller. */
  worstLeftOpen: SolutionFinding[];
  /** The score before `OPEN_RISK_CAP`, where that cap lowered it. */
  openRiskCappedFrom?: number;
  caught: CaughtFindingResult[];
  misjudged: MisjudgedFindingResult[];
  missed: SolutionFinding[];
  wronglyAccused: WrongAccusationResult[];
  duplicates: DuplicateFindingResult[];
  scoring: EvaluationScoring;
}

/**
 * Points for a clean catch and a false accusation. Break-even odds are 50% between hunch and
 * likely, and 80% between likely and certain, so an honest rating is always the best one.
 */
export const CONFIDENCE_STAKES: Record<Confidence, { right: number; wrong: number }> = {
  hunch: { right: 14, wrong: 10 },
  likely: { right: 18, wrong: 14 },
  certain: { right: 20, wrong: 22 },
};

/** Clauses a player may pick, and the verdict points lost for each pick that is weak or unused. */
export const MAX_FINDING_POINTS = 20;
export const MAX_CLAUSES = 3;
/** The verdict points lost where a case asks for a line and none carries the verdict. */
export const LINE_STAKE = 6;
export const CLAUSE_STAKE = 2;
/** The verdict points lost, once, for leaving out what the advice cannot do without, or the worst that was proved. */
export const ESSENTIAL_STAKE = 6;

/** What a blank page earns beside conditions, which ask for something to be mended. It keeps that report at 60. */
export const BLANK_PAGE_WITH_CONDITIONS = 12;

/** How many sources have to show a control at work before the blank page is paid for it. */
export const CONTROL_SOURCES = 2;

/** The most that a verdict earns when nothing in the report holds it up. */
export const UNSUPPORTED_VERDICT_POINTS = 3;

/** The least a partly right finding earns from version 5 on, however sure the player was. */
export const MIN_PARTIAL_POINTS = 3;

/** Points lost for each step that a likelihood or an impact is off. */
export const RATING_STEP_COST = 3;

/** The best score out of 100 for a report whose verdict the committee cannot accept. */
export const MISALIGNED_CAP = 60;

/** The best score for conditions that leave the worst open, so that it is never called outstanding. */
export const OPEN_RISK_CAP = 89;

/** Keeps the original scoring for findings saved before confidence ratings existed. */
const UNRATED_STAKES = { right: 20, wrong: 14 };

const stakesFor = (pf: PlayerFinding) =>
  pf.confidence ? CONFIDENCE_STAKES[pf.confidence] : UNRATED_STAKES;

export type ConfidenceTally = Record<Confidence, { heldUp: number; total: number }>;

/** Partial credit lost for being surer than a hunch about a finding that was only partly right. */
const partialCreditCut = (pf: PlayerFinding) =>
  pf.confidence ? CONFIDENCE_STAKES[pf.confidence].wrong - CONFIDENCE_STAKES.hunch.wrong : 0;

/** Counts how many findings at each confidence level were caught cleanly. */
export function tallyConfidence(evaluation: DebriefEvaluation): ConfidenceTally {
  const tally: ConfidenceTally = {
    hunch: { heldUp: 0, total: 0 },
    likely: { heldUp: 0, total: 0 },
    certain: { heldUp: 0, total: 0 },
  };
  const count = (pf: PlayerFinding, heldUp: number) => {
    if (!pf.confidence) return;
    tally[pf.confidence].total += 1;
    tally[pf.confidence].heldUp += heldUp;
  };
  evaluation.caught.forEach((c) => count(c.playerFinding, 1));
  evaluation.misjudged.forEach((m) => count(m.playerFinding, 0));
  evaluation.wronglyAccused.forEach((w) => count(w.playerFinding, 0));
  return tally;
}

const RISK_ORDER: Record<RiskLevel, number> = {
  low: 0,
  medium: 1,
  high: 2,
};

function riskDistance(a: RiskLevel, b: RiskLevel): number {
  return Math.abs(RISK_ORDER[a] - RISK_ORDER[b]);
}

/** The other functions that a report of this version may use. */
export const acceptedViews = (sf: SolutionFinding, version: number) =>
  (sf.acceptedCsf ?? []).filter((a) => version >= (a.from ?? 6));

/** The functions that earn full marks, the best fit first. */
export const acceptedFunctions = (sf: SolutionFinding, version: number): NistCsfFunction[] => [
  sf.csfFunction,
  ...acceptedViews(sf, version).map((a) => a.csfFunction),
];

/**
 * The pins that make a source count, or none. Lines that touch a source with pairs can still fall
 * short, and the second line of a pair may come from another source.
 */
function provingLines(grp: SolutionEvidenceGroup, pinIds: readonly string[], version: number): string[] {
  const among = (ids: readonly string[]) => pinIds.filter((id) => ids.includes(id));
  return version >= 6 && grp.pairs
    ? among(grp.pairs.filter((pair) => pair.every((side) => among(side).length > 0)).flat(2))
    : among(grp.pinIds);
}

const cellsOf = (pinRegistry: PinRegistry, pinId: string) => pinRegistry.get(pinId)?.cellIds ?? [pinId];

/** The case's own word for the clipped line, if that line carries the verdict. */
function lineThatCarries(
  { verdict }: CaseSolution,
  submission: PlayerSubmission,
  pinRegistry: PinRegistry
): DecidingLine | undefined {
  if (!submission.decidingPinId) return undefined;
  const cells = cellsOf(pinRegistry, submission.decidingPinId);
  return verdict.lines?.[submission.verdict]?.find((line) =>
    line.pinIds.some((id) => cellsOf(pinRegistry, id).some((cell) => cells.includes(cell)))
  );
}

/** The controls that the board shows at work. Each needs two sources, as a finding does. */
function controlsShown(
  { workingControls }: CaseSolution,
  { boardPinIds = [] }: PlayerSubmission,
  pinRegistry: PinRegistry
): SolutionWorkingControl[] {
  const cells = new Set(boardPinIds.flatMap((id) => cellsOf(pinRegistry, id)));
  return workingControls.filter((control) => countSources(control, pinRegistry, (id) => cells.has(id)) >= CONTROL_SOURCES);
}

/** How many sources a control has among its own pins, or among those that pass. */
export const countSources = (
  { relatedPinIds }: SolutionWorkingControl,
  pinRegistry: PinRegistry,
  isCounted: (pinId: string) => boolean = () => true
) => new Set(relatedPinIds.filter(isCounted).flatMap((id) => pinRegistry.get(id)?.sourceId ?? [])).size;

/** Whether a finding holds what its second rating asks for. */
const carriesRating = ({ alsoStands }: SolutionFinding, { impactPartId }: PlayerFinding, cells: readonly string[]) =>
  Boolean(
    alsoStands?.pinIds?.some((id) => cells.includes(id)) ||
      (impactPartId && alsoStands?.impactPartIds?.includes(impactPartId))
  );

const secondRating = (sf: SolutionFinding, version: number) =>
  version >= (sf.alsoStands?.from ?? 8) ? sf.alsoStands : undefined;

/** The rating to talk about: the one that could be defended, or else the one that is off. */
function ratingInDoubt(
  sf: SolutionFinding,
  pf: PlayerFinding,
  version: number
): { part: 'likelihood' | 'impact'; canStand: boolean } {
  const second = secondRating(sf, version);
  for (const part of ['likelihood', 'impact'] as const) {
    if (second?.[part] && pf[part] === second[part] && pf[part] !== sf[part]) return { part, canStand: true };
  }
  return { part: pf.impact !== sf.impact ? 'impact' : 'likelihood', canStand: false };
}

/** The line that would have let a rating stand. The player's own pins come first. */
export function lineForRating(
  pinRegistry: PinRegistry,
  sf: SolutionFinding,
  pf: PlayerFinding,
  version: number,
  pinned: readonly string[]
): { part: 'likelihood' | 'impact'; pinId: string; isPinned: boolean; why: string } | undefined {
  const { part, canStand } = ratingInDoubt(sf, pf, version);
  const { pinIds = [], why = '' } = secondRating(sf, version) ?? {};
  if (!canStand || !pinIds.length) return undefined;
  const own = pinned.find((id) => cellsOf(pinRegistry, id).some((cell) => pinIds.includes(cell)));
  return { part, pinId: own ?? pinIds[0], isPinned: own !== undefined, why };
}

/** The facts that these pins only point at, in the cases that ask for a line. */
function inferredParts(
  caseDef: CaseDefinition,
  sf: SolutionFinding,
  pf: Pick<PlayerFinding, 'pinIds' | 'evidencePartId'>,
  cells: readonly string[],
  version: number
): ProofPart[] {
  if (version < 16 || !caseDef.asksForLine) return [];
  const states = (route: string[][]) => route.every((line) => line.some((id) => cells.includes(id)));
  return (partsOf(sf, version, pf.evidencePartId) ?? []).filter(
    (part) => !part.optional && part.outright && !part.outright.routes.some(states)
  );
}

/** The line that would have let “certain” stand. One from the board comes first. */
export function lineThatStates(
  caseDef: CaseDefinition,
  pinRegistry: PinRegistry,
  sf: SolutionFinding,
  pf: Pick<PlayerFinding, 'pinIds' | 'evidencePartId'>,
  version: number,
  pinned: readonly string[]
): { pinId: string; isPinned: boolean } | undefined {
  const own = pf.pinIds.flatMap((id) => cellsOf(pinRegistry, id));
  const board = pinned.flatMap((id) => cellsOf(pinRegistry, id));
  const [part] = inferredParts(caseDef, sf, pf, own, version);
  if (!part) return undefined;
  const missing = part.outright!.routes
    .map((route) => route.filter((line) => !line.some((id) => own.includes(id))))
    .map((lines) => ({ lines, isPinned: lines.every((line) => line.some((id) => board.includes(id))) }))
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned) || a.lines.length - b.lines.length)[0];
  const [line] = missing.lines;
  return { pinId: line.find((id) => board.includes(id)) ?? line[0], isPinned: missing.isPinned };
}

const notCertain = (word: Confidence) =>
  `−${MAX_FINDING_POINTS - CONFIDENCE_STAKES[word].right}: you said ${word}. Only “certain” pays in full.`;

/**
 * Weighs each word against its proof. “Certain” needs a line that states the fact. Without one, the finding still
 * holds up and pays as “likely”. The one that the committee asks about pays as a hunch if the word stays.
 */
function weighWords(
  caseDef: CaseDefinition,
  pinRegistry: PinRegistry,
  caught: readonly CaughtFindingResult[],
  inOrder: readonly PlayerFinding[],
  answer: PlayerSubmission['answer'],
  version: number
): CaughtFindingResult[] {
  if (version < 16 || !caseDef.asksForLine) return [...caught];
  const cells = (ids: readonly string[]) => ids.flatMap((id) => cellsOf(pinRegistry, id));
  const openIn = ({ solutionFinding, playerFinding }: CaughtFindingResult, shown: readonly string[] = []) =>
    inferredParts(caseDef, solutionFinding, playerFinding, cells([...playerFinding.pinIds, ...shown]), version);
  const askedId = answer?.word
    ? answer.findingId
    : inOrder.find((pf) => caught.some((c) => c.playerFinding === pf && pf.confidence === 'certain' && openIn(c).length > 0))?.id;

  return caught.map((result) => {
    const { playerFinding: pf, notes, deductions } = result;
    const said = pf.id === askedId ? answer : undefined;
    const open = openIn(result);
    const isInference = open.length > 0;
    const why = open.map((part) => part.outright!.otherwise).join(' ');
    const pay = (word: Confidence, note: string, patch: Partial<CaughtFindingResult> = {}): CaughtFindingResult => {
      const cost = MAX_FINDING_POINTS - CONFIDENCE_STAKES[word].right;
      return {
        ...result,
        isInference,
        pointsAwarded: result.pointsAwarded - cost,
        notes: [`−${cost}: ${note}`, ...notes],
        deductions: { ...deductions, confidence: cost },
        ...patch,
      };
    };

    if (pf.confidence === 'likely' && isInference) {
      const note = `−${deductions.confidence}: you said likely, and that is the right word for these pins. ${why} Only a line that says it outright pays in full.`;
      return { ...result, isInference, notes: notes.map((n) => (n === notCertain('likely') ? note : n)) };
    }
    if (pf.confidence !== 'certain') return { ...result, isInference };
    if (!isInference) {
      if (!said?.word) return result;
      // An answer never lowers a score.
      const note = said.word === 'likely'
        ? 'You changed certain to likely. Your pins do say it outright, so we put certain back.'
        : 'Certain stands. Your pins say it outright.';
      return { ...result, notes: [note, ...notes] };
    }
    if (said?.word === 'likely') {
      return pay('likely', `you changed certain to likely. That is the right word for these pins. ${why}`, {
        playerFinding: { ...pf, confidence: 'likely' },
      });
    }
    const shown = said?.pinId ? pinRegistry.get(said.pinId) : undefined;
    if (shown && openIn(result, [shown.pinId]).length === 0) {
      return { ...result, notes: [`Certain stands because of ${pinLabel(shown)}.`, ...notes] };
    }
    if (pf.id !== askedId) return pay('likely', `we read your certain as likely, because none of your pins says it outright. ${why}`);
    const tried = shown ? `You showed the committee ${pinLabel(shown)}. It does not say so outright. ` : '';
    return pay('hunch', `you left it at certain, and none of your pins says it outright. ${tried}${why} Likely would have cost 2.`);
  });
}

/** The committee's one question: about a rating that is off, or about the word “certain”. */
export type CommitteeQuestion = { findingId: string; pinIds: string[] } & (
  | { part: 'likelihood' | 'impact'; yours: RiskLevel; ours: RiskLevel }
  | { part: 'word' }
);

/**
 * The one thing that the committee asks about before it stamps. “Certain” without a line that says so comes first.
 * Then a rating, whether or not it can be defended, and of several it takes one that the player has the line for.
 * In about half of the reports with neither, it asks about a “certain” that is sound, so the question is no hint.
 */
export function findQuestion(
  caseDef: CaseDefinition,
  { caught, scoring: { version } }: DebriefEvaluation,
  submission: PlayerSubmission,
  pins: readonly BoardPin[]
): CommitteeQuestion | undefined {
  if (version < 11 || !caseDef.asksForLine || submission.answer) return undefined;
  const pinRegistry = buildPinRegistry(caseDef);
  const withSpare = caught.map((c) => ({
    ...c,
    spare: pins.map((p) => p.pinId).filter((id) => !c.playerFinding.pinIds.includes(id)),
  }));
  const aboutWord = (c: (typeof withSpare)[number]) => ({ findingId: c.playerFinding.id, part: 'word' as const, pinIds: c.spare });
  // Left unanswered, only the one that it asks about pays as a hunch.
  const unbacked = withSpare.find(
    (c) =>
      c.isInference &&
      c.playerFinding.confidence === 'certain' &&
      c.deductions.confidence === MAX_FINDING_POINTS - CONFIDENCE_STAKES.hunch.right
  );
  if (unbacked) return aboutWord(unbacked);
  const open = withSpare.filter((c) => c.deductions.ratingPoints > 0 && c.spare.length > 0);
  const asked =
    open.find((c) => lineForRating(pinRegistry, c.solutionFinding, c.playerFinding, version, c.spare)?.isPinned) ?? open[0];
  if (!asked) {
    const sound = withSpare.find((c) => c.playerFinding.confidence === 'certain');
    const isAsking = version >= 16 && sound && (stableHash(`${caseDef.id} ${sound.playerFinding.pinIds}`) >>> 8) % 2 === 0;
    return isAsking ? aboutWord(sound) : undefined;
  }
  const { solutionFinding: sf, playerFinding: pf, spare } = asked;
  const { part } = ratingInDoubt(sf, pf, version);
  const yours = pf[part];
  return yours && { findingId: pf.id, part, yours, ours: sf[part], pinIds: spare };
}

/** What some pins prove about a problem. Marks, the debrief and the board all go by this. */
interface ProofJudgement {
  proven: boolean;
  /** Lines that count. */
  support: string[];
  /** Lines that belong to something that is not shown yet. */
  leads: { pinIds: string[]; text?: string }[];
  matchedGroups: SolutionEvidenceGroup[];
  leadGroups: SolutionEvidenceGroup[];
  /** Facts in the sentence that the pins show, and those that they do not. Empty where a case lists none. */
  shown: ProofPart[];
  open: ProofPart[];
}

/** The facts to prove, each with every way to show it that this version knows. */
export const withAddedRoutes = (parts: ProofPart[], version: number): ProofPart[] =>
  parts.map((part) =>
    part.added && version >= part.added.from ? { ...part, routes: [...part.routes, ...part.added.routes] } : part
  );

/** The rule that marks a problem, if it lists the facts in the sentence that was chosen. */
const partsOf = (sf: SolutionFinding, version: number, sentenceId = sf.evidencePartId) =>
  version >= 7 && sf.proof ? withAddedRoutes(sf.altProof?.[sentenceId] ?? sf.proof, version) : undefined;

/** Whether an evidence sentence is right for a problem. */
const fitsEvidence = (sf: SolutionFinding, sentenceId: string, version: number) =>
  sentenceId === sf.evidencePartId ||
  (sf.acceptableAltEvidencePartIds?.includes(sentenceId) === true &&
    (version < 7 || !sf.proof || sf.altProof?.[sentenceId] !== undefined));

function judgeProof(
  sf: SolutionFinding,
  pinIds: readonly string[],
  version: number,
  sentenceId?: string
): ProofJudgement {
  const pinSet = new Set(pinIds);
  const among = (ids: readonly string[]) => pinIds.filter((id) => ids.includes(id));
  const parts = partsOf(sf, version, sentenceId);
  if (!parts) {
    const lines = sf.evidenceGroups.map((grp) => ({ grp, proving: provingLines(grp, pinIds, version) }));
    const matchedGroups = lines.filter((l) => l.proving.length > 0).map((l) => l.grp);
    const leadGroups = lines
      .filter((l) => !l.proving.length && l.grp.pinIds.some((id) => pinSet.has(id)))
      .map((l) => l.grp);
    return {
      proven: matchedGroups.length >= 2,
      support: lines.flatMap((l) => l.proving),
      leads: leadGroups.map((grp) => ({ pinIds: among(grp.pinIds), text: grp.lead })),
      matchedGroups,
      leadGroups,
      shown: [],
      open: [],
    };
  }

  const judged = parts.map((part) => {
    let matched: Set<string> | undefined;
    for (const route of part.routes) {
      if (route.every((line) => line.some((id) => pinSet.has(id)))) {
        matched ??= new Set<string>();
        for (const line of route) {
          for (const id of line) matched.add(id);
        }
      }
    }
    return {
      part,
      lines: matched ? pinIds.filter((id) => matched.has(id)) : [],
    };
  });
  const shown = judged.filter((j) => j.lines.length > 0);
  const open = judged.filter((j) => !j.lines.length && !j.part.optional).map((j) => j.part);
  const support = shown.flatMap((j) => j.lines);
  const supportSet = new Set(support);
  const leads = open
    .map((part) => {
      let leadIds: Set<string> | undefined;
      for (const route of part.routes) {
        for (const line of route) {
          for (const id of line) {
            if (pinSet.has(id) && !supportSet.has(id)) {
              leadIds ??= new Set<string>();
              leadIds.add(id);
            }
          }
        }
      }
      return {
        pinIds: leadIds ? pinIds.filter((id) => leadIds.has(id)) : [],
        text: `Not enough to show that ${part.shows}.`,
      };
    })
    .filter((lead) => lead.pinIds.length > 0);
  const touchedBy = (ids: readonly string[]) => {
    if (ids.length === 0) return [];
    const idSet = new Set(ids);
    return sf.evidenceGroups.filter((grp) => grp.pinIds.some((id) => idSet.has(id)));
  };
  const matchedGroups = touchedBy(support);
  return {
    proven: open.length === 0,
    support,
    leads,
    matchedGroups,
    leadGroups: touchedBy(leads.flatMap((lead) => lead.pinIds)).filter((grp) => !matchedGroups.includes(grp)),
    shown: shown.map((j) => j.part),
    open,
  };
}

/** What each pin did for a problem, by the rule that marked it. For reports from version 6 on. */
export function sortPins(
  pinRegistry: PinRegistry,
  finding: SolutionFinding,
  pinIds: readonly string[],
  version: number,
  sentenceId?: string
): {
  support: string[];
  leads: { pinIds: string[]; text?: string }[];
  /** Lines that back up a fact already shown, by a route that they do not complete. */
  corroboration: { pinIds: string[]; shows: string }[];
  background: string[];
  rest: string[];
} {
  const cells = pinIds.flatMap((id) => cellsOf(pinRegistry, id));
  const touching = (ids: readonly string[]) =>
    pinIds.filter((id) => cellsOf(pinRegistry, id).some((cell) => ids.includes(cell)));
  const judged = judgeProof(finding, cells, version, sentenceId);
  const support = touching(judged.support);
  const leads = judged.leads.map((lead) => ({ ...lead, pinIds: touching(lead.pinIds) }));
  const named = [...support, ...leads.flatMap((lead) => lead.pinIds)];
  // Only the routes say what a line helps to show. An evidence group can also hold the claim that it contradicts.
  const corroboration: { pinIds: string[]; shows: string }[] = [];
  for (const part of judged.shown) {
    const backing = touching(part.routes.flat(2)).filter((id) => !named.includes(id));
    if (backing.length > 0) corroboration.push({ pinIds: backing, shows: part.shows });
    named.push(...backing);
  }
  const others = pinIds.filter((id) => !named.includes(id));
  const parts = partsOf(finding, version, sentenceId);
  const known = parts
    ? touching([
        ...finding.evidenceGroups.flatMap((grp) => grp.pinIds),
        ...parts.flatMap((part) => part.routes.flat(2)),
        ...(finding.background ?? []),
        ...(secondRating(finding, version)?.pinIds ?? []),
      ])
    : [];
  return {
    support,
    leads,
    corroboration,
    background: others.filter((id) => known.includes(id)),
    rest: others.filter((id) => !known.includes(id)),
  };
}

/** A set of these pins that proves the problem on its own, if they were enough. */
export function findProof(
  pinRegistry: PinRegistry,
  finding: SolutionFinding,
  pinIds: readonly string[],
  version: number
): string[] | undefined {
  const cells = pinIds.flatMap((id) => cellsOf(pinRegistry, id));
  const judged = judgeProof(finding, cells, version);
  if (!judged.proven) return undefined;
  const held = (line: readonly string[]) => cells.find((id) => line.includes(id));
  const shortest = (routes: string[][][]) =>
    routes.filter((route) => route.every(held)).sort((a, b) => a.length - b.length)[0];
  const routes = partsOf(finding, version)
    ? judged.shown.filter((part) => !part.optional).map((part) => shortest(part.routes))
    : judged.matchedGroups.slice(0, 2).map((grp) =>
        version >= 6 && grp.pairs ? shortest(grp.pairs) : [grp.pinIds]
      );
  return [...new Set(routes.flat().map((line) => {
    const id = held(line)!;
    return pinRegistry.get(id)?.pinId ?? id;
  }))];
}

export function evaluateCaseSubmission(
  caseDef: CaseDefinition,
  solution: CaseSolution,
  playerFindings: PlayerFinding[],
  submission: PlayerSubmission
): DebriefEvaluation {
  const version = submission.scoringVersion ?? 1;
  const matchedSolutionIds = new Set<string>();
  const usedPlayerIds = new Set<string>();

  let caught: CaughtFindingResult[] = [];
  const misjudged: MisjudgedFindingResult[] = [];
  const wronglyAccused: WrongAccusationResult[] = [];
  const duplicates: DuplicateFindingResult[] = [];

  // Score matrix between each playerFinding and each solutionFinding
  interface CandidateMatch {
    pIdx: number;
    sIdx: number;
    affinity: number;
    claimMatch: boolean;
    evidencePartMatch: boolean;
    impactPartMatch: boolean;
    matchedGroupCount: number;
    judged: ProofJudgement;
  }

  const pinRegistry = buildPinRegistry(caseDef);
  const pinIdsOf = (pf: PlayerFinding) =>
    version >= 3
      ? pf.pinIds.flatMap((id) => cellsOf(pinRegistry, id))
      : pf.pinIds;

  const candidates: CandidateMatch[] = [];
  const { claims, evidence, impacts } = caseDef.statementParts;
  const wrongPart = (label: string, parts: StatementOption[], rightId: string) =>
    `“${label}” does not fit this problem. The right choice was: “${parts.find((p) => p.id === rightId)?.text}”`;

  playerFindings.forEach((pf, pIdx) => {
    const pinIds = pinIdsOf(pf);
    solution.findings.forEach((sf, sIdx) => {
      const evidencePartMatch = fitsEvidence(sf, pf.evidencePartId, version);
      // In brief, one sentence stands for all three.
      const claimMatch = pf.brief
        ? evidencePartMatch
        : pf.claimPartId === sf.claimPartId || (sf.acceptableAltClaimPartIds?.includes(pf.claimPartId) ?? false);
      const impactPartMatch = pf.brief
        ? evidencePartMatch
        : pf.impactPartId === sf.impactPartId || (sf.acceptableAltImpactPartIds?.includes(pf.impactPartId) ?? false);

      const judged = judgeProof(sf, pinIds, version, pf.evidencePartId);
      const matchedGroupCount = judged.matchedGroups.length;

      const affinity =
        (claimMatch ? 4 : 0) +
        (evidencePartMatch ? 5 : 0) +
        (impactPartMatch ? 2 : 0) +
        matchedGroupCount * 3;

      // Require substantive connection (either statement match or >=2 evidence groups, leads included)
      if (claimMatch || evidencePartMatch || matchedGroupCount + judged.leadGroups.length >= 2) {
        candidates.push({
          pIdx,
          sIdx,
          affinity,
          claimMatch,
          evidencePartMatch,
          impactPartMatch,
          matchedGroupCount,
          judged,
        });
      }
    });
  });

  candidates.sort((a, b) => b.affinity - a.affinity);

  for (const cand of candidates) {
    const pf = playerFindings[cand.pIdx];
    const sf = solution.findings[cand.sIdx];
    if (usedPlayerIds.has(pf.id) || matchedSolutionIds.has(sf.id)) continue;

    usedPlayerIds.add(pf.id);
    matchedSolutionIds.add(sf.id);

    const issues: string[] = [];
    if (!cand.claimMatch && !pf.brief) {
      issues.push(wrongPart('They told us', claims, sf.claimPartId));
    }
    if (!cand.evidencePartMatch) {
      issues.push(wrongPart('The evidence shows', evidence, sf.evidencePartId));
    }
    if (!cand.impactPartMatch && !pf.brief) {
      issues.push(wrongPart('It matters because', impacts, sf.impactPartId));
    }
    const { proven, shown, open, matchedGroups, leadGroups } = cand.judged;
    if (open.length > 0) {
      const facts = (parts: ProofPart[], joint: string) => parts.map((p) => `that ${p.shows}`).join(joint);
      if (shown.length) issues.push(`Your pins show ${facts(shown, ', and ')}.`);
      issues.push(`${shown.length ? 'They' : 'Your pins'} do not yet show ${facts(open, ', or ')}. As filed, that is an inference.`);
      issues.push(...open.flatMap((part) => part.lead ?? []));
    } else if (!proven) {
      issues.push(
        cand.matchedGroupCount === 0
          ? `Nothing you pinned ${leadGroups.length ? 'proves this problem yet' : 'supports this problem'}. You need two separate sources that do.`
          : `Only one source among your pins supports this problem: “${pinRegistry.get(matchedGroups[0].pinIds[0])?.sourceTitle}”. Your other pins do not add a second one, and you need two.`
      );
      for (const { pinIds: [line], lead } of leadGroups) {
        issues.push(`“${pinRegistry.get(line)?.sourceTitle}” gave you a lead, not proof. ${lead}`);
      }
    }

    const answer =
      version >= 11 && !submission.answer?.word && submission.answer?.findingId === pf.id ? submission.answer : undefined;
    const shownPins = answer?.pinId ? cellsOf(pinRegistry, answer.pinId) : [];
    const second = !pf.brief && carriesRating(sf, pf, [...pinIdsOf(pf), ...shownPins]) ? secondRating(sf, version) : undefined;
    const lStands = second !== undefined && pf.likelihood === second.likelihood;
    const iStands = second !== undefined && pf.impact === second.impact;
    // The committee rates and files what comes in brief, so there is nothing to be off by.
    const lDist = lStands || pf.brief ? 0 : riskDistance(pf.likelihood, sf.likelihood);
    const iDist = iStands || pf.brief ? 0 : riskDistance(pf.impact, sf.impact);
    // Of several pins, it says which one did it.
    const carrier = [...pf.pinIds, ...(answer?.pinId ? [answer.pinId] : [])].find((id) =>
      cellsOf(pinRegistry, id).some((cell) => second?.pinIds?.includes(cell))
    );
    const because = carrier ? ` because of ${pinLabel(pinRegistry.get(carrier)!)}` : '';
    const standing = lStands
      ? `Your ${pf.likelihood} likelihood stands${because}. The committee had ${sf.likelihood}. ${second.why}`
      : iStands
        ? `Your ${pf.impact} impact stands${because}. The committee had ${sf.impact}. ${second.why}`
        : undefined;
    if (lDist > 1 || iDist > 1) {
      const tooFar = 'A rating that is two steps off makes a finding only partly right.';
      // From version 4 on, the rating note below gives the ratings.
      issues.push(
        version >= 4
          ? tooFar
          : `You rated likelihood ${pf.likelihood} and impact ${pf.impact}. The committee says ${sf.likelihood} and ${sf.impact}. ${tooFar}`
      );
    }

    const ratingCost = version >= 4 ? (lDist + iDist) * RATING_STEP_COST : 0;
    const ratingNote = `−${ratingCost}: you rated likelihood ${pf.likelihood} and impact ${pf.impact}. The committee says ${sf.likelihood} and ${sf.impact}, and each step off costs ${RATING_STEP_COST}.`;

    const accepted = acceptedFunctions(sf, version);
    const csfExact = pf.brief || accepted.includes(pf.csfFunction);
    const bestCsf = accepted.map((code) => CSF_FUNCTION_NAMES[code]).join(' or ');

    const isCaught =
      cand.claimMatch &&
      cand.evidencePartMatch &&
      proven &&
      lDist <= 1 &&
      iDist <= 1;

    if (isCaught) {
      let pts = stakesFor(pf).right;
      const confidenceDeduction = MAX_FINDING_POINTS - pts;
      let impactStatementDeduction = 0;
      let csfFunctionDeduction = 0;
      let ratingPoints = 0;
      let likelihoodPoints = 0;
      let impactPoints = 0;
      const notes: string[] = [];
      if (standing) notes.push(standing);
      if (pts < MAX_FINDING_POINTS) {
        notes.push(notCertain(pf.confidence!));
      }
      if (!cand.impactPartMatch) {
        pts -= 2;
        impactStatementDeduction = 2;
        notes.push('−2: “It matters because” was not the best match for this problem.');
      }
      if (!csfExact) {
        pts -= 2;
        csfFunctionDeduction = 2;
        notes.push(`−2: you chose NIST CSF ${CSF_FUNCTION_NAMES[pf.csfFunction]}, and ${bestCsf} fits better.`);
      }
      if (ratingCost > 0) {
        pts -= ratingCost;
        ratingPoints = ratingCost;
        likelihoodPoints = lDist * RATING_STEP_COST;
        impactPoints = iDist * RATING_STEP_COST;
        notes.push(ratingNote);
        const shownPin = answer?.pinId && !standing ? pinRegistry.get(answer.pinId) : undefined;
        if (shownPin) {
          const { part } = ratingInDoubt(sf, pf, version);
          notes.push(`You showed the committee ${pinLabel(shownPin)}. It does not make the ${part} ${pf[part]}.`);
        }
      } else if (lDist === 1 || iDist === 1) {
        pts -= 1;
        ratingPoints = 1;
        if (lDist === 1 && iDist === 0) likelihoodPoints = 1;
        if (iDist === 1 && lDist === 0) impactPoints = 1;
        notes.push(
          `−1: you rated likelihood ${pf.likelihood} and impact ${pf.impact}. The committee says ${sf.likelihood} and ${sf.impact}.`
        );
      }
      caught.push({
        solutionFinding: sf,
        playerFinding: pf,
        pointsAwarded: pts,
        notes,
        deductions: {
          confidence: confidenceDeduction,
          impactStatement: impactStatementDeduction,
          csfFunction: csfFunctionDeduction,
          likelihoodDistance: lDist,
          impactDistance: iDist,
          ratingPoints,
          likelihoodPoints,
          impactPoints,
        },
      });
    } else {
      if (!csfExact) {
        issues.push(`You chose NIST CSF ${CSF_FUNCTION_NAMES[pf.csfFunction]}, and ${bestCsf} fits better.`);
      }
      // Charged here too, or a rating two steps off could pay more than one that is one step off.
      if (ratingCost > 0) issues.push(ratingNote);
      if (standing) issues.push(standing);
      const credit = Math.max(0, Math.max(4, Math.min(11, cand.affinity)) - ratingCost);
      const least = version >= 5 ? Math.min(credit, MIN_PARTIAL_POINTS) : 0;
      // A right sentence with a real discovery behind it is short of proof, not a guess.
      const discovered =
        cand.claimMatch && cand.evidencePartMatch && !proven && shown.some((part) => part.discovery);
      const pts =
        version >= 2 ? Math.max(least, credit - partialCreditCut(pf) / (discovered ? 2 : 1)) : credit;
      if (pts < credit) {
        issues.push(
          `You were ${pf.confidence}, so this partly right finding earned ${pts} instead of ${credit} points.`
        );
      }
      misjudged.push({
        solutionFinding: sf,
        playerFinding: pf,
        pointsAwarded: pts,
        issues,
        breakdown: {
          claimMatch: pf.brief || cand.claimMatch,
          evidencePartMatch: cand.evidencePartMatch,
          impactPartMatch: pf.brief || cand.impactPartMatch,
          matchedGroupCount: cand.matchedGroupCount,
          proven,
          factsShown: shown.length,
          likelihoodDistance: lDist,
          impactDistance: iDist,
          csfExact,
          ratingCost,
          creditBeforeConfidence: credit,
          confidenceCut: Math.max(0, credit - pts),
        },
      });
    }
  }

  caught = weighWords(caseDef, pinRegistry, caught, playerFindings, submission.answer, version);

  const missed = solution.findings.filter((sf) => !matchedSolutionIds.has(sf.id));

  for (const pf of playerFindings) {
    if (usedPlayerIds.has(pf.id)) continue;
    // Only a fully correct statement counts, or guessing at variations would be free. A sentence that
    // now belongs to another problem is still true, so it is no accusation.
    const repeated =
      version >= 2 &&
      candidates.find(
        (c) => playerFindings[c.pIdx] === pf && c.claimMatch && fitsEvidence(solution.findings[c.sIdx], pf.evidencePartId, 6)
      );
    if (repeated) {
      duplicates.push({ solutionFinding: solution.findings[repeated.sIdx], playerFinding: pf });
      continue;
    }
    const matchedAlarm = solution.falseAlarms.find(
      (fa) =>
        (!pf.brief && fa.relatedClaimPartIds.includes(pf.claimPartId)) ||
        pinIdsOf(pf).some((pid) => fa.relatedPinIds.includes(pid))
    );
    const matchedControl = solution.workingControls.find((wc) =>
      pinIdsOf(pf).some((pid) => wc.relatedPinIds.includes(pid))
    );

    let reason = 'What you pinned does not show that anything is wrong here.';
    let kind: WrongAccusationResult['kind'] = 'unsupported';
    if (matchedAlarm) {
      reason = `False alarm (${matchedAlarm.title}): ${matchedAlarm.explanation}`;
      kind = 'false_alarm';
    } else if (matchedControl) {
      reason = `Misread a working control (${matchedControl.title}): ${matchedControl.explanation}`;
      kind = 'working_control';
    }

    wronglyAccused.push({
      playerFinding: pf,
      penaltyPoints: stakesFor(pf).wrong,
      reason,
      matchedFalseAlarmTitle: matchedAlarm?.title,
      matchedWorkingControlTitle: !matchedAlarm ? matchedControl?.title : undefined,
      kind,
    });
  }

  /** A clean supplier: there is nothing to find, and approval is the right call. */
  const isClean = solution.findings.length === 0;
  const maxVerdictPoints = 15;
  let verdictPoints = 0;
  let verdictAlignment: 'recommended' | 'arguable' | 'misaligned' = 'misaligned';

  if (submission.verdict === solution.verdict.recommended) {
    verdictPoints = 15;
    verdictAlignment = 'recommended';
  } else if (submission.verdict === solution.verdict.arguableAlternative) {
    verdictPoints = 9;
    verdictAlignment = 'arguable';
  } else {
    verdictPoints = 0;
    verdictAlignment = 'misaligned';
  }

  let decidingLine: DecidingLine | undefined;
  let lineCut = 0;
  if (version >= 8 && caseDef.asksForLine) {
    if (submission.verdict === solution.verdict.alsoArguable) verdictAlignment = 'arguable';
    if (submission.verdict !== 'approve_with_conditions') {
      decidingLine = lineThatCarries(solution, submission, pinRegistry);
      if (verdictAlignment !== 'misaligned') {
        lineCut = decidingLine ? 0 : LINE_STAKE;
        verdictPoints = maxVerdictPoints - lineCut;
      }
    } else if (verdictAlignment === 'arguable' && !isClean) {
      // The clauses test this verdict, as they do where it is the right one. A clean supplier has none to test.
      verdictPoints = maxVerdictPoints;
    }
  }

  // On a clean supplier, finding nothing is the finding. False alarms take their points from it, as they do elsewhere.
  const blankPageMost =
    version >= 12 && isClean
      ? { recommended: MAX_FINDING_POINTS, arguable: BLANK_PAGE_WITH_CONDITIONS, misaligned: 0 }[verdictAlignment]
      : undefined;
  // But only a player who looked can know that there was nothing, so the board has to show the controls at work.
  const testedControls = version >= 14 && isClean ? controlsShown(solution, submission, pinRegistry) : undefined;
  const blankPagePoints =
    blankPageMost !== undefined && testedControls
      ? Math.round((blankPageMost * testedControls.length) / Math.max(1, solution.workingControls.length))
      : blankPageMost;
  const untestedCut = (blankPageMost ?? 0) - (blankPagePoints ?? 0);
  // One line that carries the advice is a control at work as well.
  const isUntested = verdictAlignment !== 'misaligned' && testedControls?.length === 0 && !decidingLine;

  const baseVerdictPoints = verdictPoints;
  let clauseDeduction = 0;
  let essentialsLeftOut: SolutionClause[] = [];
  let leftOpen: SolutionFinding[] = [];
  let worstLeftOpen: SolutionFinding[] = [];
  let strongClausesPicked: number | undefined;
  let weakClausesPicked: number | undefined;
  let missingClausesCount: number | undefined;

  // Reports filed before clauses were scored have no clauseIds and keep their points.
  // No clause can be strong when nothing needs fixing, so a clean supplier is not marked on them.
  // Where conditions are the wrong verdict there are no points left to lose.
  if (
    submission.verdict === 'approve_with_conditions' &&
    verdictAlignment !== 'misaligned' &&
    submission.clauseIds &&
    !isClean
  ) {
    const strong = solution.clauses?.filter(
      (c) => c.findingId && submission.clauseIds?.includes(c.clauseId)
    );
    const weak = solution.clauses?.filter(
      (c) => !c.findingId && submission.clauseIds?.includes(c.clauseId)
    );
    strongClausesPicked = strong?.length ?? 0;
    weakClausesPicked = weak?.length ?? 0;
    missingClausesCount = Math.max(0, MAX_CLAUSES - submission.clauseIds.length);
    clauseDeduction = CLAUSE_STAKE * (MAX_CLAUSES - strongClausesPicked);
    verdictPoints -= clauseDeduction;
    if (version >= 9) {
      essentialsLeftOut = (solution.clauses ?? []).filter(
        (c) => c.without && !submission.clauseIds?.includes(c.clauseId)
      );
    }
    const dealtWith = [...(strong ?? []), ...essentialsLeftOut].map((c) => c.findingId);
    leftOpen = solution.findings.filter(
      (f) => caught.some((c) => c.solutionFinding.id === f.id) && !dealtWith.includes(f.id)
    );
    if (version >= 10 && solution.clauses?.some((c) => c.without)) {
      const answeredId = version >= 11 && !submission.answer?.word ? submission.answer?.findingId : undefined;
      // A rating that stood is the player's to act on. Any other is the committee's.
      const worst = new Set(
        caught
          .filter(({ solutionFinding, playerFinding, deductions }) => {
            // The conditions were chosen before the committee asked, so an answer never counts against them.
            const { likelihood, impact } =
              playerFinding.brief || deductions.ratingPoints > 0 || playerFinding.id === answeredId ? solutionFinding : playerFinding;
            return likelihood === 'high' && impact === 'high';
          })
          .map((c) => c.solutionFinding.id)
      );
      const wellUsed = strong?.filter((c) => c.without || worst.has(c.findingId!)).length ?? 0;
      if (wellUsed < MAX_CLAUSES) {
        const conceded = caught.find((c) => c.playerFinding.id === answeredId && c.deductions.ratingPoints === 0);
        worst.delete(conceded?.solutionFinding.id ?? '');
        worstLeftOpen = leftOpen.filter((f) => worst.has(f.id) && solution.clauses?.some((c) => c.findingId === f.id));
      }
    }
    if (essentialsLeftOut.length + worstLeftOpen.length > 0) verdictPoints -= ESSENTIAL_STAKE;
  }

  // Only award full verdict credit if backed by at least one caught or misjudged finding, or by a control at work
  let unsupportedVerdictCut = 0;
  if (
    isUntested ||
    (!isClean && caught.length === 0 && misjudged.length === 0)
  ) {
    const capped = Math.min(verdictPoints, UNSUPPORTED_VERDICT_POINTS);
    unsupportedVerdictCut = Math.max(0, verdictPoints - capped);
    verdictPoints = capped;
  }

  const rawPoints =
    caught.reduce((sum, c) => sum + c.pointsAwarded, 0) +
    misjudged.reduce((sum, m) => sum + m.pointsAwarded, 0) +
    verdictPoints +
    (blankPagePoints ?? 0) -
    wronglyAccused.reduce((sum, w) => sum + w.penaltyPoints, 0);

  const maxPossibleScore =
    (blankPagePoints === undefined ? solution.findings.length : 1) * MAX_FINDING_POINTS + maxVerdictPoints;
  const totalScore = Math.max(0, rawPoints);
  const uncappedScore =
    maxPossibleScore > 0
      ? Math.max(0, Math.min(100, Math.round((totalScore / maxPossibleScore) * 100)))
      : 0;
  const isCapped =
    version >= 4 && verdictAlignment === 'misaligned' && uncappedScore > MISALIGNED_CAP;
  const isOpenCapped =
    version >= 10 && essentialsLeftOut.length + worstLeftOpen.length > 0 && uncappedScore > OPEN_RISK_CAP;

  return {
    totalScore,
    maxPossibleScore,
    normalizedScore: isCapped ? MISALIGNED_CAP : isOpenCapped ? OPEN_RISK_CAP : uncappedScore,
    cappedFrom: isCapped ? uncappedScore : undefined,
    verdictPoints,
    maxVerdictPoints,
    verdictAlignment,
    verdictStands: version >= 8 && verdictAlignment === 'arguable' && verdictPoints === maxVerdictPoints,
    lineCut,
    blankPagePoints,
    testedControls,
    untestedCut,
    isUntested,
    decidingLine,
    essentialsLeftOut,
    leftOpen,
    worstLeftOpen,
    openRiskCappedFrom: isOpenCapped ? uncappedScore : undefined,
    caught,
    misjudged,
    missed,
    wronglyAccused,
    duplicates,
    scoring: {
      version,
      isClean,
      rawPoints,
      flooredAtZero: rawPoints < 0,
      uncappedScore,
      baseVerdictPoints,
      clauseDeduction,
      strongClausesPicked,
      weakClausesPicked,
      missingClausesCount,
      unsupportedVerdictCut,
    },
  };
}

/** Only the last strings tied are paid for. The same number in every case, so it is no hint. */
export const STRINGS_READ = 5;

function stringTests(caseDef: CaseDefinition, version: number) {
  const pinRegistry = buildPinRegistry(caseDef);
  const touches = (pinId: string, ids: readonly string[]) =>
    cellsOf(pinRegistry, pinId).some((id) => ids.includes(id));
  const proves = ({ fromPinId, toPinId }: BoardConnection, problem: SolutionFinding) => {
    if (partsOf(problem, version)) {
      const ends = [fromPinId, toPinId];
      const [from, to] = ends.map((id) => pinRegistry.get(id)?.sourceId);
      return from !== to && [problem.proof!, ...Object.values(problem.altProof ?? {})].some((parts) => {
        const lines = withAddedRoutes(parts, version).flatMap((part) => part.routes.flat(2));
        return (
          ends.some((id) => touches(id, lines)) &&
          ends.every((id) => touches(id, [...lines, ...(problem.promises ?? [])]))
        );
      });
    }
    const [from, to] = [fromPinId, toPinId].map((id) =>
      problem.evidenceGroups.findIndex((g) => touches(id, g.pinIds))
    );
    // Each group is one source, so this asks for two sources, as a finding does.
    return from >= 0 && to >= 0 && from !== to;
  };
  return { touches, proves };
}

/** Pay also covers false alarms and partial findings. Only a linked real issue tests follow-through. */
export function linkedIssueMissed(
  caseDef: CaseDefinition,
  evaluation: DebriefEvaluation,
  connections: readonly BoardConnection[]
): boolean | undefined {
  if (!connections.length) return undefined;
  const { proves } = stringTests(caseDef, evaluation.scoring.version);
  const raised = [...evaluation.caught, ...evaluation.misjudged];
  let linked = false;
  for (const line of connections) {
    if (raised.some((f) => proves(line, f.solutionFinding))) {
      linked = true;
    } else if (evaluation.missed.some((problem) => proves(line, problem))) {
      return true;
    }
  }
  return linked ? false : undefined;
}

/**
 * What the strings on the board reached and the report did not settle: real problems that it missed
 * or got partly wrong, and false alarms that it rightly left out. Each id has the first string that
 * reached it.
 */
export function followStrings(
  caseDef: CaseDefinition,
  solution: CaseSolution,
  evaluation: DebriefEvaluation,
  connections: readonly BoardConnection[]
): Map<string, BoardConnection> {
  const { touches, proves } = stringTests(caseDef, evaluation.scoring.version);
  const { caught, misjudged, missed, wronglyAccused, duplicates } = evaluation;
  // Two problems can share their proof. A string that the report was paid for says nothing about the other.
  const open = connections.filter((c) => !caught.some((f) => proves(c, f.solutionFinding)));
  const reached = new Map<string, BoardConnection>();
  const follow = (id: string, leadsThere: (string: BoardConnection) => boolean) => {
    const string = open.find(leadsThere);
    if (string) reached.set(id, string);
  };

  for (const problem of [...missed, ...misjudged.map((m) => m.solutionFinding)]) {
    follow(problem.id, (c) => proves(c, problem));
  }

  // An accusation can also count as partly right about a real problem, so the titles are not enough.
  const accused = wronglyAccused.map((w) => w.matchedFalseAlarmTitle);
  const doubted = [...misjudged, ...wronglyAccused].map((f) => f.playerFinding.claimPartId);
  const filed = [...caught, ...misjudged, ...wronglyAccused, ...duplicates].map((f) => f.playerFinding.pinIds);
  for (const { id, title, relatedClaimPartIds, relatedPinIds } of solution.falseAlarms) {
    if (accused.includes(title) || relatedClaimPartIds.some((c) => doubted.includes(c))) continue;
    follow(
      id,
      (c) =>
        touches(c.fromPinId, relatedPinIds) &&
        touches(c.toPinId, relatedPinIds) &&
        !solution.findings.some((problem) => proves(c, problem)) &&
        !filed.some((pinIds) => pinIds.includes(c.fromPinId) && pinIds.includes(c.toPinId))
    );
  }
  return reached;
}

export interface Doubt {
  docId: string;
  /** The problems that the player reported with a line of this file. */
  reported: SolutionFinding[];
  /** The problems that this file is part of and the report missed. */
  missed: SolutionFinding[];
  /** The problems that this file is part of, which the player reported from other files. */
  elsewhere: SolutionFinding[];
}

/**
 * What was in the files that the player's mug stood on. Most files belong to some problem, so this names the
 * problem and pays nothing: being right to doubt a file is easy, and following the doubt is the work.
 */
export function readDoubts(
  caseDef: CaseDefinition,
  { caught, misjudged, missed }: Pick<DebriefEvaluation, 'caught' | 'misjudged' | 'missed'>,
  docIds: readonly string[]
): Doubt[] {
  const pinRegistry = buildPinRegistry(caseDef);
  return docIds.map((docId) => {
    const lines = new Set(
      [...pinRegistry.values()].filter((pin) => pin.sourceId === docId).flatMap((pin) => cellsOf(pinRegistry, pin.pinId))
    );
    const holds = (problem: SolutionFinding) =>
      [...problem.evidenceGroups.flatMap((g) => g.pinIds), ...(problem.promises ?? [])].some((id) => lines.has(id));
    const raised = [...caught, ...misjudged].filter((f) => holds(f.solutionFinding));
    const used = (f: (typeof raised)[number]) =>
      f.playerFinding.pinIds.some((id) => pinRegistry.get(id)?.sourceId === docId);
    return {
      docId,
      reported: raised.filter(used).map((f) => f.solutionFinding),
      missed: missed.filter(holds),
      elsewhere: raised.filter((f) => !used(f)).map((f) => f.solutionFinding),
    };
  });
}

/** How many loose ends Selwyn pays for. */
export const countPaidStrings = (
  caseDef: CaseDefinition,
  solution: CaseSolution,
  evaluation: DebriefEvaluation,
  connections: readonly BoardConnection[]
): number =>
  followStrings(caseDef, solution, evaluation, connections.slice(-STRINGS_READ)).size;

export const VERDICT_LABELS: Record<VerdictChoice, string> = {
  approve: 'Approve',
  approve_with_conditions: 'Approve with Conditions',
  reject: 'Reject',
};

/** The pin that the filed verdict stands on, or the one that the draft has so far. */
export function decidingPinOf(
  caseDef: CaseDefinition,
  { submission, draftVerdict, draftDecidingPinId, pins }: Pick<GameState, 'submission' | 'draftVerdict' | 'draftDecidingPinId' | 'pins'>
): string | undefined {
  if (submission) return submission.decidingPinId;
  if (!caseDef.asksForLine || !draftVerdict || draftVerdict === 'approve_with_conditions') return undefined;
  return pins.some((pin) => pin.pinId === draftDecidingPinId) ? draftDecidingPinId : undefined;
}

/**
 * Exports player pins, findings, verdict, conditions, and written rationale as Markdown.
 * Deliberately excludes all model answers so the analyst can use it for their own write-up.
 */
export function exportInvestigationMarkdown(
  caseDef: CaseDefinition,
  state: GameState
): string {
  const pinRegistry = buildPinRegistry(caseDef);
  const claimMap = new Map(caseDef.statementParts.claims.map((c) => [c.id, c.text]));
  const evidenceMap = new Map(caseDef.statementParts.evidence.map((e) => [e.id, e.text]));
  const impactMap = new Map(caseDef.statementParts.impacts.map((m) => [m.id, m.text]));

  const activeVerdict = state.submission ? state.submission.verdict : state.draftVerdict;
  const activeConditions = state.submission
    ? state.submission.conditions
    : state.draftConditions;
  const activeRationale = state.submission
    ? state.submission.rationale
    : state.draftRationale;

  const lines: string[] = [
    'Fictional company, created for a training game',
    '',
    `# Third-Party Risk Assessment Notes: ${caseDef.supplierName}`,
    '',
    ...(caseDef.replayVersion ? [`- **Fresh version:** ${caseDef.replayVersion}`] : []),
    `- **Assessed Supplier:** ${caseDef.supplierName}`,
    `- **Client Organisation:** ${caseDef.clientOrganisation}`,
    `- **Proposed Service:** ${caseDef.proposedService}`,
    `- **Data in Scope:** ${caseDef.dataHeldSummary}`,
    `- **Selected Verdict:** ${activeVerdict ? VERDICT_LABELS[activeVerdict] : 'Not chosen yet'}`,
    '',
  ];

  const line = pinRegistry.get(decidingPinOf(caseDef, state) ?? '');
  if (line) lines.push('## The Line That Decides It', '', `- **${pinLabel(line)}:** ${line.text}`, '');

  const activeClauseIds = state.submission ? state.submission.clauseIds : state.draftClauseIds;

  if (activeVerdict === 'approve_with_conditions' || activeConditions.trim().length > 0) {
    lines.push('## Proposed Conditions');
    lines.push('');
    const chosen =
      activeVerdict === 'approve_with_conditions'
        ? (caseDef.clauses ?? []).filter((c) => activeClauseIds?.includes(c.id))
        : [];
    if (chosen.length > 0) {
      lines.push(...chosen.map((c) => `- ${c.text}`));
      lines.push('');
    }
    if (activeConditions.trim() || chosen.length === 0) {
      lines.push(activeConditions.trim() || '_No conditions recorded._');
      lines.push('');
    }
  }

  lines.push('## Analyst Rationale');
  lines.push('');
  lines.push(activeRationale.trim() || '_No rationale recorded._');
  lines.push('');

  lines.push(`## Assembled Findings (${state.findings.length})`);
  lines.push('');
  if (state.findings.length === 0) {
    lines.push('_No findings recorded._');
    lines.push('');
  } else {
    state.findings.forEach((f, index) => {
      lines.push(`### Finding ${index + 1}${f.brief ? ', in brief' : ''}${f.name ? `: ${f.name}` : ''}`);
      lines.push('');
      if (!f.brief) {
        lines.push(`- **NIST CSF 2.0 Function:** ${f.csfFunction}`);
        lines.push(`- **Likelihood / Impact:** ${f.likelihood.toUpperCase()} / ${f.impact.toUpperCase()}`);
      }
      const { findingId, word } = state.submission?.answer ?? {};
      const change = findingId === f.id && word === 'likely' ? ', changed to LIKELY when the committee asked' : '';
      if (f.confidence) lines.push(`- **Confidence:** ${f.confidence.toUpperCase()}${change}`);
      if (f.treatment) lines.push(`- **Treatment:** ${TREATMENTS[f.treatment]}`);
      if (f.owner) lines.push(`- **Risk Owner:** ${RISK_OWNERS[f.owner]}`);
      if (f.due) lines.push(`- **Due:** ${DUE_DATES[f.due]}`);
      if (f.residual) lines.push(`- **Residual Risk:** ${f.residual.toUpperCase()}`);
      if (!f.brief) lines.push(`- **They told us:** ${claimMap.get(f.claimPartId) ?? f.claimPartId}`);
      lines.push(
        `- **The evidence shows:** ${evidenceMap.get(f.evidencePartId) ?? f.evidencePartId}`
      );
      if (!f.brief) lines.push(`- **It matters because:** ${impactMap.get(f.impactPartId) ?? f.impactPartId}`);
      lines.push('- **Supporting Pins:**');
      for (const pid of f.pinIds) {
        const meta = pinRegistry.get(pid);
        const boardPin = state.pins.find((p) => p.pinId === pid);
        const sourceLabel = meta
          ? `[${meta.sourceCode}] ${meta.sourceTitle} — ${pinPlace(meta)}`
          : pid;
        const quote = boardPin?.text ?? meta?.text ?? '';
        lines.push(`  - **${sourceLabel}:** ${quote}`);
      }
      lines.push('');
    });
  }

  lines.push(`## Pinned Evidence Board (${state.pins.length})`);
  lines.push('');
  if (state.pins.length === 0) {
    lines.push('_No items pinned._');
    lines.push('');
  } else {
    const groupMap = new Map(state.groups.map((g) => [g.id, g.title]));
    for (const pin of state.pins) {
      const grpLabel = pin.groupId ? ` (Group: ${groupMap.get(pin.groupId) ?? 'Unnamed'})` : '';
      lines.push(`- **${pinLabel(pin)}**${grpLabel}`);
      lines.push(`  - Excerpt: ${pin.text}`);
      if (pin.note.trim()) {
        lines.push(`  - Analyst Note: ${pin.note.trim()}`);
      }
    }
    lines.push('');
  }

  return lines.join('\n');
}
