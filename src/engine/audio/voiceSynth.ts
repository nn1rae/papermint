import type { Look } from '../types';
import { fadeEnd, filterBiquad, normalizePeak } from './materials';

export type VoiceStyle = 'brushed-wood';

export interface VoiceProfile {
  /** Base pitch register in Hz (realistic, restrained range ~96–204 Hz). */
  f0Hz: number;
  /** Cavity / formant scale (<1 deeper/larger, >1 lighter/smaller). */
  tractScale: number;
  /** Breath / air blend (0.08–0.24). */
  breathiness: number;
  /** Subtle organic pitch/level irregularity (0.004–0.014). */
  roughness: number;
  /** Speaking cadence speed multiplier (0.86 measured – 1.16 brisk). */
  pace: number;
  /** Intonation step span (0.06 deadpan – 0.14 expressive). */
  contourSpan: number;
}

export interface VoiceUtteranceOptions {
  profile: VoiceProfile;
  style?: VoiceStyle;
  /** Visible text used only for fair-play phrasing length & `?` inflection. */
  text?: string;
  /** Override syllable count (otherwise 4–8 short beats from visible text length). */
  syllables?: number;
  /** Deterministic seed for variation. */
  seed?: number;
}

const TWO_PI = Math.PI * 2;

function hashStr(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Derive a distinct, dry voice profile deterministically from visible identity (`id`, `name`, `look`).
 * Never inspects anything hidden or case-secret.
 */
export function deriveVoiceProfile(id: string, name: string, look?: Look): VoiceProfile {
  const rng = mulberry32(hashStr(`${id}|${name}`) ^ 0x51a7c3d9);
  const u = () => rng();

  const hasBeard = Boolean(look?.beard);
  const isOlder = Boolean(look?.lines || look?.tone === 'grey' || look?.tone === 'white');
  const longHair =
    look?.hair === 'bob' ||
    look?.hair === 'bun' ||
    look?.hair === 'long' ||
    look?.hair === 'plait' ||
    look?.hair === 'waves';
  const hasPearlsOrEarrings = look?.extra === 'earrings' || look?.extra === 'pearls';

  let f0Min = 108;
  let f0Max = 188;
  if (hasBeard) {
    f0Min = 96;
    f0Max = 136;
  } else if (longHair || hasPearlsOrEarrings) {
    f0Min = 148;
    f0Max = 204;
  } else if (look?.hair === 'bald' || look?.hair === 'crop' || look?.hair === 'short' || look?.hair === 'side') {
    f0Min = 102;
    f0Max = 152;
  }

  let f0Hz = f0Min + u() * (f0Max - f0Min);
  if (isOlder) f0Hz *= 0.94;

  const pitchNorm = (f0Hz - 96) / (204 - 96);
  let tractScale = 0.88 + pitchNorm * 0.22 + (u() - 0.5) * 0.08;
  if (look?.face === 'square') tractScale -= 0.03;
  if (look?.face === 'long') tractScale += 0.025;
  tractScale = Math.max(0.84, Math.min(1.18, tractScale));

  return {
    f0Hz: Math.round(f0Hz * 10) / 10,
    tractScale: Math.round(tractScale * 1000) / 1000,
    breathiness: 0.08 + u() * 0.11 + (isOlder ? 0.03 : 0),
    roughness: 0.004 + u() * 0.005 + (isOlder ? 0.003 : 0),
    pace: (isOlder ? 0.9 : 0.95) + u() * 0.2,
    contourSpan: 0.065 + u() * 0.065,
  };
}

/**
 * Derive voices for every interviewee in a case, gently separating any two characters
 * whose independent profiles land too close in pitch so no two people in the same case
 * sound like twins. Deterministic and spoiler-free.
 */
export function deriveCaseVoiceProfiles(
  people: ReadonlyArray<{ id: string; name: string; look?: Look }>
): Map<string, VoiceProfile> {
  const entries = people.map((p) => ({
    id: p.id,
    profile: deriveVoiceProfile(p.id, p.name, p.look),
  }));

  const sorted = [...entries].sort((a, b) => a.profile.f0Hz - b.profile.f0Hz);
  const MIN_GAP_HZ = 18;
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1].profile;
    const cur = sorted[i].profile;
    if (cur.f0Hz - prev.f0Hz < MIN_GAP_HZ) {
      const nextF0 = Math.min(218, prev.f0Hz + MIN_GAP_HZ);
      const delta = nextF0 - cur.f0Hz;
      cur.f0Hz = Math.round(nextF0 * 10) / 10;
      cur.tractScale = Math.round(Math.max(0.84, Math.min(1.18, cur.tractScale + delta * 0.0018)) * 1000) / 1000;
      cur.pace = Math.round(Math.max(0.84, Math.min(1.18, cur.pace + (i % 2 === 0 ? 0.05 : -0.05))) * 1000) / 1000;
    }
  }

  return new Map(entries.map((e) => [e.id, e.profile]));
}

