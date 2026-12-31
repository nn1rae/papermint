import type { Paper } from '../audio';
import { soundEngine } from '../audio';
import type { LayerBufferSpec } from './buffers';
import {
  fadeEnd,
  filterBiquad,
  materials,
  normalizePeak,
  type RecipeContext,
} from './materials';
import { dbToGain, varyRate } from './variation';

type CueRunner = Pick<typeof soundEngine, 'playCue'>;

const TWO_PI = Math.PI * 2;
const M = materials;

// Exact void-window CSS curve: cubic-bezier(0.5, 0, 0.3, 1)
const bx = (s: number) => {
  const v = 1 - s;
  return 1.5 * v * v * s + 0.9 * v * s * s + s * s * s;
};
const by = (s: number) => 3 * s * s - 2 * s * s * s;
function solve(fn: (s: number) => number, target: number, it = 14): number {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < it; i++) {
    const mid = 0.5 * (lo + hi);
    if (fn(mid) < target) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}
const voidWipePos = (u: number) => by(solve(bx, Math.max(0, Math.min(1, u))));
const voidWipeTimeForPos = (p: number) => bx(solve(by, Math.max(0, Math.min(1, p))));
function voidWipeSpeed(u: number): number {
  const s = solve(bx, Math.max(0.002, Math.min(0.998, u)), 12);
  const v = 1 - s;
  const dx = Math.max(0.15, 1.5 * v * v + 1.8 * v * s - 0.3 * s * s);
  return Math.max(0.08, Math.min(1, (6 * s * v) / dx / 2.5));
}

/** Dead, physical Proof impact body (shared by stamps, pins, strips). */
export function proofBody(
  key: string,
  startHz: number,
  endHz: number,
  dropMs: number,
  decayS: number,
  lowWeight: number,
  woodBaseHz: number,
  woodMix: number,
  slapMix: number,
  slapHz: number,
  variants = 4
): LayerBufferSpec {
  return {
    key: `core:proof-body-v3:${key}`,
    variants,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(decayS * 1.12 * sr));
      const out = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.00028 * sr));
      const dropS = dropMs / 1000;
      const tauLow = decayS / 6.7;

      let phase = 0;
      const sF = startHz * (0.97 + rng() * 0.06);
      const eF = endHz * (0.97 + rng() * 0.06);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        phase += (TWO_PI * sF * Math.pow(eF / sF, Math.min(1, t / dropS))) / sr;
        out[i] = Math.sin(phase) * lowWeight * (i < attN ? (i + 1) / attN : 1) * Math.exp(-t / tauLow);
      }

      const ratios = [1, 1.72, 2.76, 4.18, 5.4];
      for (let p = 0; p < ratios.length; p++) {
        const freq = woodBaseHz * ratios[p] * (0.96 + rng() * 0.08);
        if (freq >= sr * 0.42) continue;
        const pTau = Math.max(0.0038, (decayS * 0.23) / Math.pow(ratios[p], 0.55));
        const amp = (woodMix * (0.86 + rng() * 0.28)) / Math.pow(ratios[p], 0.44);
        const w = (TWO_PI * freq) / sr;
        const ph0 = rng() * TWO_PI * 0.25;
        for (let i = 0; i < len; i++) {
          const env = Math.exp(-(i / sr) / pTau);
          if (env < 1e-4) break;
          out[i] += Math.sin(w * i + ph0) * amp * env * (i < attN ? (i + 1) / attN : 1);
        }
      }

      const slapLen = Math.min(len, Math.round(0.032 * sr));
      const slap = new Float32Array(slapLen);
      for (let i = 0; i < slapLen; i++) {
        slap[i] = (rng() * 2 - 1) * (i < attN ? (i + 1) / attN : 1) * Math.exp(-(i / sr) / 0.0055);
      }
      filterBiquad(slap, sr, 'bandpass', slapHz * (0.94 + rng() * 0.12), 0.7);
      normalizePeak(slap, slapMix);
      for (let i = 0; i < slapLen; i++) out[i] += slap[i];

      fadeEnd(out, sr, 6);
      return normalizePeak(out, 0.94);
    },
  };
}

