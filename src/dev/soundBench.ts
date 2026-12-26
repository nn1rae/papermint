import { soundEngine as newEngine, type SouvenirSound } from '../engine/audio';
import { materials } from '../engine/audio/materials';
import { soundEngine as oldEngine } from './oldAudio';

type PublicOf<T> = { [K in keyof T]: T[K] };
type NewEngine = PublicOf<typeof newEngine>;
type OldEngine = PublicOf<typeof oldEngine>;
type EngineBus = Pick<NewEngine, 'at' | 'createBus' | 'startRoomOn' | 'setUrgency'>;
type CommonEngine = NewEngine & OldEngine;
type EngineSource = 'new' | 'old';
type VersionKey = 'A' | 'B';
type Verdict = 'keep' | 'change' | 'wrong';
type TierId = 1 | 2 | 3 | 4;

interface CueDef {
  id: string;
  label: string;
  tier: TierId;
  description: string;
  renderSeconds: number;
  repeatGapSeconds?: number;
  step4?: boolean;
  playNew: (engine: NewEngine) => void;
  playOld?: (engine: OldEngine) => void;
  versions?: {
    A: (engine: NewEngine) => void;
    B: (engine: NewEngine) => void;
  };
}

interface SceneEvent {
  atMs: number;
  label: string;
  playNew?: (engine: NewEngine, version: VersionKey) => void;
  playOld?: (engine: OldEngine) => void;
}

interface SceneDef {
  id: string;
  label: string;
  durationSeconds: number;
  description: string;
  events: SceneEvent[];
}

export interface CueMetrics {
  peakDbfs: number;
  loudnessDb: number;
  firstPeakMs: number;
  decayMs: number;
  centroidHz: number;
  below200Pct: number;
  durationMs: number;
  silentRenders: number;
  totalRenders: number;
  failed: boolean;
  error?: string;
}

interface RenderedResult {
  metrics: CueMetrics;
  buffer: AudioBuffer | null;
}

interface FeedbackEntry {
  verdict?: Verdict;
  version?: VersionKey;
  note?: string;
}

const SAMPLE_RATE = 48000;
const RENDERS_PER_CUE = 5;
const SILENCE_THRESHOLD = 1e-6;
const FEEDBACK_STORAGE_KEY = 'sound-bench:feedback:v1';

const TIERS: ReadonlyArray<{ id: TierId; title: string; target: string }> = [
  { id: 1, title: 'Tier 1 — Signature', target: 'Target: 0 dB (loudest reference)' },
  { id: 2, title: 'Tier 2 — Decision', target: 'Target: ~ −6 dB' },
  { id: 3, title: 'Tier 3 — Touch', target: 'Target: ~ −12 dB' },
  { id: 4, title: 'Tier 4 — Whisper & Room', target: 'Target: ~ −20 dB (Room ~ −40 dB)' },
];

function simpleCue(
  id: string,
  label: string,
  tier: TierId,
  description: string,
  renderSeconds: number,
  play: (engine: CommonEngine) => void,
  repeatGapSeconds?: number
): CueDef {
  return {
    id,
    label,
    tier,
    description,
    renderSeconds,
    repeatGapSeconds,
    playNew: (e) => play(e as CommonEngine),
    playOld: (e) => play(e as CommonEngine),
  };
}

const SOUVENIR_DESCRIPTIONS: Record<SouvenirSound, string> = {
  bell: 'Small solid brass call-bell tap (damped metallic partials)',
  coin: 'Milled brass coin double clink',
  drip: 'Brief dry porcelain water-drop tap',
  metal: 'Small stamped tin/brass click',
  soft: 'Dry felt desk-cushion tap',
  spark: 'Crisp dry flint wheel flick + fine grit',
  squeak: 'Tight dry brass hinge micro-creak',
  tick: 'Tiny pocket-watch escapement tick',
  whoosh: 'Brief dry paper-fan air brush',
  wood: 'Dry walnut block knock',
};

const SOUVENIR_DURATIONS: Record<SouvenirSound, number> = {
  bell: 0.9,
  coin: 0.55,
  drip: 0.45,
  metal: 0.55,
  soft: 0.45,
  spark: 0.5,
  squeak: 0.45,
  tick: 0.45,
  whoosh: 0.55,
  wood: 0.45,
};

