import {
  deriveVoiceProfile,
  soundEngine,
  type SouvenirSound,
  type VoiceStyle,
} from '../engine/audio';
import { materials } from '../engine/audio/materials';
import type { Look } from '../engine/types';

type PublicOf<T> = { [K in keyof T]: T[K] };
type Engine = PublicOf<typeof soundEngine>;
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
  newSection?: boolean;
  play: (engine: Engine) => void;
}

interface SceneEvent {
  atMs: number;
  label: string;
  play?: (engine: Engine) => void;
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
  note?: string;
}

const SAMPLE_RATE = 48000;
const PRE_ROLL_SECONDS = 0.25;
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
  play: (engine: Engine) => void,
  repeatGapSeconds?: number,
  step4?: boolean,
  newSection?: boolean
): CueDef {
  return {
    id,
    label,
    tier,
    description,
    renderSeconds,
    repeatGapSeconds,
    step4,
    newSection,
    play,
  };
}

function sectionCue(
  id: string,
  label: string,
  tier: TierId,
  description: string,
  renderSeconds: number,
  play: (engine: Engine) => void,
  repeatGapSeconds?: number
): CueDef {
  return simpleCue(id, label, tier, description, renderSeconds, play, repeatGapSeconds, false, true);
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
  simpleCue(
    'claim-voided',
    'playClaimVoided',
    1,
    'Committee voids a claim — deep stamp (0 ms), beaten-gold ring smothered L→R by wet felt dauber (251–1151 ms), blotter stop, 400 ms held silence',
    1.9,
    (e) => e.playClaimVoided(),
    1.8,
    true
  ),
  simpleCue(
    'verdict-stamp',
    'playVerdictStamp',
    1,
    'Verdict stamp lands — 350 g wood & freshly inked rubber die pressed in a wet double-rock onto closed folder on oak desk (heaviest hit)',
    0.75,
    (e) => e.playVerdictStamp(),
    0.45,
    true
  ),
  simpleCue(
    'score-stamp',
    'playScoreStamp',
    1,
    'Final grade stamp on debrief cover — 260 g inked wood stamp, ~1.5–2 dB lighter and tighter than playVerdictStamp',
    0.75,
    (e) => e.playScoreStamp(),
    0.42
  ),
  simpleCue(
    'folder-open',
    'playFolderOpen',
    1,
    'Case opens — hollow gap breath, engraved cotton stamp rushes past both ears (680–700 ms), desk arrival, 3 starting files slide out (720/790/860 ms)',
    1.45,
    (e) => e.playFolderOpen(),
    1.25
  ),
  sectionCue(
    'archive-door-open',
    'playArchiveDoorOpen',
    1,
    'Archive strongroom opens — iron latch release, slow oiled-iron & oak door swing (1.2 s), muffled inner wall stop',
    1.85,
    (e) => e.playArchiveDoorOpen(false),
    1.6
  ),
  sectionCue(
    'archive-dive',
    'playArchiveDive',
    1,
    'Archive box gap dive — out-card drops, hollow wooden shelf cavity rushes past both ears (640 ms), cavity settle',
    1.05,
    (e) => e.playArchiveDive(false),
    0.95
  ),

  // Tier 2 — Decision
  simpleCue(
    'pin-line',
    'playPinLine',
    2,
    'Pin a line — steel tip through cotton paper into dark rubber cutting mat (fixed pitch, no combo climb)',
    0.6,
    (e) => e.playPin(true),
    0.32,
    true
  ),
  simpleCue(
    'proof-strip-land',
    'playProofStripLand',
    2,
    "Player's strip fills a gap — plain violet-ink paper pressed into gap, felt thump, cavity closes (mono proof)",
    0.65,
    (e) => e.playProofStripLand(),
    0.34,
    true
  ),
  simpleCue(
    'claim-strip-land',
    'playClaimStripLand',
    2,
    "Supplier's strip goes in the gap — thin glazed gold-foil slip gliding in, wide stereo, hollow, zero thump",
    1.75,
    (e) => e.playClaimStripLand(),
    0.85,
    true
  ),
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
  simpleCue(
    'committee-stamp',
    'playCommitteeStamp',
    2,
    'Committee "Not quite" — dry navy rubber stamp on cotton paper, lighter than Tier 1',
    0.65,
    (e) => e.playCommitteeStamp(),
    0.36
  ),
  simpleCue(
    'slot-advance',
    'playSlotAdvance',
    2,
    'Time slot spent — brass mechanical desk-clock escapement step in wood case (no chime)',
    0.6,
    (e) => e.playSlotAdvance(),
    0.36
  ),
  simpleCue(
    'meeting-booked',
    'playMeetingBooked',
    2,
    'Meeting booked — brass office door latch, wooden chair drawn in, two pen strokes',
    0.9,
    (e) => e.playMeetingBooked(),
    0.58
  ),
  simpleCue(
    'day-tear',
    'playDayTear',
    2,
    'Day ends — perforated buff calendar stub torn off planner along its notches',
    0.75,
    (e) => e.playDayTear(),
    0.48
  ),
  simpleCue(
    'file-arrives',
    'playFileArrives',
    2,
    'Requested file arrives — document sheaf sliding over walnut in-tray rim and stopping',
    0.65,
    (e) => e.playFileArrives(),
    0.38
  ),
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
  simpleCue(
    'folder-shut',
    'playFolderShut',
    2,
    'Case folder shuts — heavy manila cover slapping flat before the breath of silence',
    0.65,
    (e) => e.playFolderShut(),
    0.38
  ),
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
  simpleCue(
    'sound-ready',
    'playSoundReady',
    2,
    'Sound switched on — one dry wood-and-paper desk check',
    0.6,
    (e) => e.playSoundReady(),
    0.36
  ),
  simpleCue(
    'intake-rule',
    'playIntakeRule',
    2,
    'Intake tray new rule — light memo slip landing on rules list (soft, varied)',
    0.5,
    (e) => e.playIntakeRule(),
    0.28
  ),
  simpleCue(
    'intake-punch',
    'playIntakePunch',
    2,
    'Intake tray mistake — metal hand ticket-punch biting card stock (dry, varied)',
    0.5,
    (e) => e.playIntakePunch(),
    0.28
  ),
  simpleCue(
    'intake-stamp',
    'playIntakeStamp',
    2,
    'Intake tray right answer — fast light rubber hand-stamp (softest & most varied stamp)',
    0.5,
    (e) => e.playIntakeStamp(),
    0.26
  ),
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
  simpleCue(
    'case-lift',
    'playCaseLift',
    3,
    'Case stamp lifts off grid — stiff cotton card peel & flex (0 ms) + brief foil sheen (160 ms)',
    0.75,
    (e) => e.playCaseLift(),
    0.55
  ),
  simpleCue(
    'hologram-tip',
    'playHologramTip',
    3,
    'Press a hologram — iridescent Mylar sticker tipped to the light; wide stereo glass shimmer that stops too soon',
    1.1,
    (e) => e.playHologramTip(),
    0.68,
    true
  ),
  simpleCue(
    'sheet-open-sheet',
    "playFileOpen('sheet')",
    3,
    'Open bond sheet (90 gsm cotton) — dry corner flick, nimble fibre grain turn',
    0.75,
    (e) => e.playSheetOpen('sheet'),
    0.45,
    true
  ),
  simpleCue(
    'sheet-open-card',
    "playFileOpen('card')",
    3,
    'Open stiff card (280 gsm certificate) — taut snap, stiff card flex, dry settle',
    0.75,
    (e) => e.playSheetOpen('card'),
    0.45,
    true
  ),
  simpleCue(
    'sheet-open-thin',
    "playFileOpen('thin')",
    3,
    'Open thin printout/email (50 gsm) — bright feathery high-density fibre rustle',
    0.8,
    (e) => e.playSheetOpen('thin'),
    0.48,
    true
  ),
  simpleCue(
    'sheet-open-stack',
    "playFileOpen('stack')",
    3,
    'Open thick stack (12-sheet sheaf) — staggered double-leaf catch, fuller paper fan',
    0.85,
    (e) => e.playSheetOpen('stack'),
    0.5,
    true
  ),
  simpleCue(
    'sheet-close',
    'playFileClose',
    3,
    'Close a file — shorter and lower than opening; sheet lands flat on cutting mat',
    0.6,
    (e) => e.playSheetClose(),
    0.3,
    true
  ),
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
  simpleCue(
    'cards-tidy',
    'playCardsTidy',
    3,
    'Tidy board cards — quick dry cascade of 3 cards settling into rows',
    0.55,
    (e) => e.playCardsTidy(),
    0.34
  ),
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
  simpleCue(
    'disconnect',
    'playDisconnect',
    3,
    'Unlink / cut twine — quick soft dry thread release, no taut stop',
    0.48,
    (e) => e.playDisconnect(),
    0.28
  ),
  simpleCue(
    'control-tap',
    'playControlTap',
    3,
    'Plain button press — dry card-and-wood desk tap',
    0.45,
    (e) => e.playControlTap(),
    0.24
  ),
  simpleCue(
    'volume-check',
    'playVolumeCheck',
    3,
    'Volume slider drag — dry wood desk tick for judging level',
    0.45,
    (e) => e.playVolumeCheck(),
    0.24
  ),
  simpleCue(
    'page-turn',
    'playPageTurn',
    3,
    'Report booklet page tab — crisp single page edge turn (no hover debounce)',
    0.48,
    (e) => e.playPageTurn(),
    0.26
  ),
  simpleCue(
    'intake-click',
    'playIntakeClick',
    3,
    'Intake tray right-answer counter — tiny dry mechanical tick, flat height, soft & varied',
    0.45,
    (e) => e.playIntakeClick(),
    0.22
  ),
  simpleCue(
    'secret-found',
    'playSecretFound',
    3,
    'Hidden office secret / souvenir friends — small dry brass clip & card snap',
    0.55,
    (e) => e.playSecretFound(),
    0.34
  ),
  simpleCue(
    'gap-open',
    'playGapOpen',
    3,
    'Open a finding gap — hollow cavity breath (285 & 425 Hz, ~120 ms)',
    0.5,
    (e) => e.playGapOpen(),
    0.3
  ),
  simpleCue(
    'table-paper-land',
    'playTablePaperLand',
    3,
    'Paper lands on interview table — cotton strip slides on oak and stops',
    0.5,
    (e) => e.playTablePaperLand(),
    0.3
  ),
  simpleCue(
    'email-arrive',
    'playEmailArrive',
    3,
    'Email notice drops onto desk corner — light folded slip settle',
    0.5,
    (e) => e.playEmailArrive(),
    0.3
  ),
  sectionCue(
    'door-knock',
    'playDoorKnock',
    2,
    'Thursday caller at the office door — three knocks on hollow panelled oak from across the room (panned left)',
    0.75,
    (e) => e.playDoorKnock(),
    0.58
  ),
  simpleCue(
    'compare-open',
    'playCompareSlide(true)',
    3,
    'Side-by-side compare opened — second sheet slid out L→R',
    0.5,
    (e) => e.playCompareSlide(true),
    0.3
  ),
  simpleCue(
    'compare-close',
    'playCompareSlide(false)',
    3,
    'Side-by-side compare closed — second sheet tucked back R→L',
    0.5,
    (e) => e.playCompareSlide(false),
    0.3
  ),
  simpleCue(
    'visitor-select',
    'playVisitorSelect',
    3,
    'Select visitor pass in Interviews — stiff laminated card tap',
    0.45,
    (e) => e.playVisitorSelect(),
    0.26
  ),
  simpleCue(
    'pencil-1',
    'playPencil(1)',
    3,
    'Pen light tick (1 desk-coupled stroke — equalized loudness)',
    0.48,
    (e) => e.playPencil(1),
    0.26
  ),
  simpleCue(
    'pencil-2',
    'playPencil(2)',
    3,
    'Pen medium tick (2 desk-coupled strokes — equalized loudness)',
    0.52,
    (e) => e.playPencil(2),
    0.28
  ),
  simpleCue(
    'pencil-3',
    'playPencil(3)',
    3,
    'Pen firm tick (3 desk-coupled strokes — not louder than eye expects)',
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
  simpleCue(
    'logo-foil',
    'playLogoFoil',
    3,
    'Logo sprig clicked — embossed gold foil brushed on dark cotton paper',
    0.65,
    (e) => e.playLogoFoil(),
    0.4
  ),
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
  simpleCue(
    'souvenir-pickup',
    'playSouvenirPickup',
    3,
    'Pick up cast souvenir — tiny dry fingertip grip off oak shelf',
    0.45,
    (e) => e.playSouvenirPickup(),
    0.24
  ),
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
  sectionCue(
    'archive-sign-swing',
    'playSignSwingDown',
    2,
    'Archive loose brass sign swings down 77 deg on its screw — screw scrape, oak stop, faint exposed key chink',
    0.75,
    (e) => e.playSignSwingDown(),
    0.5
  ),
  sectionCue(
    'archive-key-turn',
    'playArchiveKeyTurn',
    2,
    'Archive hidden key — lifted off nail (0 ms), inserted in keyhole (840 ms), tumblers turn (940 ms), deadbolt throws (1240 ms)',
    1.75,
    (e) => e.playArchiveKeyTurn(false),
    1.5
  ),
  sectionCue(
    'archive-tin-pull',
    'playTinPull',
    2,
    'Archive deed box pulled off shelf — wire handle catch, hollow painted tin scraping over varnished wood shelf',
    0.65,
    (e) => e.playTinPull(),
    0.45
  ),
  sectionCue(
    'archive-out-card',
    'playOutCardDrop',
    2,
    'Archive out-card drops into empty shelf slot — stiff buff card flex and oak slot settle',
    0.55,
    (e) => e.playOutCardDrop(),
    0.36
  ),
  sectionCue(
    'pen-signature-long',
    'playPenSignature("long")',
    2,
    'Monday welcome letter signature — deliberate 460 ms desk-coupled fountain-pen signature & final dry lift',
    0.75,
    (e) => e.playPenSignature('long'),
    0.58
  ),
  sectionCue(
    'friday-folder-handover',
    'playFolderHandover',
    2,
    'Friday back room — closed, stamped case folder slid deliberately across wooden table to Mrs Lumb',
    0.65,
    (e) => e.playFolderHandover(),
    0.44
  ),
  sectionCue(
    'review-filed',
    'playReviewFiled',
    2,
    'Follow-up client review filed — crisp sheet fold + compact dry mono proof stamp ("Final once filed")',
    0.6,
    (e) => e.playReviewFiled(),
    0.4
  ),
  sectionCue(
    'own-stamp-strike',
    'playOwnStampStrike',
    2,
    'Player’s own stamp — fresh 140 g wooden oval rubber stamp struck once into Noor’s thick specimen book',
    0.55,
    (e) => e.playOwnStampStrike(),
    0.36
  ),
  sectionCue(
    'thick-envelope-open',
    'playThickEnvelopeOpen',
    2,
    'Two reports in one envelope — heavy manila flap peel + two thick reports sliding out left & right onto oak',
    0.65,
    (e) => e.playThickEnvelopeOpen(false),
    0.44
  ),
  sectionCue(
    'archive-sign-rattle',
    'playSignRattle',
    3,
    'Archive brass door plaque loose on one screw — tap and two uneven loose-screw rattles against oak',
    0.75,
    (e) => e.playSignRattle(),
    0.55
  ),
  sectionCue(
    'pen-signature-short',
    'playPenSignature("short")',
    3,
    'Archive out-card signature — brisk 310 ms desk-coupled fountain-pen initials & underline flourish',
    0.55,
    (e) => e.playPenSignature('short'),
    0.42
  ),
  sectionCue(
    'archive-arrive',
    'playArchiveArrive',
    3,
    'Archive case arrival — tin deed-box lid resting back and top case sheet emerging',
    0.55,
    (e) => e.playArchiveArrive(),
    0.38
  ),
  sectionCue(
    'archive-stamp',
    'playArchiveStamp',
    3,
    'Noor’s archive index stamp — calm round wooden office stamp pressed onto access slip',
    0.5,
    (e) => e.playArchiveStamp(),
    0.32
  ),
  sectionCue(
    'archive-note-flip',
    'playNoteFlip',
    3,
    'Deed-box margin note — folded cotton card flipped over to read a colleague’s reply',
    0.45,
    (e) => e.playNoteFlip(),
    0.3
  ),
  ...(['box', 'barometer', 'jar', 'card', 'ship', 'glove'] as const).flatMap((art) => [
    sectionCue(
      `desk-object-pickup-${art}`,
      `playDeskObjectPickup('${art}')`,
      3,
      `Desk object lifted (${art}) — lifted off its cloth (glasses cloth / chamois / linen / tissue / wool)`,
      0.45,
      (e) => e.playDeskObjectPickup(art),
      0.3
    ),
    sectionCue(
      `desk-object-putdown-${art}`,
      `playDeskObjectPutDown('${art}', 'cloth')`,
      3,
      `Desk object set on cloth (${art}) — cushioned by owner’s cloth on desk`,
      0.5,
      (e) => e.playDeskObjectPutDown(art, 'cloth'),
      0.34
    ),
    sectionCue(
      `desk-object-table-${art}`,
      `playDeskObjectPutDown('${art}', 'table')`,
      3,
      `Desk object set on interview table (${art}) — bare wooden table contact`,
      0.5,
      (e) => e.playDeskObjectPutDown(art, 'table'),
      0.34
    ),
  ]),
  sectionCue(
    'desk-eye-in',
    'playGlassEyePlace(true)',
    3,
    'Wooden box — blown-glass eye carefully seated into wooden polariscope cradle',
    0.45,
    (e) => e.playGlassEyePlace(true),
    0.3
  ),
  sectionCue(
    'desk-eye-out',
    'playGlassEyePlace(false)',
    3,
    'Wooden box — blown-glass eye lifted cleanly out of wooden cradle',
    0.4,
    (e) => e.playGlassEyePlace(false),
    0.28
  ),
  sectionCue(
    'desk-lamp-on',
    'playLampSwitch(true)',
    3,
    'Wooden box — vintage bakelite/brass lamp toggle snapped on',
    0.4,
    (e) => e.playLampSwitch(true),
    0.28
  ),
  sectionCue(
    'desk-lamp-off',
    'playLampSwitch(false)',
    3,
    'Wooden box — vintage bakelite/brass lamp toggle snapped off',
    0.4,
    (e) => e.playLampSwitch(false),
    0.28
  ),
  sectionCue(
    'desk-waltz-downbeat',
    'playWaltzStep(1)',
    3,
    'Folded waltz card — grounded 3/4 downbeat step (1 & 4) with faint brass tag #117 touch',
    0.4,
    (e) => e.playWaltzStep(1),
    0.28
  ),
  sectionCue(
    'desk-waltz-step',
    'playWaltzStep(2)',
    3,
    'Folded waltz card — lighter card tap (steps 2, 3, 5, 6) with faint brass tag #117 touch',
    0.4,
    (e) => e.playWaltzStep(2),
    0.28
  ),
  sectionCue(
    'mug-lift',
    'playMugLift',
    3,
    'Canteen cup lifted — dry stoneware lift off oak or paper file (no sip)',
    0.45,
    (e) => e.playMugLift(),
    0.3
  ),
  sectionCue(
    'mug-set-file',
    'playMugSetOnFile',
    3,
    'Canteen cup stood on a doubted file — heavy stoneware base on cotton paper over oak + wet-rim settle',
    0.5,
    (e) => e.playMugSetOnFile(),
    0.34
  ),
  sectionCue(
    'mug-return',
    'playMugReturn',
    3,
    'Canteen cup returned to desk — dry stoneware base landing flat on bare oak',
    0.48,
    (e) => e.playMugReturn(),
    0.32
  ),
  sectionCue(
    'tea-break-cup',
    'playTeaBreakSip',
    3,
    'Tea break with a colleague — quiet reflective stoneware cup-on-saucer & table settle',
    0.55,
    (e) => e.playTeaBreakSip(),
    0.36
  ),
  sectionCue(
    'tea-break-reply',
    'playTeaBreakReply',
    3,
    'Tea break answer — gentle empty stoneware teacup settled onto saucer ("The tea is gone")',
    0.45,
    (e) => e.playTeaBreakReply(),
    0.3
  ),
  sectionCue(
    'stamp-unwrap',
    'playStampUnwrap',
    3,
    'Noor’s small parcel — folded buff form opened back + small wooden stamp settling on desk',
    0.5,
    (e) => e.playStampUnwrap(),
    0.34
  ),
  sectionCue(
    'book-open',
    'playBookOpen',
    3,
    'Bound office ledger opened (Visitors’ book / Stamp book) — cloth board lift, spine flex, ruled pages flat',
    0.55,
    (e) => e.playBookOpen(),
    0.36
  ),
  sectionCue(
    'book-close',
    'playBookClose',
    3,
    'Bound office ledger closed — stiff cloth cover dropping cleanly shut onto page block',
    0.45,
    (e) => e.playBookClose(),
    0.3
  ),
  sectionCue(
    'book-strikethrough',
    'playBookStrikeThrough',
    3,
    'Visitors’ book ("Send them away") — decisive L→R fountain-pen strikethrough across the caller’s row',
    0.55,
    (e) => e.playBookStrikeThrough(),
    0.38
  ),
  sectionCue(
    'friday-backroom-reply',
    'playBackRoomReply',
    3,
    'Friday back room — Mrs Lumb checks her pencil note on the table',
    0.45,
    (e) => e.playBackRoomReply(),
    0.3
  ),
  sectionCue(
    'curio-cubby-place',
    'playCubbyPlace',
    3,
    'Curio cabinet — returning a keepsake into its wooden pigeonhole cubby',
    0.45,
    (e) => e.playCubbyPlace(),
    0.3
  ),
  sectionCue(
    'curio-cubby-tidy',
    'playCubbyTidy',
    3,
    'Curio cabinet tidy ledge — staggered wooden cubby returns across stereo',
    0.5,
    (e) => e.playCubbyTidy(),
    0.36
  ),
  sectionCue(
    'curio-cubby-stir',
    'playCubbyStir',
    3,
    'Curio cabinet cubbies stir — quiet wooden pigeonhole shifts after a wrong introduction',
    0.5,
    (e) => e.playCubbyStir(),
    0.36
  ),
  sectionCue(
    'pencil-settle-new',
    'playPencilSettle(0)',
    3,
    'Hexagonal cedar pencil (new, Monday) laid back on desk — crisp two-bounce cedar settle',
    0.35,
    (e) => e.playPencilSettle(0),
    0.22
  ),
  sectionCue(
    'pencil-settle-stub',
    'playPencilSettle(8)',
    3,
    'Hexagonal cedar pencil (Friday stub) laid back on desk — lighter, higher, quicker bounce',
    0.35,
    (e) => e.playPencilSettle(8),
    0.22
  ),
  sectionCue(
    'hand-gather',
    'playHandGather',
    3,
    'Case hand put back — outer-to-center 280 gsm cotton card cascade settling onto pile',
    0.45,
    (e) => e.playHandGather(false),
    0.32
  ),
  sectionCue(
    'underline-start',
    'playUnderlineStart',
    3,
    'Proof quote underline — soft graphite tip touchdown on the first word',
    0.35,
    (e) => e.playUnderlineStart(),
    0.2
  ),
  sectionCue(
    'underline-stroke-1',
    'playUnderlineStroke(1)',
    3,
    'Proof quote underline (Hunch) — light velvety L→R graphite stroke across cotton paper',
    0.4,
    (e) => e.playUnderlineStroke(1),
    0.26
  ),
  sectionCue(
    'underline-stroke-2',
    'playUnderlineStroke(2)',
    3,
    'Proof quote underline (Likely) — steady L→R graphite stroke across cotton paper',
    0.45,
    (e) => e.playUnderlineStroke(2),
    0.3
  ),
  sectionCue(
    'underline-stroke-3',
    'playUnderlineStroke(3)',
    3,
    'Proof quote underline (Certain) — firm, darker L→R graphite stroke across cotton paper',
    0.48,
    (e) => e.playUnderlineStroke(3),
    0.34
  ),
  sectionCue(
    'eraser-rub',
    'playEraserRub',
    3,
    'Proof quote "Rub it out" — two dry back-and-forth rubber-on-cotton eraser rubs',
    0.48,
    (e) => e.playEraserRub(),
    0.34
  ),
  sectionCue(
    'drawer-ask-match',
    'playDrawerAsk(true)',
    3,
    'Evidence drawer ask (matches found) — quiet cotton card-index slip flicking into view',
    0.38,
    (e) => e.playDrawerAsk(true),
    0.22
  ),
  sectionCue(
    'drawer-ask-empty',
    'playDrawerAsk(false)',
    3,
    'Evidence drawer ask (nothing found) — neutral dry card/wood stop, never mocking',
    0.35,
    (e) => e.playDrawerAsk(false),
    0.22
  ),
  sectionCue(
    'drawer-turnout',
    'playDrawerTurnOut',
    3,
    'Turn out the whole evidence drawer — dry wooden drawer glide + sheaf of cotton strips settling',
    0.5,
    (e) => e.playDrawerTurnOut(),
    0.36
  ),
  sectionCue(
    'pencil-roll-new',
    'playPencilRoll(0)',
    4,
    'Hexagonal cedar pencil (new) rolling across one facet on the desk — light ~1.06 kHz cedar clack',
    0.3,
    (e) => e.playPencilRoll(0),
    0.14
  ),
  sectionCue(
    'pencil-roll-stub',
    'playPencilRoll(8)',
    4,
    'Hexagonal cedar pencil (Friday stub) rolling across one facet — higher, lighter cedar clack',
    0.3,
    (e) => e.playPencilRoll(8),
    0.14
  ),
  sectionCue(
    'pencil-lift',
    'playPencilLift(0)',
    4,
    'Hexagonal cedar pencil lifted off the staff pass or desk',
    0.3,
    (e) => e.playPencilLift(0),
    0.18
  ),
  sectionCue(
    'hand-riffle',
    'playHandRiffle',
    4,
    'Case hand sweep — debounced stereo 280 gsm cotton card edge brush across the fanned stamps',
    0.35,
    (e) => e.playHandRiffle(0),
    0.16
  ),
  sectionCue(
    'desk-barometer-tick',
    'playBarometerTick',
    4,
    'Brass pocket barometer — delicate dry brass ratchet micro-tick (identical on every step, zero hint)',
    0.35,
    (e) => e.playBarometerTick(),
    0.16
  ),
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
  simpleCue(
    'strip-takeoff',
    'playStripTakeoff',
    4,
    'Strip / paper takeoff on press — whisper paper lift, same for every strip',
    0.45,
    (e) => e.playStripTakeoff(),
    0.22
  ),
  simpleCue(
    'intake-slide-away',
    'playIntakeSlideAway',
    4,
    'Intake certificate slides off pile — whisper paper glide, 5 variants',
    0.5,
    (e) => e.playIntakeSlideAway(),
    0.26
  ),
  simpleCue(
    'room-calm',
    'room (calm, urgency 0)',
    4,
    'Office room air (noon LP 162 Hz) + radiator bed (2.5 s render, no clock)',
    2.5,
    (e) => e.playRoomSample(2.5, 0),
    2.6
  ),
  simpleCue(
    'room-chair',
    'playDistantChair (room ambient)',
    4,
    'Rare muffled wooden chair shifted across floorboards in an adjoining room (shared world pulse)',
    0.95,
    (e) => e.playDistantChair('noon'),
    0.85
  ),
  simpleCue(
    'room-car-wet',
    'playPassingCar (wet street)',
    4,
    'Passing car or late taxi on wet tarmac two floors below, low-passed through closed sash window (L→R pan)',
    3.8,
    (e) => e.playPassingCar(true, 1, 'evening'),
    3.6
  ),
  simpleCue(
    'room-car-dry',
    'playPassingCar (dry street)',
    4,
    'Passing car on dry street two floors below — soft low-mid chassis & tyre body through closed glass',
    3.5,
    (e) => e.playPassingCar(false, -1, 'noon'),
    3.3
  ),
  simpleCue(
    'room-bicycle',
    'playPassingBicycle (quiet morning)',
    4,
    'Rare dry-morning passing bicycle two floors down — faint freewheel whisper + single muffled brass bell',
    2.75,
    (e) => e.playPassingBicycle(1, 'morning'),
    2.6
  ),
  simpleCue(
    'room-bus',
    'playDistantBus (daytime lane)',
    4,
    'Daytime bus pulling away down the lane — subtle air-brake sigh + 46–145 Hz diesel rumble through glass',
    4.5,
    (e) => e.playDistantBus(1, 'morning'),
    4.3
  ),
  simpleCue(
    'room-pigeon',
    'playWindowPigeon (Pigeon 412)',
    4,
    'Pigeon 412 settling on the outer stone window ledge — soft wing settle + muffled 5-note wood-pigeon coo',
    3.0,
    (e) => e.playWindowPigeon(true, 'morning'),
    2.9
  ),
  simpleCue(
    'room-sash',
    'playSashCreak (rain gust)',
    4,
    'Old painted wooden sash window creaking softly with a tiny putty-glass shudder during a rain gust',
    1.05,
    (e) => e.playSashCreak('evening'),
    0.95
  ),
  simpleCue(
    'room-urgent',
    'room (late-week stillness, urgency 1)',
    4,
    'Office room air tightened for late-week focus (LP ~130 Hz) + radiator bed (2.5 s render)',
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
      { atMs: 0, label: 'Open sheet', play: (e) => e.playSheetOpen('sheet') },
      { atMs: 650, label: 'Pin 1', play: (e) => e.playPin(true) },
      { atMs: 1250, label: 'Pin 2', play: (e) => e.playPin(true) },
      { atMs: 1950, label: 'Close', play: (e) => e.playSheetClose() },
    ],
  },
  {
    id: 'scene-fill-gaps-save',
    label: 'Fill 3 gaps & save',
    durationSeconds: 3.3,
    description: 'Supplier claim strip (0 ms) → player proof strips (900, 1520 ms) → risk circle (2150 ms) → finding saved (2650 ms)',
    events: [
      { atMs: 0, label: 'Claim strip', play: (e) => e.playClaimStripLand() },
      { atMs: 900, label: 'Proof 1', play: (e) => e.playProofStripLand() },
      { atMs: 1520, label: 'Proof 2', play: (e) => e.playProofStripLand() },
      { atMs: 2150, label: 'Risk mark', play: (e) => e.playPencil(2, 'circle') },
      { atMs: 2650, label: 'Save finding', play: (e) => e.playFindingSaved() },
    ],
  },
  {
    id: 'scene-void-claim',
    label: 'Committee voids a claim',
    durationSeconds: 2.1,
    description: 'Real animation times: stamp contact 169 ms, void wipe 420–1320 ms, held silence to 1720 ms',
    events: [
      { atMs: 169, label: 'Stamp lands', play: (e) => e.playClaimVoided() },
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
      { atMs: 530, label: 'Sheet 1', play: (e) => e.playFilingPaper() },
      { atMs: 670, label: 'Sheet 2', play: (e) => e.playFilingPaper() },
      { atMs: 810, label: 'Sheet 3', play: (e) => e.playFilingPaper() },
      { atMs: 1290, label: 'Folder shut', play: (e) => e.playFolderShut() },
      { atMs: 1840, label: 'Verdict stamp', play: (e) => e.playVerdictStamp() },
    ],
  },
  {
    id: 'scene-interview',
    label: 'Interview: new statement',
    durationSeconds: 2.7,
    description: 'Paper lands on table (198 ms) → room hush + new statement (700 ms) → tea sip (1550 ms)',
    events: [
      { atMs: 198, label: 'Paper lands', play: (e) => e.playTablePaperLand() },
      { atMs: 700, label: 'New statement', play: (e) => e.playNewStatement() },
      { atMs: 1550, label: 'Tea sip', play: (e) => e.playTeaClink() },
    ],
  },
  {
    id: 'scene-case-open',
    label: 'Case opens (lift & dive)',
    durationSeconds: 1.9,
    description: 'Stamp lifts off grid (0 ms, sheen 160 ms) → camera dives through hole (240 ms, pass-through ~930 ms) → 3 files slide out (960/1030/1100 ms)',
    events: [
      { atMs: 0, label: 'Stamp lifts', play: (e) => e.playCaseLift() },
      { atMs: 200, label: 'Letter in, stamp down', play: (e) => e.playFolderOpen() },
      { atMs: 938, label: 'Pass hole' },
      { atMs: 960, label: 'Files slide' },
    ],
  },
  {
    id: 'scene-startup',
    label: 'Startup sequence',
    durationSeconds: 3.1,
    description: 'Rise (0 ms) → Reveal (667 ms) → Wipe (1417 ms) → Flight (1733 ms) → Land (2217 ms)',
    events: [
      { atMs: 0, label: 'Rise', play: (e) => e.playStartupRise() },
      { atMs: 667, label: 'Reveal', play: (e) => e.playStartupReveal() },
      { atMs: 1417, label: 'Wipe', play: (e) => e.playStartupWipe() },
      { atMs: 1733, label: 'Flight', play: (e) => e.playStartupFlight() },
      { atMs: 2217, label: 'Land', play: (e) => e.playStartupLand() },
    ],
  },
  {
    id: 'scene-archive-unlock',
    label: 'Archive: sign, key & door',
    durationSeconds: 5.5,
    description: 'Loose sign rattle (0 ms) → sign swings down (950 ms) → key lifted, inserted & bolt thrown (1750 ms) → strongroom door opens (3550 ms)',
    events: [
      { atMs: 0, label: 'Sign rattle', play: (e) => e.playSignRattle() },
      { atMs: 950, label: 'Sign swings', play: (e) => e.playSignSwingDown() },
      { atMs: 1750, label: 'Key & bolt', play: (e) => e.playArchiveKeyTurn(false) },
      { atMs: 3550, label: 'Door opens', play: (e) => e.playArchiveDoorOpen(false) },
    ],
  },
  {
    id: 'scene-archive-open',
    label: 'Archive: tin box, card & dive',
    durationSeconds: 2.6,
    description: 'Tin pulled (0 ms) → out-card drops (615 ms) → pen signs (690 ms) → shelf-gap dive (1190 ms) → deed box arrives (1920 ms)',
    events: [
      { atMs: 0, label: 'Tin pulled', play: (e) => e.playTinPull() },
      { atMs: 615, label: 'Out-card drops', play: (e) => e.playOutCardDrop() },
      { atMs: 690, label: 'Sign card', play: (e) => e.playPenSignature('short') },
      { atMs: 1190, label: 'Gap dive', play: (e) => e.playArchiveDive(false) },
      { atMs: 1920, label: 'Box arrives', play: (e) => e.playArchiveArrive() },
    ],
  },
  {
    id: 'scene-desk-objects',
    label: 'Desk objects: box, dial & waltz',
    durationSeconds: 4.1,
    description: 'Lift wooden box (0 ms) → glass eye in (550 ms) → lamp on (1050 ms) → put down (1550 ms) → barometer ticks ×3 → waltz 1-2-3',
    events: [
      { atMs: 0, label: 'Box lift', play: (e) => e.playDeskObjectPickup('box') },
      { atMs: 550, label: 'Glass eye', play: (e) => e.playGlassEyePlace(true) },
      { atMs: 1050, label: 'Lamp on', play: (e) => e.playLampSwitch(true) },
      { atMs: 1550, label: 'Box down', play: (e) => e.playDeskObjectPutDown('box') },
      { atMs: 2150, label: 'Dial 1', play: (e) => e.playBarometerTick() },
      { atMs: 2290, label: 'Dial 2', play: (e) => e.playBarometerTick() },
      { atMs: 2430, label: 'Dial 3', play: (e) => e.playBarometerTick() },
      { atMs: 2900, label: 'Waltz 1', play: (e) => e.playWaltzStep(1) },
      { atMs: 3250, label: 'Waltz 2', play: (e) => e.playWaltzStep(2) },
      { atMs: 3600, label: 'Waltz 3', play: (e) => e.playWaltzStep(3) },
    ],
  },
  {
    id: 'scene-mug-and-friday',
    label: 'Canteen cup, tea & Friday',
    durationSeconds: 3.3,
    description: 'Lift cup (0 ms) → stand cup on file (450 ms) → tea break cup (1150 ms) → hand folder to Mrs Lumb (1850 ms) → sign Monday letter (2450 ms)',
    events: [
      { atMs: 0, label: 'Cup lift', play: (e) => e.playMugLift() },
      { atMs: 450, label: 'Cup on file', play: (e) => e.playMugSetOnFile() },
      { atMs: 1150, label: 'Tea break', play: (e) => e.playTeaBreakSip() },
      { atMs: 1850, label: 'Handover', play: (e) => e.playFolderHandover() },
      { atMs: 2450, label: 'Monday sign', play: (e) => e.playPenSignature('long') },
    ],
  },
  {
    id: 'scene-own-stamp-and-book',
    label: 'Own stamp, envelope & book',
    durationSeconds: 4.1,
    description: 'Unwrap stamp (0 ms) → strike own stamp (700 ms) → Noor signs book (1350 ms) → open thick envelope (2150 ms) → open stamp book (2950 ms) → close book (3600 ms)',
    events: [
      { atMs: 0, label: 'Unwrap', play: (e) => e.playStampUnwrap() },
      { atMs: 700, label: 'Own strike', play: (e) => e.playOwnStampStrike() },
      { atMs: 1350, label: 'Keep / sign', play: (e) => e.playPenSignature('short') },
      { atMs: 2150, label: 'Thick env.', play: (e) => e.playThickEnvelopeOpen(false) },
      { atMs: 2950, label: 'Book open', play: (e) => e.playBookOpen() },
      { atMs: 3600, label: 'Book close', play: (e) => e.playBookClose() },
    ],
  },
  {
    id: 'scene-thursday-caller',
    label: 'Thursday caller & visitors’ book',
    durationSeconds: 3.3,
    description: 'Door knock across room (0 ms) → open visitors’ book (1100 ms) → strike caller out L→R (1950 ms) → close book (2750 ms)',
    events: [
      { atMs: 0, label: 'Door knock', play: (e) => e.playDoorKnock() },
      { atMs: 1100, label: 'Book open', play: (e) => e.playBookOpen() },
      { atMs: 1950, label: 'Strike out', play: (e) => e.playBookStrikeThrough() },
      { atMs: 2750, label: 'Book close', play: (e) => e.playBookClose() },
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
  durationSeconds: number,
  schedule: (ctx: OfflineAudioContext, bus: AudioNode, offsetSeconds: number) => void
): Promise<AudioBuffer> {
  const safeDuration = Math.max(0.25, durationSeconds);
  const preSamples = Math.round(PRE_ROLL_SECONDS * SAMPLE_RATE);
  const outSamples = Math.ceil(safeDuration * SAMPLE_RATE);
  const offline = new OfflineAudioContext(2, preSamples + outSamples, SAMPLE_RATE);
  const bus = soundEngine.createBus(offline, offline.destination);
  schedule(offline, bus, PRE_ROLL_SECONDS);
  const full = await offline.startRendering();
  const sliced = offline.createBuffer(2, outSamples, SAMPLE_RATE);
  for (let c = 0; c < 2; c++) {
    sliced.getChannelData(c).set(full.getChannelData(c).subarray(preSamples, preSamples + outSamples));
  }
  return sliced;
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

async function measureCueFiveRenders(cue: CueDef): Promise<RenderedResult> {
  let silentRenders = 0;
  let loudestBuffer: AudioBuffer | null = null;
  let loudest: ReturnType<typeof measureBuffer> | null = null;

  for (let r = 0; r < RENDERS_PER_CUE; r++) {
    const buffer = await renderOnce(cue.renderSeconds, (ctx, bus, offset) => {
      soundEngine.at(ctx, bus, offset, () => cue.play(soundEngine));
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

async function renderScene(scene: SceneDef): Promise<RenderedResult> {
  const buffer = await renderOnce(scene.durationSeconds, (ctx, bus, offset) => {
    for (const ev of scene.events) {
      if (ev.play) {
        soundEngine.at(ctx, bus, offset + ev.atMs / 1000, () => ev.play!(soundEngine));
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

  public setRoom(on: boolean): void {
    this.roomOn = on;
    if (this.stopRoomFn) {
      this.stopRoomFn();
      this.stopRoomFn = null;
    }
    if (on) {
      const { ctx, roomOut } = this.ensureContext();
      soundEngine.setUrgency(this.urgency);
      const bus = soundEngine.createBus(ctx, roomOut);
      this.stopRoomFn = soundEngine.startRoomOn(ctx, bus);
    }
  }

  public setUrgency(urgency: number): void {
    this.urgency = urgency;
    soundEngine.setUrgency(urgency);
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

  public playCue(cue: CueDef, times = 1): void {
    this.stopAll();
    const { ctx, monitorIn } = this.ensureContext();

    const playGain = ctx.createGain();
    playGain.gain.value = 1;
    playGain.connect(monitorIn);
    this.activePlayBus = playGain;

    const bus = soundEngine.createBus(ctx, playGain);
    const gap = cue.repeatGapSeconds ?? Math.min(0.75, Math.max(0.28, cue.renderSeconds * 0.6));
    const base = ctx.currentTime + 0.015;

    for (let i = 0; i < times; i++) {
      if (i === 0) {
        soundEngine.at(ctx, bus, base, () => cue.play(soundEngine));
      } else {
        // Schedule via timer for ×8 so Stop cancels cleanly and live variation can be heard
        const id = window.setTimeout(() => {
          if (this.activePlayBus !== playGain) return;
          soundEngine.at(ctx, bus, ctx.currentTime + 0.01, () => cue.play(soundEngine));
        }, Math.round(i * gap * 1000));
        this.repeatTimers.push(id);
      }
    }
  }

  public playScene(scene: SceneDef): void {
    this.playEvents(scene.events);
  }

  public playEvents(events: ReadonlyArray<{ atMs: number; play?: (engine: Engine) => void }>): void {
    this.stopAll();
    const { ctx, monitorIn } = this.ensureContext();

    const playGain = ctx.createGain();
    playGain.gain.value = 1;
    playGain.connect(monitorIn);
    this.activePlayBus = playGain;

    const bus = soundEngine.createBus(ctx, playGain);
    const base = ctx.currentTime + 0.02;
    for (const ev of events) {
      if (ev.play) {
        soundEngine.at(ctx, bus, base + ev.atMs / 1000, () => ev.play!(soundEngine));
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
const results = new Map<string, RenderedResult>();
const sceneResults = new Map<string, RenderedResult>();

let filterMode: 'all' | 'new' | 'step4' = 'all';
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

function updateTopbarState(): void {
  const btnSmall = document.getElementById('btn-small-speaker')!;
  btnSmall.classList.toggle('active-gold', rig.smallSpeaker);

  const btnRoom = document.getElementById('btn-room')!;
  btnRoom.textContent = `Room: ${rig.roomOn ? 'On' : 'Off'}`;
  btnRoom.classList.toggle('active', rig.roomOn);

  const btnUrg = document.getElementById('btn-urgency')!;
  btnUrg.textContent = `Week: ${rig.urgency > 0 ? 'Late stillness' : 'Calm'}`;
  btnUrg.classList.toggle('active-gold', rig.urgency > 0);

  const btnFilter = document.getElementById('btn-filter-step4');
  if (btnFilter) {
    const newCount = CUES.filter((c) => c.newSection).length;
    btnFilter.textContent =
      filterMode === 'new'
        ? `Filter: New sections (${newCount})`
        : filterMode === 'step4'
          ? 'Filter: Step 4 (8)'
          : 'Filter: All cues';
    btnFilter.classList.toggle('active-gold', filterMode !== 'all');
  }
}

function updateRowCells(cue: CueDef): void {
  const row = document.querySelector<HTMLTableRowElement>(`tr[data-cue-id="${cue.id}"]`);
  if (!row) return;
  const res = results.get(cue.id);
  row.classList.toggle('selected', selectedSceneId === null && selectedCueId === cue.id);
  row.classList.toggle('failed', Boolean(res?.metrics.failed));

  const cells = row.querySelectorAll<HTMLTableCellElement>('td.metric-cell');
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
  const play8Btn = document.getElementById('insp-play8') as HTMLButtonElement;

  let res: RenderedResult | undefined;
  let markers: ReadonlyArray<{ atMs: number; label: string }> | undefined;

  if (selectedSceneId) {
    const scene = SCENES.find((s) => s.id === selectedSceneId)!;
    titleEl.textContent = scene.label;
    descEl.textContent = scene.description;
    res = sceneResults.get(scene.id);
    markers = scene.events;
    play8Btn.disabled = true;
  } else if (selectedCueId) {
    const cue = CUES.find((c) => c.id === selectedCueId)!;
    titleEl.textContent = cue.label;
    descEl.textContent = cue.description;
    res = results.get(cue.id);
    play8Btn.disabled = false;
  }

  if (!res) {
    rendersEl.textContent = 'Measuring…';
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

  const tiles: ReadonlyArray<{ k: string; v: string; sub: string }> = [
    {
      k: 'Peak',
      v: m.failed ? 'FAIL' : `${fmtDb(m.peakDbfs)} dBFS`,
      sub: 'true sample peak',
    },
    {
      k: 'Loudness (100ms K)',
      v: m.failed ? 'FAIL' : `${fmtDb(m.loudnessDb)} dB`,
      sub: 'BS.1770-4 max',
    },
    {
      k: 'First peak',
      v: m.failed ? 'FAIL' : `${fmtMs(m.firstPeakMs)} ms`,
      sub: 'onset attack',
    },
    {
      k: 'Decay (−60 dB)',
      v: m.failed ? 'FAIL' : `${fmtMs(m.decayMs)} ms`,
      sub: '5 ms RMS env',
    },
    {
      k: 'Centroid',
      v: m.failed ? 'FAIL' : `${fmtHz(m.centroidHz)} Hz`,
      sub: 'power-weighted',
    },
    {
      k: 'Energy < 200 Hz',
      v: m.failed ? 'FAIL' : fmtPct(m.below200Pct),
      sub: 'low-end share',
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
  rig.playCue(cue, times);
  renderInspector();
}

async function selectAndPlayScene(scene: SceneDef): Promise<void> {
  selectedSceneId = scene.id;
  selectedCueId = null;
  for (const c of CUES) updateRowCells(c);
  document.querySelectorAll<HTMLButtonElement>('.scene-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.sceneId === scene.id);
  });
  rig.playScene(scene);

  if (!sceneResults.has(scene.id)) {
    const res = await renderScene(scene);
    sceneResults.set(scene.id, res);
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
    const tierCues = CUES.filter(
      (c) =>
        c.tier === tier.id &&
        (filterMode === 'all' || (filterMode === 'new' ? c.newSection : c.step4))
    );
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
          <div class="cue-name">${cue.label}${cue.newSection ? '<span class="step-badge">New</span>' : cue.step4 ? '<span class="step-badge">Core</span>' : ''}</div>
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
          <input type="text" class="note-input" placeholder="Note…" value="${(entry.note ?? '').replace(/"/g, '&quot;')}" aria-label="Note for ${cue.label}" />
        </td>
      `;

      tr.addEventListener('click', (ev) => {
        const target = ev.target as HTMLElement;
        if (target.closest('input') || target.closest('[data-verdict]')) {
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
      if (!f || (!f.verdict && !(f.note && f.note.trim()))) continue;
      answered++;
      const tag = f.verdict ? `[${f.verdict.toUpperCase()}]` : '[NOTE]';
      const note = f.note && f.note.trim() ? ` — ${f.note.trim()}` : '';
      tierLines.push(`- ${tag} ${cue.label}${note}`);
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
    const res = await measureCueFiveRenders(cue);
    results.set(cue.id, res);
    if (res.metrics.failed) failures++;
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

function wireControls(): void {
  document.getElementById('btn-small-speaker')!.addEventListener('click', () => {
    rig.setSmallSpeaker(!rig.smallSpeaker);
    updateTopbarState();
  });

  document.getElementById('btn-room')!.addEventListener('click', () => {
    rig.setRoom(!rig.roomOn);
    updateTopbarState();
  });

  document.getElementById('btn-urgency')!.addEventListener('click', () => {
    rig.setUrgency(rig.urgency > 0 ? 0 : 1);
    updateTopbarState();
  });

  document.getElementById('btn-filter-step4')?.addEventListener('click', () => {
    filterMode = filterMode === 'all' ? 'new' : filterMode === 'new' ? 'step4' : 'all';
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
    } else if (key === 's') {
      ev.preventDefault();
      rig.setSmallSpeaker(!rig.smallSpeaker);
      updateTopbarState();
    } else if (key === 'm') {
      ev.preventDefault();
      rig.setRoom(!rig.roomOn);
      updateTopbarState();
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
    () => soundEngine.playVerdictStamp(),
    () => soundEngine.playFolderOpen(),
    () => soundEngine.playNewStatement(),
    () => soundEngine.playFindingRejected(),
    () => soundEngine.playStartupLand(),
    () => soundEngine.playEnvelopeOpen(0),
    () => soundEngine.playSlotAdvance(),
    () => soundEngine.playTeaClink(),
    () => soundEngine.playRadiator(),
    () => soundEngine.playSouvenir('bell'),
    () => soundEngine.playPin(true),
    () => soundEngine.playFindingSaved(),
    () => soundEngine.playSheetOpen('sheet'),
    () => soundEngine.playConnect(),
    () => soundEngine.playHoverPaper(),
    () => soundEngine.playScribble(),
    () =>
      soundEngine.playCue('bench-material-proof', { tier: 2, space: 'room' }, (r) => {
        r.landing([0, 0.009], [0.65, 1], (at, force) => {
          r.layer(materials.rubber.contact({ force }), { at, gain: 0.9 });
        });
        r.layer(materials.rubber.body({ force: 1, decay: 0.22 }), { at: 0.008, gain: 1.0 });
        r.layer(materials.wood.body({ baseHz: 240, force: 0.85, decay: 0.2 }), { at: 0.008, gain: 0.7 });
        r.layer(materials.felt.tail({ duration: 0.14 }), { at: 0.015, gain: 0.3 });
      }),
    () =>
      soundEngine.playCue('bench-material-claim', { tier: 2, space: 'claim' }, (r) => {
        r.layer(materials.glass.contact({ force: 0.75 }), { gain: 0.75 });
        r.layer(materials.foil.body({ decay: 0.9, force: 0.75 }), { gain: 0.65, pan: 0.4 });
        r.layer(materials.paper.body({ stock: 'thin', duration: 0.22 }), { gain: 0.35 });
      }),
    () =>
      soundEngine.playCue('bench-material-desk', { tier: 3, space: 'room' }, (r) => {
        r.layer(materials.cork.contact({ force: 0.7 }), { gain: 0.65 });
        r.layer(materials.cork.body({ force: 0.7, decay: 0.12 }), { gain: 0.75 });
        r.layer(materials.metal.contact({ force: 0.6 }), { at: 0.012, gain: 0.5 });
        r.layer(materials.metal.body({ decay: 0.55, force: 0.6 }), { at: 0.012, gain: 0.5 });
      }),
  ];

  const totalCues = 60;
  const windowSeconds = 2.0;

  // 1. Offline exact peak & voice-limit pass
  const offlineDur = PRE_ROLL_SECONDS + windowSeconds + 2.2;
  const offline = new OfflineAudioContext(2, Math.ceil(offlineDur * SAMPLE_RATE), SAMPLE_RATE);
  const offBus = soundEngine.createBus(offline, offline.destination);
  soundEngine.resetGraphStats(offBus);
  for (let i = 0; i < totalCues; i++) {
    const t = PRE_ROLL_SECONDS + (i / totalCues) * windowSeconds;
    soundEngine.at(offline, offBus, t, () => cueFns[i % cueFns.length]());
  }
  const offStats = soundEngine.getGraphStats(offBus)!;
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

  const liveBus = soundEngine.createBus(liveCtx, outGain);
  soundEngine.resetGraphStats(liveBus);
  const startWall = performance.now();

  for (let i = 0; i < totalCues; i++) {
    const targetMs = (i / totalCues) * windowSeconds * 1000;
    const waitMs = targetMs - (performance.now() - startWall);
    if (waitMs > 1) {
      await new Promise((resolve) => window.setTimeout(resolve, waitMs));
    }
    soundEngine.at(liveCtx, liveBus, liveCtx.currentTime + 0.005, () =>
      cueFns[i % cueFns.length]()
    );
  }

  // Wait up to 3.5 s for all real-time sources to finish and fire onended
  const deadline = performance.now() + 3500;
  let liveAfter = soundEngine.getGraphStats(liveBus)!;
  while (
    (liveAfter.activeVoices > 0 || liveAfter.activeNodes > 0) &&
    performance.now() < deadline
  ) {
    await new Promise((resolve) => window.setTimeout(resolve, 40));
    liveAfter = soundEngine.getGraphStats(liveBus)!;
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
        step4?: boolean;
        newSection?: boolean;
        metrics: CueMetrics;
      }>;
      getCueCount: () => number;
      selectCue: (id: string) => void;
      renderWavBase64: (id: string) => string | null;
      runStressTest: () => Promise<StressTestResult>;
    };
  }
}

interface VoiceSampleSpeaker {
  id: string;
  name: string;
  role: string;
  bio: string;
  look: Look;
}

const VOICE_SPEAKERS: ReadonlyArray<VoiceSampleSpeaker> = [
  {
    id: 'person-01',
    name: 'Gareth Vance',
    role: 'Commercial Director',
    bio: 'Fifty-eight. Owns commercial bids and enterprise client relationships.',
    look: { skin: 2, hair: 'side', tone: 'grey', top: 'suit', colour: 'navy', lines: true },
  },
  {
    id: 'person-02',
    name: 'Nadia Osei',
    role: 'Head of Engineering',
    bio: 'Twenty-nine. Brisk, methodical, maintains the Slough WORM storage cluster.',
    look: { skin: 5, hair: 'bun', tone: 'black', top: 'blazer', colour: 'violet', specs: 'square' },
  },
  {
    id: 'person-03',
    name: 'Dr. Henrik Lind',
    role: 'Chief Risk Officer',
    bio: 'Seventy-four. Retired regulatory auditor with forty years in financial oversight.',
    look: { skin: 1, hair: 'bald', tone: 'white', top: 'cardigan', colour: 'brown', beard: 'full', face: 'square', lines: true },
  },
  {
    id: 'person-04',
    name: 'Araminta Dapplemere',
    role: 'Owner',
    bio: 'Seventy-one. Was a magician’s assistant and approves of people who hold still.',
    look: { skin: 3, hair: 'bun', tone: 'white', top: 'blazer', colour: 'green', extra: 'pearls', lines: true },
  },
  {
    id: 'person-05',
    name: 'Tomás Silva',
    role: 'Platform Operations Technician',
    bio: 'Twenty-six. Keeps the builds green and answers in short, dry sentences.',
    look: { skin: 4, hair: 'short', tone: 'black', top: 'shirt', colour: 'grey', face: 'long' },
  },
];

const VOICE_PHRASES: ReadonlyArray<{ id: string; label: string; text: string }> = [
  { id: 'short', label: 'Short reply', text: 'We sign off on that quarterly.' },
  {
    id: 'standard',
    label: 'Normal answer',
    text: 'Our platform was built specifically for regulated UK mutuals—ask away.',
  },
  {
    id: 'question',
    label: 'Questioning',
    text: 'Are you certain that revision came from our legal folder?',
  },
];

const VOICE_STYLES: ReadonlyArray<{ id: VoiceStyle; title: string; desc: string }> = [
  {
    id: 'brushed-wood',
    title: 'Brushed Paper & Wood (shipped)',
    desc: 'Softer tonal core with a subtle dry paper/air brush on each syllable — understated and blends cleanly with pen strokes.',
  },
];

function buildVoiceLab(): void {
  const speakersEl = document.getElementById('voice-speakers');
  const phrasesEl = document.getElementById('voice-phrases');
  const stylesEl = document.getElementById('voice-styles');
  const metaEl = document.getElementById('voice-profile-meta');
  if (!speakersEl || !phrasesEl || !stylesEl || !metaEl) return;

  let speakerIdx = 0;
  let phraseIdx = 1;
  let activeStyle: VoiceStyle = 'brushed-wood';
  let voiceTimers: number[] = [];

  const clearVoiceTimers = () => {
    for (const t of voiceTimers) window.clearTimeout(t);
    voiceTimers = [];
    rig.stopAll();
  };

  const currentProfile = () => {
    const sp = VOICE_SPEAKERS[speakerIdx];
    return deriveVoiceProfile(sp.id, sp.name, sp.look, { role: sp.role, bio: sp.bio });
  };

  const updateMeta = () => {
    const sp = VOICE_SPEAKERS[speakerIdx];
    const p = currentProfile();
    metaEl.textContent = `${sp.name} (${p.gender} · ${p.ageBand} · ${p.persona}) · f0 ${p.f0Hz.toFixed(0)} Hz · tract ${p.tractScale.toFixed(2)}× · pace ${p.pace.toFixed(2)}× · breath ${(p.breathiness * 100).toFixed(0)}% · gravel ${(p.roughness * 1000).toFixed(1)}`;
  };

  const inspectVoice = async (style: VoiceStyle) => {
    const sp = VOICE_SPEAKERS[speakerIdx];
    const ph = VOICE_PHRASES[phraseIdx];
    const prof = currentProfile();
    const stInfo = VOICE_STYLES.find((s) => s.id === style)!;
    const buffer = await renderOnce(1.6, (ctx, bus, offset) => {
      soundEngine.at(ctx, bus, offset, () =>
        soundEngine.playInterviewVoice({ profile: prof, style, text: ph.text, seed: 4201 })
      );
    });
    const m = measureBuffer(buffer);
    const titleEl = document.getElementById('insp-title');
    const descEl = document.getElementById('insp-desc');
    const rendersEl = document.getElementById('insp-renders');
    const metricsEl = document.getElementById('insp-metrics');
    if (titleEl) titleEl.textContent = `${stInfo.title} — ${sp.name}`;
    if (descEl) descEl.textContent = `${stInfo.desc} · "${ph.text}"`;
    if (rendersEl) {
      rendersEl.textContent = 'Voice Lab';
      rendersEl.className = 'status-pill ok';
    }
    const waveCanvas = document.getElementById('wave-canvas') as HTMLCanvasElement | null;
    const specCanvas = document.getElementById('spec-canvas') as HTMLCanvasElement | null;
    const waveMeta = document.getElementById('wave-meta');
    const specMeta = document.getElementById('spec-meta');
    if (waveCanvas) drawWaveform(waveCanvas, buffer);
    if (specCanvas && specMeta) drawSpectrogram(specCanvas, buffer, specMeta);
    if (waveMeta) waveMeta.textContent = `${(buffer.duration * 1000).toFixed(0)} ms · peak ${m.peakDbfs.toFixed(1)} dBFS`;
    if (metricsEl) {
      const cells = [
        ['Peak', `${m.peakDbfs.toFixed(1)} dBFS`],
        ['Loudness', `${m.loudnessDb.toFixed(1)} dB`],
        ['1st Peak', `${m.firstPeakMs.toFixed(1)} ms`],
        ['Decay', `${m.decayMs.toFixed(0)} ms`],
        ['Centroid', `${Math.round(m.centroidHz)} Hz`],
        ['< 200 Hz', `${m.below200Pct.toFixed(1)}%`],
      ];
      metricsEl.innerHTML = cells
        .map(
          ([k, v]) =>
            `<div class="metric"><div class="metric-label">${k}</div><div class="metric-val">${v}</div></div>`
        )
        .join('');
    }
  };

  const playVoice = (style: VoiceStyle) => {
    clearVoiceTimers();
    activeStyle = style;
    renderStyles();
    const prof = currentProfile();
    const ph = VOICE_PHRASES[phraseIdx];
    rig.playEvents([
      { atMs: 0, play: (e) => e.playInterviewVoice({ profile: prof, style, text: ph.text }) },
    ]);
    void inspectVoice(style);
  };

  const renderSpeakers = () => {
    speakersEl.innerHTML = '';
    VOICE_SPEAKERS.forEach((sp, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = sp.name;
      btn.title = sp.role;
      if (i === speakerIdx) btn.classList.add('active');
      btn.addEventListener('click', () => {
        speakerIdx = i;
        renderSpeakers();
        updateMeta();
        playVoice(activeStyle);
      });
      speakersEl.appendChild(btn);
    });
  };

  const renderPhrases = () => {
    phrasesEl.innerHTML = '';
    VOICE_PHRASES.forEach((ph, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = ph.label;
      btn.title = ph.text;
      if (i === phraseIdx) btn.classList.add('active');
      btn.addEventListener('click', () => {
        phraseIdx = i;
        renderPhrases();
        playVoice(activeStyle);
      });
      phrasesEl.appendChild(btn);
    });
  };

  const renderStyles = () => {
    stylesEl.innerHTML = '';
    VOICE_STYLES.forEach((st) => {
      const card = document.createElement('div');
      card.className = `voice-card${st.id === activeStyle ? ' active' : ''}`;
      card.innerHTML = `
        <div class="voice-card__head">
          <span class="voice-card__title">${st.title}</span>
        </div>
        <div class="voice-card__desc">${st.desc}</div>
        <div class="voice-card__actions">
          <button type="button" data-play>▶ Play</button>
          <button type="button" data-x3>×3 Variation</button>
        </div>
      `;
      card.querySelector('[data-play]')?.addEventListener('click', () => playVoice(st.id));
      card.querySelector('[data-x3]')?.addEventListener('click', () => {
        clearVoiceTimers();
        activeStyle = st.id;
        renderStyles();
        const prof = currentProfile();
        const ph = VOICE_PHRASES[phraseIdx];
        rig.playEvents([
          { atMs: 0, play: (e) => e.playInterviewVoice({ profile: prof, style: st.id, text: ph.text }) },
          { atMs: 1350, play: (e) => e.playInterviewVoice({ profile: prof, style: st.id, text: ph.text }) },
          { atMs: 2700, play: (e) => e.playInterviewVoice({ profile: prof, style: st.id, text: ph.text }) },
        ]);
        void inspectVoice(st.id);
      });
      stylesEl.appendChild(card);
    });
  };

  document.getElementById('btn-voice-scene-paper')?.addEventListener('click', () => {
    clearVoiceTimers();
    const prof = currentProfile();
    const ph = VOICE_PHRASES[phraseIdx];
    rig.playEvents([
      { atMs: 0, play: (e) => e.playTablePaperLand() },
      { atMs: 900, play: (e) => e.playInterviewVoice({ profile: prof, style: activeStyle, text: ph.text }) },
      { atMs: 1150, play: (e) => e.playNoteTaking() },
    ]);
  });

  document.getElementById('btn-voice-scene-hush')?.addEventListener('click', () => {
    clearVoiceTimers();
    const prof = currentProfile();
    const ph = VOICE_PHRASES[phraseIdx];
    rig.playEvents([
      { atMs: 0, play: (e) => e.playNewStatement() },
      { atMs: 280, play: (e) => e.playInterviewVoice({ profile: prof, style: activeStyle, text: ph.text }) },
    ]);
  });

  document.getElementById('btn-voice-all-cast')?.addEventListener('click', () => {
    clearVoiceTimers();
    const ph = VOICE_PHRASES[phraseIdx];
    rig.playEvents(
      VOICE_SPEAKERS.map((sp, i) => ({
        atMs: i * 1400,
        play: (e: Engine) => {
          const prof = deriveVoiceProfile(sp.id, sp.name, sp.look, { role: sp.role, bio: sp.bio });
          e.playInterviewVoice({ profile: prof, style: activeStyle, text: ph.text });
        },
      }))
    );
    VOICE_SPEAKERS.forEach((_sp, i) => {
      voiceTimers.push(
        window.setTimeout(() => {
          speakerIdx = i;
          renderSpeakers();
          updateMeta();
        }, i * 1400)
      );
    });
  });

  renderSpeakers();
  renderPhrases();
  renderStyles();
  updateMeta();
}

buildVoiceLab();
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
      step4?: boolean;
      newSection?: boolean;
      metrics: CueMetrics;
    }> = [];
    for (const c of CUES) {
      const r = results.get(c.id);
      if (r) out.push({ id: c.id, label: c.label, tier: c.tier, step4: c.step4, newSection: c.newSection, metrics: r.metrics });
    }
    return out;
  },
  selectCue: (id: string) => {
    selectedSceneId = null;
    selectedCueId = id;
    for (const c of CUES) updateRowCells(c);
    renderInspector();
  },
  renderWavBase64: (id: string) => {
    const res = results.get(id) ?? sceneResults.get(id);
    if (!res?.buffer) return null;
    return encodeWavBase64(res.buffer);
  },
  runStressTest: () => runStressTest({ audible: false }),
};