function inkWipeSpec(): LayerBufferSpec {
  return {
    key: 'core:ink-wipe-v3:dauber',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.9;
      const len = Math.round(dur * sr);
      const grains = new Float32Array(len);
      let t = 0.003;
      while (t < dur - 0.006) {
        const speed = voidWipeSpeed(t / dur);
        t += Math.max(0.0009, -Math.log(Math.max(1e-4, 1 - rng())) / (155 * (0.38 + 1.12 * speed)));
        if (t >= dur - 0.006) break;
        const gMs = Math.max(1.2, Math.min(4.0, 3.3 * (0.74 + rng() * 0.52)));
        const gLen = Math.max(6, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.2 + 0.8 * Math.pow(rng(), 1.85)) * (0.32 + 0.9 * speed);
        const tau = (gMs / 1000) * 0.44;
        const rN = Math.max(1, Math.round(0.0003 * sr));
        const tw = (TWO_PI * (880 + 980 * speed) * (0.86 + rng() * 0.28)) / sr;
        const ph = rng() * TWO_PI;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          const env = (i < rN ? (i + 1) / rN : 1) * Math.exp(-(i / sr) / tau);
          grains[idx + i] += ((rng() * 2 - 1) * 0.68 + Math.sin(tw * i + ph) * 0.32) * amp * env;
        }
      }
      filterBiquad(grains, sr, 'bandpass', 1200, 0.78);
      filterBiquad(grains, sr, 'highpass', 290, Math.SQRT1_2);
      let gSq = 0;
      for (let i = 0; i < len; i++) gSq += grains[i] * grains[i];
      const gRms = Math.sqrt(gSq / len);

      const sm = new Float32Array(len);
      for (let i = 0; i < len; i++) sm[i] = (rng() * 2 - 1) * (0.22 + 0.78 * voidWipeSpeed(i / len));
      filterBiquad(sm, sr, 'bandpass', 920, 0.8);
      filterBiquad(sm, sr, 'highpass', 280, Math.SQRT1_2);
      let sSq = 0;
      for (let i = 0; i < len; i++) sSq += sm[i] * sm[i];
      const sRms = Math.sqrt(sSq / len);
      if (gRms > 1e-6 && sRms > 1e-6) {
        const sc = (gRms * dbToGain(-13.5)) / sRms;
        for (let i = 0; i < len; i++) grains[i] += sm[i] * sc;
      }
      fadeEnd(grains, sr, 10);
      return normalizePeak(grains, 0.9);
    },
  };
}

function cavityCloseSpec(): LayerBufferSpec {
  return {
    key: 'core:cavity-close-v3',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.048;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.0008 * sr));
      let p1 = rng() * TWO_PI * 0.2;
      let p2 = rng() * TWO_PI * 0.2;
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const u = t / dur;
        p1 += (TWO_PI * 380 * Math.pow(215 / 380, u)) / sr;
        p2 += (TWO_PI * 620 * Math.pow(340 / 620, u)) / sr;
        const env = (i < attN ? (i + 1) / attN : 1) * Math.exp(-t / 0.011) * (1 - u);
        out[i] = (Math.sin(p1) * 0.55 + Math.sin(p2) * 0.3 + (rng() * 2 - 1) * 0.35) * env;
      }
      filterBiquad(out, sr, 'bandpass', 360, 1.1);
      fadeEnd(out, sr, 4);
      return normalizePeak(out, 0.85);
    },
  };
}

export function cardFlexSpec(): LayerBufferSpec {
  return {
    key: 'core:card-flex-v3',
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.round(0.068 * sr);
      const out = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.00035 * sr));
      let ph = 0;
      const f0 = 490 * (0.94 + rng() * 0.12);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        ph += (TWO_PI * f0 * Math.pow(0.66, Math.min(1, t / 0.03))) / sr;
        out[i] = (Math.sin(ph) * 0.6 + (rng() * 2 - 1) * 0.45) * (i < attN ? (i + 1) / attN : 1) * Math.exp(-t / 0.014);
      }
      filterBiquad(out, sr, 'highpass', 290, Math.SQRT1_2);
      normalizePeak(out, 0.85);
      filterBiquad(out, sr, 'lowpass', 4200, 0.72);
      fadeEnd(out, sr, 4);
      for (let i = 0; i < len; i++) out[i] *= 0.92;
      return out;
    },
  };
}