const CUES: CueDef[] = [
  // Tier 1 — Signature
  {
    id: 'claim-voided',
    label: 'playClaimVoided',
    tier: 1,
    step4: true,
    description:
      'Committee voids a claim (picked B) — deep stamp (0 ms), beaten-gold ring smothered L→R by wet felt dauber (251–1151 ms), blotter stop, 400 ms held silence',
    renderSeconds: 1.9,
    repeatGapSeconds: 1.8,
    playNew: (e) => e.playClaimVoided(),
    playOld: (e) => e.playSealReport(),
  },
  {
    id: 'verdict-stamp',
    label: 'playVerdictStamp',
    tier: 1,
    step4: true,
    description:
      'Verdict stamp lands (picked B) — 350 g wood & freshly inked rubber die pressed in a wet double-rock onto closed folder on oak desk (heaviest hit)',
    renderSeconds: 0.75,
    repeatGapSeconds: 0.45,
    playNew: (e) => e.playVerdictStamp(),
    playOld: (e) => e.playSealReport(),
  },
  {
    id: 'score-stamp',
    label: 'playScoreStamp',
    tier: 1,
    description:
      'Final grade stamp on debrief cover — 260 g inked wood stamp, ~2 dB lighter and tighter than playVerdictStamp',
    renderSeconds: 0.75,
    repeatGapSeconds: 0.42,
    playNew: (e) => e.playScoreStamp(),
    playOld: (e) => e.playSealReport(),
  },
  simpleCue(
    'folder-open',
    'playFolderOpen',
    1,
    'Case folder opens — perforated stamp-edge peel, stiff card cover turn, and three aligned file slides',
    1.15,
    (e) => e.playFolderOpen(),
    0.78
  ),

  // Tier 2 — Decision
  {
    id: 'pin-line',
    label: 'playPinLine',
    tier: 2,
    step4: true,
    description:
      'Pin a line — steel tip through cotton paper into dark rubber cutting mat (fixed pitch, no combo climb)',
    renderSeconds: 0.6,
    repeatGapSeconds: 0.32,
    playNew: (e) => e.playPin(true),
    playOld: (e) => e.playPin(true),
  },
  {
    id: 'proof-strip-land',
    label: 'playProofStripLand',
    tier: 2,
    step4: true,
    description:
      "Player's strip fills a gap — plain violet-ink paper pressed into gap, felt thump, cavity closes (mono proof)",
    renderSeconds: 0.65,
    repeatGapSeconds: 0.34,
    playNew: (e) => e.playProofStripLand(),
    playOld: (e) => e.playCardDrop(),
  },
  {
    id: 'claim-strip-land',
    label: 'playClaimStripLand',
    tier: 2,
    step4: true,
    description:
      "Supplier's strip goes in the gap (picked A) — thin glazed gold-foil slip gliding in, wide stereo, hollow, zero thump",
    renderSeconds: 1.75,
    repeatGapSeconds: 0.85,
    playNew: (e) => e.playClaimStripLand(),
    playOld: (e) => e.playCardDrop(),
  },
  simpleCue(
    'pin-remove',
    'playPin(false)',
    2,
    'Unpin a line — steel pin pulled cleanly off cotton paper and mat, dry lift, zero thump',
    0.55,
    (e) => e.playPin(false),
    0.32
  ),
  simpleCue(
    'finding-saved',
    'playFindingSaved',
    2,
    'Finding saved — cotton sheet slid into booklet, heavy steel bulldog clip clamps shut',
    0.85,
    (e) => e.playFindingSaved(),
    0.52
  ),
  simpleCue(
    'finding-rejected',
    'playFindingRejected',
    2,
    'Finding rejected (False alarm) — dull, short dry stamp and card drop, never mocking',
    0.75,
    (e) => e.playFindingRejected(),
    0.45
  ),
  simpleCue(
    'finding-repeated',
    'playFindingRepeated',
    2,
    'Finding repeated (Said already) — flat cotton sheet dropped dryly onto pile',
    0.65,
    (e) => e.playFindingRepeated(),
    0.4
  ),
  {
    id: 'committee-stamp',
    label: 'playCommitteeStamp',
    tier: 2,
    description: 'Committee "Not quite" — dry navy rubber stamp on cotton paper, lighter than Tier 1',
    renderSeconds: 0.65,
    repeatGapSeconds: 0.36,
    playNew: (e) => e.playCommitteeStamp(),
    playOld: (e) => e.playSealReport(),
  },
  simpleCue(
    'slot-advance',
    'playSlotAdvance',
    2,
    'Time slot spent — brass mechanical desk-clock escapement step in wood case (no chime)',
    0.6,
    (e) => e.playSlotAdvance(),
    0.36
  ),
  {
    id: 'meeting-booked',
    label: 'playMeetingBooked',
    tier: 2,
    description: 'Meeting booked — brass office door latch, wooden chair drawn in, two pen strokes',
    renderSeconds: 0.9,
    repeatGapSeconds: 0.58,
    playNew: (e) => e.playMeetingBooked(),
    playOld: (e) => e.playSlotAdvance(),
  },
  {
    id: 'day-tear',
    label: 'playDayTear',
    tier: 2,
    description: 'Day ends — perforated buff calendar stub torn off planner along its notches',
    renderSeconds: 0.75,
    repeatGapSeconds: 0.48,
    playNew: (e) => e.playDayTear(),
    playOld: (e) => e.playSheetOpen('card'),
  },
  {
    id: 'file-arrives',
    label: 'playFileArrives',
    tier: 2,
    description: 'Requested file arrives — document sheaf sliding over walnut in-tray rim and stopping',
    renderSeconds: 0.65,
    repeatGapSeconds: 0.38,
    playNew: (e) => e.playFileArrives(),
    playOld: (e) => e.playCardDrop(),
  },
  simpleCue(
    'envelope-open',
    'playEnvelopeOpen',
    2,
    'Email opened — grain-based serrated envelope tear + folded letter sliding out',
    0.9,
    (e) => e.playEnvelopeOpen(0),
    0.58
  ),
  simpleCue(
    'new-statement',
    'playNewStatement',
    2,
    'Interview new statement — room ducks and holds breath (hollow cavity hush), then pen strokes',
    1.85,
    (e) => e.playNewStatement(),
    1.35
  ),
  simpleCue(
    'filing-paper',
    'playFilingPaper',
    2,
    'Report sheet lands in folder — cotton page settling cleanly onto manila folder',
    0.55,
    (e) => e.playFilingPaper(),
    0.3
  ),
  {
    id: 'folder-shut',
    label: 'playFolderShut',
    tier: 2,
    description: 'Case folder shuts — heavy manila cover slapping flat before the breath of silence',
    renderSeconds: 0.65,
    repeatGapSeconds: 0.38,
    playNew: (e) => e.playFolderShut(),
    playOld: (e) => e.playFilingPaper(),
  },
  simpleCue(
    'score-tick',
    'playScoreEscalationTick',
    2,
    'Score counter wheel click — mechanical numbering machine, dry clicks all of one height',
    0.45,
    (e) => e.playScoreEscalationTick(0),
    0.18
  ),
  simpleCue(
    'stamp-pickup',
    'playStampPickup',
    2,
    'Verdict stamp lifted off pad — walnut handle grip + wet violet felt suction release',
    0.65,
    (e) => e.playStampPickup(),
    0.38
  ),
  {
    id: 'sound-ready',
    label: 'playSoundReady',
    tier: 2,
    description: 'Sound switched on — one dry wood-and-paper desk check (replaces arpeggio)',
    renderSeconds: 0.6,
    repeatGapSeconds: 0.36,
    playNew: (e) => e.playSoundReady(),
    playOld: (e) => e.playSoundEnabledChime(),
  },
  {
    id: 'intake-rule',
    label: 'playIntakeRule',
    tier: 2,
    description: 'Intake tray new rule — light memo slip landing on rules list (soft, varied)',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.28,
    playNew: (e) => e.playIntakeRule(),
    playOld: (e) => e.playSheetOpen('sheet'),
  },
  {
    id: 'intake-punch',
    label: 'playIntakePunch',
    tier: 2,
    description: 'Intake tray mistake — metal hand ticket-punch biting card stock (dry, varied)',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.28,
    playNew: (e) => e.playIntakePunch(),
    playOld: (e) => e.playSealReport(),
  },
  {
    id: 'intake-stamp',
    label: 'playIntakeStamp',
    tier: 2,
    description: 'Intake tray right answer — fast light rubber hand-stamp (softest & most varied stamp)',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.26,
    playNew: (e) => e.playIntakeStamp(),
    playOld: (e) => e.playSealReport(),
  },
  simpleCue(
    'startup-reveal',
    'playStartupReveal',
    2,
    'Startup reveal — gold-foil banknote shimmer sweeping L→R in stereo (no sine drops)',
    1.15,
    (e) => e.playStartupReveal(),
    0.8
  ),
  simpleCue(
    'startup-wipe',
    'playStartupWipe',
    2,
    'Startup wipe — dry ink-and-paper brush sweeping R→L to clear shine',
    0.85,
    (e) => e.playStartupWipe(),
    0.6
  ),
  simpleCue(
    'startup-land',
    'playStartupLand',
    2,
    'Startup logo land — dry cotton card tap + quiet ink weight (no glassy chord)',
    0.75,
    (e) => e.playStartupLand(),
    0.45
  ),

  // Tier 3 — Touch
  {
    id: 'hologram-tip',
    label: 'playHologramTip',
    tier: 3,
    step4: true,
    description:
      'Press a hologram — iridescent Mylar sticker tipped to the light; wide stereo glass shimmer that stops too soon (mute in old game)',
    renderSeconds: 1.1,
    repeatGapSeconds: 0.68,
    playNew: (e) => e.playHologramTip(),
  },
  {
    id: 'sheet-open-sheet',
    label: "playFileOpen('sheet')",
    tier: 3,
    step4: true,
    description: 'Open bond sheet (90 gsm cotton) — dry corner flick, nimble fibre grain turn',
    renderSeconds: 0.75,
    repeatGapSeconds: 0.45,
    playNew: (e) => e.playSheetOpen('sheet'),
    playOld: (e) => e.playSheetOpen('sheet'),
  },
  {
    id: 'sheet-open-card',
    label: "playFileOpen('card')",
    tier: 3,
    step4: true,
    description: 'Open stiff card (280 gsm certificate) — taut snap, stiff card flex, dry settle',
    renderSeconds: 0.75,
    repeatGapSeconds: 0.45,
    playNew: (e) => e.playSheetOpen('card'),
    playOld: (e) => e.playSheetOpen('card'),
  },
  {
    id: 'sheet-open-thin',
    label: "playFileOpen('thin')",
    tier: 3,
    step4: true,
    description: 'Open thin printout/email (50 gsm) — bright feathery high-density fibre rustle',
    renderSeconds: 0.8,
    repeatGapSeconds: 0.48,
    playNew: (e) => e.playSheetOpen('thin'),
    playOld: (e) => e.playSheetOpen('thin'),
  },
  {
    id: 'sheet-open-stack',
    label: "playFileOpen('stack')",
    tier: 3,
    step4: true,
    description: 'Open thick stack (12-sheet sheaf) — staggered double-leaf catch, fuller paper fan',
    renderSeconds: 0.85,
    repeatGapSeconds: 0.5,
    playNew: (e) => e.playSheetOpen('stack'),
    playOld: (e) => e.playSheetOpen('stack'),
  },
  {
    id: 'sheet-close',
    label: 'playFileClose',
    tier: 3,
    step4: true,
    description: 'Close a file — shorter and lower than opening; sheet lands flat on cutting mat',
    renderSeconds: 0.6,
    repeatGapSeconds: 0.3,
    playNew: (e) => e.playSheetClose(),
    playOld: (e) => e.playSheetClose(),
  },
  simpleCue(
    'section-desk',
    "playSection('desk')",
    3,
    'Desk tab — dry walnut wood tap',
    0.5,
    (e) => e.playSection('desk'),
    0.28
  ),
  simpleCue(
    'section-board',
    "playSection('board')",
    3,
    'Board tab — dead dense rubber cutting-mat tap',
    0.5,
    (e) => e.playSection('board'),
    0.28
  ),
  simpleCue(
    'section-interviews',
    "playSection('interviews')",
    3,
    'Interviews tab — brass office door latch double-click',
    0.55,
    (e) => e.playSection('interviews'),
    0.34
  ),
  simpleCue(
    'section-findings',
    "playSection('findings')",
    3,
    'Findings tab — stiff report folder page turn',
    0.6,
    (e) => e.playSection('findings'),
    0.38
  ),
  simpleCue(
    'card-pickup',
    'playCardPickup',
    3,
    'Pick up board card — almost nothing on the way up (tiny dry corner lift)',
    0.45,
    (e) => e.playCardPickup(),
    0.24
  ),
  simpleCue(
    'card-drop',
    'playCardDrop',
    3,
    'Drop board card — soft paper weight stopping dead on rubber cutting mat',
    0.5,
    (e) => e.playCardDrop(),
    0.28
  ),
  {
    id: 'cards-tidy',
    label: 'playCardsTidy',
    tier: 3,
    description: 'Tidy board cards — quick dry cascade of 3 cards settling into rows',
    renderSeconds: 0.55,
    repeatGapSeconds: 0.34,
    playNew: (e) => e.playCardsTidy(),
    playOld: (e) => e.playCardDrop(),
  },
  simpleCue(
    'card-select-on',
    'playCardSelect(true)',
    3,
    'Select board card — crisp dry paper tap on cutting mat',
    0.45,
    (e) => e.playCardSelect(true),
    0.26
  ),
  simpleCue(
    'card-select-off',
    'playCardSelect(false)',
    3,
    'Deselect board card — softer lower dry paper tap on mat',
    0.45,
    (e) => e.playCardSelect(false),
    0.26
  ),
  simpleCue(
    'card-slide-open',
    'playCardSlide(true)',
    3,
    'Small dialog slides in — dry cotton index card gliding onto mat',
    0.5,
    (e) => e.playCardSlide(true),
    0.32
  ),
  simpleCue(
    'card-slide-close',
    'playCardSlide(false)',
    3,
    'Small dialog slides out — dry cotton index card gliding off mat',
    0.5,
    (e) => e.playCardSlide(false),
    0.32
  ),
  simpleCue(
    'connect',
    'playConnect',
    3,
    'Link two board cards — cotton twine pulled taut (0–190 ms) + tight pin stop (190 ms)',
    0.7,
    (e) => e.playConnect(),
    0.44
  ),
  {
    id: 'disconnect',
    label: 'playDisconnect',
    tier: 3,
    description: 'Unlink / cut twine — quick soft dry thread release, no taut stop',
    renderSeconds: 0.48,
    repeatGapSeconds: 0.28,
    playNew: (e) => e.playDisconnect(),
    playOld: (e) => e.playConnect(),
  },
  {
    id: 'control-tap',
    label: 'playControlTap',
    tier: 3,
    description: 'Plain button press — dry card-and-wood desk tap (replaces old glass sine)',
    renderSeconds: 0.45,
    repeatGapSeconds: 0.24,
    playNew: (e) => e.playControlTap(),
    playOld: (e) => e.playGlassTap(),
  },
  {
    id: 'volume-check',
    label: 'playVolumeCheck',
    tier: 3,
    description: 'Volume slider drag — dry wood desk tick for judging level',
    renderSeconds: 0.45,
    repeatGapSeconds: 0.24,
    playNew: (e) => e.playVolumeCheck(),
    playOld: (e) => e.playGlassTap(),
  },
  {
    id: 'page-turn',
    label: 'playPageTurn',
    tier: 3,
    description: 'Report booklet page tab — crisp single page edge turn (no hover debounce)',
    renderSeconds: 0.48,
    repeatGapSeconds: 0.26,
    playNew: (e) => e.playPageTurn(),
    playOld: (e) => e.playHoverPaper(),
  },
  {
    id: 'intake-click',
    label: 'playIntakeClick',
    tier: 3,
    description: 'Intake tray right-answer counter — tiny dry mechanical tick, flat height, soft & varied',
    renderSeconds: 0.45,
    repeatGapSeconds: 0.22,
    playNew: (e) => e.playIntakeClick(),
    playOld: (e) => e.playScoreEscalationTick(3),
  },
  {
    id: 'secret-found',
    label: 'playSecretFound',
    tier: 3,
    description: 'Hidden office secret / souvenir friends — small dry brass clip & card snap (no arpeggio)',
    renderSeconds: 0.55,
    repeatGapSeconds: 0.34,
    playNew: (e) => e.playSecretFound(),
    playOld: (e) => e.playSoundEnabledChime(),
  },
  {
    id: 'gap-open',
    label: 'playGapOpen',
    tier: 3,
    description: 'Open a finding gap (Step 6 trigger) — hollow cavity breath (285 & 425 Hz, ~120 ms)',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.3,
    playNew: (e) => e.playGapOpen(),
  },
  {
    id: 'table-paper-land',
    label: 'playTablePaperLand',
    tier: 3,
    description: 'Paper lands on interview table (Step 6 trigger) — cotton strip slides on oak and stops',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.3,
    playNew: (e) => e.playTablePaperLand(),
  },
  {
    id: 'email-arrive',
    label: 'playEmailArrive',
    tier: 3,
    description: 'Email notice drops onto desk corner (Step 6 trigger) — light folded slip settle',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.3,
    playNew: (e) => e.playEmailArrive(),
  },
  {
    id: 'compare-open',
    label: 'playCompareSlide(true)',
    tier: 3,
    description: 'Side-by-side compare opened (Step 6 trigger) — second sheet slid out L→R',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.3,
    playNew: (e) => e.playCompareSlide(true),
  },
  {
    id: 'compare-close',
    label: 'playCompareSlide(false)',
    tier: 3,
    description: 'Side-by-side compare closed (Step 6 trigger) — second sheet tucked back R→L',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.3,
    playNew: (e) => e.playCompareSlide(false),
  },
  {
    id: 'visitor-select',
    label: 'playVisitorSelect',
    tier: 3,
    description: 'Select visitor pass in Interviews (Step 6 trigger) — stiff laminated card tap',
    renderSeconds: 0.45,
    repeatGapSeconds: 0.26,
    playNew: (e) => e.playVisitorSelect(),
  },
  simpleCue(
    'pencil-1',
    'playPencil(1)',
    3,
    'Pencil light mark (1 graphite stroke — equalized loudness)',
    0.48,
    (e) => e.playPencil(1),
    0.26
  ),
  simpleCue(
    'pencil-2',
    'playPencil(2)',
    3,
    'Pencil medium mark (2 graphite strokes — equalized loudness)',
    0.52,
    (e) => e.playPencil(2),
    0.28
  ),
  simpleCue(
    'pencil-3',
    'playPencil(3)',
    3,
    'Pencil firm mark (3 graphite strokes — not louder than eye expects)',
    0.65,
    (e) => e.playPencil(3),
    0.4
  ),
  simpleCue(
    'note-taking',
    'playNoteTaking',
    3,
    'Interview reply noted — 4 uneven dry nib grain strokes + full stop',
    1.0,
    (e) => e.playNoteTaking(),
    0.72
  ),
  simpleCue(
    'tea-clink',
    'playTeaClink',
    3,
    'Stoneware tea mug — dry ceramic tap, quiet sip, mug set dryly on oak desk',
    1.15,
    (e) => e.playTeaClink(),
    0.85
  ),
  {
    id: 'logo-foil',
    label: 'playLogoFoil',
    tier: 3,
    description: 'Logo sprig clicked — embossed gold foil brushed on dark cotton paper (no dew chime)',
    renderSeconds: 0.65,
    repeatGapSeconds: 0.4,
    playNew: (e) => e.playLogoFoil(),
    playOld: (e) => e.playLeafRustle(),
  },
  simpleCue(
    'startup-rise',
    'playStartupRise',
    3,
    'Startup sprig rises — thin engraved foil lifting softly off cotton stock',
    0.75,
    (e) => e.playStartupRise(),
    0.5
  ),
  simpleCue(
    'startup-flight',
    'playStartupFlight',
    3,
    'Startup sprig flight — brief dry paper-air glide moving left to masthead',
    0.75,
    (e) => e.playStartupFlight(),
    0.5
  ),
  simpleCue(
    'purr',
    'playPurr',
    3,
    'Office cat secret — 4 slow dry low-frequency purr breaths (1 precomputed buffer)',
    2.4,
    (e) => e.playPurr(),
    2.1
  ),
  simpleCue(
    'radiator',
    'playRadiator',
    3,
    'Old cast-iron radiator secret — 2 iron pipe clanks, then a 3rd after a pause',
    1.45,
    (e) => e.playRadiator(),
    1.15
  ),
  {
    id: 'souvenir-pickup',
    label: 'playSouvenirPickup',
    tier: 3,
    description: 'Pick up cast souvenir — tiny dry fingertip grip off oak shelf',
    renderSeconds: 0.45,
    repeatGapSeconds: 0.24,
    playNew: (e) => e.playSouvenirPickup(),
    playOld: (e) => e.playCardPickup(),
  },
  simpleCue(
    'knock-light',
    'playKnock(0.25)',
    3,
    'Souvenir gentle shelf knock (force 0.25)',
    0.48,
    (e) => e.playKnock(0.25),
    0.26
  ),
  simpleCue(
    'knock-hard',
    'playKnock(0.85)',
    3,
    'Souvenir firm shelf knock (force 0.85)',
    0.48,
    (e) => e.playKnock(0.85),
    0.26
  ),
  ...(Object.keys(SOUVENIR_DESCRIPTIONS) as SouvenirSound[]).map((sound) =>
    simpleCue(
      `souvenir-${sound}`,
      `playSouvenir('${sound}')`,
      3,
      `Souvenir (${sound}) — ${SOUVENIR_DESCRIPTIONS[sound]}`,
      SOUVENIR_DURATIONS[sound],
      (e) => e.playSouvenir(sound),
      Math.min(0.65, Math.max(0.28, SOUVENIR_DURATIONS[sound] - 0.15))
    )
  ),

  // Tier 4 — Whisper & Room
  simpleCue(
    'hover-paper',
    'playHoverPaper',
    4,
    'Hover file on desk — grain-only paper edge whisper (5 variants, softest & most varied)',
    0.45,
    (e) => e.playHoverPaper(),
    0.22
  ),
  simpleCue(
    'scribble',
    'playScribble',
    4,
    'Typing in notes — grain-only graphite whisper (5 variants, softest & most varied)',
    0.45,
    (e) => e.playScribble(),
    0.22
  ),
  {
    id: 'strip-takeoff',
    label: 'playStripTakeoff',
    tier: 4,
    description: 'Strip / paper takeoff on press (Step 6 trigger) — whisper paper lift, same for every strip',
    renderSeconds: 0.45,
    repeatGapSeconds: 0.22,
    playNew: (e) => e.playStripTakeoff(),
  },
  {
    id: 'intake-slide-away',
    label: 'playIntakeSlideAway',
    tier: 4,
    description: 'Intake certificate slides off pile (Step 6 trigger) — whisper paper glide, 5 variants',
    renderSeconds: 0.5,
    repeatGapSeconds: 0.26,
    playNew: (e) => e.playIntakeSlideAway(),
  },
  simpleCue(
    'room-calm',
    'room (calm, urgency 0)',
    4,
    'Office room air (noon LP 170 Hz) + dry mechanical 1 Hz clock ticks (2.5 s render)',
    2.5,
    (e) => e.playRoomSample(2.5, 0),
    2.6
  ),
  simpleCue(
    'room-urgent',
    'room (urgent, urgency 1)',
    4,
    'Office room air (noon LP 170 Hz) + deadline 1 Hz mechanical clock ticks (2.5 s render)',
    2.5,
    (e) => e.playRoomSample(2.5, 1),
    2.6
  ),
];

