import type { Paper } from '../audio';
import { soundEngine } from '../audio';
import type { LayerBufferSpec } from './buffers';
import { materials, type RecipeContext } from './materials';
import { dbToGain, varyRate } from './variation';

export type CueVersion = 'A' | 'B';

type CueRunner = Pick<typeof soundEngine, 'playCue'>;

const TWO_PI = Math.PI * 2;

// --- Exact void-window CSS curve: cubic-bezier(0.5, 0, 0.3, 1) ---

function bezierX(s: number): number {
  const inv = 1 - s;
  return 3 * inv * inv * s * 0.5 + 3 * inv * s * s * 0.3 + s * s * s;
}

function bezierDX(s: number): number {
  const inv = 1 - s;
  return 1.5 * inv * inv + 1.8 * inv * s - 1.5 * s * s + 1.2 * s * s;
}

function bezierY(s: number): number {
  return 3 * s * s - 2 * s * s * s;
}

function bezierDY(s: number): number {
  return 6 * s * (1 - s);
}

/** Maps normalized wipe time u in [0, 1] to edge progress p in [0, 1]. */
function voidWipePos(u: number): number {
  const clamped = Math.max(0, Math.min(1, u));
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = 0.5 * (lo + hi);
    if (bezierX(mid) < clamped) lo = mid;
    else hi = mid;
  }
  return bezierY(0.5 * (lo + hi));
}

/** Maps normalized edge progress p in [0, 1] to normalized time u in [0, 1]. */
function voidWipeTimeForPos(p: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = 0.5 * (lo + hi);
    if (bezierY(mid) < clamped) lo = mid;
    else hi = mid;
  }
  return bezierX(0.5 * (lo + hi));
}

/** Normalized instantaneous speed (0..1) of void-window at normalized time u. */
function voidWipeSpeed(u: number): number {
  const clamped = Math.max(0.002, Math.min(0.998, u));
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 12; i++) {
    const mid = 0.5 * (lo + hi);
    if (bezierX(mid) < clamped) lo = mid;
    else hi = mid;
  }
  const s = 0.5 * (lo + hi);
  const dx = Math.max(0.15, bezierDX(s));
  return Math.max(0.08, Math.min(1, bezierDY(s) / dx / 2.5));
}

// --- Local DSP helpers for custom precomputed layers ---

function biquadInPlace(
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

function normalize(samples: Float32Array, target = 0.9): Float32Array {
  let pk = 0;
  for (let i = 0; i < samples.length; i++) {
    const a = Math.abs(samples[i]);
    if (a > pk) pk = a;
  }
  if (pk > 1e-9) {
    const s = target / pk;
    for (let i = 0; i < samples.length; i++) samples[i] *= s;
  }
  return samples;
}

function fadeTail(samples: Float32Array, sr: number, ms = 5): void {
  const n = Math.min(samples.length, Math.max(1, Math.round((ms / 1000) * sr)));
  const start = samples.length - n;
  for (let i = 0; i < n; i++) samples[start + i] *= 1 - i / n;
}

/**
 * Dead, physical Proof impact body: combines a fast sub-200 Hz desk/mat thump
 * with heavily damped broadband wood/rubber modes (340..1800 Hz) and crisp dry slap
 * so weight carries on phone speakers with zero pitched "bongo" ring.
 */
function proofBodySpec(opts: {
  key: string;
  startHz: number;
  endHz: number;
  dropMs: number;
  decayS: number;
  lowWeight?: number;
  woodBaseHz: number;
  woodMix: number;
  slapMix: number;
  slapHz: number;
}): LayerBufferSpec {
  return {
    key: `core:proof-body-v3:${opts.key}`,
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(opts.decayS * 1.12 * sr));
      const out = new Float32Array(len);
      const attackN = Math.max(1, Math.round(0.00028 * sr));
      const dropS = opts.dropMs / 1000;
      const tauLow = opts.decayS / 6.7;
      const lowW = opts.lowWeight ?? 1.0;

      // 1. Dead low desk/mat thump (strictly sub-180 Hz weight, fast clean decay)
      let phase = 0;
      const startF = opts.startHz * (0.97 + rng() * 0.06);
      const endF = opts.endHz * (0.97 + rng() * 0.06);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const k = Math.min(1, t / dropS);
        const f = startF * Math.pow(endF / startF, k);
        phase += (TWO_PI * f) / sr;
        const rise = i < attackN ? (i + 1) / attackN : 1;
        out[i] = Math.sin(phase) * lowW * rise * Math.exp(-t / tauLow);
      }

      // 2. Heavily damped inharmonic wood/rubber handle modes (spread 340..1800 Hz, short tau = no drum pitch!)
      const ratios = [1, 1.72, 2.76, 4.18, 5.4];
      for (let p = 0; p < ratios.length; p++) {
        const freq = opts.woodBaseHz * ratios[p] * (0.96 + rng() * 0.08);
        if (freq >= sr * 0.42) continue;
        const pTau = Math.max(0.0038, (opts.decayS * 0.23) / Math.pow(ratios[p], 0.55));
        const amp = (opts.woodMix * (0.86 + rng() * 0.28)) / Math.pow(ratios[p], 0.44);
        const omega = (TWO_PI * freq) / sr;
        const ph0 = rng() * TWO_PI * 0.25;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          const env = Math.exp(-t / pTau);
          if (env < 1e-4) break;
          const rise = i < attackN ? (i + 1) / attackN : 1;
          out[i] += Math.sin(omega * i + ph0) * amp * env * rise;
        }
      }

      // 3. Dry leather/rubber/card slap impulse (broadband mid-high punch for crisp 1st peak & phone weight)
      const slapLen = Math.min(len, Math.round(0.032 * sr));
      const slap = new Float32Array(slapLen);
      for (let i = 0; i < slapLen; i++) {
        const t = i / sr;
        const rise = i < attackN ? (i + 1) / attackN : 1;
        slap[i] = (rng() * 2 - 1) * rise * Math.exp(-t / 0.0055);
      }
      biquadInPlace(slap, sr, 'bandpass', opts.slapHz * (0.94 + rng() * 0.12), 0.7);
      normalize(slap, opts.slapMix);
      for (let i = 0; i < slapLen; i++) out[i] += slap[i];

      fadeTail(out, sr, 6);
      return normalize(out, 0.94);
    },
  };
}