export function wetInkSmackSpec(): LayerBufferSpec {
  return {
    key: 'core:wet-ink-smack-v3',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.022;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.00035 * sr));
      let ph = 0;
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        ph += (TWO_PI * 720 * Math.pow(1450 / 720, t / dur)) / sr;
        out[i] = (Math.sin(ph) * 0.45 + (rng() * 2 - 1) * 0.75) * (i < attN ? (i + 1) / attN : 1) * Math.exp(-t / 0.0052);
      }
      filterBiquad(out, sr, 'bandpass', 1150, 1.3);
      fadeEnd(out, sr, 3);
      return normalizePeak(out, 0.9);
    },
  };
}

export function foilGlideSpec(): LayerBufferSpec {
  return {
    key: 'core:foil-glide-v3',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.072;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const edgeN = Math.round(0.0022 * sr);
      for (let i = 0; i < edgeN; i++) out[i] = (rng() * 2 - 1) * 1.15 * Math.exp(-(i / sr) / 0.0007);
      let t = 0.002;
      while (t < dur - 0.002) {
        const spd = Math.pow(1 - t / dur, 0.65);
        t += Math.max(0.001, -Math.log(Math.max(1e-4, 1 - rng())) / (155 * (0.4 + spd)));
        if (t >= dur - 0.002) break;
        const gLen = Math.max(4, Math.round(((1.1 + rng() * 0.9) / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.18 + 0.62 * Math.pow(rng(), 1.9)) * (0.35 + 0.75 * spd);
        const tau = (gLen / sr) * 0.35;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          out[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }
      filterBiquad(out, sr, 'bandpass', 5600, 1.25);
      filterBiquad(out, sr, 'highpass', 1800, Math.SQRT1_2);
      fadeEnd(out, sr, 5);
      return normalizePeak(out, 0.9);
    },
  };
}

const VOID_R = [1, 1.47, 2.09, 2.56, 3.39, 4.08] as const;
const VOID_POS = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9] as const;
const VOID_PAN = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78] as const;

function scheduleChokedFoilRing(r: RecipeContext, claimBus: AudioNode, roomBus: AudioNode): void {
  const ringStart = r.now + 0.002;
  r.l(M.foil.contact({ force: 0.8, freqHz: 2040 * 2.15 }), 0.6 * 0.65, 0.002, 0.35, 0.9, 1, undefined, claimBus);

  for (let i = 0; i < VOID_R.length; i++) {
    const ratio = VOID_R[i];
    const freq = 2040 * ratio * Math.pow(2, ((Math.random() * 2 - 1) * 7) / 1200);
    if (freq >= r.ctx.sampleRate * 0.44) continue;

    const chokeRel = 0.251 + 0.9 * voidWipeTimeForPos(VOID_POS[i]);
    const chokeAt = r.now + chokeRel;
    const stopAt = chokeAt + 0.075;
    const tau = 2.95 / Math.pow(ratio, 0.22) / 6.9;
    const amp = (0.54 * 0.27) / Math.pow(ratio, 0.56);
    const panVal = VOID_PAN[i];

    let target: AudioNode = claimBus;
    if (typeof r.ctx.createStereoPanner === 'function') {
      const panner = r.voice.track(r.ctx.createStereoPanner());
      panner.pan.setValueAtTime(panVal, ringStart);
      panner.connect(claimBus);
      target = panner;
    }

    const pGain = r.voice.track(r.ctx.createGain());
    pGain.gain.setValueAtTime(0.0001, ringStart);
    pGain.gain.linearRampToValueAtTime(amp, ringStart + 0.002);
    pGain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, amp * Math.exp(-Math.max(0.01, chokeAt - ringStart) / tau)),
      chokeAt
    );
    pGain.gain.exponentialRampToValueAtTime(0.0001, chokeAt + 0.06);
    pGain.connect(target);

    const osc = r.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ringStart);
    osc.connect(pGain);
    r.voice.trackSource(osc, ringStart, stopAt);
    osc.start(ringStart);
    osc.stop(stopAt);

    if (i < 4) {
      const twin = r.ctx.createOscillator();
      twin.type = 'sine';
      twin.frequency.setValueAtTime(freq * Math.pow(2, 10 / 1200), ringStart);
      const tg = r.voice.track(r.ctx.createGain());
      tg.gain.setValueAtTime(0.5, ringStart);
      twin.connect(tg);
      tg.connect(pGain);
      r.voice.trackSource(twin, ringStart, stopAt);
      twin.start(ringStart);
      twin.stop(stopAt);
    }

    r.l(M.paper.contact({ stock: 'thin', force: 0.45 }), 0.07, chokeRel, 0.3, 0.9, 0.92 + i * 0.04, panVal, roomBus);
  }
}

