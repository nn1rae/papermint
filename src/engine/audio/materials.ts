import { BufferBank, getWhiteNoise, type LayerBufferSpec } from './buffers';
import type { SpaceMode } from './graph';
import { varyGainDb, varyRate } from './variation';
import type { VoiceHandle } from './voices';

export type PaperStock = 'sheet' | 'card' | 'thin' | 'stack';
export type SpeedContour = 'even' | 'swell' | 'fast-start' | 'fast-end';

const TWO_PI = Math.PI * 2;
const S2 = Math.SQRT1_2;

export function normalizePeak(samples: Float32Array, targetPeak = 0.9): Float32Array {
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const a = Math.abs(samples[i]);
    if (a > peak) peak = a;
  }
  if (peak > 1e-9) {
    const scale = targetPeak / peak;
    for (let i = 0; i < samples.length; i++) samples[i] *= scale;
  }
  return samples;
}

/** In-place RBJ biquad filter for shaping precomputed buffers cleanly in JS. */
export function filterBiquad(
  samples: Float32Array,
  sr: number,
  type: 'lowpass' | 'highpass' | 'bandpass',
  freqHz: number,
  q = 1
): void {
  const f = Math.max(20, Math.min(sr * 0.45, freqHz));
  const w0 = (TWO_PI * f) / sr;
  const cos = Math.cos(w0);
  const alpha = Math.sin(w0) / (2 * Math.max(0.1, q));
  let b0 = alpha;
  let b1 = 0;
  let b2 = -alpha;
  if (type === 'lowpass') {
    b0 = (1 - cos) / 2;
    b1 = 1 - cos;
    b2 = b0;
  } else if (type === 'highpass') {
    b0 = (1 + cos) / 2;
    b1 = -(1 + cos);
    b2 = b0;
  }
  const a0 = 1 + alpha;
  const nb0 = b0 / a0;
  const nb1 = b1 / a0;
  const nb2 = b2 / a0;
  const na1 = (-2 * cos) / a0;
  const na2 = (1 - alpha) / a0;
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < samples.length; i++) {
    const x0 = samples[i];
    const y0 = nb0 * x0 + nb1 * x1 + nb2 * x2 - na1 * y1 - na2 * y2;
    samples[i] = y0;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
  }
}

export function fadeEnd(samples: Float32Array, sr: number, tailMs = 3): void {
  const n = Math.min(samples.length, Math.max(1, Math.round((tailMs / 1000) * sr)));
  const start = samples.length - n;
  for (let i = 0; i < n; i++) samples[start + i] *= 1 - i / n;
}

const clampF = (v: number): number => Math.max(0.1, Math.min(1, v));
const quant = (v: number, step = 10): number => Math.round(v / step) * step;

function synthContact(
  sr: number,
  rng: () => number,
  durMs0: number,
  freqHz: number,
  q: number,
  force: number,
  hpHz = 0
): Float32Array {
  const f = clampF(force);
  const durMs = Math.max(1, Math.min(6, durMs0 * (1.25 - 0.45 * f)));
  const len = Math.max(8, Math.round(((durMs + 4) / 1000) * sr));
  const out = new Float32Array(len);
  const attN = Math.max(1, Math.min(Math.round(0.00035 * sr), len >> 2));
  const tau = (durMs / 1000) * 0.35;
  for (let i = 0; i < len; i++) {
    out[i] = (rng() * 2 - 1) * (i < attN ? (i + 1) / attN : 1) * Math.exp(-(i / sr) / tau);
  }
  filterBiquad(out, sr, 'bandpass', freqHz * (0.82 + 0.38 * f) * (0.95 + rng() * 0.1), q);
  if (hpHz) filterBiquad(out, sr, 'highpass', hpHz, S2);
  fadeEnd(out, sr, 2);
  return normalizePeak(out, 0.9);
}