const SCENES: SceneDef[] = [
  {
    id: 'scene-read-pin-close',
    label: 'Open file, pin ×2, close',
    durationSeconds: 2.4,
    description: 'Open bond sheet (0 ms) → pin line 1 (650 ms) → pin line 2 (1250 ms) → close file (1950 ms)',
    events: [
      { atMs: 0, label: 'Open sheet', playNew: (e) => e.playSheetOpen('sheet'), playOld: (e) => e.playSheetOpen('sheet') },
      { atMs: 650, label: 'Pin 1', playNew: (e) => e.playPin(true), playOld: (e) => e.playPin(true) },
      { atMs: 1250, label: 'Pin 2', playNew: (e) => e.playPin(true), playOld: (e) => e.playPin(true) },
      { atMs: 1950, label: 'Close', playNew: (e) => e.playSheetClose(), playOld: (e) => e.playSheetClose() },
    ],
  },
  {
    id: 'scene-fill-gaps-save',
    label: 'Fill 3 gaps & save',
    durationSeconds: 3.3,
    description: 'Supplier claim strip (0 ms) → player proof strips (900, 1520 ms) → risk pencil (2150 ms) → finding saved (2650 ms)',
    events: [
      { atMs: 0, label: 'Claim strip', playNew: (e) => e.playClaimStripLand(), playOld: (e) => e.playCardDrop() },
      { atMs: 900, label: 'Proof 1', playNew: (e) => e.playProofStripLand(), playOld: (e) => e.playCardDrop() },
      { atMs: 1520, label: 'Proof 2', playNew: (e) => e.playProofStripLand(), playOld: (e) => e.playCardDrop() },
      { atMs: 2150, label: 'Risk mark', playNew: (e) => e.playPencil(2), playOld: (e) => e.playPencil(2) },
      { atMs: 2650, label: 'Save finding', playNew: (e) => e.playFindingSaved(), playOld: (e) => e.playFindingSaved() },
    ],
  },
  {
    id: 'scene-void-claim',
    label: 'Committee voids a claim',
    durationSeconds: 2.1,
    description: 'Real animation times: stamp contact 169 ms, void wipe 420–1320 ms, held silence to 1720 ms',
    events: [
      { atMs: 169, label: 'Stamp lands', playNew: (e) => e.playClaimVoided(), playOld: (e) => e.playSealReport() },
      { atMs: 420, label: 'Wipe starts' },
      { atMs: 803, label: 'Wipe 50%' },
      { atMs: 1320, label: 'Wipe ends' },
      { atMs: 1720, label: 'Room back' },
    ],
  },
  {
    id: 'scene-file-report',
    label: 'File the report',
    durationSeconds: 2.5,
    description: '3 sheets settle (530, 670, 810 ms) → folder shuts (1290 ms) → silence → verdict stamp (1840 ms)',
    events: [
      { atMs: 530, label: 'Sheet 1', playNew: (e) => e.playFilingPaper(), playOld: (e) => e.playFilingPaper() },
      { atMs: 670, label: 'Sheet 2', playNew: (e) => e.playFilingPaper(), playOld: (e) => e.playFilingPaper() },
      { atMs: 810, label: 'Sheet 3', playNew: (e) => e.playFilingPaper(), playOld: (e) => e.playFilingPaper() },
      { atMs: 1290, label: 'Folder shut', playNew: (e) => e.playFolderShut(), playOld: (e) => e.playFilingPaper() },
      { atMs: 1840, label: 'Verdict stamp', playNew: (e) => e.playVerdictStamp(), playOld: (e) => e.playSealReport() },
    ],
  },
  {
    id: 'scene-interview',
    label: 'Interview: new statement',
    durationSeconds: 2.7,
    description: 'Paper lands on table (198 ms) → room hush + new statement (700 ms) → tea sip (1550 ms)',
    events: [
      { atMs: 198, label: 'Paper lands', playNew: (e) => e.playTablePaperLand(), playOld: (e) => e.playCardDrop() },
      { atMs: 700, label: 'New statement', playNew: (e) => e.playNewStatement(), playOld: (e) => e.playNewStatement() },
      { atMs: 1550, label: 'Tea sip', playNew: (e) => e.playTeaClink(), playOld: (e) => e.playTeaClink() },
    ],
  },
  {
    id: 'scene-startup',
    label: 'Startup sequence',
    durationSeconds: 3.1,
    description: 'Rise (0 ms) → Reveal (667 ms) → Wipe (1417 ms) → Flight (1733 ms) → Land (2217 ms)',
    events: [
      { atMs: 0, label: 'Rise', playNew: (e) => e.playStartupRise(), playOld: (e) => e.playStartupRise() },
      { atMs: 667, label: 'Reveal', playNew: (e) => e.playStartupReveal(), playOld: (e) => e.playStartupReveal() },
      { atMs: 1417, label: 'Wipe', playNew: (e) => e.playStartupWipe(), playOld: (e) => e.playStartupWipe() },
      { atMs: 1733, label: 'Flight', playNew: (e) => e.playStartupFlight(), playOld: (e) => e.playStartupFlight() },
      { atMs: 2217, label: 'Land', playNew: (e) => e.playStartupLand(), playOld: (e) => e.playStartupLand() },
    ],
  },
];

// --- DSP & Measurement (OfflineAudioContext + ITU-R BS.1770-4 K-weighting + Radix-2 FFT) ---

/** ITU-R BS.1770-4 K-weighting filter at 48 kHz (Stage 1 pre-filter + Stage 2 RLB high-pass). */
function applyKWeighting48k(input: Float32Array): Float32Array {
  const n = input.length;
  const stage1 = new Float32Array(n);
  // Stage 1: high-shelf pre-filter (+4 dB around 1682 Hz)
  const b0_1 = 1.53512485958697;
  const b1_1 = -2.69169618940638;
  const b2_1 = 1.19839281085285;
  const a1_1 = -1.69065929318241;
  const a2_1 = 0.73248077421585;

  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < n; i++) {
    const x0 = input[i];
    const y0 = b0_1 * x0 + b1_1 * x1 + b2_1 * x2 - a1_1 * y1 - a2_1 * y2;
    stage1[i] = y0;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
  }

  // Stage 2: RLB high-pass filter (~38 Hz)
  const out = new Float32Array(n);
  const a1_2 = -1.99004745483398;
  const a2_2 = 0.99007225036621;
  x1 = 0;
  x2 = 0;
  y1 = 0;
  y2 = 0;
  for (let i = 0; i < n; i++) {
    const x0 = stage1[i];
    const y0 = x0 - 2 * x1 + x2 - a1_2 * y1 - a2_2 * y2;
    out[i] = y0;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
  }
  return out;
}

/** In-place radix-2 Cooley-Tukey FFT. Length must be a power of 2. */
function fftRadix2(re: Float32Array, im: Float32Array): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1;
    const ang = (-2 * Math.PI) / len;
    const wRe = Math.cos(ang);
    const wIm = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let curRe = 1;
      let curIm = 0;
      for (let j = 0; j < half; j++) {
        const uRe = re[i + j];
        const uIm = im[i + j];
        const vRe = re[i + j + half] * curRe - im[i + j + half] * curIm;
        const vIm = re[i + j + half] * curIm + im[i + j + half] * curRe;
        re[i + j] = uRe + vRe;
        im[i + j] = uIm + vIm;
        re[i + j + half] = uRe - vRe;
        im[i + j + half] = uIm - vIm;
        const nextRe = curRe * wRe - curIm * wIm;
        curIm = curRe * wIm + curIm * wRe;
        curRe = nextRe;
      }
    }
  }
}

const HANN_CACHE = new Map<number, Float32Array>();
function getHannWindow(size: number): Float32Array {
  let win = HANN_CACHE.get(size);
  if (!win) {
    win = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      win[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (size - 1)));
    }
    HANN_CACHE.set(size, win);
  }
  return win;
}