/**
 * Precomputed wet-nib ink wipe grain cloud following the exact void-window speed curve.
 * Resonant paper-tooth micro-grains give a tactile nib-on-cotton drag rather than static,
 * with smooth wet-ink underlay strictly >= 14 dB below grains.
 */
function inkWipeSpec(style: 'chisel' | 'dauber'): LayerBufferSpec {
  return {
    key: `core:ink-wipe-v3:${style}`,
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.9; // 420 -> 1320 ms
      const len = Math.round(dur * sr);
      const grains = new Float32Array(len);
      const baseDensity = style === 'chisel' ? 148 : 155;
      const baseGrainMs = style === 'chisel' ? 2.2 : 3.3;

      let t = 0.003;
      while (t < dur - 0.006) {
        const u = t / dur;
        const speed = voidWipeSpeed(u);
        const meanGap = 1 / (baseDensity * (0.38 + 1.12 * speed));
        const gap = -Math.log(Math.max(1e-4, 1 - rng())) * meanGap;
        t += Math.max(0.0009, gap);
        if (t >= dur - 0.006) break;

        const gMs = Math.max(1.2, Math.min(4.0, baseGrainMs * (0.74 + rng() * 0.52)));
        const gLen = Math.max(6, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.2 + 0.8 * Math.pow(rng(), 1.85)) * (0.32 + 0.9 * speed);
        const tau = (gMs / 1000) * 0.44;
        const riseN = Math.max(1, Math.round(0.0003 * sr));
        const toothHz =
          (style === 'chisel' ? 2100 + 1950 * speed : 880 + 980 * speed) * (0.86 + rng() * 0.28);
        const toothW = (TWO_PI * toothHz) / sr;
        const ph = rng() * TWO_PI;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          const rise = i < riseN ? (i + 1) / riseN : 1;
          const env = rise * Math.exp(-(i / sr) / tau);
          const sample = (rng() * 2 - 1) * 0.68 + Math.sin(toothW * i + ph) * 0.32;
          grains[idx + i] += sample * amp * env;
        }
      }

      if (style === 'chisel') {
        biquadInPlace(grains, sr, 'bandpass', 2650, 0.82);
        biquadInPlace(grains, sr, 'highpass', 600, Math.SQRT1_2);
      } else {
        biquadInPlace(grains, sr, 'bandpass', 1200, 0.78);
        biquadInPlace(grains, sr, 'highpass', 290, Math.SQRT1_2);
      }

      let gSq = 0;
      for (let i = 0; i < len; i++) gSq += grains[i] * grains[i];
      const gRms = Math.sqrt(gSq / len);

      // Wet-paper glide underlay at -13.5 dB below grains (<= -12 dB rule)
      const smooth = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const speed = voidWipeSpeed(i / len);
        smooth[i] = (rng() * 2 - 1) * (0.22 + 0.78 * speed);
      }
      biquadInPlace(smooth, sr, 'bandpass', style === 'chisel' ? 1900 : 920, 0.8);
      biquadInPlace(smooth, sr, 'highpass', 280, Math.SQRT1_2);

      let sSq = 0;
      for (let i = 0; i < len; i++) sSq += smooth[i] * smooth[i];
      const sRms = Math.sqrt(sSq / len);
      if (gRms > 1e-6 && sRms > 1e-6) {
        const scale = (gRms * dbToGain(-13.5)) / sRms;
        for (let i = 0; i < len; i++) grains[i] += smooth[i] * scale;
      }

      fadeTail(grains, sr, 10);
      return normalize(grains, 0.9);
    },
  };
}

/**
 * Cavity closing breath: brief downward-damped box resonance (380 -> 215 Hz)
 * that snuffs out immediately as a violet proof strip seals a dark gap shut.
 */
function cavityCloseSpec(): LayerBufferSpec {
  return {
    key: 'core:cavity-close-v3',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.048;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const attackN = Math.max(1, Math.round(0.0008 * sr));
      let ph1 = rng() * TWO_PI * 0.2;
      let ph2 = rng() * TWO_PI * 0.2;
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const u = t / dur;
        const f1 = 380 * Math.pow(215 / 380, u);
        const f2 = 620 * Math.pow(340 / 620, u);
        ph1 += (TWO_PI * f1) / sr;
        ph2 += (TWO_PI * f2) / sr;
        const rise = i < attackN ? (i + 1) / attackN : 1;
        const env = rise * Math.exp(-t / 0.011) * (1 - u);
        out[i] = (Math.sin(ph1) * 0.55 + Math.sin(ph2) * 0.3 + (rng() * 2 - 1) * 0.35) * env;
      }
      biquadInPlace(out, sr, 'bandpass', 360, 1.1);
      fadeTail(out, sr, 4);
      return normalize(out, 0.85);
    },
  };
}

