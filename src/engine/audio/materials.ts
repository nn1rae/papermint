import { BufferBank, getWhiteNoise, type LayerBufferSpec } from './buffers';
import type { SpaceMode } from './graph';
import { varyGainDb, varyRate } from './variation';
import type { VoiceHandle } from './voices';

export type PaperStock = 'sheet' | 'card' | 'thin' | 'stack';
export type SpeedContour = 'even' | 'swell' | 'fast-start' | 'fast-end';

const TWO_PI = Math.PI * 2;

// --- Small plain-JS DSP helpers for precomputed buffers ---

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

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  const a0 = 1 + alpha;
  const a1 = -2 * cos;
  const a2 = 1 - alpha;

  if (type === 'lowpass') {
    b0 = (1 - cos) / 2;
    b1 = 1 - cos;
    b2 = (1 - cos) / 2;
  } else if (type === 'highpass') {
    b0 = (1 + cos) / 2;
    b1 = -(1 + cos);
    b2 = (1 + cos) / 2;
  } else {
    b0 = alpha;
    b1 = 0;
    b2 = -alpha;
  }

  const nb0 = b0 / a0;
  const nb1 = b1 / a0;
  const nb2 = b2 / a0;
  const na1 = a1 / a0;
  const na2 = a2 / a0;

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

/** Fade out the last few milliseconds so no precomputed buffer ends with a DC click. */
export function fadeEnd(samples: Float32Array, sr: number, tailMs = 3): void {
  const n = Math.min(samples.length, Math.max(1, Math.round((tailMs / 1000) * sr)));
  const start = samples.length - n;
  for (let i = 0; i < n; i++) {
    samples[start + i] *= 1 - i / n;
  }
}

function clampForce(force: number): number {
  return Math.max(0.1, Math.min(1, force));
}

function quant(v: number, step = 10): number {
  return Math.round(v / step) * step;
}

// --- Section 5 Synthesis Primitives ---

interface ContactOpts {
  durationMs: number;
  freqHz: number;
  q: number;
  force: number;
  highpassHz?: number;
}

/**
 * Contact exciter (1 to 5 ms): reaches full strength within <= 0.5 ms.
 * Harder force shortens the contact and pushes brightness higher.
 */
function synthContact(sr: number, rng: () => number, opts: ContactOpts): Float32Array {
  const f = clampForce(opts.force);
  const durMs = Math.max(1, Math.min(6, opts.durationMs * (1.25 - 0.45 * f)));
  const len = Math.max(8, Math.round(((durMs + 4) / 1000) * sr));
  const out = new Float32Array(len);
  const attackN = Math.max(1, Math.min(Math.round(0.00035 * sr), Math.floor(len / 4)));
  const decayTau = (durMs / 1000) * 0.35;

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const rise = i < attackN ? (i + 1) / attackN : 1;
    const env = rise * Math.exp(-t / decayTau);
    out[i] = (rng() * 2 - 1) * env;
  }

  const brightFreq = opts.freqHz * (0.82 + 0.38 * f) * (0.95 + rng() * 0.1);
  filterBiquad(out, sr, 'bandpass', brightFreq, opts.q);
  if (opts.highpassHz) filterBiquad(out, sr, 'highpass', opts.highpassHz, Math.SQRT1_2);
  fadeEnd(out, sr, 2);
  return normalizePeak(out, 0.9);
}

interface ResonatorOpts {
  baseHz: number;
  ratios: ReadonlyArray<number>;
  baseDecayS: number;
  decaySlope?: number;
  force: number;
  detuneCents?: number;
  highpassHz?: number;
}

/**
 * Damped inharmonic resonator (4 to 8 partials).
 * High partials die sooner; harder force adds more high-partial energy.
 */