function measureBuffer(buffer: AudioBuffer): Omit<CueMetrics, 'silentRenders' | 'totalRenders' | 'failed' | 'error'> & {
  peakLinear: number;
} {
  const sr = buffer.sampleRate;
  const n = buffer.length;
  const left = buffer.getChannelData(0);
  const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left;

  // 1. Sample peak & mono mix
  let peakLinear = 0;
  const mono = new Float32Array(n);
  const absEnv = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const l = left[i];
    const r = right[i];
    const a = Math.max(Math.abs(l), Math.abs(r));
    absEnv[i] = a;
    if (a > peakLinear) peakLinear = a;
    mono[i] = 0.5 * (l + r);
  }

  const peakDbfs = peakLinear > 0 ? 20 * Math.log10(peakLinear) : -Infinity;

  // 2. Highest K-weighted loudness in any 100 ms window
  const kL = applyKWeighting48k(left);
  const kR = buffer.numberOfChannels > 1 ? applyKWeighting48k(right) : kL;
  const win100 = Math.max(1, Math.round(sr * 0.1));
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + kL[i] * kL[i] + kR[i] * kR[i];
  }
  let maxMeanSq = 0;
  if (n <= win100) {
    maxMeanSq = prefix[n] / win100;
  } else {
    for (let i = 0; i <= n - win100; i++) {
      const meanSq = (prefix[i + win100] - prefix[i]) / win100;
      if (meanSq > maxMeanSq) maxMeanSq = meanSq;
    }
  }
  const loudnessDb = maxMeanSq > 0 ? -0.691 + 10 * Math.log10(maxMeanSq) : -Infinity;

  // 3. Time to first peak (ms) measured from signal onset (cancels DynamicsCompressorNode lookahead)
  let firstPeakIdx = 0;
  let onsetIdx = 0;
  if (peakLinear > SILENCE_THRESHOLD) {
    const onsetThresh = Math.max(peakLinear * 0.01, 1e-4);
    while (onsetIdx < n && absEnv[onsetIdx] < onsetThresh) onsetIdx++;

    const smoothStep = Math.max(1, Math.round(sr * 0.0005)); // 0.5 ms
    const holdSamples = Math.round(sr * 0.012); // 12 ms
    const minPeak = peakLinear * 0.15;
    let localPeak = 0;
    let localPeakIdx = onsetIdx;
    let found = false;

    for (let i = onsetIdx; i < n; i += smoothStep) {
      let blockMax = 0;
      let blockMaxIdx = i;
      const end = Math.min(n, i + smoothStep);
      for (let j = i; j < end; j++) {
        if (absEnv[j] > blockMax) {
          blockMax = absEnv[j];
          blockMaxIdx = j;
        }
      }
      if (blockMax > localPeak) {
        localPeak = blockMax;
        localPeakIdx = blockMaxIdx;
      } else if (
        localPeak >= minPeak &&
        (blockMax < localPeak * 0.65 || i - localPeakIdx >= holdSamples)
      ) {
        firstPeakIdx = localPeakIdx;
        found = true;
        break;
      }
    }
    if (!found) {
      let gIdx = 0;
      for (let i = 0; i < n; i++) {
        if (absEnv[i] === peakLinear) {
          gIdx = i;
          break;
        }
      }
      firstPeakIdx = gIdx;
    }
  }
  const firstPeakMs = Math.max(0, ((firstPeakIdx - onsetIdx) / sr) * 1000);

  // 4. Decay time to -60 dB (5 ms sliding RMS, 1 ms hop)
  const rmsWin = Math.max(1, Math.round(sr * 0.005));
  const rmsHop = Math.max(1, Math.round(sr * 0.001));
  const sqPrefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    sqPrefix[i + 1] = sqPrefix[i] + 0.5 * (left[i] * left[i] + right[i] * right[i]);
  }
  const numFrames = Math.max(1, Math.floor((n - rmsWin) / rmsHop) + 1);
  const rmsFrames = new Float32Array(numFrames);
  let peakRms = 0;
  let peakFrame = 0;
  for (let f = 0; f < numFrames; f++) {
    const start = f * rmsHop;
    const end = Math.min(n, start + rmsWin);
    const rms = Math.sqrt(Math.max(0, (sqPrefix[end] - sqPrefix[start]) / (end - start)));
    rmsFrames[f] = rms;
    if (rms > peakRms) {
      peakRms = rms;
      peakFrame = f;
    }
  }
  let decayMs = 0;
  if (peakRms > SILENCE_THRESHOLD) {
    const thresh60 = peakRms * 0.001; // -60 dB
    let lastAbove = peakFrame;
    for (let f = numFrames - 1; f >= peakFrame; f--) {
      if (rmsFrames[f] >= thresh60) {
        lastAbove = f;
        break;
      }
    }
    decayMs = ((lastAbove - peakFrame) * rmsHop * 1000) / sr;
  }

  // 5. Spectral centroid (Hz) & energy below 200 Hz (%) via Welch-summed 4096-pt FFT
  const fftSize = 4096;
  const hop = fftSize >> 1;
  const win = getHannWindow(fftSize);
  const powerSum = new Float64Array(fftSize >> 1);
  const re = new Float32Array(fftSize);
  const im = new Float32Array(fftSize);

  const frameCount = Math.max(1, Math.ceil(Math.max(1, n - fftSize) / hop) + 1);
  for (let f = 0; f < frameCount; f++) {
    const offset = f * hop;
    re.fill(0);
    im.fill(0);
    const copyLen = Math.min(fftSize, n - offset);
    if (copyLen <= 0) break;
    for (let i = 0; i < copyLen; i++) {
      re[i] = mono[offset + i] * win[i];
    }
    fftRadix2(re, im);
    const half = fftSize >> 1;
    for (let k = 1; k < half; k++) {
      powerSum[k] += re[k] * re[k] + im[k] * im[k];
    }
  }

  let totalPower = 0;
  let weightedFreq = 0;
  let lowPower = 0;
  const binHz = sr / fftSize;
  for (let k = 1; k < powerSum.length; k++) {
    const p = powerSum[k];
    const freq = k * binHz;
    totalPower += p;
    weightedFreq += freq * p;
    if (freq < 200) lowPower += p;
  }

  const centroidHz = totalPower > 0 ? weightedFreq / totalPower : 0;
  const below200Pct = totalPower > 0 ? (100 * lowPower) / totalPower : 0;

  return {
    peakLinear,
    peakDbfs,
    loudnessDb,
    firstPeakMs,
    decayMs,
    centroidHz,
    below200Pct,
    durationMs: (n / sr) * 1000,
  };
}

async function renderOnce(
  engine: EngineBus,
  durationSeconds: number,
  schedule: (ctx: OfflineAudioContext, bus: AudioNode) => void
): Promise<AudioBuffer> {
  const safeDuration = Math.max(0.25, durationSeconds);
  const length = Math.ceil(safeDuration * SAMPLE_RATE);
  const offline = new OfflineAudioContext(2, length, SAMPLE_RATE);
  const bus = engine.createBus(offline, offline.destination);
  schedule(offline, bus);
  return offline.startRendering();
}

function triggerCue(cue: CueDef, source: EngineSource, version: VersionKey): void {
  if (source === 'old') {
    cue.playOld?.(oldEngine);
  } else if (cue.versions) {
    cue.versions[version](newEngine);
  } else {
    cue.playNew(newEngine);
  }
}

function getEngineBus(source: EngineSource): EngineBus {
  return source === 'old' ? oldEngine : newEngine;
}

function newResultKey(cue: CueDef, version: VersionKey): string {
  return cue.versions ? `${cue.id}:${version}` : cue.id;
}

function encodeWavBase64(buffer: AudioBuffer): string {
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const length = buffer.length;
  const sampleRate = buffer.sampleRate;
  const bytesPerSample = 2;
  const dataSize = length * numChannels * bytesPerSample;
  const ab = new ArrayBuffer(44 + dataSize);
  const view = new DataView(ab);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
  view.setUint16(32, numChannels * bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  const chs = Array.from({ length: numChannels }, (_, c) => buffer.getChannelData(c));
  let offset = 44;
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < numChannels; c++) {
      const s = Math.max(-1, Math.min(1, chs[c][i]));
      view.setInt16(offset, s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff), true);
      offset += 2;
    }
  }
  const bytes = new Uint8Array(ab);
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

async function measureCueFiveRenders(
  cue: CueDef,
  source: EngineSource,
  version: VersionKey
): Promise<RenderedResult> {
  const engine = getEngineBus(source);

  let silentRenders = 0;
  let loudestBuffer: AudioBuffer | null = null;
  let loudest: ReturnType<typeof measureBuffer> | null = null;

  for (let r = 0; r < RENDERS_PER_CUE; r++) {
    const buffer = await renderOnce(engine, cue.renderSeconds, (ctx, bus) => {
      engine.at(ctx, bus, 0, () => triggerCue(cue, source, version));
    });
    const m = measureBuffer(buffer);
    if (m.peakLinear <= SILENCE_THRESHOLD || !Number.isFinite(m.loudnessDb)) {
      silentRenders++;
      continue;
    }
    if (
      !loudest ||
      m.loudnessDb > loudest.loudnessDb ||
      (m.loudnessDb === loudest.loudnessDb && m.peakLinear > loudest.peakLinear)
    ) {
      loudest = m;
      loudestBuffer = buffer;
    }
  }

  if (silentRenders > 0 || !loudest || !loudestBuffer) {
    return {
      buffer: loudestBuffer,
      metrics: {
        peakDbfs: loudest ? loudest.peakDbfs : -Infinity,
        loudnessDb: loudest ? loudest.loudnessDb : -Infinity,
        firstPeakMs: loudest ? loudest.firstPeakMs : 0,
        decayMs: loudest ? loudest.decayMs : 0,
        centroidHz: loudest ? loudest.centroidHz : 0,
        below200Pct: loudest ? loudest.below200Pct : 0,
        durationMs: cue.renderSeconds * 1000,
        silentRenders,
        totalRenders: RENDERS_PER_CUE,
        failed: true,
        error: `${silentRenders}/${RENDERS_PER_CUE} renders were silent`,
      },
    };
  }

  return {
    buffer: loudestBuffer,
    metrics: {
      peakDbfs: loudest.peakDbfs,
      loudnessDb: loudest.loudnessDb,
      firstPeakMs: loudest.firstPeakMs,
      decayMs: loudest.decayMs,
      centroidHz: loudest.centroidHz,
      below200Pct: loudest.below200Pct,
      durationMs: loudest.durationMs,
      silentRenders: 0,
      totalRenders: RENDERS_PER_CUE,
      failed: false,
    },
  };
}

async function renderScene(
  scene: SceneDef,
  source: EngineSource,
  version: VersionKey
): Promise<RenderedResult> {
  const engine = getEngineBus(source);
  const buffer = await renderOnce(engine, scene.durationSeconds, (ctx, bus) => {
    for (const ev of scene.events) {
      if (source === 'old' && ev.playOld) {
        engine.at(ctx, bus, ev.atMs / 1000, () => ev.playOld!(oldEngine));
      } else if (source === 'new' && ev.playNew) {
        engine.at(ctx, bus, ev.atMs / 1000, () => ev.playNew!(newEngine, version));
      }
    }
  });
  const m = measureBuffer(buffer);
  const failed = m.peakLinear <= SILENCE_THRESHOLD || !Number.isFinite(m.loudnessDb);
  return {
    buffer,
    metrics: {
      peakDbfs: m.peakDbfs,
      loudnessDb: m.loudnessDb,
      firstPeakMs: m.firstPeakMs,
      decayMs: m.decayMs,
      centroidHz: m.centroidHz,
      below200Pct: m.below200Pct,
      durationMs: m.durationMs,
      silentRenders: failed ? 1 : 0,
      totalRenders: 1,
      failed,
      error: failed ? 'Scene rendered silent' : undefined,
    },
  };
}

// --- Live Audio Monitoring Graph (equal loudness match + small speaker 250 Hz HPF mono + live room) ---

class BenchAudioRig {
  private ctx: AudioContext | null = null;
  private monitorIn: GainNode | null = null;
  private fullGain: GainNode | null = null;
  private smallGain: GainNode | null = null;
  private roomOut: GainNode | null = null;
  private stopRoomFn: (() => void) | null = null;
  private activePlayBus: GainNode | null = null;
  private repeatTimers: number[] = [];

  public smallSpeaker = false;
  public roomOn = false;
  public urgency = 0;