/** Stiff card bend impulse (mid-band 460->310 Hz, strictly HPF >290 Hz so <200 Hz stays <2%). */
function cardFlexSpec(): LayerBufferSpec {
  return {
    key: 'core:card-flex-v3',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.068;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const attackN = Math.max(1, Math.round(0.00035 * sr));
      let ph = 0;
      const f0 = 490 * (0.94 + rng() * 0.12);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const f = f0 * Math.pow(0.66, Math.min(1, t / 0.03));
        ph += (TWO_PI * f) / sr;
        const rise = i < attackN ? (i + 1) / attackN : 1;
        out[i] = (Math.sin(ph) * 0.6 + (rng() * 2 - 1) * 0.45) * rise * Math.exp(-t / 0.014);
      }
      biquadInPlace(out, sr, 'highpass', 290, Math.SQRT1_2);
      fadeTail(out, sr, 4);
      return normalize(out, 0.85);
    },
  };
}

/** Wet inked-rubber suction smack for Version B stamps (720 -> 1450 Hz short pop). */
function wetInkSmackSpec(): LayerBufferSpec {
  return {
    key: 'core:wet-ink-smack-v3',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.022;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const attackN = Math.max(1, Math.round(0.00035 * sr));
      let ph = 0;
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const u = t / dur;
        const f = 720 * Math.pow(1450 / 720, u);
        ph += (TWO_PI * f) / sr;
        const rise = i < attackN ? (i + 1) / attackN : 1;
        out[i] = (Math.sin(ph) * 0.45 + (rng() * 2 - 1) * 0.75) * rise * Math.exp(-t / 0.0052);
      }
      biquadInPlace(out, sr, 'bandpass', 1150, 1.3);
      fadeTail(out, sr, 3);
      return normalize(out, 0.9);
    },
  };
}

/** Silky glazed foil glide for Version A supplier claim strip (front-loaded edge catch + airy foil grains). */
function foilGlideSpec(): LayerBufferSpec {
  return {
    key: 'core:foil-glide-v3',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.072;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      // Guaranteed front-loaded edge catch at t = 0..2 ms so 1st peak is crisp (< 4 ms)
      const edgeN = Math.round(0.0022 * sr);
      for (let i = 0; i < edgeN; i++) {
        out[i] = (rng() * 2 - 1) * 1.15 * Math.exp(-(i / sr) / 0.0007);
      }
      let t = 0.002;
      while (t < dur - 0.002) {
        const u = t / dur;
        const speed = Math.pow(1 - u, 0.65);
        t += Math.max(0.001, -Math.log(Math.max(1e-4, 1 - rng())) / (155 * (0.4 + speed)));
        if (t >= dur - 0.002) break;
        const gLen = Math.max(4, Math.round(((1.1 + rng() * 0.9) / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.18 + 0.62 * Math.pow(rng(), 1.9)) * (0.35 + 0.75 * speed);
        const tau = (gLen / sr) * 0.35;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          out[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }
      biquadInPlace(out, sr, 'bandpass', 5600, 1.25);
      biquadInPlace(out, sr, 'highpass', 1800, Math.SQRT1_2);
      fadeTail(out, sr, 5);
      return normalize(out, 0.9);
    },
  };
}

const VOID_PARTIAL_RATIOS = [1, 1.47, 2.09, 2.56, 3.39, 4.08] as const;
const VOID_PARTIAL_POS = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9] as const;
const VOID_PARTIAL_PAN = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78] as const;

function scheduleChokedFoilRing(
  r: RecipeContext,
  claimBus: AudioNode,
  roomBus: AudioNode,
  opts: {
    baseHz: number;
    level: number;
    chokeFadeS: number;
    beatingCents: number;
    dampTickGain: number;
  }
): void {
  const ringStart = r.now + 0.002;
  const wipeStartRel = 0.251; // 420 - 169 ms
  const wipeDur = 0.9; // 420 -> 1320 ms

  // Thin metallic foil rattle shocked by stamp impact
  r.layer(materials.foil.contact({ force: 0.8, freqHz: opts.baseHz * 2.15 }), {
    at: 0.002,
    gain: opts.level * 0.65,
    semitones: 0.35,
    gainDb: 0.9,
    dest: claimBus,
  });

  for (let i = 0; i < VOID_PARTIAL_RATIOS.length; i++) {
    const ratio = VOID_PARTIAL_RATIOS[i];
    const detune = (Math.random() * 2 - 1) * 7;
    const freq = opts.baseHz * ratio * Math.pow(2, detune / 1200);
    if (freq >= r.ctx.sampleRate * 0.44) continue;

    // Exact moment void-window edge crosses this partial's horizontal position
    const chokeRel = wipeStartRel + wipeDur * voidWipeTimeForPos(VOID_PARTIAL_POS[i]);
    const chokeAt = r.now + chokeRel;
    const stopAt = chokeAt + opts.chokeFadeS + 0.015;

    // Natural 2.6..3.0 s decay before being choked so the gold rings unmistakably until wiped out
    const naturalDecay = 2.95 / Math.pow(ratio, 0.22);
    const tau = naturalDecay / 6.9;
    const amp = (opts.level * 0.27) / Math.pow(ratio, 0.56);
    const panVal = VOID_PARTIAL_PAN[i];

    const panner =
      typeof r.ctx.createStereoPanner === 'function'
        ? r.voice.track(r.ctx.createStereoPanner())
        : null;
    if (panner) {
      panner.pan.setValueAtTime(panVal, ringStart);
      panner.connect(claimBus);
    }
    const target = panner ?? claimBus;

    const pGain = r.voice.track(r.ctx.createGain());
    pGain.gain.setValueAtTime(0.0001, ringStart);
    pGain.gain.linearRampToValueAtTime(amp, ringStart + 0.002);
    const elapsedToChoke = Math.max(0.01, chokeAt - ringStart);
    const levelAtChoke = Math.max(0.0002, amp * Math.exp(-elapsedToChoke / tau));
    pGain.gain.exponentialRampToValueAtTime(levelAtChoke, chokeAt);
    // Ink wipes across this partial and chokes it dead
    pGain.gain.exponentialRampToValueAtTime(0.0001, chokeAt + opts.chokeFadeS);
    pGain.connect(target);

    const osc = r.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ringStart);
    osc.connect(pGain);
    r.voice.trackSource(osc, ringStart, stopAt);
    osc.start(ringStart);
    osc.stop(stopAt);

    // Subtle beating shimmer twin for beaten-gold leaf (Version B)
    if (opts.beatingCents > 0 && i < 4) {
      const twin = r.ctx.createOscillator();
      twin.type = 'sine';
      twin.frequency.setValueAtTime(freq * Math.pow(2, opts.beatingCents / 1200), ringStart);
      const twinGain = r.voice.track(r.ctx.createGain());
      twinGain.gain.setValueAtTime(0.5, ringStart);
      twin.connect(twinGain);
      twinGain.connect(pGain);
      r.voice.trackSource(twin, ringStart, stopAt);
      twin.start(ringStart);
      twin.stop(stopAt);
    }

    // Small dry paper-damp tick right as the ink edge chokes this partial
    if (opts.dampTickGain > 0) {
      r.layer(materials.paper.contact({ stock: 'thin', force: 0.45 }), {
        at: chokeRel,
        gain: opts.dampTickGain,
        rate: 0.92 + i * 0.04,
        semitones: 0.3,
        gainDb: 0.9,
        pan: panVal,
        dest: roomBus,
      });
    }
  }
}