function scheduleInkWipe(r: RecipeContext, roomBus: AudioNode): void {
  const wipeStart = r.now + 0.251;
  const wipeDur = 0.9;
  const src = r.ctx.createBufferSource();
  src.buffer = r.buffer(inkWipeSpec());
  src.playbackRate.setValueAtTime(varyRate(0.3), wipeStart);

  const bp = r.voice.track(r.ctx.createBiquadFilter());
  bp.type = 'bandpass';
  bp.Q.setValueAtTime(0.7, wipeStart);

  const steps = 32;
  const fc = new Float32Array(steps);
  const pc = new Float32Array(steps);
  for (let i = 0; i < steps; i++) {
    const u = i / (steps - 1);
    fc[i] = 740 + 1360 * voidWipeSpeed(u);
    pc[i] = -0.84 + 1.68 * voidWipePos(u);
  }
  bp.frequency.setValueCurveAtTime(fc, wipeStart, wipeDur);

  const g = r.voice.track(r.ctx.createGain());
  g.gain.setValueAtTime(0.0001, wipeStart);
  g.gain.linearRampToValueAtTime(0.6, wipeStart + 0.022);
  g.gain.setValueAtTime(0.6, wipeStart + wipeDur - 0.028);
  g.gain.exponentialRampToValueAtTime(0.0001, wipeStart + wipeDur);

  src.connect(bp);
  bp.connect(g);
  if (typeof r.ctx.createStereoPanner === 'function') {
    const p = r.voice.track(r.ctx.createStereoPanner());
    p.pan.setValueCurveAtTime(pc, wipeStart, wipeDur);
    g.connect(p);
    p.connect(roomBus);
  } else {
    g.connect(roomBus);
  }
  const stopAt = wipeStart + wipeDur + 0.015;
  r.voice.trackSource(src, wipeStart, stopAt);
  src.start(wipeStart);
  src.stop(stopAt);

  r.l(M.felt.contact({ force: 0.62 }), 0.36, 0.251 + wipeDur - 0.008, 0.25, 0.9, 0.82, 0.84, roomBus);
}

// ============================================================================
// THE EIGHT APPROVED CORE CUES (Step 4 — Locked finals: 1B, 2B, 5A)
// ============================================================================

export function playClaimVoided(engine: CueRunner = soundEngine, reducedMotion = false): void {
  engine.playCue(
    'claim-voided',
    { tier: 1, space: 'room', duck: true, duckAt: 0, duckHold: reducedMotion ? 0.24 : 1.52 },
    (r) => {
      const roomBus = r.voice.out;
      r.landing([0, 0.0095], [0.88, 1], (at, f, i) => {
        r.l(M.rubber.contact({ force: f, wet: i === 1 }), i === 0 ? 0.78 : 0.96, at, 0.25, 0.7, 0.9, undefined, roomBus);
      });
      r.l(proofBody('void-stamp-b', 132, 52, 20, 0.115, 1.12, 310, 0.44, 0.72, 1050), 1.18, 0, 0.2, 0.6, 1, undefined, roomBus);
      r.l(M.felt.tail({ duration: 0.072 }), 0.24, 0.01, 0.3, 0.9, 1, undefined, roomBus);
      if (reducedMotion) return;
      const claimBus = r.bus('claim');
      scheduleChokedFoilRing(r, claimBus, roomBus);
      scheduleInkWipe(r, roomBus);
    }
  );
}

export function playVerdictStamp(engine: CueRunner = soundEngine): void {
  engine.playCue('verdict-stamp', { tier: 1, space: 'room', duck: true, duckHold: 0.24 }, (r) => {
    r.landing([0, 0.0105, 0.024], [0.82, 1, 0.64], (at, f, i) => {
      r.l(M.rubber.contact({ force: f, wet: true }), i === 0 ? 1.24 : i === 1 ? 1.46 : 0.68, at, 0.22, 0.6, 0.9);
      if (i === 0) r.l(M.wood.contact({ force: 0.95, freqHz: 1750 }), 1.0, at, 0.22, 0.6);
    });
    r.l(wetInkSmackSpec(), 0.88, 0.01, 0.25, 0.7);
    r.l(proofBody('verdict-b', 142, 58, 18, 0.095, 1.1, 360, 0.56, 0.78, 1220), 1.66, 0, 0.18, 0.5);
    r.l(M.rubber.tail({ duration: 0.052 }), 0.34, 0.01, 0.25, 0.8);
    r.l(M.paper.contact({ stock: 'card', force: 0.55 }), 0.52, 0.025, 0.28, 0.8, 0.82);
  });
}