  private ensureContext(): { ctx: AudioContext; monitorIn: GainNode; roomOut: GainNode } {
    if (!this.ctx) {
      const ctx = new AudioContext({ latencyHint: 'interactive' });
      const monitorIn = ctx.createGain();
      const roomOut = ctx.createGain();
      roomOut.connect(monitorIn);

      // Full-range branch
      const fullGain = ctx.createGain();
      fullGain.gain.value = this.smallSpeaker ? 0 : 1;
      monitorIn.connect(fullGain);
      fullGain.connect(ctx.destination);

      // Small speaker branch: 24 dB/oct HPF @ 250 Hz + mono sum
      const monoSum = ctx.createGain();
      monoSum.channelCount = 1;
      monoSum.channelCountMode = 'explicit';
      monoSum.channelInterpretation = 'speakers';

      const hp1 = ctx.createBiquadFilter();
      hp1.type = 'highpass';
      hp1.frequency.value = 250;
      hp1.Q.value = Math.SQRT1_2;

      const hp2 = ctx.createBiquadFilter();
      hp2.type = 'highpass';
      hp2.frequency.value = 250;
      hp2.Q.value = Math.SQRT1_2;

      const smallGain = ctx.createGain();
      smallGain.gain.value = this.smallSpeaker ? 1 : 0;

      monitorIn.connect(monoSum);
      monoSum.connect(hp1);
      hp1.connect(hp2);
      hp2.connect(smallGain);
      smallGain.connect(ctx.destination);

      this.ctx = ctx;
      this.monitorIn = monitorIn;
      this.fullGain = fullGain;
      this.smallGain = smallGain;
      this.roomOut = roomOut;
    }
    if (this.ctx.state !== 'running') {
      void this.ctx.resume().catch(() => {});
    }
    return { ctx: this.ctx, monitorIn: this.monitorIn!, roomOut: this.roomOut! };
  }

  public setSmallSpeaker(on: boolean): void {
    this.smallSpeaker = on;
    if (this.ctx && this.fullGain && this.smallGain) {
      const now = this.ctx.currentTime;
      this.fullGain.gain.setTargetAtTime(on ? 0 : 1, now, 0.01);
      this.smallGain.gain.setTargetAtTime(on ? 1 : 0, now, 0.01);
    }
  }

  public setRoom(on: boolean, source: EngineSource): void {
    this.roomOn = on;
    if (this.stopRoomFn) {
      this.stopRoomFn();
      this.stopRoomFn = null;
    }
    if (on) {
      const { ctx, roomOut } = this.ensureContext();
      const engine = getEngineBus(source);
      engine.setUrgency(this.urgency);
      const bus = engine.createBus(ctx, roomOut);
      this.stopRoomFn = engine.startRoomOn(ctx, bus);
    }
  }

  public setUrgency(urgency: number): void {
    this.urgency = urgency;
    newEngine.setUrgency(urgency);
    oldEngine.setUrgency(urgency);
  }

  public stopAll(): void {
    for (const id of this.repeatTimers) window.clearTimeout(id);
    this.repeatTimers = [];
    if (this.activePlayBus && this.ctx) {
      const bus = this.activePlayBus;
      const now = this.ctx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setTargetAtTime(0, now, 0.015);
      window.setTimeout(() => {
        try {
          bus.disconnect();
        } catch {
          // already disconnected
        }
      }, 90);
      this.activePlayBus = null;
    }
  }

  public playCue(
    cue: CueDef,
    source: EngineSource,
    version: VersionKey,
    trimDb: number,
    times = 1
  ): void {
    this.stopAll();
    const { ctx, monitorIn } = this.ensureContext();
    const engine = getEngineBus(source);

    const playGain = ctx.createGain();
    playGain.gain.value = Math.pow(10, trimDb / 20);
    playGain.connect(monitorIn);
    this.activePlayBus = playGain;

    const bus = engine.createBus(ctx, playGain);
    const gap = cue.repeatGapSeconds ?? Math.min(0.75, Math.max(0.28, cue.renderSeconds * 0.6));
    const base = ctx.currentTime + 0.015;

    for (let i = 0; i < times; i++) {
      if (i === 0) {
        engine.at(ctx, bus, base, () => triggerCue(cue, source, version));
      } else {
        // Schedule via timer for ×8 so Stop cancels cleanly and live combo/jitter can be heard
        const id = window.setTimeout(() => {
          if (this.activePlayBus !== playGain) return;
          engine.at(ctx, bus, ctx.currentTime + 0.01, () => triggerCue(cue, source, version));
        }, Math.round(i * gap * 1000));
        this.repeatTimers.push(id);
      }
    }
  }

  public playScene(
    scene: SceneDef,
    source: EngineSource,
    version: VersionKey,
    trimDb: number
  ): void {
    this.stopAll();
    const { ctx, monitorIn } = this.ensureContext();
    const engine = getEngineBus(source);

    const playGain = ctx.createGain();
    playGain.gain.value = Math.pow(10, trimDb / 20);
    playGain.connect(monitorIn);
    this.activePlayBus = playGain;

    const bus = engine.createBus(ctx, playGain);
    const base = ctx.currentTime + 0.02;
    for (const ev of scene.events) {
      if (source === 'old' && ev.playOld) {
        engine.at(ctx, bus, base + ev.atMs / 1000, () => ev.playOld!(oldEngine));
      } else if (source === 'new' && ev.playNew) {
        engine.at(ctx, bus, base + ev.atMs / 1000, () => ev.playNew!(newEngine, version));
      }
    }
  }
}

// --- Canvas Drawing (Waveform + Log-Frequency 60 dB Spectrogram) ---

function colorMap(norm: number): [number, number, number] {
  const t = Math.max(0, Math.min(1, norm));
  // 5-stop banknote palette: deep navy -> indigo -> violet -> warm gold -> ivory
  const stops: ReadonlyArray<[number, number, number, number]> = [
    [0.0, 10, 16, 29],
    [0.25, 29, 44, 96],
    [0.52, 118, 66, 178],
    [0.78, 212, 152, 58],
    [1.0, 252, 238, 176],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const f = (t - a[0]) / (b[0] - a[0]);
      return [
        Math.round(a[1] + (b[1] - a[1]) * f),
        Math.round(a[2] + (b[2] - a[2]) * f),
        Math.round(a[3] + (b[3] - a[3]) * f),
      ];
    }
  }
  return [252, 238, 176];
}

function drawWaveform(
  canvas: HTMLCanvasElement,
  buffer: AudioBuffer | null,
  markers?: ReadonlyArray<{ atMs: number; label: string }>
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#080d18';
  ctx.fillRect(0, 0, w, h);

  const mid = h / 2;
  // Gridlines (0 dB, -6 dB, center)
  ctx.strokeStyle = 'rgba(147, 163, 194, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, mid);
  ctx.lineTo(w, mid);
  ctx.moveTo(0, mid - h * 0.22);
  ctx.lineTo(w, mid - h * 0.22);
  ctx.moveTo(0, mid + h * 0.22);
  ctx.lineTo(w, mid + h * 0.22);
  ctx.stroke();

  if (!buffer) {
    ctx.fillStyle = '#e8636b';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText('SILENT RENDER — FAILURE', 12, mid + 4);
    return;
  }

  const left = buffer.getChannelData(0);
  const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left;
  const n = buffer.length;
  const durMs = (n / buffer.sampleRate) * 1000;

  // Draw stereo min/max envelope
  ctx.fillStyle = 'rgba(157, 123, 232, 0.85)';
  const scaleY = h * 0.44;
  for (let x = 0; x < w; x++) {
    const start = Math.floor((x / w) * n);
    const end = Math.max(start + 1, Math.floor(((x + 1) / w) * n));
    let mn = 1;
    let mx = -1;
    for (let i = start; i < end; i++) {
      const v = 0.5 * (left[i] + right[i]);
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    const y1 = mid - mx * scaleY;
    const y2 = mid - mn * scaleY;
    ctx.fillRect(x, y1, 1, Math.max(1, y2 - y1));
  }

  // Scene markers if present
  if (markers && markers.length > 0) {
    ctx.font = '9.5px ui-monospace, monospace';
    for (const m of markers) {
      const x = Math.round((m.atMs / durMs) * w);
      ctx.strokeStyle = 'rgba(217, 178, 95, 0.65)';
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
      ctx.stroke();
      ctx.fillStyle = '#f2d38a';
      ctx.fillText(m.label, Math.min(w - 64, x + 3), 11);
    }
  }

  // Time labels
  ctx.fillStyle = 'rgba(147, 163, 194, 0.75)';
  ctx.font = '9.5px ui-monospace, monospace';
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const tMs = Math.round((durMs * i) / ticks);
    const x = i === ticks ? w - 34 : Math.round((w * i) / ticks) + 2;
    ctx.fillText(`${tMs}ms`, x, h - 3);
  }
}

function drawSpectrogram(
  canvas: HTMLCanvasElement,
  buffer: AudioBuffer | null,
  metaEl: HTMLElement
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#080d18';
  ctx.fillRect(0, 0, w, h);

  if (!buffer) {
    metaEl.textContent = 'silent';
    return;
  }

  const leftPad = 36;
  const bottomPad = 16;
  const plotW = w - leftPad;
  const plotH = h - bottomPad;

  const sr = buffer.sampleRate;
  const left = buffer.getChannelData(0);
  const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left;
  const n = buffer.length;
  const mono = new Float32Array(n);
  for (let i = 0; i < n; i++) mono[i] = 0.5 * (left[i] + right[i]);

  const fftSize = 2048;
  const half = fftSize >> 1;
  const win = getHannWindow(fftSize);
  const re = new Float32Array(fftSize);
  const im = new Float32Array(fftSize);

  const fMin = 40;
  const fMax = 18000;
  const logRatio = Math.log(fMax / fMin);
  const binHz = sr / fftSize;

  // Precompute float bin index for each pixel row
  const rowBins = new Float32Array(plotH);
  for (let y = 0; y < plotH; y++) {
    const frac = 1 - y / Math.max(1, plotH - 1);
    const freq = fMin * Math.exp(logRatio * frac);
    rowBins[y] = Math.min(half - 1.001, Math.max(0, freq / binHz));
  }

  // Compute dB matrix [plotW x plotH]
  const dbGrid = new Float32Array(plotW * plotH);
  let maxDb = -160;
  const magDb = new Float32Array(half);

  for (let col = 0; col < plotW; col++) {
    const center = Math.floor((col / Math.max(1, plotW - 1)) * Math.max(0, n - 1));
    const start = center - (fftSize >> 1);
    re.fill(0);
    im.fill(0);
    for (let i = 0; i < fftSize; i++) {
      const idx = start + i;
      if (idx >= 0 && idx < n) {
        re[i] = mono[idx] * win[i];
      }
    }
    fftRadix2(re, im);
    for (let k = 0; k < half; k++) {
      const mag = Math.sqrt(re[k] * re[k] + im[k] * im[k]) / (fftSize * 0.25);
      const db = mag > 1e-10 ? 20 * Math.log10(mag) : -200;
      magDb[k] = db;
      if (k > 0 && db > maxDb) maxDb = db;
    }
    for (let y = 0; y < plotH; y++) {
      const bf = rowBins[y];
      const b0 = Math.floor(bf);
      const frac = bf - b0;
      const db = magDb[b0] * (1 - frac) + magDb[b0 + 1] * frac;
      dbGrid[y * plotW + col] = db;
    }
  }

  const floorDb = maxDb - 60;
  metaEl.textContent = `range ${floorDb.toFixed(0)} to ${maxDb.toFixed(0)} dB`;

  const img = ctx.createImageData(plotW, plotH);
  const data = img.data;
  for (let i = 0; i < dbGrid.length; i++) {
    const norm = (dbGrid[i] - floorDb) / 60;
    const [r, g, b] = colorMap(norm);
    const p = i * 4;
    data[p] = r;
    data[p + 1] = g;
    data[p + 2] = b;
    data[p + 3] = 255;
  }
  ctx.putImageData(img, leftPad, 0);

  // Frequency ticks & dashed 200 Hz line
  const freqs = [60, 100, 200, 500, 1000, 2000, 4000, 8000, 16000];
  ctx.font = '9.5px ui-monospace, monospace';
  for (const f of freqs) {
    const frac = Math.log(f / fMin) / logRatio;
    const y = Math.round((1 - frac) * (plotH - 1));
    ctx.strokeStyle =
      f === 200 ? 'rgba(217, 178, 95, 0.7)' : 'rgba(232, 236, 244, 0.14)';
    ctx.setLineDash(f === 200 ? [4, 3] : []);
    ctx.beginPath();
    ctx.moveTo(leftPad, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = f === 200 ? '#f2d38a' : '#93a3c2';
    const lbl = f >= 1000 ? `${f / 1000}k` : `${f}`;
    ctx.fillText(lbl, 4, Math.min(plotH - 2, Math.max(9, y + 3)));
  }

  // Time ticks
  const durMs = (n / sr) * 1000;
  ctx.fillStyle = '#93a3c2';
  for (let i = 0; i <= 4; i++) {
    const tMs = Math.round((durMs * i) / 4);
    const x = leftPad + (i === 4 ? plotW - 34 : Math.round((plotW * i) / 4) + 2);
    ctx.fillText(`${tMs}ms`, x, h - 3);
  }
}

// --- State & UI Wiring ---

const rig = new BenchAudioRig();
const resultsNew = new Map<string, RenderedResult>();
const resultsOld = new Map<string, RenderedResult>();
const sceneResults = new Map<string, RenderedResult>();

let activeSource: EngineSource = 'new';
let activeVersion: VersionKey = 'A';
let equalLoudness = true;
let filterStep4Only = false;
let selectedCueId: string | null = CUES[0].id;
let selectedSceneId: string | null = null;

function loadFeedback(): Record<string, FeedbackEntry> {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, FeedbackEntry>) : {};
  } catch {
    return {};
  }
}