function synthResonator(sr: number, rng: () => number, opts: ResonatorOpts): Float32Array {
  const f = clampForce(opts.force);
  const slope = opts.decaySlope ?? 0.65;
  const detune = opts.detuneCents ?? 14;
  const totalS = Math.max(0.03, opts.baseDecayS * 1.35);
  const len = Math.max(16, Math.round(totalS * sr));
  const out = new Float32Array(len);
  const attackN = Math.max(1, Math.round(0.0004 * sr)); // <= 0.5 ms full onset

  for (let p = 0; p < opts.ratios.length; p++) {
    const ratio = opts.ratios[p];
    const cents = (rng() * 2 - 1) * detune;
    const freq = opts.baseHz * ratio * Math.pow(2, cents / 1200);
    if (freq >= sr * 0.46) continue;

    // Higher partials decay faster
    const decay = opts.baseDecayS / Math.pow(ratio, slope);
    const tau = Math.max(0.004, decay / 6.9); // -60 dB at ~decay seconds
    // Force tilts energy into higher partials (not just louder)
    const brightTilt = Math.pow(ratio, -(1.15 - 0.65 * f));
    const amp = brightTilt * (0.88 + rng() * 0.24);
    const phase = rng() * TWO_PI * 0.15;
    const omega = (TWO_PI * freq) / sr;

    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const env = Math.exp(-t / tau);
      if (env < 1e-4) break;
      const rise = i < attackN ? (i + 1) / attackN : 1;
      out[i] += Math.sin(omega * i + phase) * amp * env * rise;
    }
  }

  if (opts.highpassHz) filterBiquad(out, sr, 'highpass', opts.highpassHz, Math.SQRT1_2);
  fadeEnd(out, sr, 4);
  return normalizePeak(out, 0.9);
}

interface ThumpOpts {
  startHz: number;
  endHz: number;
  dropMs: number;
  decayS: number;
  force: number;
  /** Upper body partials (180..900 Hz) so weight carries on phone speakers. */
  bodyPartialsHz: ReadonlyArray<number>;
  bodyMix?: number;
}

/**
 * Physical body thump: rapid pitch drop (e.g. 150 -> 75 Hz in 20 ms)
 * plus damped wood/rubber partials between 180 and 900 Hz.
 */
function synthThump(sr: number, rng: () => number, opts: ThumpOpts): Float32Array {
  const f = clampForce(opts.force);
  const len = Math.max(32, Math.round(Math.max(0.05, opts.decayS * 1.25) * sr));
  const out = new Float32Array(len);
  const attackN = Math.max(1, Math.round(0.00045 * sr));
  const dropS = Math.max(0.005, opts.dropMs / 1000);
  const tau = Math.max(0.01, opts.decayS / 5.5);

  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const k = Math.min(1, t / dropS);
    const freq = opts.startHz * Math.pow(opts.endHz / opts.startHz, k);
    phase += (TWO_PI * freq) / sr;
    const rise = i < attackN ? (i + 1) / attackN : 1;
    out[i] = Math.sin(phase) * Math.exp(-t / tau) * rise;
  }

  // Layer 180..900 Hz body partials for tactile wood/rubber character & phone-speaker weight
  const mix = (opts.bodyMix ?? 0.55) * (0.7 + 0.45 * f);
  for (let p = 0; p < opts.bodyPartialsHz.length; p++) {
    const freq = opts.bodyPartialsHz[p] * (0.97 + rng() * 0.06);
    const pTau = Math.max(0.006, (opts.decayS * 0.55) / (p + 1.15));
    const amp = mix / Math.pow(p + 1, 0.7);
    const omega = (TWO_PI * freq) / sr;
    for (let i = 0; i < len; i++) {
      const env = Math.exp(-(i / sr) / pTau);
      if (env < 1e-4) break;
      const rise = i < attackN ? (i + 1) / attackN : 1;
      out[i] += Math.sin(omega * i) * amp * env * rise;
    }
  }

  fadeEnd(out, sr, 5);
  return normalizePeak(out, 0.9);
}

interface GrainOpts {
  durationS: number;
  densityPerS: number; // 40..150 snaps/s
  grainMs: number; // 1..4 ms each
  freqHz: number;
  endFreqHz?: number;
  q: number;
  contour?: SpeedContour;
  highpassHz?: number;
  /** Smooth noise underlay relative to grains in dB (clamped <= -12 dB per brief §5). */
  underlayDb?: number;
}