export function playPinLine(engine: CueRunner = soundEngine): void {
  engine.playCue('pin-line', { tier: 2, space: 'room' }, (r) => {
    r.landing([0, 0.0055], [0.95, 0.85], (at, f, i) => {
      if (i === 0) {
        r.l(M.metal.contact({ force: 0.85, freqHz: 3500 }), 0.98, at, 0.28, 0.9);
        r.l(M.paper.contact({ stock: 'sheet', force: 0.88 }), 0.78, at, 0.28, 0.9);
      } else {
        r.l(M.rubber.contact({ force: f, wet: false }), 1.06, at, 0.28, 0.9, 1.15);
      }
    });
    r.l(proofBody('pin-line-v5', 148, 72, 12, 0.056, 0.96, 430, 0.62, 0.96, 1680), 1.5, 0.0005, 0.25, 0.8);
    r.l(M.rubber.tail({ duration: 0.036 }), 0.21, 0.007, 0.32, 0.9);
  });
}

export function playProofStripLand(engine: CueRunner = soundEngine): void {
  engine.playCue('proof-strip-land', { tier: 2, space: 'room' }, (r) => {
    r.landing([0, 0.0095], [0.85, 0.95], (at, f, i) => {
      if (i === 0) {
        r.l(M.paper.contact({ stock: 'card', force: 0.92 }), 0.92, at, 0.35, 0.8, 0.95);
        r.l(M.paper.body({ stock: 'card', duration: 0.03, density: 85, contour: 'fast-start', freqHz: 2100 }), 0.36, 0.001, 0.38, 1);
      } else {
        r.l(M.felt.contact({ force: f }), 0.76, at, 0.38, 0.9);
      }
    });
    r.l(proofBody('proof-strip', 140, 62, 15, 0.078, 1.24, 350, 0.48, 0.82, 1380), 1.04, 0.001, 0.32, 0.9);
    r.l(cavityCloseSpec(), 0.48, 0.004, 0.35, 1);
    r.l(M.felt.tail({ duration: 0.044 }), 0.18, 0.011, 0.35, 0.9);
  });
}

export function playClaimStripLand(engine: CueRunner = soundEngine): void {
  engine.playCue('claim-strip-land', { tier: 2, space: 'claim' }, (r) => {
    const slidePan = r.pan(-0.45, 0.45, 0.07, 0);
    r.l(M.foil.contact({ force: 0.88, freqHz: 6300 }), 0.86, 0, 0.45, 1.1, 1, -0.28);
    r.l(foilGlideSpec(), 0.56, 0.0005, 0.45, 1.1, 1, undefined, slidePan);
    r.l(M.foil.body({ baseHz: 3380, decay: 0.82, force: 0.64 }), 0.48, 0.002, 0.4, 1, 0.997, -0.62);
    r.l(M.foil.body({ baseHz: 3415, decay: 0.76, force: 0.6 }), 0.44, 0.008, 0.4, 1, 1.004, 0.64);
    r.l(M.foil.tail({ duration: 0.38, freqHz: 6500 }), 0.24, 0.015, 0.45, 1.1, 1, 0.35);
  });
}