function synthResonator(
  sr: number,
  rng: () => number,
  baseHz: number,
  ratios: ReadonlyArray<number>,
  baseDecayS: number,
  force: number,
  slope = 0.65,
  detune = 14,
  hpHz = 0
): Float32Array {
  const f = clampF(force);
  const len = Math.max(16, Math.round(Math.max(0.03, baseDecayS * 1.35) * sr));
  const out = new Float32Array(len);
  const attN = Math.max(1, Math.round(0.0004 * sr));
  for (let p = 0; p < ratios.length; p++) {
    const ratio = ratios[p];
    const freq = baseHz * ratio * Math.pow(2, ((rng() * 2 - 1) * detune) / 1200);
    if (freq >= sr * 0.46) continue;
    const tau = Math.max(0.004, baseDecayS / Math.pow(ratio, slope) / 6.9);
    const amp = Math.pow(ratio, -(1.15 - 0.65 * f)) * (0.88 + rng() * 0.24);
    const ph = rng() * TWO_PI * 0.15;
    const w = (TWO_PI * freq) / sr;
    for (let i = 0; i < len; i++) {
      const env = Math.exp(-(i / sr) / tau);
      if (env < 1e-4) break;
      out[i] += Math.sin(w * i + ph) * amp * env * (i < attN ? (i + 1) / attN : 1);
    }
  }
  if (hpHz) filterBiquad(out, sr, 'highpass', hpHz, S2);
  fadeEnd(out, sr, 4);
  return normalizePeak(out, 0.9);
}

function synthThump(
  sr: number,
  rng: () => number,
  startHz: number,
  endHz: number,
  dropMs: number,
  decayS: number,
  force: number,
  partials: ReadonlyArray<number>,
  bodyMix = 0.55
): Float32Array {
  const f = clampF(force);
  const len = Math.max(32, Math.round(Math.max(0.05, decayS * 1.25) * sr));
  const out = new Float32Array(len);
  const attN = Math.max(1, Math.round(0.00045 * sr));
  const dropS = Math.max(0.005, dropMs / 1000);
  const tau = Math.max(0.01, decayS / 5.5);
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    ph += (TWO_PI * startHz * Math.pow(endHz / startHz, Math.min(1, t / dropS))) / sr;
    out[i] = Math.sin(ph) * Math.exp(-t / tau) * (i < attN ? (i + 1) / attN : 1);
  }
  const mix = bodyMix * (0.7 + 0.45 * f);
  for (let p = 0; p < partials.length; p++) {
    const w = (TWO_PI * partials[p] * (0.97 + rng() * 0.06)) / sr;
    const pTau = Math.max(0.006, (decayS * 0.55) / (p + 1.15));
    const amp = mix / Math.pow(p + 1, 0.7);
    for (let i = 0; i < len; i++) {
      const env = Math.exp(-(i / sr) / pTau);
      if (env < 1e-4) break;
      out[i] += Math.sin(w * i) * amp * env * (i < attN ? (i + 1) / attN : 1);
    }
  }
  fadeEnd(out, sr, 5);
  return normalizePeak(out, 0.9);
}

function contourAt(c: SpeedContour, u: number): number {
  return c === 'swell'
    ? Math.sin(u * Math.PI)
    : c === 'fast-start'
      ? Math.pow(1 - u, 0.7)
      : c === 'fast-end'
        ? Math.pow(u, 0.7)
        : 0.75 + 0.25 * Math.sin(u * Math.PI);
}