interface BeatPlan {
  startS: number;
  durS: number;
  pitchRel: number;
  color: number;
  stress: number;
  hasClick: boolean;
}

// Brushed Paper & Wood: softer tonal core with a dry paper/air brush on each syllable.
const SPEC = {
  beatMs: 62,
  gapMs: 38,
  pauseMs: 60,
  pitchScale: 0.98,
  f0DecayFrac: 0.44,
  f0Drop: 0.97,
  harm2: 0.14,
  harm3: 0.02,
  f1Base: 350,
  f1Span: 220,
  f1Amp: 0.22,
  f1DecayFrac: 0.34,
  f2Base: 860,
  f2Span: 380,
  f2Amp: 0.09,
  f2DecayS: 0.014,
  tapMs: 14,
  tapTauS: 0.0045,
  tapHz: 1120,
  tapQ: 1.3,
  tapAmp: 0.15,
  brushAmp: 0.22,
  hpHz: 95,
  lpHz: 1850,
  targetRms: 0.18,
} as const;

function buildBeatPlan(opts: VoiceUtteranceOptions, rng: () => number): {
  beats: BeatPlan[];
  totalS: number;
} {
  const text = (opts.text ?? '').trim();
  const isQuestion = text.endsWith('?');
  const words = text ? text.split(/\s+/).length : 10;
  const count =
    opts.syllables ?? Math.max(4, Math.min(8, Math.round(4 + Math.min(words, 20) / 5.5 + (rng() - 0.5) * 0.8)));

  const pace = opts.profile.pace;
  const span = opts.profile.contourSpan;
  const pauseAfter = count >= 6 && rng() < 0.65 ? Math.floor(count / 2) - 1 : -1;

  const beats: BeatPlan[] = [];
  let cursor = 0.008;
  let prevColor = 0.5;

  for (let i = 0; i < count; i++) {
    const isFirst = i === 0;
    const isLast = i === count - 1;
    const isAccent = i === 1 || (count >= 6 && i === count - 2);

    const durS = ((SPEC.beatMs * (isAccent ? 1.18 : isLast ? 1.12 : 0.85 + rng() * 0.28)) / 1000) / pace;
    const pos = count > 1 ? i / (count - 1) : 0;

    let pitchRel = 1 + span * (0.4 - 0.85 * pos) + (rng() - 0.5) * 0.03;
    if (isAccent) pitchRel += span * 0.25;
    if (isLast && isQuestion) pitchRel += span * 0.95;
    else if (isLast) pitchRel -= span * 0.25;

    let color = rng();
    if (Math.abs(color - prevColor) < 0.18) color = (color + 0.42) % 1;
    prevColor = color;

    beats.push({
      startS: cursor,
      durS,
      pitchRel,
      color,
      stress: isAccent ? 1.12 : isFirst ? 1.0 : isLast ? 0.86 : 0.78 + rng() * 0.2,
      hasClick: i === 0 || rng() < 0.72,
    });

    cursor += durS + ((SPEC.gapMs * (0.75 + rng() * 0.5)) / 1000) / pace;
    if (i === pauseAfter) cursor += ((SPEC.pauseMs * (0.8 + rng() * 0.4)) / 1000) / pace;
  }

  return { beats, totalS: cursor + 0.045 };
}

function addDampedTone(
  out: Float32Array,
  sr: number,
  startIdx: number,
  len: number,
  freqHz: number,
  endFreqHz: number,
  amp: number,
  attS: number,
  decS: number,
  harm2 = 0,
  harm3 = 0
): void {
  const attN = Math.max(1, Math.round(attS * sr));
  const tau = Math.max(0.004, decS);
  let ph = 0;
  for (let i = 0; i < len && startIdx + i < out.length; i++) {
    const t = i / sr;
    const f = freqHz + (endFreqHz - freqHz) * Math.min(1, t / Math.max(0.01, len / sr));
    ph += (TWO_PI * f) / sr;
    const env = (i < attN ? i / attN : 1) * Math.exp(-t / tau);
    const wave =
      Math.sin(ph) +
      (harm2 ? harm2 * Math.sin(2 * ph + 0.4) : 0) +
      (harm3 ? harm3 * Math.sin(3 * ph + 0.9) : 0);
    out[startIdx + i] += wave * amp * env;
  }
}