function contourAt(contour: SpeedContour, u: number): number {
  if (contour === 'swell') return Math.sin(u * Math.PI);
  if (contour === 'fast-start') return Math.pow(1 - u, 0.7);
  if (contour === 'fast-end') return Math.pow(u, 0.7);
  return 0.75 + 0.25 * Math.sin(u * Math.PI);
}

/**
 * Paper, foil, ink and thread grain cloud:
 * 40-150 snaps/s, 1-4 ms each, random intervals, many weak and a few strong,
 * smooth noise underlay guaranteed at least 12 dB below the grains.
 */
function synthGrains(sr: number, rng: () => number, opts: GrainOpts): Float32Array {
  const dur = Math.max(0.025, opts.durationS);
  const len = Math.max(32, Math.round(dur * sr));
  const grains = new Float32Array(len);
  const density = Math.max(40, Math.min(160, opts.densityPerS));
  const contour = opts.contour ?? 'swell';

  let t = 0;
  while (t < dur - 0.002) {
    const u = t / dur;
    const speed = Math.max(0.2, contourAt(contour, u));
    // Poisson-like random interval scaled by local movement speed
    const meanGap = 1 / (density * (0.45 + 0.9 * speed));
    const gap = -Math.log(Math.max(1e-4, 1 - rng())) * meanGap;
    t += Math.max(0.0012, gap);
    if (t >= dur - 0.002) break;

    const gMs = Math.max(1, Math.min(4, opts.grainMs * (0.7 + rng() * 0.6)));
    const gLen = Math.max(4, Math.round((gMs / 1000) * sr));
    const startIdx = Math.floor(t * sr);
    // Heavy-tailed amplitude: many weak grains and a few strong snaps
    const amp = (0.12 + 0.88 * Math.pow(rng(), 2.2)) * (0.55 + 0.65 * speed);
    const tau = (gMs / 1000) * 0.35;
    const riseN = Math.max(1, Math.round(0.00025 * sr));

    for (let i = 0; i < gLen && startIdx + i < len; i++) {
      const rise = i < riseN ? (i + 1) / riseN : 1;
      const env = rise * Math.exp(-(i / sr) / tau);
      grains[startIdx + i] += (rng() * 2 - 1) * amp * env;
    }
  }

  // Shape grains with bandpass (average of start/end brightness; live filter can sweep further)
  const midFreq = opts.endFreqHz ? Math.sqrt(opts.freqHz * opts.endFreqHz) : opts.freqHz;
  filterBiquad(grains, sr, 'bandpass', midFreq, opts.q);
  if (opts.highpassHz) filterBiquad(grains, sr, 'highpass', opts.highpassHz, Math.SQRT1_2);

  // Compute grain RMS so smooth noise underlay stays at least 12 dB below grains
  let gSq = 0;
  for (let i = 0; i < len; i++) gSq += grains[i] * grains[i];
  const grainRms = Math.sqrt(gSq / len);

  const underlayDb = Math.min(-12, opts.underlayDb ?? -14);
  if (grainRms > 1e-6 && underlayDb > -60) {
    const smooth = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const u = i / len;
      smooth[i] = (rng() * 2 - 1) * contourAt(contour, u);
    }
    filterBiquad(smooth, sr, 'bandpass', midFreq * 0.9, Math.max(0.6, opts.q * 0.7));
    if (opts.highpassHz) filterBiquad(smooth, sr, 'highpass', opts.highpassHz, Math.SQRT1_2);
    let sSq = 0;
    for (let i = 0; i < len; i++) sSq += smooth[i] * smooth[i];
    const sRms = Math.sqrt(sSq / len);
    if (sRms > 1e-6) {
      const targetRms = grainRms * Math.pow(10, underlayDb / 20);
      const scale = targetRms / sRms;
      for (let i = 0; i < len; i++) grains[i] += smooth[i] * scale;
    }
  }

  fadeEnd(grains, sr, 5);
  return normalizePeak(grains, 0.9);
}