function synthGrains(
  sr: number,
  rng: () => number,
  durS: number,
  dens0: number,
  grainMs: number,
  freqHz: number,
  q: number,
  contour: SpeedContour,
  hpHz = 0,
  underDb = -14
): Float32Array {
  const dur = Math.max(0.025, durS);
  const len = Math.max(32, Math.round(dur * sr));
  const grains = new Float32Array(len);
  const dens = Math.max(40, Math.min(160, dens0));
  let t = 0;
  while (t < dur - 0.002) {
    const spd = Math.max(0.2, contourAt(contour, t / dur));
    t += Math.max(0.0012, -Math.log(Math.max(1e-4, 1 - rng())) / (dens * (0.45 + 0.9 * spd)));
    if (t >= dur - 0.002) break;
    const gMs = Math.max(1, Math.min(4, grainMs * (0.7 + rng() * 0.6)));
    const gLen = Math.max(4, Math.round((gMs / 1000) * sr));
    const idx = Math.floor(t * sr);
    const amp = (0.12 + 0.88 * Math.pow(rng(), 2.2)) * (0.55 + 0.65 * spd);
    const tau = (gMs / 1000) * 0.35;
    const rN = Math.max(1, Math.round(0.00025 * sr));
    for (let i = 0; i < gLen && idx + i < len; i++) {
      grains[idx + i] += (rng() * 2 - 1) * amp * (i < rN ? (i + 1) / rN : 1) * Math.exp(-(i / sr) / tau);
    }
  }
  filterBiquad(grains, sr, 'bandpass', freqHz, q);
  if (hpHz) filterBiquad(grains, sr, 'highpass', hpHz, S2);
  let gSq = 0;
  for (let i = 0; i < len; i++) gSq += grains[i] * grains[i];
  const gRms = Math.sqrt(gSq / len);
  const uDb = Math.min(-12, underDb);
  if (gRms > 1e-6 && uDb > -60) {
    const sm = new Float32Array(len);
    for (let i = 0; i < len; i++) sm[i] = (rng() * 2 - 1) * contourAt(contour, i / len);
    filterBiquad(sm, sr, 'bandpass', freqHz * 0.9, Math.max(0.6, q * 0.7));
    if (hpHz) filterBiquad(sm, sr, 'highpass', hpHz, S2);
    let sSq = 0;
    for (let i = 0; i < len; i++) sSq += sm[i] * sm[i];
    const sRms = Math.sqrt(sSq / len);
    if (sRms > 1e-6) {
      const sc = (gRms * Math.pow(10, uDb / 20)) / sRms;
      for (let i = 0; i < len; i++) grains[i] += sm[i] * sc;
    }
  }
  fadeEnd(grains, sr, 5);
  return normalizePeak(grains, 0.9);
}

function synthTail(
  sr: number,
  rng: () => number,
  durS: number,
  freqHz: number,
  q: number,
  flt: 'lowpass' | 'bandpass' | 'highpass',
  hpHz = 0
): Float32Array {
  const dur = Math.max(0.025, durS);
  const len = Math.max(32, Math.round(dur * sr));
  const out = new Float32Array(len);
  const attN = Math.max(1, Math.round(0.004 * sr));
  const tau = dur / 5.5;
  for (let i = 0; i < len; i++) {
    out[i] = (rng() * 2 - 1) * (i < attN ? i / attN : 1) * Math.exp(-(i / sr) / tau);
  }
  filterBiquad(out, sr, flt, freqHz, q);
  if (hpHz) filterBiquad(out, sr, 'highpass', hpHz, S2);
  fadeEnd(out, sr, 4);
  return normalizePeak(out, 0.9);
}

// [freq, density, grainMs, tailS, lpHz]
const PP: Record<PaperStock, readonly [number, number, number, number, number]> = {
  sheet: [2650, 95, 2.3, 0.14, 4600],
  card: [1800, 62, 2.8, 0.11, 3900],
  thin: [3450, 135, 1.7, 0.16, 5600],
  stack: [2050, 80, 2.6, 0.18, 4200],
};

// Trim paper level after gentle high-end rolloff (~12–15% quieter overall) so paper sits softly over the room.
const PAPER_GAIN = 0.94;

function shapePaper(samples: Float32Array, sr: number, lpHz: number, tailMs: number): Float32Array {
  filterBiquad(samples, sr, 'lowpass', lpHz, 0.72);
  fadeEnd(samples, sr, tailMs);
  for (let i = 0; i < samples.length; i++) samples[i] *= PAPER_GAIN;
  return samples;
}