function scheduleInkWipe(
  r: RecipeContext,
  roomBus: AudioNode,
  style: 'chisel' | 'dauber',
  gainLevel: number
): void {
  const wipeStart = r.now + 0.251; // 420 - 169 ms
  const wipeDur = 0.9; // 420 -> 1320 ms
  const buf = r.buffer(inkWipeSpec(style));

  const src = r.ctx.createBufferSource();
  src.buffer = buf;
  src.playbackRate.setValueAtTime(varyRate(0.3), wipeStart);

  const bp = r.voice.track(r.ctx.createBiquadFilter());
  bp.type = 'bandpass';
  bp.Q.setValueAtTime(style === 'chisel' ? 0.78 : 0.7, wipeStart);

  const steps = 32;
  const freqCurve = new Float32Array(steps);
  const panCurve = new Float32Array(steps);
  const lowF = style === 'chisel' ? 1800 : 740;
  const hiF = style === 'chisel' ? 4400 : 2100;
  for (let i = 0; i < steps; i++) {
    const u = i / (steps - 1);
    const spd = voidWipeSpeed(u);
    const pos = voidWipePos(u);
    freqCurve[i] = lowF + (hiF - lowF) * spd;
    panCurve[i] = -0.84 + 1.68 * pos;
  }
  bp.frequency.setValueCurveAtTime(freqCurve, wipeStart, wipeDur);

  const gain = r.voice.track(r.ctx.createGain());
  gain.gain.setValueAtTime(0.0001, wipeStart);
  gain.gain.linearRampToValueAtTime(gainLevel, wipeStart + 0.022);
  gain.gain.setValueAtTime(gainLevel, wipeStart + wipeDur - 0.028);
  gain.gain.exponentialRampToValueAtTime(0.0001, wipeStart + wipeDur);

  src.connect(bp);
  bp.connect(gain);

  if (typeof r.ctx.createStereoPanner === 'function') {
    const panner = r.voice.track(r.ctx.createStereoPanner());
    panner.pan.setValueCurveAtTime(panCurve, wipeStart, wipeDur);
    gain.connect(panner);
    panner.connect(roomBus);
  } else {
    gain.connect(roomBus);
  }

  const stopAt = wipeStart + wipeDur + 0.015;
  r.voice.trackSource(src, wipeStart, stopAt);
  src.start(wipeStart);
  src.stop(stopAt);

  // Final dry nib lift / blotter stop at right edge (1143 ms after stamp = 1312 ms animation)
  r.layer(
    style === 'chisel'
      ? materials.paper.contact({ stock: 'card', force: 0.55 })
      : materials.felt.contact({ force: 0.62 }),
    {
      at: 0.251 + wipeDur - 0.008,
      gain: style === 'chisel' ? 0.25 : 0.36,
      rate: style === 'chisel' ? 1.08 : 0.82,
      semitones: 0.25,
      gainDb: 0.9,
      pan: 0.84,
      dest: roomBus,
    }
  );
}

// ============================================================================
// THE EIGHT CORE CUES (Step 4 — Round 3)
// ============================================================================

/**
 * 1. The committee voids a claim (Tier 1 Signature, Versions A & B).
 * Object, weight, surface: A 280 g turned-wood rubber stamp slams violet proof onto a
 * gilded thin-foil claim strip resting on cotton paper over an oak desk (t = 0 = 169 ms
 * animation contact), shocking the foil into a wide stereo ring; a wet violet ink stroke
 * wipes left to right along void-window (251..1151 ms), choking each partial dead in turn,
 * followed by 400 ms of held room silence.
 */