export function playHologramTip(engine: CueRunner = soundEngine): void {
  engine.playCue('hologram-tip', { tier: 3, space: 'claim' }, (r) => {
    r.l(M.glass.contact({ force: 0.88, freqHz: 5800 }), 0.98, 0, 0.45, 1, 1, -0.22);
    const cutAtRel = 0.585;
    const specs: ReadonlyArray<readonly [number, number, number, number, number, number]> = [
      [2920, -0.72, 0.68, 3400, 6600, 0.4],
      [3740, 0.6, -0.62, 6200, 3600, 0.3],
    ];
    for (const [baseHz, p0, p1, f0, f1, gn] of specs) {
      const start = r.now + 0.001;
      const cutAt = r.now + cutAtRel;
      const stopAt = cutAt + 0.028;
      const src = r.ctx.createBufferSource();
      src.buffer = r.buffer(M.foil.body({ baseHz, decay: 1.35, force: 0.72 }));
      src.playbackRate.setValueAtTime(varyRate(0.4), start);
      const bp = r.voice.track(r.ctx.createBiquadFilter());
      bp.type = 'peaking';
      bp.Q.setValueAtTime(1.4, start);
      bp.gain.setValueAtTime(5, start);
      bp.frequency.setValueAtTime(f0, start);
      bp.frequency.exponentialRampToValueAtTime(f1, cutAt);
      const g = r.voice.track(r.ctx.createGain());
      g.gain.setValueAtTime(gn, start);
      g.gain.setValueAtTime(gn, cutAt);
      g.gain.exponentialRampToValueAtTime(0.0001, cutAt + 0.018);
      src.connect(bp);
      bp.connect(g);
      g.connect(r.pan(p0, p1, cutAtRel, 0.001));
      r.voice.trackSource(src, start, stopAt);
      src.start(start);
      src.stop(stopAt);
    }
    const shPan = r.pan(-0.55, 0.6, 0.44, 0.004);
    r.l(M.foil.tail({ duration: 0.46, freqHz: 6400 }), 0.22, 0.004, 0.45, 1.1, 1, undefined, shPan);
    r.l(M.glass.contact({ force: 0.35, freqHz: 4600 }), 0.08, cutAtRel + 0.008, 0.35, 1, 1, 0.35);
  });
}

// [cGain, bDur, bGain, f0, f1, tDur, tGain, offsets, forces]
const OPEN_CFG: Record<
  Paper,
  readonly [number, number, number, number, number, number, number, readonly number[], readonly number[]]
> = {
  sheet: [1.55, 0.175, 1.05, 2500, 3550, 0.115, 0.38, [0, 0.011], [0.95, 0.5]],
  card: [1.26, 0.135, 0.96, 1700, 2350, 0.095, 0.32, [0, 0.008], [0.95, 0.5]],
  thin: [1.62, 0.21, 1.02, 3150, 4700, 0.135, 0.4, [0, 0.008, 0.02], [0.96, 0.5, 0.38]],
  stack: [1.44, 0.24, 0.96, 1900, 2800, 0.155, 0.38, [0, 0.015, 0.032, 0.052], [0.95, 0.62, 0.56, 0.46]],
};

export function playFileOpen(paper: Paper = 'sheet', engine: CueRunner = soundEngine): void {
  const [cG, bDur, bG, f0, f1, tDur, tG, offs, forces] = OPEN_CFG[paper];
  engine.playCue(`file-open-${paper}`, { tier: 3, space: 'room' }, (r) => {
    r.landing(offs, forces, (at, f, i) => {
      r.l(M.paper.contact({ stock: paper, force: f }), i === 0 ? cG : cG * (0.52 - i * 0.08), at, 0.55, 1.2, 1 + i * 0.05);
    });
    r.l(M.paper.body({ stock: paper, duration: bDur, contour: 'fast-start' }), bG, 0.001, 0.55, 1.2, 1, undefined, undefined, [
      'bandpass',
      f0,
      f1,
      0.65,
    ]);
    if (paper === 'card') r.l(cardFlexSpec(), 0.62, 0.001, 0.45, 1.1);
    else if (paper === 'stack') r.l(M.paper.body({ stock: 'sheet', duration: 0.16, contour: 'swell' }), 0.64, 0.042, 0.5, 1.2, 0.86);
    r.l(M.paper.tail({ stock: paper, duration: tDur }), tG, bDur * 0.4, 0.5, 1.2);
  });
}

export function playFileClose(engine: CueRunner = soundEngine): void {
  engine.playCue('file-close', { tier: 3, space: 'room' }, (r) => {
    r.landing([0, 0.0095], [0.9, 0.92], (at, f, i) => {
      r.l(M.paper.contact({ stock: 'card', force: f }), i === 0 ? 1.0 : 0.92, at, 0.45, 1, i === 0 ? 0.98 : 0.86);
    });
    r.l(
      M.paper.body({ stock: 'card', duration: 0.062, density: 82, contour: 'fast-start', freqHz: 2250 }),
      1.12,
      0.001,
      0.45,
      1,
      1,
      undefined,
      undefined,
      ['lowpass', 3800, 1850, 0.7]
    );
    r.l(M.paper.tail({ stock: 'card', duration: 0.044 }), 0.32, 0.01, 0.45, 1);
  });
}
