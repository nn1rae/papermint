import type { CallerAnswer } from '../story/callers';
import type { DUE_DATES, RISK_OWNERS, TREATMENTS } from './treatment';

export type NistCsfFunction = 'GV' | 'ID' | 'PR' | 'DE' | 'RS' | 'RC';

export type Nist1326Area =
  | 'foci'
  | 'provenance'
  | 'resilience'
  | 'foundational'
  | 'tiers';

export type RiskLevel = 'low' | 'medium' | 'high';

export type Confidence = 'hunch' | 'likely' | 'certain';

export type VerdictChoice = 'approve' | 'approve_with_conditions' | 'reject';

export type TileAccent = 'mint' | 'ultraviolet' | 'amber' | 'coral' | 'white' | 'slate';

export interface PinnableTextUnit {
  pinId: string;
  text: string;
  contextLabel: string;
  label?: string;
}

export interface BriefDocument {
  kind: 'brief';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  fromRole: string;
  toRole: string;
  metadataRows: {
    label: string;
    valuePin: PinnableTextUnit;
  }[];
  paragraphs: PinnableTextUnit[];
}

export interface QuestionnaireRow {
  rowId: string;
  refCode: string;
  domain: string;
  questionPin: PinnableTextUnit;
  answerPin: PinnableTextUnit;
  commentaryPin: PinnableTextUnit;
}

export interface QuestionnaireDocument {
  kind: 'questionnaire';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  respondentOrg: string;
  attestationPin: PinnableTextUnit;
  rows: QuestionnaireRow[];
}

export interface PolicySection {
  number: string;
  heading: string;
  clauses: PinnableTextUnit[];
}

export interface PolicyDocument {
  kind: 'policy';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  docControl: {
    versionPin: PinnableTextUnit;
    ownerPin: PinnableTextUnit;
    reviewCyclePin: PinnableTextUnit;
    classificationPin: PinnableTextUnit;
  };
  sections: PolicySection[];
  revisionNotes?: PinnableTextUnit[];
}

export interface EmailMessage {
  messageId: string;
  from: string;
  to: string;
  cc?: string;
  sentAt: string;
  subject: string;
  headerPin: PinnableTextUnit;
  bodyParagraphs: PinnableTextUnit[];
  signature?: string;
}

export interface EmailDocument {
  kind: 'email';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  messages: EmailMessage[];
}

export interface LogEntryRow {
  pinId: string;
  contextLabel: string;
  timestamp: string;
  actor: string;
  sourceIp: string;
  action: string;
  target: string;
  outcome: string;
  detail: string;
}

export interface LogDocument {
  kind: 'log';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  systemName: string;
  queryWindowPin: PinnableTextUnit;
  /** The heading over `sourceIp`, when that column does not hold IP addresses. */
  sourceHeading?: string;
  entries: LogEntryRow[];
}