export function playClaimVoided(version: CueVersion = 'A', engine: CueRunner = soundEngine): void {
  const isB = version === 'B';
  engine.playCue(
    `claim-voided-${version}`,
    { tier: 1, space: 'room', duck: true, duckAt: 0, duckHold: 1.52 },
    (r) => {
      const roomBus = r.voice.out;
      const claimBus = r.bus('claim');

      // Phase 1: Dead, authoritative Proof Stamp (mono, into room)
      r.landing([0, isB ? 0.0095 : 0.007], [0.88, 1.0], (at, force, idx) => {
        r.layer(materials.rubber.contact({ force, wet: idx === 1 }), {
          at,
          gain: idx === 0 ? 1.02 : 1.25,
          rate: isB ? 0.9 : 1.04,
          semitones: 0.25,
          gainDb: 0.7,
          dest: roomBus,
        });
      });
      r.layer(
        proofBodySpec({
          key: isB ? 'void-stamp-b' : 'void-stamp-a',
          startHz: isB ? 132 : 148,
          endHz: isB ? 52 : 60,
          dropMs: isB ? 20 : 17,
          decayS: isB ? 0.115 : 0.095,
          lowWeight: 1.12,
          woodBaseHz: isB ? 310 : 370,
          woodMix: isB ? 0.44 : 0.48,
          slapMix: isB ? 0.72 : 0.78,
          slapHz: isB ? 1050 : 1450,
        }),
        { at: 0, gain: isB ? 1.52 : 1.42, semitones: 0.2, gainDb: 0.6, dest: roomBus }
      );
      r.layer(materials.felt.tail({ duration: isB ? 0.072 : 0.058 }), {
        at: 0.01,
        gain: 0.28,
        semitones: 0.3,
        gainDb: 0.9,
        dest: roomBus,
      });

      // Phase 2: Gold Claim Ring (wide stereo, 400 Hz HPF, zero room send, choked by ink)
      scheduleChokedFoilRing(r, claimBus, roomBus, {
        baseHz: isB ? 2040 : 2640,
        level: isB ? 0.6 : 0.62,
        chokeFadeS: isB ? 0.06 : 0.022,
        beatingCents: isB ? 10 : 0,
        dampTickGain: isB ? 0.07 : 0.14,
      });

      // Phase 3: Wet Violet Ink Wipe L -> R (251..1151 ms)
      scheduleInkWipe(r, roomBus, isB ? 'dauber' : 'chisel', isB ? 0.68 : 0.62);
    }
  );
}

/**
 * 2. The verdict stamp lands (Tier 1 Signature, Versions A & B).
 * Object, weight, surface: A heavy 350 g turned-wood desk stamp with a thick vulcanized
 * rubber die, freshly inked on violet felt, slammed onto a closed manila case folder on a
 * solid oak desk. The heaviest single hit in the game.
 */
export function playVerdictStamp(
  version: CueVersion = 'A',
  engine: CueRunner = soundEngine
): void {
  const isB = version === 'B';
  engine.playCue(
    `verdict-stamp-${version}`,
    { tier: 1, space: 'room', duck: true, duckHold: 0.24 },
    (r) => {
      // Contact: A = crisp 2-point solid oak slam (0 & 7.5 ms); B = wet inked 3-point wrist rock (0, 10.5, 25 ms)
      const offsets = isB ? [0, 0.0105, 0.024] : [0, 0.0075];
      const forces = isB ? [0.82, 1.0, 0.64] : [0.9, 1.0];
      r.landing(offsets, forces, (at, force, idx) => {
        r.layer(materials.rubber.contact({ force, wet: isB || idx === 1 }), {
          at,
          gain: idx === 0 ? 2.15 : idx === 1 ? 2.55 : 1.15,
          rate: isB ? 0.9 : 1.06,
          semitones: 0.22,
          gainDb: 0.6,
        });
        if (idx === 0) {
          r.layer(materials.wood.contact({ force: 0.95, freqHz: isB ? 1750 : 2300 }), {
            at,
            gain: 1.72,
            semitones: 0.22,
            gainDb: 0.6,
          });
        }
      });

      if (isB) {
        // Distinct wet violet ink-pad suction smack on full face seal
        r.layer(wetInkSmackSpec(), { at: 0.01, gain: 1.52, semitones: 0.25, gainDb: 0.7 });
      }

      // Body: heaviest dead oak-desk thump + broadband wood/rubber slap (32-44% <200 Hz, 400-650 Hz centroid)
      r.layer(
        proofBodySpec({
          key: isB ? 'verdict-b' : 'verdict-a',
          startHz: isB ? 142 : 148,
          endHz: isB ? 58 : 52,
          dropMs: isB ? 18 : 16,
          decayS: isB ? 0.095 : 0.088,
          lowWeight: isB ? 1.1 : 1.15,
          woodBaseHz: isB ? 360 : 340,
          woodMix: isB ? 0.56 : 0.52,
          slapMix: isB ? 0.78 : 0.88,
          slapHz: isB ? 1220 : 1520,
        }),
        { at: 0, gain: isB ? 2.9 : 3.1, semitones: 0.18, gainDb: 0.5 }
      );

      // Tail: short damped folder & desk felt settle
      r.layer(materials.rubber.tail({ duration: isB ? 0.052 : 0.042 }), {
        at: 0.01,
        gain: 0.55,
        semitones: 0.25,
        gainDb: 0.8,
      });
      if (isB) {
        r.layer(materials.paper.contact({ stock: 'card', force: 0.55 }), {
          at: 0.025,
          gain: 0.88,
          rate: 0.82,
          semitones: 0.28,
          gainDb: 0.8,
        });
      }
    }
  );
}