const feedback: Record<string, FeedbackEntry> = loadFeedback();

function saveFeedback(): void {
  try {
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedback));
  } catch {
    // ignore storage quota errors
  }
}

function fmtDb(v: number): string {
  return Number.isFinite(v) ? `${v.toFixed(1)}` : '—';
}

function fmtMs(v: number): string {
  return Number.isFinite(v) ? `${v.toFixed(1)}` : '—';
}

function fmtHz(v: number): string {
  return Number.isFinite(v) ? `${Math.round(v)}` : '—';
}

function fmtPct(v: number): string {
  return Number.isFinite(v) ? `${v.toFixed(1)}%` : '—';
}

function showToast(msg: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  window.setTimeout(() => el.classList.remove('show'), 2200);
}

/** Computes gain trim (dB) so Old matches New (or B matches A) at equal loudness without clipping. */
function computeMatchTrimDb(cueId: string, source: EngineSource, version: VersionKey): number {
  if (!equalLoudness) return 0;
  const cue = CUES.find((c) => c.id === cueId);
  if (!cue) return 0;
  if (source === 'old') {
    const rNew = resultsNew.get(newResultKey(cue, version));
    const rOld = resultsOld.get(cue.id);
    if (!rNew || !rOld || rNew.metrics.failed || rOld.metrics.failed) return 0;
    const desired = rNew.metrics.loudnessDb - rOld.metrics.loudnessDb;
    const maxSafe = -0.5 - rOld.metrics.peakDbfs;
    return Math.max(-24, Math.min(desired, maxSafe, 18));
  }
  if (cue.versions && version === 'B') {
    const rA = resultsNew.get(`${cue.id}:A`);
    const rB = resultsNew.get(`${cue.id}:B`);
    if (!rA || !rB || rA.metrics.failed || rB.metrics.failed) return 0;
    const desired = rA.metrics.loudnessDb - rB.metrics.loudnessDb;
    const maxSafe = -0.5 - rB.metrics.peakDbfs;
    return Math.max(-24, Math.min(desired, maxSafe, 18));
  }
  return 0;
}

function updateTopbarState(): void {
  const btnNew = document.getElementById('btn-engine-new')!;
  const btnOld = document.getElementById('btn-engine-old')!;
  btnNew.classList.toggle('active', activeSource === 'new');
  btnOld.classList.toggle('active', activeSource === 'old');

  const btnSmall = document.getElementById('btn-small-speaker')!;
  btnSmall.classList.toggle('active-gold', rig.smallSpeaker);

  const btnRoom = document.getElementById('btn-room')!;
  btnRoom.textContent = `Room: ${rig.roomOn ? 'On' : 'Off'}`;
  btnRoom.classList.toggle('active', rig.roomOn);

  const btnUrg = document.getElementById('btn-urgency')!;
  btnUrg.textContent = `Clock: ${rig.urgency > 0 ? 'Urgent' : 'Calm'}`;
  btnUrg.classList.toggle('active-gold', rig.urgency > 0);

  const btnFilter = document.getElementById('btn-filter-step4');
  if (btnFilter) {
    btnFilter.textContent = filterStep4Only ? 'Filter: Step 4 (8)' : 'Filter: All cues';
    btnFilter.classList.toggle('active-gold', filterStep4Only);
  }

  const trimEl = document.getElementById('match-trim')!;
  const trim = selectedCueId ? computeMatchTrimDb(selectedCueId, activeSource, activeVersion) : 0;
  trimEl.textContent = `${trim >= 0 ? '+' : ''}${trim.toFixed(1)} dB`;
}

function updateRowCells(cue: CueDef): void {
  const row = document.querySelector<HTMLTableRowElement>(`tr[data-cue-id="${cue.id}"]`);
  if (!row) return;
  const res =
    activeSource === 'old'
      ? resultsOld.get(cue.id)
      : resultsNew.get(newResultKey(cue, activeVersion));
  row.classList.toggle('selected', selectedSceneId === null && selectedCueId === cue.id);
  row.classList.toggle('failed', Boolean(res?.metrics.failed));

  const cells = row.querySelectorAll<HTMLTableCellElement>('td.metric-cell');
  if (activeSource === 'old' && !cue.playOld) {
    cells[0].textContent = 'mute';
    for (let i = 1; i < cells.length; i++) cells[i].textContent = '—';
    return;
  }
  if (!res) {
    cells.forEach((c) => {
      c.textContent = '…';
    });
    return;
  }
  const m = res.metrics;
  if (m.failed) {
    cells[0].innerHTML = `<span class="fail-badge">SILENT FAIL</span>`;
    for (let i = 1; i < cells.length; i++) cells[i].textContent = 'FAIL';
    return;
  }
  cells[0].textContent = `${fmtDb(m.peakDbfs)} dB`;
  cells[1].textContent = `${fmtDb(m.loudnessDb)} dB`;
  cells[2].textContent = `${fmtMs(m.firstPeakMs)} ms`;
  cells[3].textContent = `${fmtMs(m.decayMs)} ms`;
  cells[4].textContent = `${fmtHz(m.centroidHz)} Hz`;
  cells[5].textContent = fmtPct(m.below200Pct);
}

function renderInspector(): void {
  const titleEl = document.getElementById('insp-title')!;
  const descEl = document.getElementById('insp-desc')!;
  const rendersEl = document.getElementById('insp-renders')!;
  const waveCanvas = document.getElementById('wave-canvas') as HTMLCanvasElement;
  const specCanvas = document.getElementById('spec-canvas') as HTMLCanvasElement;
  const waveMeta = document.getElementById('wave-meta')!;
  const specMeta = document.getElementById('spec-meta')!;
  const metricsEl = document.getElementById('insp-metrics')!;
  const verABtn = document.getElementById('insp-ver-a') as HTMLButtonElement;
  const verBBtn = document.getElementById('insp-ver-b') as HTMLButtonElement;
  const play8Btn = document.getElementById('insp-play8') as HTMLButtonElement;

  let res: RenderedResult | undefined;
  let other: RenderedResult | undefined;
  let markers: ReadonlyArray<{ atMs: number; label: string }> | undefined;

  if (selectedSceneId) {
    const scene = SCENES.find((s) => s.id === selectedSceneId)!;
    titleEl.textContent = `${scene.label} (${activeSource.toUpperCase()}${activeSource === 'new' ? ` · ${activeVersion}` : ''})`;
    descEl.textContent = scene.description;
    res = sceneResults.get(`${scene.id}:${activeSource}:${activeVersion}`);
    other = sceneResults.get(`${scene.id}:${activeSource === 'new' ? 'old' : 'new'}:${activeVersion}`);
    markers = scene.events;
    verABtn.hidden = true;
    verBBtn.hidden = true;
    play8Btn.disabled = true;
  } else if (selectedCueId) {
    const cue = CUES.find((c) => c.id === selectedCueId)!;
    const hasVersions = Boolean(cue.versions) && activeSource === 'new';
    titleEl.textContent = `${cue.label} (${activeSource.toUpperCase()}${hasVersions ? ` · Version ${activeVersion}` : ''})`;
    descEl.textContent = cue.description;
    res =
      activeSource === 'old'
        ? resultsOld.get(cue.id)
        : resultsNew.get(newResultKey(cue, activeVersion));
    other =
      activeSource === 'old'
        ? resultsNew.get(newResultKey(cue, activeVersion))
        : cue.versions
          ? resultsNew.get(newResultKey(cue, activeVersion === 'A' ? 'B' : 'A'))
          : resultsOld.get(cue.id);
    verABtn.hidden = !hasVersions;
    verBBtn.hidden = !hasVersions;
    verABtn.classList.toggle('active', activeVersion === 'A');
    verBBtn.classList.toggle('active', activeVersion === 'B');
    play8Btn.disabled = false;
  }

  if (!res) {
    const cue = selectedCueId ? CUES.find((c) => c.id === selectedCueId) : null;
    rendersEl.textContent =
      activeSource === 'old' && cue && !cue.playOld ? 'Mute in old game' : 'Measuring…';
    rendersEl.className = 'status-pill';
    drawWaveform(waveCanvas, null);
    drawSpectrogram(specCanvas, null, specMeta);
    metricsEl.innerHTML = '';
    return;
  }

  const m = res.metrics;
  if (m.failed) {
    rendersEl.textContent = `FAIL: ${m.error ?? 'silent'}`;
    rendersEl.className = 'status-pill fail';
  } else {
    rendersEl.textContent =
      m.totalRenders > 1 ? `Loudest of ${m.totalRenders}/${m.totalRenders}` : 'Scene render';
    rendersEl.className = 'status-pill ok';
  }

  waveMeta.textContent = `${Math.round(m.durationMs)} ms · ${SAMPLE_RATE / 1000} kHz`;
  drawWaveform(waveCanvas, res.buffer, markers);
  drawSpectrogram(specCanvas, res.buffer, specMeta);

  const om = other && !other.metrics.failed ? other.metrics : null;
  const tiles: ReadonlyArray<{ k: string; v: string; sub: string }> = [
    {
      k: 'Peak',
      v: m.failed ? 'FAIL' : `${fmtDb(m.peakDbfs)} dBFS`,
      sub: om ? `other: ${fmtDb(om.peakDbfs)} dB` : 'true sample peak',
    },
    {
      k: 'Loudness (100ms K)',
      v: m.failed ? 'FAIL' : `${fmtDb(m.loudnessDb)} dB`,
      sub: om ? `Δ ${(m.loudnessDb - om.loudnessDb).toFixed(1)} dB` : 'BS.1770-4 max',
    },
    {
      k: 'First peak',
      v: m.failed ? 'FAIL' : `${fmtMs(m.firstPeakMs)} ms`,
      sub: om ? `other: ${fmtMs(om.firstPeakMs)} ms` : 'onset attack',
    },
    {
      k: 'Decay (−60 dB)',
      v: m.failed ? 'FAIL' : `${fmtMs(m.decayMs)} ms`,
      sub: om ? `other: ${fmtMs(om.decayMs)} ms` : '5 ms RMS env',
    },
    {
      k: 'Centroid',
      v: m.failed ? 'FAIL' : `${fmtHz(m.centroidHz)} Hz`,
      sub: om ? `other: ${fmtHz(om.centroidHz)} Hz` : 'power-weighted',
    },
    {
      k: 'Energy < 200 Hz',
      v: m.failed ? 'FAIL' : fmtPct(m.below200Pct),
      sub: om ? `other: ${fmtPct(om.below200Pct)}` : 'low-end share',
    },
  ];

  metricsEl.innerHTML = tiles
    .map(
      (t) =>
        `<div class="metric-tile"><div class="k">${t.k}</div><div class="v">${t.v}</div><div class="sub">${t.sub}</div></div>`
    )
    .join('');

  updateTopbarState();
}

function selectAndPlayCue(cue: CueDef, times = 1): void {
  selectedSceneId = null;
  selectedCueId = cue.id;
  document.querySelectorAll('.scene-btn').forEach((b) => b.classList.remove('active'));
  for (const c of CUES) updateRowCells(c);
  if (activeSource === 'old' && !cue.playOld) {
    rig.stopAll();
    showToast(`${cue.label} was mute in the old game`);
    renderInspector();
    return;
  }
  const trim = computeMatchTrimDb(cue.id, activeSource, activeVersion);
  rig.playCue(cue, activeSource, activeVersion, trim, times);
  renderInspector();
}