interface TailOpts {
  durationS: number;
  freqHz: number;
  q: number;
  filter: 'lowpass' | 'bandpass' | 'highpass';
  highpassHz?: number;
}

/** Shaped surface damping or decay tail. */
function synthTail(sr: number, rng: () => number, opts: TailOpts): Float32Array {
  const dur = Math.max(0.025, opts.durationS);
  const len = Math.max(32, Math.round(dur * sr));
  const out = new Float32Array(len);
  const attackN = Math.max(1, Math.round(0.004 * sr));
  const tau = dur / 5.5;

  for (let i = 0; i < len; i++) {
    const rise = i < attackN ? i / attackN : 1;
    out[i] = (rng() * 2 - 1) * rise * Math.exp(-(i / sr) / tau);
  }
  filterBiquad(out, sr, opts.filter, opts.freqHz, opts.q);
  if (opts.highpassHz) filterBiquad(out, sr, 'highpass', opts.highpassHz, Math.SQRT1_2);
  fadeEnd(out, sr, 4);
  return normalizePeak(out, 0.9);
}

// --- Material Toolkits: contact, body, tail for all 7 materials ---

const PAPER_PROFILES: Record<
  PaperStock,
  { freq: number; density: number; grainMs: number; tailS: number }
> = {
  sheet: { freq: 2900, density: 95, grainMs: 2.2, tailS: 0.14 },
  card: { freq: 1850, density: 62, grainMs: 2.8, tailS: 0.11 },
  thin: { freq: 3900, density: 135, grainMs: 1.6, tailS: 0.16 },
  stack: { freq: 2100, density: 80, grainMs: 2.6, tailS: 0.18 },
};