/**
 * 3. Pin a line (Tier 2 Decision, Proof).
 * Object, weight, surface: A compact 45 g steel-and-rubber evidence pin / violet audit-mark
 * pressed sharply through cotton bond paper into the dense rubberized cutting mat below.
 * Fixed pitch every time (zero combo climb), dry, compact, and non-fatiguing.
 */
export function playPinLine(engine: CueRunner = soundEngine): void {
  engine.playCue('pin-line', { tier: 2, space: 'room' }, (r) => {
    // Contact: crisp steel-tip paper pierce (0 ms) -> rubber mat stop (5.5 ms)
    r.landing([0, 0.0055], [0.95, 0.85], (at, force, idx) => {
      if (idx === 0) {
        r.layer(materials.metal.contact({ force: 0.85, freqHz: 3500 }), {
          at,
          gain: 2.05,
          semitones: 0.28,
          gainDb: 0.9,
        });
        r.layer(materials.paper.contact({ stock: 'sheet', force: 0.88 }), {
          at,
          gain: 1.65,
          semitones: 0.28,
          gainDb: 0.9,
        });
      } else {
        r.layer(materials.rubber.contact({ force, wet: false }), {
          at,
          gain: 2.25,
          rate: 1.15,
          semitones: 0.28,
          gainDb: 0.9,
        });
      }
    });

    // Body: compact mono rubber-on-cutting-mat low-mid stop (32-44% <200 Hz, 500-800 Hz centroid)
    r.layer(
      proofBodySpec({
        key: 'pin-line-v5',
        startHz: 148,
        endHz: 72,
        dropMs: 12,
        decayS: 0.056,
        lowWeight: 0.96,
        woodBaseHz: 430,
        woodMix: 0.62,
        slapMix: 0.96,
        slapHz: 1680,
      }),
      { at: 0.0005, gain: 3.15, semitones: 0.25, gainDb: 0.8 }
    );

    // Tail: dead cutting-mat damping
    r.layer(materials.rubber.tail({ duration: 0.036 }), {
      at: 0.007,
      gain: 0.42,
      semitones: 0.32,
      gainDb: 0.9,
    });
  });
}

/**
 * 4. The player's strip fills a gap (Tier 2 Decision, Proof).
 * Object, weight, surface: A cut strip of 120 gsm cotton paper stamped in violet ink,
 * pressed firmly into a recessed dark-blue gap cavity until the cavity closes shut with
 * a solid felt-and-cardboard thump. Dry, mono, heavy.
 */
export function playProofStripLand(engine: CueRunner = soundEngine): void {
  engine.playCue('proof-strip-land', { tier: 2, space: 'room' }, (r) => {
    // Contact: stiff cotton paper edge catches recess (0 ms) -> palm press onto felt backing (9.5 ms)
    r.landing([0, 0.0095], [0.85, 0.95], (at, force, idx) => {
      if (idx === 0) {
        r.layer(materials.paper.contact({ stock: 'card', force: 0.92 }), {
          at,
          gain: 1.82,
          rate: 0.95,
          semitones: 0.35,
          gainDb: 0.8,
        });
        r.layer(
          materials.paper.body({
            stock: 'card',
            duration: 0.03,
            density: 85,
            contour: 'fast-start',
            freqHz: 2100,
          }),
          { at: 0.001, gain: 0.72, semitones: 0.38, gainDb: 1.0 }
        );
      } else {
        r.layer(materials.felt.contact({ force }), {
          at,
          gain: 1.52,
          semitones: 0.38,
          gainDb: 0.9,
        });
      }
    });

    // Body: firm felt-and-cardboard thump (32-44% <200 Hz, 400-700 Hz centroid) + closing cavity snuff
    r.layer(
      proofBodySpec({
        key: 'proof-strip',
        startHz: 140,
        endHz: 62,
        dropMs: 15,
        decayS: 0.078,
        lowWeight: 1.24,
        woodBaseHz: 350,
        woodMix: 0.48,
        slapMix: 0.82,
        slapHz: 1380,
      }),
      { at: 0.001, gain: 2.05, semitones: 0.32, gainDb: 0.9 }
    );
    r.layer(cavityCloseSpec(), {
      at: 0.004,
      gain: 0.92,
      semitones: 0.35,
      gainDb: 1.0,
    });

    // Tail: short dead felt & paper press settle
    r.layer(materials.felt.tail({ duration: 0.044 }), {
      at: 0.011,
      gain: 0.34,
      semitones: 0.35,
      gainDb: 0.9,
    });
  });
}

/**
 * 5. The supplier's strip goes in the gap (Tier 2 Decision, Claim, Versions A & B).
 * Object, weight, surface: A thin 70 gsm glazed banknote claim strip laminated with gold foil,
 * gliding lightly into the finding gap. Thin, bright, glassy, wide in stereo, no low end,
 * no room send.
 */