/**
 * Synthesize a short, dry, brushed-paper-and-wood syllabic phrase into a mono Float32Array.
 */
export function synthesizeVoicePhrase(sr: number, opts: VoiceUtteranceOptions): Float32Array {
  const rng = mulberry32((opts.seed ?? 1337) ^ hashStr(opts.style ?? 'brushed-wood'));
  const prof = opts.profile;
  const { beats, totalS } = buildBeatPlan(opts, rng);
  const len = Math.max(128, Math.round(totalS * sr));
  const out = new Float32Array(len);

  for (const b of beats) {
    const startIdx = Math.floor(b.startS * sr);
    const bLen = Math.max(16, Math.round(b.durS * sr));
    const f0 = prof.f0Hz * SPEC.pitchScale * b.pitchRel;
    const scale = prof.tractScale;

    addDampedTone(
      out,
      sr,
      startIdx,
      bLen,
      f0 * 1.03,
      f0 * SPEC.f0Drop,
      0.56 * b.stress,
      0.0035,
      b.durS * SPEC.f0DecayFrac,
      SPEC.harm2,
      SPEC.harm3
    );

    const f1 = (SPEC.f1Base + b.color * SPEC.f1Span) * scale;
    addDampedTone(out, sr, startIdx, bLen, f1, f1 * 0.96, SPEC.f1Amp * b.stress, 0.0025, b.durS * SPEC.f1DecayFrac);

    const f2 = (SPEC.f2Base + (1 - b.color) * SPEC.f2Span) * scale;
    addDampedTone(
      out,
      sr,
      startIdx,
      Math.min(bLen, Math.round(SPEC.f2DecayS * 2.4 * sr)),
      f2,
      f2 * 0.94,
      SPEC.f2Amp * b.stress,
      0.0018,
      SPEC.f2DecayS
    );

    if (b.hasClick) {
      const tapLen = Math.min(bLen, Math.round((SPEC.tapMs / 1000) * sr));
      const tap = new Float32Array(tapLen);
      for (let i = 0; i < tapLen; i++) tap[i] = (rng() * 2 - 1) * Math.exp(-(i / sr) / SPEC.tapTauS);
      filterBiquad(tap, sr, 'bandpass', (SPEC.tapHz + b.color * 520) * scale, SPEC.tapQ);
      for (let i = 0; i < tapLen && startIdx + i < len; i++) out[startIdx + i] += tap[i] * SPEC.tapAmp * b.stress;
    }

    const brLen = Math.min(bLen, Math.round(b.durS * 0.72 * sr));
    const br = new Float32Array(brLen);
    const attN = Math.max(1, Math.round(0.006 * sr));
    for (let i = 0; i < brLen; i++) {
      const env = (i < attN ? i / attN : 1) * Math.exp(-(i / sr) / (b.durS * 0.35));
      br[i] = (rng() * 2 - 1) * env;
    }
    filterBiquad(br, sr, 'bandpass', (780 + b.color * 640) * scale, 1.45);
    const brGain = SPEC.brushAmp * (0.75 + prof.breathiness * 1.4) * b.stress;
    for (let i = 0; i < brLen && startIdx + i < len; i++) out[startIdx + i] += br[i] * brGain;
  }

  filterBiquad(out, sr, 'highpass', SPEC.hpHz, Math.SQRT1_2);
  filterBiquad(out, sr, 'lowpass', SPEC.lpHz, 0.72);

  const fadeInN = Math.min(len >> 2, Math.round(0.006 * sr));
  for (let i = 0; i < fadeInN; i++) out[i] *= i / fadeInN;
  fadeEnd(out, sr, 26);

  let sq = 0;
  for (let i = 0; i < len; i++) sq += out[i] * out[i];
  const rms = Math.sqrt(sq / len);
  if (rms > 1e-6) {
    const g = SPEC.targetRms / rms;
    for (let i = 0; i < len; i++) out[i] *= g;
  }
  let peak = 0;
  for (let i = 0; i < len; i++) {
    const a = Math.abs(out[i]);
    if (a > peak) peak = a;
  }
  if (peak > 0.85) normalizePeak(out, 0.85);

  return out;
}

/** Create a Web Audio AudioBuffer from a synthesized voice phrase. */
export function buildVoiceBuffer(ctx: BaseAudioContext, opts: VoiceUtteranceOptions): AudioBuffer {
  const samples = synthesizeVoicePhrase(ctx.sampleRate, opts);
  const buf = ctx.createBuffer(1, samples.length, ctx.sampleRate);
  buf.getChannelData(0).set(samples);
  return buf;
}