export const paper = {
  contact(opts: { stock?: PaperStock; force?: number } = {}): LayerBufferSpec {
    const stock = opts.stock ?? 'sheet';
    const force = clampForce(opts.force ?? 0.65);
    const p = PAPER_PROFILES[stock];
    return {
      key: `paper:contact:${stock}:${quant(force * 100, 15)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthContact(sr, rng, {
          durationMs: 2.4,
          freqHz: p.freq * 1.15,
          q: 1.1,
          force,
          highpassHz: 320,
        }),
    };
  },
  body(opts: {
    stock?: PaperStock;
    duration?: number;
    density?: number;
    contour?: SpeedContour;
    freqHz?: number;
  } = {}): LayerBufferSpec {
    const stock = opts.stock ?? 'sheet';
    const p = PAPER_PROFILES[stock];
    const duration = opts.duration ?? 0.18;
    const density = opts.density ?? p.density;
    const contour = opts.contour ?? 'swell';
    const freqHz = opts.freqHz ?? p.freq;
    return {
      key: `paper:body:${stock}:${quant(duration * 1000, 20)}:${quant(density, 15)}:${contour}:${quant(freqHz, 150)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthGrains(sr, rng, {
          durationS: duration,
          densityPerS: density,
          grainMs: p.grainMs,
          freqHz,
          q: 1.15,
          contour,
          highpassHz: 260,
          underlayDb: -14,
        }),
    };
  },
  tail(opts: { stock?: PaperStock; duration?: number } = {}): LayerBufferSpec {
    const stock = opts.stock ?? 'sheet';
    const p = PAPER_PROFILES[stock];
    const duration = opts.duration ?? p.tailS;
    return {
      key: `paper:tail:${stock}:${quant(duration * 1000, 20)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthTail(sr, rng, {
          durationS: duration,
          freqHz: p.freq * 0.72,
          q: 0.9,
          filter: 'bandpass',
          highpassHz: 240,
        }),
    };
  },
};

/** Wood bar inharmonic ratios from brief §5: 1, 2.76, 5.40, 8.93. */
const WOOD_RATIOS = [1, 2.76, 5.4, 8.93] as const;

export const wood = {
  contact(opts: { force?: number; freqHz?: number } = {}): LayerBufferSpec {
    const force = clampForce(opts.force ?? 0.7);
    const freqHz = opts.freqHz ?? 2200;
    return {
      key: `wood:contact:${quant(force * 100, 15)}:${quant(freqHz, 150)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthContact(sr, rng, { durationMs: 3.0, freqHz, q: 1.0, force }),
    };
  },
  body(opts: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const baseHz = opts.baseHz ?? 240;
    const decay = opts.decay ?? 0.11;
    const force = clampForce(opts.force ?? 0.7);
    return {
      key: `wood:body:${quant(baseHz, 20)}:${quant(decay * 1000, 15)}:${quant(force * 100, 15)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthResonator(sr, rng, {
          baseHz,
          ratios: WOOD_RATIOS,
          baseDecayS: decay,
          decaySlope: 0.75,
          force,
          detuneCents: 16,
        }),
    };
  },
  tail(opts: { duration?: number; freqHz?: number } = {}): LayerBufferSpec {
    const duration = opts.duration ?? 0.1;
    const freqHz = opts.freqHz ?? 460;
    return {
      key: `wood:tail:${quant(duration * 1000, 15)}:${quant(freqHz, 50)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthTail(sr, rng, { durationS: duration, freqHz, q: 0.85, filter: 'lowpass' }),
    };
  },
};

export const rubber = {
  contact(opts: { force?: number; wet?: boolean } = {}): LayerBufferSpec {
    const force = clampForce(opts.force ?? 0.8);
    const wet = Boolean(opts.wet);
    return {
      key: `rubber:contact:${quant(force * 100, 15)}:${wet ? 'wet' : 'dry'}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthContact(sr, rng, {
          durationMs: wet ? 4.2 : 3.2,
          freqHz: wet ? 1050 : 1450,
          q: wet ? 1.8 : 0.9,
          force,
        }),
    };
  },
  body(opts: {
    startHz?: number;
    endHz?: number;
    dropMs?: number;
    decay?: number;
    force?: number;
  } = {}): LayerBufferSpec {
    const startHz = opts.startHz ?? 150;
    const endHz = opts.endHz ?? 72;
    const dropMs = opts.dropMs ?? 20;
    const decay = opts.decay ?? 0.13;
    const force = clampForce(opts.force ?? 0.85);
    return {
      key: `rubber:body:${quant(startHz, 10)}:${quant(endHz, 5)}:${quant(decay * 1000, 15)}:${quant(force * 100, 15)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthThump(sr, rng, {
          startHz,
          endHz,
          dropMs,
          decayS: decay,
          force,
          bodyPartialsHz: [215, 390, 610, 860],
          bodyMix: 0.6,
        }),
    };
  },
  tail(opts: { duration?: number } = {}): LayerBufferSpec {
    const duration = opts.duration ?? 0.08;
    return {
      key: `rubber:tail:${quant(duration * 1000, 15)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthTail(sr, rng, { durationS: duration, freqHz: 340, q: 0.75, filter: 'lowpass' }),
    };
  },
};

const METAL_RATIOS = [1, 1.59, 2.14, 2.65, 3.16, 3.89] as const;

export const metal = {
  contact(opts: { force?: number; freqHz?: number } = {}): LayerBufferSpec {
    const force = clampForce(opts.force ?? 0.75);
    const freqHz = opts.freqHz ?? 4200;
    return {
      key: `metal:contact:${quant(force * 100, 15)}:${quant(freqHz, 200)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthContact(sr, rng, { durationMs: 1.8, freqHz, q: 1.4, force, highpassHz: 400 }),
    };
  },
  body(opts: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const baseHz = opts.baseHz ?? 620;
    const decay = opts.decay ?? 0.45;
    const force = clampForce(opts.force ?? 0.75);
    return {
      key: `metal:body:${quant(baseHz, 25)}:${quant(decay * 1000, 30)}:${quant(force * 100, 15)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthResonator(sr, rng, {
          baseHz,
          ratios: METAL_RATIOS,
          baseDecayS: decay,
          decaySlope: 0.5,
          force,
          detuneCents: 12,
        }),
    };
  },
  tail(opts: { baseHz?: number; duration?: number } = {}): LayerBufferSpec {
    const baseHz = opts.baseHz ?? 1800;
    const duration = opts.duration ?? 0.35;
    return {
      key: `metal:tail:${quant(baseHz, 100)}:${quant(duration * 1000, 30)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthResonator(sr, rng, {
          baseHz,
          ratios: [1, 1.62, 2.34, 3.18],
          baseDecayS: duration,
          decaySlope: 0.6,
          force: 0.45,
          detuneCents: 10,
          highpassHz: 450,
        }),
    };
  },
};

/** Thin glass / foil ratios from brief §5: 1, 1.47, 2.09, 2.56, 3.39, 4.08 from ~2.5 kHz. */
const GLASS_FOIL_RATIOS = [1, 1.47, 2.09, 2.56, 3.39, 4.08] as const;

export const glass = {
  contact(opts: { force?: number; freqHz?: number } = {}): LayerBufferSpec {
    const force = clampForce(opts.force ?? 0.65);
    const freqHz = opts.freqHz ?? 5400;
    return {
      key: `glass:contact:${quant(force * 100, 15)}:${quant(freqHz, 250)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthContact(sr, rng, { durationMs: 2.2, freqHz, q: 1.5, force, highpassHz: 600 }),
    };
  },
  body(opts: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const baseHz = opts.baseHz ?? 2520;
    const decay = opts.decay ?? 0.9;
    const force = clampForce(opts.force ?? 0.65);
    return {
      key: `glass:body:${quant(baseHz, 50)}:${quant(decay * 1000, 50)}:${quant(force * 100, 15)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthResonator(sr, rng, {
          baseHz,
          ratios: GLASS_FOIL_RATIOS,
          baseDecayS: decay,
          decaySlope: 0.42,
          force,
          detuneCents: 10,
          highpassHz: 450,
        }),
    };
  },
  tail(opts: { duration?: number; freqHz?: number } = {}): LayerBufferSpec {
    const duration = opts.duration ?? 0.45;
    const freqHz = opts.freqHz ?? 5200;
    return {
      key: `glass:tail:${quant(duration * 1000, 30)}:${quant(freqHz, 250)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthGrains(sr, rng, {
          durationS: duration,
          densityPerS: 75,
          grainMs: 1.8,
          freqHz,
          q: 2.0,
          contour: 'fast-start',
          highpassHz: 600,
          underlayDb: -15,
        }),
    };
  },
};

/** Foil shares the thin-glass inharmonic family with grain-based shimmer contact/tail. */
export const foil = glass;

export const felt = {
  contact(opts: { force?: number } = {}): LayerBufferSpec {
    const force = clampForce(opts.force ?? 0.6);
    return {
      key: `felt:contact:${quant(force * 100, 15)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthContact(sr, rng, { durationMs: 4.5, freqHz: 720, q: 0.7, force }),
    };
  },
  body(opts: { decay?: number; force?: number } = {}): LayerBufferSpec {
    const decay = opts.decay ?? 0.075;
    const force = clampForce(opts.force ?? 0.65);
    return {
      key: `felt:body:${quant(decay * 1000, 15)}:${quant(force * 100, 15)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthThump(sr, rng, {
          startHz: 135,
          endHz: 75,
          dropMs: 18,
          decayS: decay,
          force,
          bodyPartialsHz: [220, 360, 520],
          bodyMix: 0.45,
        }),
    };
  },
  tail(opts: { duration?: number } = {}): LayerBufferSpec {
    const duration = opts.duration ?? 0.09;
    return {
      key: `felt:tail:${quant(duration * 1000, 15)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthTail(sr, rng, { durationS: duration, freqHz: 320, q: 0.7, filter: 'lowpass' }),
    };
  },
};

const CORK_RATIOS = [1, 1.85, 2.92, 4.15] as const;

export const cork = {
  contact(opts: { force?: number } = {}): LayerBufferSpec {
    const force = clampForce(opts.force ?? 0.65);
    return {
      key: `cork:contact:${quant(force * 100, 15)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthContact(sr, rng, { durationMs: 2.6, freqHz: 1350, q: 1.0, force }),
    };
  },
  body(opts: { baseHz?: number; decay?: number; force?: number } = {}): LayerBufferSpec {
    const baseHz = opts.baseHz ?? 320;
    const decay = opts.decay ?? 0.06;
    const force = clampForce(opts.force ?? 0.65);
    return {
      key: `cork:body:${quant(baseHz, 20)}:${quant(decay * 1000, 10)}:${quant(force * 100, 15)}`,
      variants: 4,
      build: (sr, _i, rng) =>
        synthResonator(sr, rng, {
          baseHz,
          ratios: CORK_RATIOS,
          baseDecayS: decay,
          decaySlope: 0.85,
          force,
          detuneCents: 18,
        }),
    };
  },
  tail(opts: { duration?: number } = {}): LayerBufferSpec {
    const duration = opts.duration ?? 0.055;
    return {
      key: `cork:tail:${quant(duration * 1000, 10)}`,
      variants: 3,
      build: (sr, _i, rng) =>
        synthTail(sr, rng, { durationS: duration, freqHz: 620, q: 0.9, filter: 'bandpass' }),
    };
  },
};

export const materials = { paper, wood, rubber, metal, glass, foil, felt, cork };

// --- Recipe Context: makes every cue read like a short recipe ---

export interface LayerPlayOpts {
  at?: number;
  gain?: number;
  rate?: number;
  /** Random pitch jitter in ±semitones (default 0.6). */
  semitones?: number;
  /** Random level jitter in ±dB (default 1.5). */
  gainDb?: number;
  pan?: number;
  filter?: { type: BiquadFilterType; freq: number; endFreq?: number; q?: number };
  dest?: AudioNode;
}

export interface NoisePlayOpts {
  at?: number;
  duration: number;
  freq: number;
  endFreq?: number;
  q?: number;
  gain: number;
  filterType?: BiquadFilterType;
  /** Crisp onset (<= 0.5 ms) vs shaped swell. */
  attack?: number;
  dest?: AudioNode;
}

export interface TonePlayOpts {
  at?: number;
  duration: number;
  from: number;
  to?: number;
  type?: OscillatorType;
  gain: number;
  attack?: number;
  dest?: AudioNode;
}

/**
 * Short recipe builder bound to one VoiceHandle. Every source and intermediate node
 * created through RecipeContext is tracked and released cleanly when the voice ends.
 */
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

  /** Returns a voice-tracked output routed to a specific space bus (e.g. 'claim' or 'room'). */
  public bus(space: SpaceMode): AudioNode {
    if (!this.resolveBus) return this.voice.out;
    let g = this.branches.get(space);
    if (!g) {
      g = this.voice.branch(this.resolveBus(space));
      this.branches.set(space, g);
    }
    return g;
  }

  /** Fetches a precomputed non-repeating layer buffer from the shared BufferBank. */
  public buffer(spec: LayerBufferSpec): AudioBuffer {
    return this.bank.getVariant(this.ctx, spec);
  }

  /** Plays a non-repeating precomputed material layer with small rate/level variation. */
  public layer(spec: LayerBufferSpec, opts: LayerPlayOpts = {}): void {
    const start = this.now + (opts.at ?? 0);
    const buf = this.bank.getVariant(this.ctx, spec);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const rate = (opts.rate ?? 1) * varyRate(opts.semitones ?? 0.6);
    src.playbackRate.setValueAtTime(rate, start);

    const level = (opts.gain ?? 1) * varyGainDb(opts.gainDb ?? 1.5);
    const gain = this.voice.track(this.ctx.createGain());
    gain.gain.setValueAtTime(level, start);

    let chain: AudioNode = src;
    if (opts.filter) {
      const flt = this.voice.track(this.ctx.createBiquadFilter());
      flt.type = opts.filter.type;
      flt.frequency.setValueAtTime(opts.filter.freq, start);
      if (opts.filter.endFreq && opts.filter.endFreq !== opts.filter.freq) {
        flt.frequency.exponentialRampToValueAtTime(
          Math.max(20, opts.filter.endFreq),
          start + buf.duration / Math.max(0.2, rate)
        );
      }
      if (opts.filter.q !== undefined) flt.Q.setValueAtTime(opts.filter.q, start);
      chain.connect(flt);
      chain = flt;
    }

    chain.connect(gain);
    let outNode: AudioNode = gain;
    if (opts.pan !== undefined && typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.voice.track(this.ctx.createStereoPanner());
      panner.pan.setValueAtTime(opts.pan, start);
      gain.connect(panner);
      outNode = panner;
    }
    outNode.connect(opts.dest ?? this.voice.out);

    const stopAt = start + buf.duration / Math.max(0.2, rate) + 0.005;
    this.voice.trackSource(src, start, stopAt);
    src.start(start);
    src.stop(stopAt);
  }

  /**
   * Schedules 2 to 4 uneven contacts (4 to 35 ms apart, never evenly spaced).
   * Offsets are in seconds relative to cue start; slight organic jitter prevents mechanical spacing.
   */
  public landing(
    offsets: ReadonlyArray<number>,
    forces: ReadonlyArray<number>,
    fn: (at: number, force: number, index: number) => void
  ): void {
    let lastAt = -1;
    for (let i = 0; i < offsets.length; i++) {
      let at = offsets[i];
      if (i > 0) {
        // Keep 4..35 ms uneven gap with tiny organic jitter
        const jitter = (Math.random() * 2 - 1) * 0.002;
        at = Math.max(lastAt + 0.004, at + jitter);
      }
      lastAt = at;
      fn(at, clampForce(forces[i] ?? 0.7), i);
    }
  }

  /** Plays a filtered noise slice from the reused shared noise buffer (zero per-cue buffer allocation). */
  public noise(opts: NoisePlayOpts): void {
    const start = this.now + (opts.at ?? 0);
    const dur = Math.max(0.004, opts.duration);
    const buf = getWhiteNoise(this.ctx);

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = this.voice.track(this.ctx.createBiquadFilter());
    filter.type = opts.filterType ?? 'bandpass';
    const fStart = Math.max(20, opts.freq);
    const fEnd = Math.max(20, opts.endFreq ?? opts.freq);
    filter.frequency.setValueAtTime(fStart, start);
    if (fEnd !== fStart) {
      filter.frequency.exponentialRampToValueAtTime(fEnd, start + dur);
    }
    if (opts.q !== undefined) filter.Q.setValueAtTime(opts.q, start);

    const gain = this.voice.track(this.ctx.createGain());
    const attackS = opts.attack ?? Math.min(0.0005, dur * 0.22);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(Math.max(0.0001, opts.gain), start + attackS);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(opts.dest ?? this.voice.out);

    const offset = Math.random() * Math.max(0.01, buf.duration - 0.01);
    const stopAt = start + dur + 0.006;
    this.voice.trackSource(src, start, stopAt);
    src.start(start, offset);
    src.stop(stopAt);
  }

  /** Plays a tracked oscillator with clean start/stop and guaranteed release. */
  public tone(opts: TonePlayOpts): void {
    const start = this.now + (opts.at ?? 0);
    const dur = Math.max(0.005, opts.duration);
    const osc = this.ctx.createOscillator();
    const gain = this.voice.track(this.ctx.createGain());

    osc.type = opts.type ?? 'sine';
    const f0 = Math.max(20, opts.from);
    const f1 = Math.max(20, opts.to ?? opts.from);
    osc.frequency.setValueAtTime(f0, start);
    if (f1 !== f0) {
      osc.frequency.exponentialRampToValueAtTime(f1, start + dur * 0.85);
    }

    const attackS = opts.attack ?? Math.min(0.008, dur * 0.25);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(Math.max(0.0001, opts.gain), start + attackS);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(gain);
    gain.connect(opts.dest ?? this.voice.out);

    const stopAt = start + dur + 0.01;
    this.voice.trackSource(osc, start, stopAt);
    osc.start(start);
    osc.stop(stopAt);
  }

  /** Creates a tracked stereo panner sweeping from -> to across duration, released with the voice. */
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