export function playClaimStripLand(
  version: CueVersion = 'A',
  engine: CueRunner = soundEngine
): void {
  const isB = version === 'B';
  engine.playCue(`claim-strip-land-${version}`, { tier: 2, space: 'claim' }, (r) => {
    if (isB) {
      // Version B ("Stiff Gilded Laminate & Glassy Ring"): snappier 2-corner stiff flick -> overtly pretty glassy ring
      r.landing([0, 0.013], [0.78, 0.92], (at, force, idx) => {
        r.layer(materials.foil.contact({ force, freqHz: idx === 0 ? 5000 : 6200 }), {
          at,
          gain: idx === 0 ? 0.72 : 0.85,
          pan: idx === 0 ? -0.4 : 0.4,
          semitones: 0.45,
          gainDb: 1.1,
        });
      });
      r.layer(materials.foil.body({ baseHz: 2360, decay: 1.18, force: 0.8 }), {
        at: 0.001,
        gain: 0.64,
        pan: -0.68,
        rate: 0.994,
        semitones: 0.4,
        gainDb: 1.0,
      });
      r.layer(materials.foil.body({ baseHz: 2385, decay: 1.1, force: 0.75 }), {
        at: 0.013,
        gain: 0.6,
        pan: 0.7,
        rate: 1.006,
        semitones: 0.4,
        gainDb: 1.0,
      });
      r.layer(materials.foil.tail({ duration: 0.55, freqHz: 4800 }), {
        at: 0.02,
        gain: 0.24,
        pan: -0.25,
        semitones: 0.45,
        gainDb: 1.1,
      });
    } else {
      // Version A ("Glazed Gold-Leaf Slide"): crisp front-loaded glazed foil edge -> silky slide -> high hollow shimmer
      const slidePan = r.pan(-0.45, 0.45, 0.07, 0);
      r.layer(materials.foil.contact({ force: 0.88, freqHz: 6300 }), {
        at: 0,
        gain: 1.12,
        pan: -0.28,
        semitones: 0.45,
        gainDb: 1.1,
      });
      r.layer(foilGlideSpec(), {
        at: 0.0005,
        gain: 0.72,
        semitones: 0.45,
        gainDb: 1.1,
        dest: slidePan,
      });
      r.layer(materials.foil.body({ baseHz: 3380, decay: 0.82, force: 0.64 }), {
        at: 0.002,
        gain: 0.62,
        pan: -0.62,
        rate: 0.997,
        semitones: 0.4,
        gainDb: 1.0,
      });
      r.layer(materials.foil.body({ baseHz: 3415, decay: 0.76, force: 0.6 }), {
        at: 0.008,
        gain: 0.56,
        pan: 0.64,
        rate: 1.004,
        semitones: 0.4,
        gainDb: 1.0,
      });
      r.layer(materials.foil.tail({ duration: 0.38, freqHz: 6500 }), {
        at: 0.015,
        gain: 0.3,
        pan: 0.35,
        semitones: 0.45,
        gainDb: 1.1,
      });
    }
  });
}

/**
 * 6. Press a hologram (Tier 3 Touch, Claim).
 * Object, weight, surface: A 22 mm embossed iridescent Mylar security sticker glued to a
 * supplier sheet, pressed with a fingertip so light turns across the foil — a thin glassy
 * stereo shimmer that sweeps with the light and stops too soon (betraying VOID).
 */
export function playHologramTip(engine: CueRunner = soundEngine): void {
  engine.playCue('hologram-tip', { tier: 3, space: 'claim' }, (r) => {
    // Contact: crisp slick Mylar fingertip tap (0 ms -> 1st peak < 3 ms)
    r.layer(materials.glass.contact({ force: 0.88, freqHz: 5800 }), {
      at: 0,
      gain: 1.38,
      pan: -0.22,
      semitones: 0.45,
      gainDb: 1.0,
    });

    // Body: two prismatic glass-foil clusters turning across stereo with tilting light filter,
    // abruptly choked at 585 ms so the shimmer stops too soon
    const cutAtRel = 0.585;
    const cutFadeS = 0.018;
    const specs: ReadonlyArray<{
      baseHz: number;
      fromPan: number;
      toPan: number;
      fFrom: number;
      fTo: number;
      gain: number;
    }> = [
      { baseHz: 2920, fromPan: -0.72, toPan: 0.68, fFrom: 3400, fTo: 6600, gain: 0.55 },
      { baseHz: 3740, fromPan: 0.6, toPan: -0.62, fFrom: 6200, fTo: 3600, gain: 0.42 },
    ];
    for (const s of specs) {
      const start = r.now + 0.001;
      const cutAt = r.now + cutAtRel;
      const stopAt = cutAt + cutFadeS + 0.01;
      const buf = r.buffer(materials.foil.body({ baseHz: s.baseHz, decay: 1.35, force: 0.72 }));
      const src = r.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.setValueAtTime(varyRate(0.4), start);

      const bp = r.voice.track(r.ctx.createBiquadFilter());
      bp.type = 'peaking';
      bp.Q.setValueAtTime(1.4, start);
      bp.gain.setValueAtTime(5, start);
      bp.frequency.setValueAtTime(s.fFrom, start);
      bp.frequency.exponentialRampToValueAtTime(s.fTo, cutAt);

      const g = r.voice.track(r.ctx.createGain());
      g.gain.setValueAtTime(s.gain, start);
      g.gain.setValueAtTime(s.gain, cutAt);
      g.gain.exponentialRampToValueAtTime(0.0001, cutAt + cutFadeS);

      src.connect(bp);
      bp.connect(g);
      const panner = r.pan(s.fromPan, s.toPan, cutAtRel, 0.001);
      g.connect(panner);

      r.voice.trackSource(src, start, stopAt);
      src.start(start);
      src.stop(stopAt);
    }

    // Fine iridescent film-sheen grains turning with the tilt
    const shimmerPan = r.pan(-0.55, 0.6, 0.44, 0.004);
    r.layer(materials.foil.tail({ duration: 0.46, freqHz: 6400 }), {
      at: 0.004,
      gain: 0.3,
      semitones: 0.45,
      gainDb: 1.1,
      dest: shimmerPan,
    });

    // Tail: tiny dry Mylar settle tick right as the shimmer stops dead
    r.layer(materials.glass.contact({ force: 0.35, freqHz: 4600 }), {
      at: cutAtRel + 0.008,
      gain: 0.1,
      pan: 0.35,
      semitones: 0.35,
      gainDb: 1.0,
    });
  });
}