const mk = (
  key: string,
  variants: number,
  build: LayerBufferSpec['build']
): LayerBufferSpec => ({ key, variants, build });

export const paper = {
  contact(o: { stock?: PaperStock; force?: number } = {}): LayerBufferSpec {
    const s = o.stock ?? 'sheet';
    const f = clampF(o.force ?? 0.65);
    return mk(`paper:contact:${s}:${quant(f * 100, 15)}`, 4, (sr, _i, r) =>
      shapePaper(synthContact(sr, r, 2.8, PP[s][0] * 1.08, 1.05, f, 300), sr, PP[s][4], 2)
    );
  },
  body(
    o: { stock?: PaperStock; duration?: number; density?: number; contour?: SpeedContour; freqHz?: number } = {}
  ): LayerBufferSpec {
    const s = o.stock ?? 'sheet';
    const p = PP[s];
    const d = o.duration ?? 0.18;
    const dn = o.density ?? p[1];
    const c = o.contour ?? 'swell';
    const hz = o.freqHz ?? p[0];
    return mk(
      `paper:body:${s}:${quant(d * 1000, 20)}:${quant(dn, 15)}:${c}:${quant(hz, 150)}`,
      4,
      (sr, _i, r) => shapePaper(synthGrains(sr, r, d, dn, p[2], hz, 1.1, c, 240, -14), sr, p[4], 5)
    );
  },
  tail(o: { stock?: PaperStock; duration?: number } = {}): LayerBufferSpec {
    const s = o.stock ?? 'sheet';
    const d = o.duration ?? PP[s][3];
    return mk(`paper:tail:${s}:${quant(d * 1000, 20)}`, 3, (sr, _i, r) =>
      shapePaper(synthTail(sr, r, d, PP[s][0] * 0.72, 0.9, 'bandpass', 240), sr, PP[s][4] * 0.85, 4)
    );
  },
};

const WOOD_R = [1, 2.76, 5.4, 8.93] as const;
const METAL_R = [1, 1.59, 2.14, 2.65, 3.16, 3.89] as const;
const GLASS_R = [1, 1.47, 2.09, 2.56, 3.39, 4.08] as const;
const CORK_R = [1, 1.85, 2.92, 4.15] as const;

export const wood = {
  contact(o: { force?: number; freqHz?: number } = {}): LayerBufferSpec {
    const f = clampF(o.force ?? 0.7);
    const hz = o.freqHz ?? 2200;
    return mk(`wood:contact:${quant(f * 100, 15)}:${quant(hz, 150)}`, 4, (sr, _i, r) =>
      synthContact(sr, r, 3, hz, 1, f)
    );
  },
  body(o: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const hz = o.baseHz ?? 240;
    const d = o.decay ?? 0.11;
    const f = clampF(o.force ?? 0.7);
    return mk(`wood:body:${quant(hz, 20)}:${quant(d * 1000, 15)}:${quant(f * 100, 15)}`, 4, (sr, _i, r) =>
      synthResonator(sr, r, hz, WOOD_R, d, f, 0.75, 16)
    );
  },
  tail(o: { duration?: number; freqHz?: number } = {}): LayerBufferSpec {
    const d = o.duration ?? 0.1;
    const hz = o.freqHz ?? 460;
    return mk(`wood:tail:${quant(d * 1000, 15)}:${quant(hz, 50)}`, 3, (sr, _i, r) =>
      synthTail(sr, r, d, hz, 0.85, 'lowpass')
    );
  },
};