export interface DiagramZone {
  id: string;
  pinId: string;
  contextLabel: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DiagramNode {
  id: string;
  pinId: string;
  contextLabel: string;
  label: string;
  sublabel: string;
  nodeType: 'client' | 'edge' | 'compute' | 'data' | 'external' | 'ops';
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DiagramEdge {
  id: string;
  pinId: string;
  contextLabel: string;
  fromNodeId: string;
  toNodeId: string;
  label: string;
  protocol: string;
}

export interface DiagramDocument {
  kind: 'diagram';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  revisionPin: PinnableTextUnit;
  /** A drawing of a real place, where tags such as DATA make no sense. */
  isSitePlan?: boolean;
  viewBoxWidth: number;
  viewBoxHeight: number;
  zones: DiagramZone[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  notes: PinnableTextUnit[];
}

export interface CertificateDocument {
  kind: 'certificate';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  issuerName: string;
  standardTitle: string;
  certificateNumberPin: PinnableTextUnit;
  registeredEntityPin: PinnableTextUnit;
  scopeStatementPin: PinnableTextUnit;
  coveredLocationsPin: PinnableTextUnit;
  validityDatesPin: PinnableTextUnit;
  accreditationNotePin: PinnableTextUnit;
  signatory: string;
}

export interface OrgChartNode {
  id: string;
  pinId: string;
  contextLabel: string;
  roleTitle: string;
  holderName: string;
  department: string;
  meta: string;
  parentId?: string;
  tier: number;
}

export interface OrgChartDocument {
  kind: 'orgchart';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  entityHeaderPin: PinnableTextUnit;
  nodes: OrgChartNode[];
  footnotes: PinnableTextUnit[];
}

export interface MeetingNotesDocument {
  kind: 'notes';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  meetingLocation: string;
  attendeesPin: PinnableTextUnit;
  agendaItems: {
    heading: string;
    entries: PinnableTextUnit[];
  }[];
  actionItems: PinnableTextUnit[];
}

export interface RegisterTableRow {
  rowId: string;
  cells: PinnableTextUnit[];
}

export interface RegisterDocument {
  kind: 'register';
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  date: string;
  author: string;
  headerNotePin: PinnableTextUnit;
  columns: string[];
  rows: RegisterTableRow[];
}

export type EvidenceDocument =
  | BriefDocument
  | QuestionnaireDocument
  | PolicyDocument
  | EmailDocument
  | LogDocument
  | DiagramDocument
  | CertificateDocument
  | OrgChartDocument
  | MeetingNotesDocument
  | RegisterDocument;

export interface DocumentRequestOption {
  id: string;
  documentId: string;
  title: string;
  providerName: string;
  description: string;
  slotCost: number;
  /** Listed under Public Search. The file is a page of results, and no finding may need it. */
  isPublicSearch?: boolean;
}

export interface InterviewQuestion {
  id: string;
  prompt: string;
  response: string;
  responsePinId: string;
  responseContextLabel: string;
}

export interface InterviewPinReaction {
  id: string;
  triggerPinIds: string[];
  reaction: string;
  reactionPinId: string;
  reactionContextLabel: string;
  /**
   * Makes the reaction timed. Until `questionId` has been asked, the person gives this reply
   * instead, and the document shown can no longer trigger the full reaction.
   */
  early?: {
    questionId: string;
    reaction: string;
    reactionPinId: string;
    reactionContextLabel: string;
  };
}

/** How a person is drawn. Nothing in it says anything about the case. */
export interface Look {
  /** One of us, who sat for a portrait. The rest of the look still sets the voice, the skin and the glasses. */
  colleague?: 'noor' | 'selwyn' | 'wilbur';
  /** From the lightest to the darkest */
  skin: 1 | 2 | 3 | 4 | 5 | 6;
  hair:
    | 'afro' | 'badger' | 'bald' | 'bob' | 'bun' | 'crop' | 'curls' | 'fringe' | 'long' | 'plait'
    | 'short' | 'side' | 'waves';
  tone?: 'black' | 'brown' | 'auburn' | 'blond' | 'grey' | 'white';
  top:
    | 'apron' | 'blazer' | 'cardigan' | 'coat' | 'hivis' | 'jumper' | 'overalls' | 'polo' | 'shirt'
    | 'suit' | 'uniform' | 'waistcoat';
  colour:
    | 'black' | 'blue' | 'brown' | 'cream' | 'green' | 'grey' | 'mint' | 'mustard' | 'navy'
    | 'orange' | 'pink' | 'red' | 'violet';
  face?: 'round' | 'long' | 'square';
  beard?: 'full' | 'goatee' | 'moustache' | 'stubble';
  specs?: 'round' | 'square' | 'half';
  hat?: 'beanie' | 'cap' | 'flat' | 'hard' | 'peaked' | 'straw';
  extra?:
    | 'earrings' | 'flower' | 'headset' | 'lanyard' | 'neckerchief' | 'parrot' | 'pearls'
    | 'pencil' | 'pendant';
  bowTie?: true;
  /** The lines of an older face */
  lines?: true;
}

export interface CasePerson {
  id: string;
  name: string;
  role: string;
  organisation: string;
  location: string;
  look: Look;
  slotCost: number;
  bio: string;
  openingLine: string;
  /** The stock reply. It must be true of any pin, so it never denies having seen or written it. */
  defaultPinReaction: string;
  /** The stock reply to anything they wrote. It lists all of it, so it never hints at which part matters. */
  ownWork?: { sourceOrPinIds: string[]; reaction: string };
  questions: InterviewQuestion[];
  pinReactions: InterviewPinReaction[];
}

export interface CasePlaceTile {
  id: string;
  name: string;
  kindLabel: string;
  city: string;
  summary: string;
  tileAccent: Exclude<TileAccent, 'slate'>;
}

export interface StatementOption {
  id: string;
  text: string;
}

export interface CaseSchedule {
  days: string[];
  slotsPerDay: number;
  slotLabels: string[];
  /** A shorter working day before the deadline, with the same number of slots. */
  finalDayLabels?: string[];
}

/** Something that happens partway through the week. Its text is public, so it must stay neutral. */
export type MidweekEvent = { email: { subject: string; body: string[] } } & (
  | { kind: 'departure'; personId: string }
  | { kind: 'late_file'; requestId: string }
);

/** One thing on the desk that belonged to somebody. It is optional, and nothing says when it is missed. */
export interface DeskObject {
  id: string;
  art: 'box' | 'barometer' | 'jar' | 'card' | 'ship' | 'glove';
  /** On a pin, in the place of a file code. */
  code: string;
  /** With "the" in front of it, in the middle of a sentence. */
  name: string;
  /** What is written on it or came with it. */
  note?: string;
  /** The readings of a dial that can be pinned, each at a mark on its paper ring. */
  readings?: { pinId: string; metres: number; text: string }[];
  /** What each person says when it is put in front of them. The others use their usual words. */
  replies?: Record<string, string>;
  /** It is not there from the start: this person leaves it behind when the player has talked to them. No readings then. */
  leftBy?: string;
  /** The person who does not give it back. */
  keptBy?: string;
  /** It was only lent. The note that comes back when it goes home says how the player left it. */
  home?: { owner: string; asLent: string; changed?: string };
}

export interface CaseDefinition {
  id: string;
  /** Stable edition of a fresh replay. Published cases have no version tag. */
  replayVersion?: number;
  isDemo?: boolean;
  /** A one-day case with a handful of papers, for a quick game. */
  isShort?: boolean;
  title: string;
  clientOrganisation: string;
  clientSector: string;
  supplierName: string;
  proposedService: string;
  dataHeldSummary: string;
  contractValueSummary: string;
  decisionDeadlineSummary: string;
  briefLeadText: string;
  managerName: string;
  managerRole: string;
  schedule: CaseSchedule;
  places: CasePlaceTile[];
  initialDocumentIds: string[];
  documents: EvidenceDocument[];
  documentRequests: DocumentRequestOption[];
  people: CasePerson[];
  statementParts: {
    claims: StatementOption[];
    evidence: StatementOption[];
    impacts: StatementOption[];
  };
  /** Contract clauses offered with a conditional approval. The solution says which are strong. */
  clauses?: StatementOption[];
  midweek?: MidweekEvent;
  deskObject?: DeskObject;
  /** The report asks for the line that a verdict without conditions stands on. */
  asksForLine?: true;
  /**
   * Encoded CaseSolution blob so inspecting source bundles or browser state
   * before debrief does not accidentally reveal findings or the model verdict.
   */
  encodedSolution: string;
}

/* ---------- Encoded Solution Types (Decoded only at Debrief / Validator) ---------- */

export interface SolutionEvidenceGroup {
  sourceId: string;
  pinIds: string[];
  explanation: string;
  /**
   * From scoring version 6 on, a source with pairs counts only when the pins include a line from
   * each side of one of them. The first side is from this source. The second may be from another.
   */
  pairs?: [string[], string[]][];
  /** Why these lines are only a lead without the rest of a pair. */
  lead?: string;
}

/** One fact that a finding's sentence states. */
export interface ProofPart {
  /** The fact in plain words, to follow “that”. */
  shows: string;
  /** Ways to show it. Each way is a list of lines to have, and any id in a line's list will do. */
  routes: string[][][];
  /** More ways, found after the case went live. They count only in reports filed under that scoring version or later. */
  added?: { from: number; routes: string[][][] };
  /**
   * Set where some of the routes above only point at the fact. These are the ways to state it, and `otherwise` is
   * what else could explain the rest, in one sentence that is true of each of them. Without it, every route states it.
   */
  outright?: { routes: string[][][]; otherwise: string };
  /** Earns credit for a right sentence even when the rest of it is not shown. */
  discovery?: true;
  /** Not in the sentence, so never needed. */
  optional?: true;
  /** Why the likely near misses fall short. */
  lead?: string;
}

export interface SolutionFinding {
  id: string;
  title: string;
  nist1326Area: Nist1326Area;
  claimPartId: string;
  acceptableAltClaimPartIds?: string[];
  evidencePartId: string;
  acceptableAltEvidencePartIds?: string[];
  impactPartId: string;
  acceptableAltImpactPartIds?: string[];
  likelihood: RiskLevel;
  impact: RiskLevel;
  csfFunction: NistCsfFunction;
  csfSubcategoryId: string;
  csfSubcategoryText: string;
  /** Why `csfFunction` fits this case. Needed when `acceptedCsf` offers another view. */
  csfReason?: string;
  /** Other functions that a careful analyst could defend. They earn full marks from scoring version 6 on, or from `from`. */
  acceptedCsf?: { csfFunction: NistCsfFunction; reason: string; from?: number }[];
  /** One sentence each on why the reference rating is what it is. */
  likelihoodReason: string;
  impactReason: string;
  /** A second rating that counts in full, from scoring version 8, when the finding itself carries it. */
  alsoStands?: {
    likelihood?: RiskLevel;
    impact?: RiskLevel;
    /** Any one of these lines among the proof is enough. So is any one of these reasons. */
    pinIds?: string[];
    impactPartIds?: string[];
    /** The debrief can show it under a line that the player never clipped, so it says “that line”. */
    why: string;
    /** The scoring version that it was added in, so that a filed report keeps its score. */
    from?: number;
  };
  /**
   * What the client does about it when no condition covers it, in the client's own words. Needed on each
   * problem without an essential clause, in a case that has one. It must stay true whatever else was picked.
   */
  livedWith?: string;
  /** The UK GDPR rules that the problem touches, when it involves personal data. */
  ukGdpr?: string;
  evidenceGroups: SolutionEvidenceGroup[];
  /**
   * From scoring version 7 on, every part that is not optional must be shown for full marks. Without
   * it, a line from each of two sources is enough. No single source may be able to show them all.
   */
  proof?: ProofPart[];
  /**
   * The same for each alternate evidence sentence. Where `proof` is set, an alternate without a list here
   * is not accepted from version 7 on, because the sentence belongs to another problem.
   */
  altProof?: Record<string, ProofPart[]>;
  /** Lines outside the evidence groups that fit the problem and prove no part of it. */
  background?: string[];
  /** The supplier's words that the sentence answers. No proof, but a good end for a string from a line that is. */
  promises?: string[];
  debriefNarrative: string;
}

export interface SolutionFalseAlarm {
  id: string;
  title: string;
  relatedClaimPartIds: string[];
  relatedPinIds: string[];
  explanation: string;
}

export interface SolutionWorkingControl {
  id: string;
  title: string;
  relatedPinIds: string[];
  explanation: string;
}

export interface SolutionClause {
  clauseId: string;
  /** The finding that a strong clause fixes. Missing on weak clauses. */
  findingId?: string;
  /** What still happens if this one is left out. Only on a clause that the advice cannot do without. */
  without?: string;
  explanation: string;
}

export interface AftermathEnding {
  subject: string;
  body: string[];
}

// Version 1 saves use these keys within a case's first verdict. Never renumber
// records to match their display order, or reuse a key for a different record.
export const REVIEW_CITATIONS = ['A', 'B', 'C'] as const;
export const REVIEW_DECISIONS = ['close', 'more'] as const;
export type ReviewDecision = (typeof REVIEW_DECISIONS)[number];
export type ReviewCitation = (typeof REVIEW_CITATIONS)[number];

export interface ReviewProgress {
  citation?: ReviewCitation;
  decision?: ReviewDecision;
  filed?: boolean;
}

/** A second letter sent after further play, depending on the player's review decision. */
export type FollowUpLetters = Record<ReviewDecision, AftermathEnding>;

/** A second question from the client, kept inside the encoded email. */
export interface RemediationReview {
  /** A conditional verdict with no recorded clauses cannot establish an agreement. */
  noTerms: AftermathEnding;
  /** A rejected supplier is only reviewed when the client’s own next step still needs checking. */
  requests: Record<'approve' | 'conditionsRaised' | 'conditionsMissed' | 'noTerms', string> & { reject?: string };
  claim: string;
  evidence: Record<ReviewCitation, { source: string; text: string; feedback: string }>;
  replies: Record<ReviewDecision, string>;
  /** The client’s own choices, when the question is not whether a supplier’s fix holds. */
  actions?: Record<ReviewDecision, string>;
  /** A second letter sent after further play, once this review is filed. */
  later?: FollowUpLetters;
  /** Copied from the case at build time so an email can quote the player's picks. */
  conditions?: StatementOption[];
}

/** A new question about the client's next step, independent of any original finding. */
export interface EvidenceQuestion extends Pick<RemediationReview, 'claim' | 'evidence' | 'replies' | 'later'> {
  request: string;
  actions: Record<ReviewDecision, string>;
  /** Added only to the conditional letter when building the drawer summary. */
  conditions?: StatementOption[];
}

/** Conditional letters must make sense even if the original terms were never recorded. */
export type ClientEnquiry = Record<VerdictChoice, AftermathEnding & { question?: EvidenceQuestion }>;

/** An email about this case that arrives while the player works on a later one. */
export interface CaseAftermath {
  /** The finding behind what went wrong. */
  findingId: string;
  approve: AftermathEnding;
  conditionsRaised: AftermathEnding;
  conditionsMissed: AftermathEnding;
  reject: AftermathEnding;
  review?: RemediationReview;
}

export interface DecidingLine {
  /** Any one of these is enough. */
  pinIds: string[];
  why: string;
}

export interface CaseSolution {
  findings: SolutionFinding[];
  falseAlarms: SolutionFalseAlarm[];
  workingControls: SolutionWorkingControl[];
  verdict: {
    recommended: VerdictChoice;
    /** Missing when only the recommended verdict can be defended. */
    arguableAlternative?: VerdictChoice;
    /** A third verdict that can be defended, from scoring version 8. Earlier reports keep the mark they had. */
    alsoArguable?: VerdictChoice;
    /** Lines that can carry a verdict without conditions, and why. For the cases that ask for one. */
    lines?: Partial<Record<VerdictChoice, DecidingLine[]>>;
    caseForRecommended: string;
    caseAgainstRecommended: string;
    expectedConditions: string[];
    modelRationale: string;
  };
  clauses?: SolutionClause[];
  aftermath?: CaseAftermath;
  enquiry?: ClientEnquiry;
}

/* ---------- Player Runtime & Persistence Types ---------- */

export interface BoardPin {
  pinId: string;
  sourceId: string;
  sourceCode: string;
  sourceTitle: string;
  contextLabel: string;
  text: string;
  x: number;
  y: number;
  groupId: string | null;
  note: string;
  pinnedAtSlot: number;
}

export interface BoardGroup {
  id: string;
  title: string;
  accent: Exclude<TileAccent, 'slate'>;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BoardConnection {
  id: string;
  fromPinId: string;
  toPinId: string;
  label: string;
}

export interface TranscriptEntry {
  id: string;
  personId: string;
  speakerPrompt: string;
  presentedPinId?: string;
  presentedPinExcerpt?: string;
  response: string;
  responsePinId?: string;
  responseContextLabel?: string;
  slotIndex: number;
}

/** Words in a pin with the player's pen under them */
export interface Underline {
  /** Which word it starts at, because the same words can stand in a pin twice */
  from: number;
  words: string;
}

/** What the player marked in the proof of a finding. It is never scored. */
export interface Underlining {
  /** By pin */
  underlined?: Record<string, Underline>;
  /** The word in the proof that the evidence drawer was asked for */
  askedWord?: string;
}

export interface FullFinding extends Underlining {
  id: string;
  brief?: undefined;
  /** What the player calls it, in pencil. Nobody else reads it. */
  name?: string;
  pinIds: string[];
  claimPartId: string;
  evidencePartId: string;
  impactPartId: string;
  likelihood: RiskLevel;
  impact: RiskLevel;
  csfFunction: NistCsfFunction;
  /** Missing on findings saved before confidence ratings existed. */
  confidence?: Confidence;
  /** The treatment plan is optional and not scored. */
  treatment?: keyof typeof TREATMENTS;
  owner?: keyof typeof RISK_OWNERS;
  due?: keyof typeof DUE_DATES;
  residual?: RiskLevel;
}

type InBrief = 'id' | 'brief' | 'name' | 'pinIds' | 'evidencePartId' | 'confidence' | keyof Underlining;

/** What goes in after the full pages of a full case: the sentence of proof, the pins and how sure the player is. */
export interface BriefFinding extends Underlining, Partial<Record<Exclude<keyof FullFinding, InBrief>, undefined>> {
  id: string;
  brief: true;
  name?: string;
  /** What it said while it had a full page, in case it gets one again. The committee never sees it. */
  kept?: Partial<Omit<FullFinding, InBrief>>;
  pinIds: string[];
  evidencePartId: string;
  confidence: Confidence;
}

export type PlayerFinding = FullFinding | BriefFinding;

/** The finding in the builder that is not in the report yet. It is stored with the case. `id` is set while changing one that is in the report. */
export type FindingDraft = Partial<Omit<FullFinding, 'brief'>> & {
  /** It asks only for what a finding in brief needs. What was filled in before stays, in case it gets a page again. */
  brief?: boolean;
  /** Its letter, until it goes into the report and gets a number */
  page?: string;
  /** The finding that goes in brief when this one is saved, because this one takes its full page */
  insteadOf?: string;
};

export interface TimelineLogEntry {
  id: string;
  slotIndex: number;
  timestampLabel: string;
  kicker: string;
  headline: string;
  detail?: string;
  accent?: TileAccent;
}

export interface CommitteeAnswer {
  findingId: string;
  /** The line that they showed. About a rating, no pin means that they gave way. */
  pinId?: string;
  /** Set when the question was about the word “certain”: the word that they left in the report. */
  word?: 'likely' | 'certain';
}

export interface PlayerSubmission {
  verdict: VerdictChoice;
  conditions: string;
  /** Missing on reports filed before clauses were scored, and on other verdicts. */
  clauseIds?: string[];
  rationale: string;
  /** The pinned line that a verdict without conditions stands on, in the cases that ask for one. */
  decidingPinId?: string;
  /** What was on the board when the report was filed. Missing before scoring version 14. */
  boardPinIds?: string[];
  submittedAtSlot: number;
  /** What the player said when the committee asked its one question. */
  answer?: CommitteeAnswer;
  /**
   * 2 forgives duplicates and lets confidence lower partial credit. 3 counts a pinned register row
   * as all of its cells. 4 caps the score of a wrong verdict and charges for each step
   * that a rating is off. 5 never lets confidence wipe out partial credit. 6 accepts a second NIST
   * function where a case lists one, and asks some sources for a pair of lines. 7 asks for every fact in
   * the sentence where a case lists them, and halves the confidence cut for a discovery that falls short.
   * 8 asks some cases for the line that a verdict stands on, and lets a rating stand that the proof carries.
   * 9 charges for leaving out a condition that the advice cannot do without, where a case has one.
   * 10 charges the same when a place was free for a proved problem that is high for both, and caps the score.
   * 11 lets a pin that was not in the finding carry its rating, when the committee asks.
   * 12 pays for the blank page where there was nothing to find, so that a clean supplier is marked out of as much
   * as a case with one problem.
   * 13 lets High stand for a test that hides from the client that it is failing at its main job.
   * 14 pays for the blank page only as far as the board shows that the controls work.
   * 15 takes more lines as proof in cases that turned away one which states the fact on its own.
   * 16 pays for “certain” in full only where a line states the fact, in the cases that ask for a line.
   * Each version keeps the rules before it. Missing on the earliest reports. Every report keeps the scoring it had.
   */
  scoringVersion?: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16;
}

export interface GameState {
  caseId: string;
  /** Identifies the papers, independently of the submission's scoring rules. */
  replayVersion?: number;
  hasCompletedIntro: boolean;
  slotsSpent: number;
  unlockedDocumentIds: string[];
  openedDocumentIds: string[];
  completedRequestIds: string[];
  unlockedPersonIds: string[];
  askedQuestionIds: string[];
  triggeredReactionKeys: string[];
  transcripts: Record<string, TranscriptEntry[]>;
  pins: BoardPin[];
  groups: BoardGroup[];
  connections: BoardConnection[];
  findings: PlayerFinding[];
  /** The page in hand. Missing while it is blank. */
  draftFinding?: FindingDraft;
  /** The other open pages of a full case. None of them is blank. */
  loosePages?: FindingDraft[];
  timelineLog: TimelineLogEntry[];
  /** Missing until the player picks one. */
  draftVerdict?: VerdictChoice;
  draftConditions: string;
  draftClauseIds?: string[];
  draftRationale: string;
  draftDecidingPinId?: string;
  submission: PlayerSubmission | null;
  /** The earlier case whose aftermath arrived during this one. */
  aftermathCaseId?: string;
  aftermathRead?: boolean;
  /** True when the email delivered during this case is the follow-up rather than the first letter. */
  aftermathLater?: boolean;
  /** Missing in cases without an event, and in cases started before events existed. */
  midweek?: 'pending' | 'unread' | 'read';
  /** What the player told whoever called at the office on Thursday. */
  caller?: CallerAnswer;
  /** People stop looking at papers when their tea is gone. Missing in cases started before that rule. */
  hasTea?: true;
  /** The file that the player's mug stands on: they do not believe it yet. Missing while the mug is at home. */
  mugOn?: string;
  /** Files where the mug stood before, oldest first. */
  mugRings?: string[];
  /** Files that the player opened after the cat had slept among them. They lie straight again. */
  tidied?: string[];
  /** How the lent object was put down: the metres on the dial, or which eye is in the box. Null is as it came. */
  objectLeft?: number | null;
  /** Where cards hung on the board before, oldest first. */
  pinHoles?: { x: number; y: number }[];
  /** Verdicts that stood in the report for a while, and then gave way to another. */
  rubbedOut?: VerdictChoice[];
  /** Strips for the sentence that the player ruled out and turned face down. */
  faceDown?: string[];
  /** The files in the order that the player laid them in. Missing until the player moves one. */
  deskOrder?: string[];
}