/**
 * 7. Open a file — all four paper stocks (Tier 3 Touch, Paper).
 * Object, weight, surface: One file lifted and opened close to the ear on the cutting mat:
 *   - sheet: 90 gsm cotton bond memo (crisp flick, nimble front-loaded fibre turn)
 *   - card:  280 gsm stiff engraved certificate (taut snap, stiff card flex, dry settle)
 *   - thin:  50 gsm crinkly printout/email (bright feathery high-density flutter)
 *   - stack: 12-sheet stapled sheaf (4-page staggered thumb-fan riffle, fuller layered turn)
 */
export function playFileOpen(paper: Paper = 'sheet', engine: CueRunner = soundEngine): void {
  const cfg = {
    sheet: {
      contactGain: 1.85,
      bodyDur: 0.175,
      bodyGain: 1.25,
      fStart: 2700,
      fEnd: 4000,
      tailDur: 0.115,
      tailGain: 0.45,
      offsets: [0, 0.011] as const,
      forces: [0.95, 0.5] as const,
    },
    card: {
      contactGain: 1.52,
      bodyDur: 0.135,
      bodyGain: 1.15,
      fStart: 1750,
      fEnd: 2450,
      tailDur: 0.095,
      tailGain: 0.38,
      offsets: [0, 0.008] as const,
      forces: [0.95, 0.5] as const,
    },
    thin: {
      contactGain: 1.95,
      bodyDur: 0.21,
      bodyGain: 1.22,
      fStart: 3500,
      fEnd: 5600,
      tailDur: 0.135,
      tailGain: 0.48,
      offsets: [0, 0.008, 0.02] as const,
      forces: [0.96, 0.5, 0.38] as const,
    },
    stack: {
      contactGain: 1.85,
      bodyDur: 0.24,
      bodyGain: 1.24,
      fStart: 1950,
      fEnd: 2950,
      tailDur: 0.155,
      tailGain: 0.48,
      offsets: [0, 0.015, 0.032, 0.052] as const,
      forces: [0.95, 0.62, 0.56, 0.46] as const,
    },
  }[paper];

  engine.playCue(`file-open-${paper}`, { tier: 3, space: 'room' }, (r) => {
    // Contact: immediate crisp corner flick (< 3 ms first peak) + stock-specific leaf catches
    r.landing(cfg.offsets, cfg.forces, (at, force, idx) => {
      r.layer(materials.paper.contact({ stock: paper, force }), {
        at,
        gain: idx === 0 ? cfg.contactGain : cfg.contactGain * (0.52 - idx * 0.08),
        rate: 1 + idx * 0.05,
        semitones: 0.55,
        gainDb: 1.2,
      });
    });

    // Body: front-loaded grain turn
    r.layer(materials.paper.body({ stock: paper, duration: cfg.bodyDur, contour: 'fast-start' }), {
      at: 0.001,
      gain: cfg.bodyGain,
      semitones: 0.55,
      gainDb: 1.2,
      filter: { type: 'bandpass', freq: cfg.fStart, endFreq: cfg.fEnd, q: 0.65 },
    });

    if (paper === 'card') {
      // Stiff cotton-cardboard flex (strictly HPF > 290 Hz so < 200 Hz stays < 2%)
      r.layer(cardFlexSpec(), { at: 0.001, gain: 0.75, semitones: 0.45, gainDb: 1.1 });
    } else if (paper === 'stack') {
      // Layered under-sheet fan
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.16, contour: 'swell' }), {
        at: 0.042,
        gain: 0.82,
        rate: 0.86,
        semitones: 0.5,
        gainDb: 1.2,
      });
    }

    // Tail: crisp paper-air settle into room
    r.layer(materials.paper.tail({ stock: paper, duration: cfg.tailDur }), {
      at: cfg.bodyDur * 0.4,
      gain: cfg.tailGain,
      semitones: 0.5,
      gainDb: 1.2,
    });
  });
}

/**
 * 8. Close a file (Tier 3 Touch, Paper).
 * Object, weight, surface: A document sheet laid flat back onto the dark-navy cutting mat.
 * Shorter and lower than opening — two uneven flat-landing contacts and a brief downward
 * air-escape brush, stopping dryly with no bass thump.
 */
export function playFileClose(engine: CueRunner = soundEngine): void {
  engine.playCue('file-close', { tier: 3, space: 'room' }, (r) => {
    // Contact: near paper edge meets mat (0 ms) -> whole sheet lands flat (9.5 ms)
    r.landing([0, 0.0095], [0.9, 0.92], (at, force, idx) => {
      r.layer(materials.paper.contact({ stock: 'card', force }), {
        at,
        gain: idx === 0 ? 1.85 : 1.72,
        rate: idx === 0 ? 0.98 : 0.86,
        semitones: 0.45,
        gainDb: 1.0,
      });
    });

    // Body: short, lower fast-start grain settle (lowpass sweep avoids double-bandpass loss)
    r.layer(
      materials.paper.body({
        stock: 'card',
        duration: 0.062,
        density: 82,
        contour: 'fast-start',
        freqHz: 2250,
      }),
      {
        at: 0.001,
        gain: 2.1,
        semitones: 0.45,
        gainDb: 1.0,
        filter: { type: 'lowpass', freq: 3800, endFreq: 1850, q: 0.7 },
      }
    );

    // Tail: short flat air settle
    r.layer(materials.paper.tail({ stock: 'card', duration: 0.044 }), {
      at: 0.01,
      gain: 0.56,
      semitones: 0.45,
      gainDb: 1.0,
    });
  });
}