export const rubber = {
  contact(o: { force?: number; wet?: boolean } = {}): LayerBufferSpec {
    const f = clampF(o.force ?? 0.8);
    const w = Boolean(o.wet);
    return mk(`rubber:contact:${quant(f * 100, 15)}:${w ? 'wet' : 'dry'}`, 4, (sr, _i, r) =>
      synthContact(sr, r, w ? 4.2 : 3.2, w ? 1050 : 1450, w ? 1.8 : 0.9, f)
    );
  },
  body(o: { startHz?: number; endHz?: number; dropMs?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const s = o.startHz ?? 150;
    const e = o.endHz ?? 72;
    const dr = o.dropMs ?? 20;
    const d = o.decay ?? 0.13;
    const f = clampF(o.force ?? 0.85);
    return mk(`rubber:body:${quant(s, 10)}:${quant(e, 5)}:${quant(d * 1000, 15)}:${quant(f * 100, 15)}`, 4, (sr, _i, r) =>
      synthThump(sr, r, s, e, dr, d, f, [215, 390, 610, 860], 0.6)
    );
  },
  tail(o: { duration?: number } = {}): LayerBufferSpec {
    const d = o.duration ?? 0.08;
    return mk(`rubber:tail:${quant(d * 1000, 15)}`, 3, (sr, _i, r) =>
      synthTail(sr, r, d, 340, 0.75, 'lowpass')
    );
  },
};

export const metal = {
  contact(o: { force?: number; freqHz?: number } = {}): LayerBufferSpec {
    const f = clampF(o.force ?? 0.75);
    const hz = o.freqHz ?? 4200;
    return mk(`metal:contact:${quant(f * 100, 15)}:${quant(hz, 200)}`, 4, (sr, _i, r) =>
      synthContact(sr, r, 1.8, hz, 1.4, f, 400)
    );
  },
  body(o: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const hz = o.baseHz ?? 620;
    const d = o.decay ?? 0.45;
    const f = clampF(o.force ?? 0.75);
    return mk(`metal:body:${quant(hz, 25)}:${quant(d * 1000, 30)}:${quant(f * 100, 15)}`, 4, (sr, _i, r) =>
      synthResonator(sr, r, hz, METAL_R, d, f, 0.5, 12)
    );
  },
  tail(o: { baseHz?: number; duration?: number } = {}): LayerBufferSpec {
    const hz = o.baseHz ?? 1800;
    const d = o.duration ?? 0.35;
    return mk(`metal:tail:${quant(hz, 100)}:${quant(d * 1000, 30)}`, 3, (sr, _i, r) =>
      synthResonator(sr, r, hz, [1, 1.62, 2.34, 3.18], d, 0.45, 0.6, 10, 450)
    );
  },
};

export const glass = {
  contact(o: { force?: number; freqHz?: number } = {}): LayerBufferSpec {
    const f = clampF(o.force ?? 0.65);
    const hz = o.freqHz ?? 5400;
    return mk(`glass:contact:${quant(f * 100, 15)}:${quant(hz, 250)}`, 4, (sr, _i, r) =>
      synthContact(sr, r, 2.2, hz, 1.5, f, 600)
    );
  },
  body(o: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const hz = o.baseHz ?? 2520;
    const d = o.decay ?? 0.9;
    const f = clampF(o.force ?? 0.65);
    return mk(`glass:body:${quant(hz, 50)}:${quant(d * 1000, 50)}:${quant(f * 100, 15)}`, 4, (sr, _i, r) =>
      synthResonator(sr, r, hz, GLASS_R, d, f, 0.42, 10, 450)
    );
  },
  tail(o: { duration?: number; freqHz?: number } = {}): LayerBufferSpec {
    const d = o.duration ?? 0.45;
    const hz = o.freqHz ?? 5200;
    return mk(`glass:tail:${quant(d * 1000, 30)}:${quant(hz, 250)}`, 3, (sr, _i, r) =>
      synthGrains(sr, r, d, 75, 1.8, hz, 2, 'fast-start', 600, -15)
    );
  },
};

export const foil = glass;

export const felt = {
  contact(o: { force?: number } = {}): LayerBufferSpec {
    const f = clampF(o.force ?? 0.6);
    return mk(`felt:contact:${quant(f * 100, 15)}`, 3, (sr, _i, r) =>
      synthContact(sr, r, 4.5, 720, 0.7, f)
    );
  },
  body(o: { decay?: number; force?: number } = {}): LayerBufferSpec {
    const d = o.decay ?? 0.075;
    const f = clampF(o.force ?? 0.65);
    return mk(`felt:body:${quant(d * 1000, 15)}:${quant(f * 100, 15)}`, 3, (sr, _i, r) =>
      synthThump(sr, r, 135, 75, 18, d, f, [220, 360, 520], 0.45)
    );
  },
  tail(o: { duration?: number } = {}): LayerBufferSpec {
    const d = o.duration ?? 0.09;
    return mk(`felt:tail:${quant(d * 1000, 15)}`, 3, (sr, _i, r) =>
      synthTail(sr, r, d, 320, 0.7, 'lowpass')
    );
  },
};

export const cork = {
  contact(o: { force?: number } = {}): LayerBufferSpec {
    const f = clampF(o.force ?? 0.65);
    return mk(`cork:contact:${quant(f * 100, 15)}`, 4, (sr, _i, r) =>
      synthContact(sr, r, 2.6, 1350, 1, f)
    );
  },
  body(o: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const hz = o.baseHz ?? 320;
    const d = o.decay ?? 0.06;
    const f = clampF(o.force ?? 0.65);
    return mk(`cork:body:${quant(hz, 20)}:${quant(d * 1000, 10)}:${quant(f * 100, 15)}`, 4, (sr, _i, r) =>
      synthResonator(sr, r, hz, CORK_R, d, f, 0.85, 18)
    );
  },
  tail(o: { duration?: number } = {}): LayerBufferSpec {
    const d = o.duration ?? 0.055;
    return mk(`cork:tail:${quant(d * 1000, 10)}`, 3, (sr, _i, r) =>
      synthTail(sr, r, d, 620, 0.9, 'bandpass')
    );
  },
};

export const materials = { paper, wood, rubber, metal, glass, foil, felt, cork };

export interface LayerPlayOpts {
  at?: number;
  gain?: number;
  rate?: number;
  semitones?: number;
  gainDb?: number;
  pan?: number;
  filter?: { type: BiquadFilterType; freq: number; endFreq?: number; q?: number };
  dest?: AudioNode;
}

export type FilterSpec = readonly [BiquadFilterType, number, number?, number?];

export interface NoisePlayOpts {
  at?: number;
  duration: number;
  freq: number;
  endFreq?: number;
  q?: number;
  gain: number;
  filterType?: BiquadFilterType;
  attack?: number;
  dest?: AudioNode;
}

export class RecipeContext {
  public readonly ctx: BaseAudioContext;
  public readonly now: number;
  public readonly voice: VoiceHandle;
  private readonly bank: BufferBank;
  private readonly resolveBus?: (space: SpaceMode) => AudioNode;
  private readonly branches = new Map<SpaceMode, GainNode>();

  constructor(
    voice: VoiceHandle,
    bank: BufferBank,
    resolveBus?: (space: SpaceMode) => AudioNode
  ) {
    this.voice = voice;
    this.ctx = voice.ctx;
    this.now = voice.startTime;
    this.bank = bank;
    this.resolveBus = resolveBus;
  }

  public bus(space: SpaceMode): AudioNode {
    if (!this.resolveBus) return this.voice.out;
    let g = this.branches.get(space);
    if (!g) {
      g = this.voice.branch(this.resolveBus(space));
      this.branches.set(space, g);
    }
    return g;
  }

  public buffer(spec: LayerBufferSpec): AudioBuffer {
    return this.bank.getVariant(this.ctx, spec);
  }

  /** Compact positional layer player (identical DSP to layer(spec, opts)). */
  public l(
    spec: LayerBufferSpec,
    gain = 1,
    at = 0,
    semi = 0.6,
    db = 1.5,
    rate0 = 1,
    pan?: number,
    dest?: AudioNode,
    flt?: FilterSpec
  ): void {
    const start = this.now + at;
    const buf = this.bank.getVariant(this.ctx, spec);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const rate = rate0 * varyRate(semi);
    src.playbackRate.setValueAtTime(rate, start);
    const g = this.voice.track(this.ctx.createGain());
    g.gain.setValueAtTime(gain * varyGainDb(db), start);

    let chain: AudioNode = src;
    if (flt) {
      const f = this.voice.track(this.ctx.createBiquadFilter());
      f.type = flt[0];
      f.frequency.setValueAtTime(flt[1], start);
      if (flt[2] && flt[2] !== flt[1]) {
        f.frequency.exponentialRampToValueAtTime(Math.max(20, flt[2]), start + buf.duration / Math.max(0.2, rate));
      }
      if (flt[3] !== undefined) f.Q.setValueAtTime(flt[3], start);
      chain.connect(f);
      chain = f;
    }
    chain.connect(g);
    let out: AudioNode = g;
    if (pan !== undefined && typeof this.ctx.createStereoPanner === 'function') {
      const p = this.voice.track(this.ctx.createStereoPanner());
      p.pan.setValueAtTime(pan, start);
      g.connect(p);
      out = p;
    }
    out.connect(dest ?? this.voice.out);
    const stopAt = start + buf.duration / Math.max(0.2, rate) + 0.005;
    this.voice.trackSource(src, start, stopAt);
    src.start(start);
    src.stop(stopAt);
  }

  public layer(spec: LayerBufferSpec, o: LayerPlayOpts = {}): void {
    this.l(
      spec,
      o.gain,
      o.at,
      o.semitones,
      o.gainDb,
      o.rate,
      o.pan,
      o.dest,
      o.filter ? [o.filter.type, o.filter.freq, o.filter.endFreq, o.filter.q] : undefined
    );
  }

  public landing(
    offsets: ReadonlyArray<number>,
    forces: ReadonlyArray<number>,
    fn: (at: number, force: number, index: number) => void
  ): void {
    let lastAt = -1;
    for (let i = 0; i < offsets.length; i++) {
      let at = offsets[i];
      if (i > 0) at = Math.max(lastAt + 0.004, at + (Math.random() * 2 - 1) * 0.002);
      lastAt = at;
      fn(at, clampF(forces[i] ?? 0.7), i);
    }
  }

  public noise(o: NoisePlayOpts): void {
    const start = this.now + (o.at ?? 0);
    const dur = Math.max(0.004, o.duration);
    const buf = getWhiteNoise(this.ctx);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const f = this.voice.track(this.ctx.createBiquadFilter());
    f.type = o.filterType ?? 'bandpass';
    const f0 = Math.max(20, o.freq);
    const f1 = Math.max(20, o.endFreq ?? o.freq);
    f.frequency.setValueAtTime(f0, start);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, start + dur);
    if (o.q !== undefined) f.Q.setValueAtTime(o.q, start);

    const g = this.voice.track(this.ctx.createGain());
    const att = Math.min(dur * 0.45, Math.max(0.0002, o.attack ?? Math.min(0.0005, dur * 0.22)));
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(Math.max(0.0001, o.gain), start + att);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(f);
    f.connect(g);
    g.connect(o.dest ?? this.voice.out);
    const stopAt = start + dur + 0.006;
    this.voice.trackSource(src, start, stopAt);
    src.start(start, Math.random() * Math.max(0.01, buf.duration - 0.01));
    src.stop(stopAt);
  }

  public pan(from: number, to: number, duration: number, at = 0): AudioNode {
    if (typeof this.ctx.createStereoPanner !== 'function') return this.voice.out;
    const start = this.now + at;
    const p = this.voice.track(this.ctx.createStereoPanner());
    p.pan.setValueAtTime(from, start);
    p.pan.linearRampToValueAtTime(to, start + Math.max(0.005, duration));
    p.connect(this.voice.out);
    return p;
  }
}