async function selectAndPlayScene(scene: SceneDef): Promise<void> {
  selectedSceneId = scene.id;
  selectedCueId = null;
  for (const c of CUES) updateRowCells(c);
  document.querySelectorAll<HTMLButtonElement>('.scene-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.sceneId === scene.id);
  });
  rig.playScene(scene, activeSource, activeVersion, 0);

  const key = `${scene.id}:${activeSource}:${activeVersion}`;
  if (!sceneResults.has(key)) {
    const res = await renderScene(scene, activeSource, activeVersion);
    sceneResults.set(key, res);
  }
  renderInspector();
}

function buildScenes(): void {
  const root = document.getElementById('scenes-list')!;
  root.innerHTML = '';
  for (const scene of SCENES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'scene-btn';
    btn.dataset.sceneId = scene.id;
    btn.title = scene.description;
    btn.innerHTML = `▶ ${scene.label} <span class="dur">${scene.durationSeconds.toFixed(1)}s</span>`;
    btn.addEventListener('click', () => {
      void selectAndPlayScene(scene);
    });
    root.appendChild(btn);
  }
}

function buildCueTables(): void {
  const root = document.getElementById('tiers-root')!;
  root.innerHTML = '';

  for (const tier of TIERS) {
    const tierCues = CUES.filter((c) => c.tier === tier.id && (!filterStep4Only || c.step4));
    if (tierCues.length === 0) continue;
    const section = document.createElement('section');
    section.className = 'tier-section';

    const head = document.createElement('div');
    head.className = 'tier-header';
    head.innerHTML = `<h2>${tier.title} (${tierCues.length})</h2><span class="target">${tier.target}</span>`;
    section.appendChild(head);

    const table = document.createElement('table');
    table.className = 'cue-table';
    table.innerHTML = `
      <thead>
        <tr>
          <th>Play</th>
          <th>Cue</th>
          <th class="num">Peak</th>
          <th class="num">Loudness</th>
          <th class="num">1st Peak</th>
          <th class="num">Decay</th>
          <th class="num">Centroid</th>
          <th class="num">&lt;200 Hz</th>
          <th>Listening verdict &amp; note</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector('tbody')!;

    for (const cue of tierCues) {
      const tr = document.createElement('tr');
      tr.className = 'cue-row';
      tr.dataset.cueId = cue.id;
      const entry = feedback[cue.id] ?? {};

      tr.innerHTML = `
        <td class="play-cell">
          <button type="button" class="btn-play" data-action="play" title="Play cue">▶</button>
          <button type="button" class="btn-play8" data-action="play8" title="Play 8 times">×8</button>
        </td>
        <td>
          <div class="cue-name">${cue.label}${cue.step4 ? '<span class="step-badge">New</span>' : ''}</div>
          <div class="cue-desc">${cue.description}</div>
        </td>
        <td class="num metric-cell">…</td>
        <td class="num metric-cell">…</td>
        <td class="num metric-cell">…</td>
        <td class="num metric-cell">…</td>
        <td class="num metric-cell">…</td>
        <td class="num metric-cell">…</td>
        <td class="feedback-cell">
          <span class="verdict-group">
            <button type="button" class="verdict-keep ${entry.verdict === 'keep' ? 'active' : ''}" data-verdict="keep">Keep</button>
            <button type="button" class="verdict-change ${entry.verdict === 'change' ? 'active' : ''}" data-verdict="change">Change</button>
            <button type="button" class="verdict-wrong ${entry.verdict === 'wrong' ? 'active' : ''}" data-verdict="wrong">Wrong</button>
          </span>
          ${
            cue.versions
              ? `<span class="ab-group">
                   <button type="button" class="${entry.version === 'A' ? 'active' : ''}" data-pick="A">A</button>
                   <button type="button" class="${entry.version === 'B' ? 'active' : ''}" data-pick="B">B</button>
                 </span>`
              : ''
          }
          <input type="text" class="note-input" placeholder="Note…" value="${(entry.note ?? '').replace(/"/g, '&quot;')}" aria-label="Note for ${cue.label}" />
        </td>
      `;

      tr.addEventListener('click', (ev) => {
        const target = ev.target as HTMLElement;
        if (target.closest('input') || target.closest('[data-verdict]') || target.closest('[data-pick]')) {
          return;
        }
        const actionBtn = target.closest<HTMLButtonElement>('[data-action]');
        const times = actionBtn?.dataset.action === 'play8' ? 8 : 1;
        selectAndPlayCue(cue, times);
      });

      tr.querySelectorAll<HTMLButtonElement>('[data-verdict]').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const v = btn.dataset.verdict as Verdict;
          const cur = feedback[cue.id] ?? {};
          cur.verdict = cur.verdict === v ? undefined : v;
          feedback[cue.id] = cur;
          saveFeedback();
          tr.querySelectorAll<HTMLButtonElement>('[data-verdict]').forEach((b) => {
            b.classList.toggle('active', b.dataset.verdict === cur.verdict);
          });
        });
      });

      tr.querySelectorAll<HTMLButtonElement>('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const p = btn.dataset.pick as VersionKey;
          const cur = feedback[cue.id] ?? {};
          cur.version = cur.version === p ? undefined : p;
          feedback[cue.id] = cur;
          saveFeedback();
          tr.querySelectorAll<HTMLButtonElement>('[data-pick]').forEach((b) => {
            b.classList.toggle('active', b.dataset.pick === cur.version);
          });
          activeSource = 'new';
          activeVersion = p;
          selectAndPlayCue(cue, 1);
        });
      });

      const noteInput = tr.querySelector<HTMLInputElement>('.note-input')!;
      noteInput.addEventListener('input', () => {
        const cur = feedback[cue.id] ?? {};
        cur.note = noteInput.value;
        feedback[cue.id] = cur;
        saveFeedback();
      });

      tbody.appendChild(tr);
    }

    section.appendChild(table);
    root.appendChild(section);
  }
}

function formatFeedbackExport(): string {
  const lines: string[] = ['# PaperMint Sound Bench Feedback', ''];
  let answered = 0;
  for (const tier of TIERS) {
    const tierLines: string[] = [];
    for (const cue of CUES.filter((c) => c.tier === tier.id)) {
      const f = feedback[cue.id];
      if (!f || (!f.verdict && !f.version && !(f.note && f.note.trim()))) continue;
      answered++;
      const tag = f.verdict ? `[${f.verdict.toUpperCase()}]` : '[NOTE]';
      const pick = f.version ? ` (Pick: ${f.version})` : '';
      const note = f.note && f.note.trim() ? ` — ${f.note.trim()}` : '';
      tierLines.push(`- ${tag} ${cue.label}${pick}${note}`);
    }
    if (tierLines.length > 0) {
      lines.push(`## ${tier.title}`, ...tierLines, '');
    }
  }
  if (answered === 0) {
    lines.push('No Keep / Change / Wrong decisions or notes entered yet.');
  }
  return lines.join('\n').trim();
}

let measuringPromise: Promise<void> | null = null;

async function measureAllCues(): Promise<void> {
  const statusEl = document.getElementById('bench-status')!;
  statusEl.className = 'status-pill';
  let done = 0;
  let failures = 0;

  for (const cue of CUES) {
    statusEl.textContent = `Measuring ${done + 1}/${CUES.length}…`;
    const tasks: Array<Promise<RenderedResult | null>> = [
      measureCueFiveRenders(cue, 'new', 'A'),
      cue.versions ? measureCueFiveRenders(cue, 'new', 'B') : Promise.resolve(null),
      cue.playOld ? measureCueFiveRenders(cue, 'old', 'A') : Promise.resolve(null),
    ];
    const [rNewA, rNewB, rOld] = await Promise.all(tasks);
    if (rNewA) resultsNew.set(newResultKey(cue, 'A'), rNewA);
    if (rNewB && cue.versions) resultsNew.set(newResultKey(cue, 'B'), rNewB);
    if (rOld) resultsOld.set(cue.id, rOld);
    if (rNewA?.metrics.failed || rNewB?.metrics.failed || rOld?.metrics.failed) failures++;
    updateRowCells(cue);
    if (selectedCueId === cue.id && !selectedSceneId) {
      renderInspector();
    }
    done++;
    // Yield occasionally so the browser stays responsive while measuring
    if (done % 4 === 0) {
      await new Promise((resolve) => window.setTimeout(resolve, 0));
    }
  }

  if (failures > 0) {
    statusEl.textContent = `${CUES.length} cues · ${failures} SILENT FAIL`;
    statusEl.className = 'status-pill fail';
  } else {
    statusEl.textContent = `${CUES.length}/${CUES.length} cues · 5× renders · 0 failures`;
    statusEl.className = 'status-pill ok';
  }
  renderInspector();
}

function setSource(source: EngineSource, replay: boolean): void {
  activeSource = source;
  if (rig.roomOn) {
    rig.setRoom(true, activeSource);
  }
  for (const c of CUES) updateRowCells(c);
  updateTopbarState();
  if (replay) {
    if (selectedSceneId) {
      const scene = SCENES.find((s) => s.id === selectedSceneId);
      if (scene) void selectAndPlayScene(scene);
    } else if (selectedCueId) {
      const cue = CUES.find((c) => c.id === selectedCueId);
      if (cue) selectAndPlayCue(cue, 1);
    }
  } else {
    renderInspector();
  }
}

function wireControls(): void {
  document.getElementById('btn-engine-new')!.addEventListener('click', () => setSource('new', true));
  document.getElementById('btn-engine-old')!.addEventListener('click', () => setSource('old', true));

  const chkMatch = document.getElementById('chk-match') as HTMLInputElement;
  chkMatch.addEventListener('change', () => {
    equalLoudness = chkMatch.checked;
    updateTopbarState();
  });

  document.getElementById('btn-small-speaker')!.addEventListener('click', () => {
    rig.setSmallSpeaker(!rig.smallSpeaker);
    updateTopbarState();
  });

  document.getElementById('btn-room')!.addEventListener('click', () => {
    rig.setRoom(!rig.roomOn, activeSource);
    updateTopbarState();
  });

  document.getElementById('btn-urgency')!.addEventListener('click', () => {
    rig.setUrgency(rig.urgency > 0 ? 0 : 1);
    updateTopbarState();
  });

  document.getElementById('btn-filter-step4')?.addEventListener('click', () => {
    filterStep4Only = !filterStep4Only;
    buildCueTables();
    for (const c of CUES) updateRowCells(c);
    updateTopbarState();
  });

  document.getElementById('btn-stop')!.addEventListener('click', () => {
    rig.stopAll();
  });

  document.getElementById('btn-remeasure')!.addEventListener('click', () => {
    measuringPromise = measureAllCues();
  });

  document.getElementById('btn-stress')!.addEventListener('click', () => {
    void runStressTest({ audible: true });
  });

  const exportDialog = document.getElementById('export-dialog') as HTMLDialogElement;
  const exportText = document.getElementById('export-text') as HTMLTextAreaElement;

  async function copyFeedbackText(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Feedback copied to clipboard');
    } catch {
      exportText.value = text;
      exportDialog.showModal();
      exportText.select();
    }
  }

  document.getElementById('btn-copy')!.addEventListener('click', () => {
    void copyFeedbackText(formatFeedbackExport());
  });
  document.getElementById('export-close')!.addEventListener('click', () => exportDialog.close());
  document.getElementById('export-copy-again')!.addEventListener('click', () => {
    void copyFeedbackText(exportText.value);
  });

  document.getElementById('insp-play')!.addEventListener('click', () => {
    if (selectedSceneId) {
      const s = SCENES.find((x) => x.id === selectedSceneId);
      if (s) void selectAndPlayScene(s);
    } else if (selectedCueId) {
      const c = CUES.find((x) => x.id === selectedCueId);
      if (c) selectAndPlayCue(c, 1);
    }
  });

  document.getElementById('insp-play8')!.addEventListener('click', () => {
    if (!selectedCueId) return;
    const c = CUES.find((x) => x.id === selectedCueId);
    if (c) selectAndPlayCue(c, 8);
  });

  document.getElementById('insp-toggle-old')!.addEventListener('click', () => {
    setSource(activeSource === 'new' ? 'old' : 'new', true);
  });

  const pickVersion = (ver: VersionKey) => {
    activeVersion = ver;
    if (selectedCueId) {
      const cue = CUES.find((c) => c.id === selectedCueId);
      if (cue?.versions) {
        const key = newResultKey(cue, ver);
        if (!resultsNew.has(key)) {
          void measureCueFiveRenders(cue, 'new', ver).then((res) => {
            resultsNew.set(key, res);
            updateRowCells(cue);
            renderInspector();
          });
        }
        selectAndPlayCue(cue, 1);
      }
    }
  };

  document.getElementById('insp-ver-a')!.addEventListener('click', () => pickVersion('A'));
  document.getElementById('insp-ver-b')!.addEventListener('click', () => pickVersion('B'));

  window.addEventListener('keydown', (ev) => {
    const tag = (ev.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;

    const key = ev.key.toLowerCase();
    if (key === ' ') {
      ev.preventDefault();
      document.getElementById('insp-play')!.click();
    } else if (key === 'r') {
      ev.preventDefault();
      document.getElementById('insp-play8')!.click();
    } else if (key === 'o') {
      ev.preventDefault();
      setSource(activeSource === 'new' ? 'old' : 'new', true);
    } else if (key === 's') {
      ev.preventDefault();
      rig.setSmallSpeaker(!rig.smallSpeaker);
      updateTopbarState();
    } else if (key === 'm') {
      ev.preventDefault();
      rig.setRoom(!rig.roomOn, activeSource);
      updateTopbarState();
    } else if (key === 'a' || key === 'b') {
      const cue = selectedCueId ? CUES.find((c) => c.id === selectedCueId) : null;
      if (cue?.versions) {
        ev.preventDefault();
        pickVersion(key === 'a' ? 'A' : 'B');
      }
    } else if (key === 'escape') {
      rig.stopAll();
    }
  });
}

export interface StressTestResult {
  cuesFired: number;
  windowSeconds: number;
  offlinePeakVoices: number;
  offlineTotalStarted: number;
  offlineStolen: number;
  offlineDropped: number;
  offlinePeakDbfs: number;
  livePeakVoices: number;
  livePeakNodes: number;
  liveActiveVoicesAfter: number;
  liveActiveNodesAfter: number;
  passed: boolean;
}

/**
 * Starts 60 mixed cues (across all 4 tiers + material-layer recipes) within 2 seconds:
 * 1) OfflineAudioContext render measures exact peak dBFS and peak voice count.
 * 2) Real-time AudioContext run verifies voice cap and that all voices & nodes release to 0 afterwards.
 */
async function runStressTest(opts: { audible?: boolean } = {}): Promise<StressTestResult> {
  const pill = document.getElementById('stress-result');
  if (pill) {
    pill.textContent = 'Running 60 cues / 2 s…';
    pill.className = 'status-pill';
  }

  // Mix of longer & shorter cues across all 4 tiers + material-layer recipes so 60 cues
  // in 2 seconds genuinely pushes past the 16-voice cap, exercises stealing, and stresses peaks.
  const cueFns: ReadonlyArray<() => void> = [
    () => newEngine.playVerdictStamp(),
    () => newEngine.playFolderOpen(),
    () => newEngine.playNewStatement(),
    () => newEngine.playFindingRejected(),
    () => newEngine.playStartupLand(),
    () => newEngine.playEnvelopeOpen(0),
    () => newEngine.playSlotAdvance(),
    () => newEngine.playTeaClink(),
    () => newEngine.playRadiator(),
    () => newEngine.playSouvenir('bell'),
    () => newEngine.playPin(true),
    () => newEngine.playFindingSaved(),
    () => newEngine.playSheetOpen('sheet'),
    () => newEngine.playConnect(),
    () => newEngine.playHoverPaper(),
    () => newEngine.playScribble(),
    () =>
      newEngine.playCue('bench-material-proof', { tier: 2, space: 'room' }, (r) => {
        r.landing([0, 0.009], [0.65, 1], (at, force) => {
          r.layer(materials.rubber.contact({ force }), { at, gain: 0.9 });
        });
        r.layer(materials.rubber.body({ force: 1, decay: 0.22 }), { at: 0.008, gain: 1.0 });
        r.layer(materials.wood.body({ baseHz: 240, force: 0.85, decay: 0.2 }), { at: 0.008, gain: 0.7 });
        r.layer(materials.felt.tail({ duration: 0.14 }), { at: 0.015, gain: 0.3 });
      }),
    () =>
      newEngine.playCue('bench-material-claim', { tier: 2, space: 'claim' }, (r) => {
        r.layer(materials.glass.contact({ force: 0.75 }), { gain: 0.75 });
        r.layer(materials.foil.body({ decay: 0.9, force: 0.75 }), { gain: 0.65, pan: 0.4 });
        r.layer(materials.paper.body({ stock: 'thin', duration: 0.22 }), { gain: 0.35 });
      }),
    () =>
      newEngine.playCue('bench-material-desk', { tier: 3, space: 'room' }, (r) => {
        r.layer(materials.cork.contact({ force: 0.7 }), { gain: 0.65 });
        r.layer(materials.cork.body({ force: 0.7, decay: 0.12 }), { gain: 0.75 });
        r.layer(materials.metal.contact({ force: 0.6 }), { at: 0.012, gain: 0.5 });
        r.layer(materials.metal.body({ decay: 0.55, force: 0.6 }), { at: 0.012, gain: 0.5 });
      }),
  ];

  const totalCues = 60;
  const windowSeconds = 2.0;

  // 1. Offline exact peak & voice-limit pass
  const offlineDur = windowSeconds + 2.2;
  const offline = new OfflineAudioContext(2, Math.ceil(offlineDur * SAMPLE_RATE), SAMPLE_RATE);
  const offBus = newEngine.createBus(offline, offline.destination);
  newEngine.resetGraphStats(offBus);
  for (let i = 0; i < totalCues; i++) {
    const t = (i / totalCues) * windowSeconds;
    newEngine.at(offline, offBus, t, () => cueFns[i % cueFns.length]());
  }
  const offStats = newEngine.getGraphStats(offBus)!;
  const offBuf = await offline.startRendering();
  const offMeasured = measureBuffer(offBuf);

  // Display waveform & spectrogram of the 60-cue burst in the inspector
  const waveCanvas = document.getElementById('wave-canvas') as HTMLCanvasElement | null;
  const specCanvas = document.getElementById('spec-canvas') as HTMLCanvasElement | null;
  const specMeta = document.getElementById('spec-meta');
  const waveMeta = document.getElementById('wave-meta');
  const titleEl = document.getElementById('insp-title');
  const descEl = document.getElementById('insp-desc');
  if (waveCanvas && specCanvas && specMeta && waveMeta && titleEl && descEl) {
    titleEl.textContent = 'Stress Test — 60 cues in 2.0 s';
    descEl.textContent = `Peak ${fmtDb(offMeasured.peakDbfs)} dBFS · Peak voices ${offStats.peakVoices}/16 (stolen ${offStats.stolen}, dropped ${offStats.dropped})`;
    waveMeta.textContent = `${Math.round(offMeasured.durationMs)} ms · ${SAMPLE_RATE / 1000} kHz`;
    drawWaveform(waveCanvas, offBuf);
    drawSpectrogram(specCanvas, offBuf, specMeta);
  }

  // 2. Real-time AudioContext pass to verify onended releases every voice and node to 0
  const liveCtx = new AudioContext({ latencyHint: 'interactive' });
  await liveCtx.resume().catch(() => {});
  const outGain = liveCtx.createGain();
  outGain.gain.value = opts.audible ? 0.35 : 0;
  outGain.connect(liveCtx.destination);

  const liveBus = newEngine.createBus(liveCtx, outGain);
  newEngine.resetGraphStats(liveBus);
  const startWall = performance.now();

  for (let i = 0; i < totalCues; i++) {
    const targetMs = (i / totalCues) * windowSeconds * 1000;
    const waitMs = targetMs - (performance.now() - startWall);
    if (waitMs > 1) {
      await new Promise((resolve) => window.setTimeout(resolve, waitMs));
    }
    newEngine.at(liveCtx, liveBus, liveCtx.currentTime + 0.005, () =>
      cueFns[i % cueFns.length]()
    );
  }

  // Wait up to 3.5 s for all real-time sources to finish and fire onended
  const deadline = performance.now() + 3500;
  let liveAfter = newEngine.getGraphStats(liveBus)!;
  while (
    (liveAfter.activeVoices > 0 || liveAfter.activeNodes > 0) &&
    performance.now() < deadline
  ) {
    await new Promise((resolve) => window.setTimeout(resolve, 40));
    liveAfter = newEngine.getGraphStats(liveBus)!;
  }

  await liveCtx.close().catch(() => {});

  const passed =
    offStats.peakVoices <= 16 &&
    liveAfter.peakVoices <= 16 &&
    offMeasured.peakDbfs <= -1.0 &&
    liveAfter.activeVoices === 0 &&
    liveAfter.activeNodes === 0;

  const result: StressTestResult = {
    cuesFired: totalCues,
    windowSeconds,
    offlinePeakVoices: offStats.peakVoices,
    offlineTotalStarted: offStats.totalStarted,
    offlineStolen: offStats.stolen,
    offlineDropped: offStats.dropped,
    offlinePeakDbfs: offMeasured.peakDbfs,
    livePeakVoices: liveAfter.peakVoices,
    livePeakNodes: liveAfter.peakNodes,
    liveActiveVoicesAfter: liveAfter.activeVoices,
    liveActiveNodesAfter: liveAfter.activeNodes,
    passed,
  };

  if (pill) {
    pill.textContent = `${passed ? 'PASS' : 'FAIL'} · voices ${result.offlinePeakVoices}/16 (live ${result.livePeakVoices}/16) · peak ${result.offlinePeakDbfs.toFixed(2)} dBFS · nodes ${result.livePeakNodes}→${result.liveActiveNodesAfter}`;
    pill.className = `status-pill ${passed ? 'ok' : 'fail'}`;
  }

  return result;
}

// Expose read-only inspection API for automated verification in Playwright
declare global {
  interface Window {
    __soundBench?: {
      ready: () => Promise<void>;
      getMetricsTable: () => Array<{
        id: string;
        label: string;
        tier: TierId;
        version?: VersionKey;
        step4?: boolean;
        metrics: CueMetrics;
      }>;
      getCueCount: () => number;
      selectCue: (id: string, version?: VersionKey, source?: EngineSource) => void;
      renderWavBase64: (id: string, version?: VersionKey, source?: EngineSource) => string | null;
      runStressTest: () => Promise<StressTestResult>;
    };
  }
}

buildScenes();
buildCueTables();
wireControls();
updateTopbarState();
measuringPromise = measureAllCues();

window.__soundBench = {
  ready: async () => {
    if (measuringPromise) await measuringPromise;
  },
  getCueCount: () => CUES.length,
  getMetricsTable: () => {
    const out: Array<{
      id: string;
      label: string;
      tier: TierId;
      version?: VersionKey;
      step4?: boolean;
      metrics: CueMetrics;
    }> = [];
    for (const c of CUES) {
      if (c.versions) {
        for (const v of ['A', 'B'] as const) {
          const r = resultsNew.get(newResultKey(c, v));
          if (r) out.push({ id: c.id, label: c.label, tier: c.tier, version: v, step4: c.step4, metrics: r.metrics });
        }
      } else {
        const r = resultsNew.get(c.id) ?? resultsOld.get(c.id);
        if (r) out.push({ id: c.id, label: c.label, tier: c.tier, step4: c.step4, metrics: r.metrics });
      }
    }
    return out;
  },
  selectCue: (id: string, version: VersionKey = 'A', source: EngineSource = 'new') => {
    selectedSceneId = null;
    selectedCueId = id;
    activeSource = source;
    activeVersion = version;
    for (const c of CUES) updateRowCells(c);
    renderInspector();
  },
  renderWavBase64: (id: string, version: VersionKey = 'A', source: EngineSource = 'new') => {
    const cue = CUES.find((c) => c.id === id);
    if (!cue) return null;
    const res = source === 'old' ? resultsOld.get(cue.id) : resultsNew.get(newResultKey(cue, version));
    if (!res?.buffer) return null;
    return encodeWavBase64(res.buffer);
  },
  runStressTest: () => runStressTest({ audible: false }),
};
