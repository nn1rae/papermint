import type { DeskObject } from '../types';
import type { soundEngine } from '../audio';
export type DeskObjectArt = DeskObject['art'];
export type DeskObjectSurface = 'cloth' | 'table';
import type { LayerBufferSpec } from './buffers';
import { cardFlexSpec, proofBody } from './coreCues';
import {
  fadeEnd,
  filterBiquad,
  materials as M,
  normalizePeak,
  type SpeedContour,
} from './materials';

type CueRunner = Pick<typeof soundEngine, 'playCue'>;

const TWO_PI = Math.PI * 2;
const S2 = Math.SQRT1_2;

const pc = (stock: 'sheet' | 'card' | 'thin' | 'stack', force: number) => M.paper.contact({ stock, force });
const pb = (
  stock: 'sheet' | 'card' | 'thin' | 'stack',
  duration: number,
  contour: SpeedContour = 'fast-start',
  freqHz?: number,
  density?: number
) => M.paper.body({ stock, duration, contour, freqHz, density });
const pt = (stock: 'sheet' | 'card' | 'thin' | 'stack', duration: number) => M.paper.tail({ stock, duration });
const wc = (force: number, freqHz: number) => M.wood.contact({ force, freqHz });
const wb = (baseHz: number, decay: number, force: number) => M.wood.body({ baseHz, decay, force });
const wt = (duration: number, freqHz: number) => M.wood.tail({ duration, freqHz });
const rc = (force: number, wet = false) => M.rubber.contact({ force, wet });
const mc = (force: number, freqHz: number) => M.metal.contact({ force, freqHz });
const mb = (baseHz: number, decay: number, force: number) => M.metal.body({ baseHz, decay, force });
const fc = (force: number) => M.felt.contact({ force });
const fb = (decay: number, force: number) => M.felt.body({ decay, force });

/** Thick stoneware / porcelain resonance grounded in the office room (never glossy or bright like a Claim). */
function ceramicBodySpec(
  key: string,
  baseHz: number,
  decayS: number,
  woodMix = 0.45
): LayerBufferSpec {
  return {
    key: `sec:ceramic:${key}`,
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(decayS * 1.25 * sr));
      const out = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.00035 * sr));
      const ratios = [1, 1.56, 2.28, 3.12];
      for (let p = 0; p < ratios.length; p++) {
        const freq = baseHz * ratios[p] * (0.97 + rng() * 0.06);
        if (freq >= sr * 0.42) continue;
        const tau = Math.max(0.004, decayS / Math.pow(ratios[p], 0.85) / 6.2);
        const amp = Math.pow(ratios[p], -0.95) * (0.86 + rng() * 0.28);
        const w = (TWO_PI * freq) / sr;
        const ph = rng() * TWO_PI * 0.2;
        for (let i = 0; i < len; i++) {
          const env = Math.exp(-(i / sr) / tau);
          if (env < 1e-4) break;
          out[i] += Math.sin(w * i + ph) * amp * env * (i < attN ? (i + 1) / attN : 1);
        }
      }
      if (woodMix > 0) {
        const lowTau = Math.max(0.012, decayS * 0.32);
        let ph = 0;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          const env = Math.exp(-t / lowTau);
          if (env < 1e-4) break;
          ph += (TWO_PI * (150 * Math.pow(0.55, Math.min(1, t / 0.018)))) / sr;
          out[i] += Math.sin(ph) * woodMix * env * (i < attN ? (i + 1) / attN : 1);
        }
      }
      filterBiquad(out, sr, 'lowpass', 3600, 0.72);
      fadeEnd(out, sr, 5);
      return normalizePeak(out, 0.9);
    },
  };
}

/** Stiff iron mortise lock ward & brass tumblers turning before the deadbolt throws. */
function tumblerTurnSpec(): LayerBufferSpec {
  return {
    key: 'sec:tumbler-turn-v1',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.29;
      const len = Math.round(dur * sr);
      const scrape = new Float32Array(len);
      const brass = new Float32Array(len);

      let t = 0.004;
      while (t < dur - 0.008) {
        const u = t / dur;
        const press = 0.45 + 0.75 * Math.pow(u, 0.85);
        t += Math.max(0.0022, -Math.log(Math.max(1e-4, 1 - rng())) / (72 + 52 * press));
        if (t >= dur - 0.008) break;
        const gMs = 1.6 + rng() * 2.2;
        const gLen = Math.max(8, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.25 + 0.75 * Math.pow(rng(), 1.6)) * press;
        const tau = (gMs / 1000) * 0.4;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          scrape[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      // 3 distinct spring-lever catch clicks inside the mortise casing
      for (const [at, f0] of [
        [0.055, 1950],
        [0.145, 2250],
        [0.23, 1750],
      ] as const) {
        const idx = Math.floor((at + (rng() - 0.5) * 0.012) * sr);
        const w = (TWO_PI * f0) / sr;
        const cLen = Math.round(0.016 * sr);
        for (let i = 0; i < cLen && idx + i < len; i++) {
          const e = Math.exp(-(i / sr) / 0.0038);
          brass[idx + i] += (Math.sin(w * i) * 0.55 + (rng() * 2 - 1) * 0.65) * e;
        }
      }

      filterBiquad(scrape, sr, 'bandpass', 1850, 1.1);
      filterBiquad(scrape, sr, 'highpass', 520, S2);
      filterBiquad(brass, sr, 'bandpass', 1550, 1.25);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = scrape[i] * 0.75 + brass[i] * 0.85;
      fadeEnd(out, sr, 8);
      return normalizePeak(out, 0.9);
    },
  };
}

/** Heavy oak-and-iron strongroom door pivoting slowly on oiled iron hinges (dry & serious, never horror-creaky). */
function doorSwingSpec(): LayerBufferSpec {
  return {
    key: 'sec:door-swing-v1',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 1.22;
      const len = Math.round(dur * sr);
      const air = new Float32Array(len);
      const pivot = new Float32Array(len);

      // Speed profile of archive-door cubic-bezier(0.55, 0, 0.25, 1)
      const speedAt = (u: number) => Math.sin(Math.pow(Math.max(0, Math.min(1, u)), 0.78) * Math.PI);

      // Warm moving-door air & low timber body
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const spd = speedAt(u);
        const fcHz = 115 + 240 * spd;
        const a = 1 - Math.exp((-TWO_PI * fcHz) / sr);
        lp += a * (rng() * 2 - 1 - lp);
        air[i] = lp * (0.18 + 0.82 * spd);
      }

      // Dry, low oiled-iron hinge bearing roll (subtle irregular micro-grains, zero shrill screech)
      let t = 0.04;
      while (t < dur - 0.08) {
        const u = t / dur;
        const spd = speedAt(u);
        const rate = 28 + 68 * spd;
        t += Math.max(0.004, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= dur - 0.08) break;
        const gMs = 3.5 + rng() * 5.5;
        const gLen = Math.max(12, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.16 + 0.84 * Math.pow(rng(), 2.0)) * spd;
        const tau = (gMs / 1000) * 0.45;
        const fHinge = (290 + rng() * 130) * (0.9 + 0.25 * spd);
        const w = (TWO_PI * fHinge) / sr;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          const env = Math.exp(-(i / sr) / tau);
          pivot[idx + i] += ((rng() * 2 - 1) * 0.65 + Math.sin(w * i) * 0.35) * amp * env;
        }
      }

      filterBiquad(air, sr, 'bandpass', 210, 0.72);
      filterBiquad(air, sr, 'highpass', 58, S2);
      filterBiquad(pivot, sr, 'bandpass', 540, 1.15);
      filterBiquad(pivot, sr, 'lowpass', 1150, 0.8);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = air[i] * 0.78 + pivot[i] * 0.56;
      fadeEnd(out, sr, 24);
      return normalizePeak(out, 0.88);
    },
  };
}

/** Painted sheet-tin deed box bottom sliding off an engraved wooden archive shelf. */
function tinSlideSpec(): LayerBufferSpec {
  return {
    key: 'sec:tin-slide-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.34;
      const len = Math.round(dur * sr);
      const grit = new Float32Array(len);
      const tin = new Float32Array(len);

      let t = 0.002;
      while (t < dur - 0.006) {
        const u = t / dur;
        const spd = Math.pow(1 - u * 0.72, 0.75) * Math.min(1, u / 0.06);
        t += Math.max(0.0014, -Math.log(Math.max(1e-4, 1 - rng())) / (85 + 75 * spd));
        if (t >= dur - 0.006) break;
        const gMs = 1.6 + rng() * 2.4;
        const gLen = Math.max(8, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.18 + 0.82 * Math.pow(rng(), 1.8)) * spd;
        const tau = (gMs / 1000) * 0.4;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          grit[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      // Faint hollow painted sheet-tin box rattle excited intermittently by shelf friction (dry, never buzzy)
      const modes = [415, 680, 1085, 1620];
      for (let m = 0; m < modes.length; m++) {
        const f = modes[m] * (0.96 + rng() * 0.08);
        const w = (TWO_PI * f) / sr;
        let mod = 0.25;
        const aMod = 1 - Math.exp((-TWO_PI * 16) / sr);
        const gain = 0.22 / Math.pow(m + 1, 0.85);
        for (let i = 0; i < len; i++) {
          const u = i / len;
          const env = Math.min(1, u / 0.04) * Math.pow(1 - u, 1.35);
          mod += aMod * (0.15 + 0.9 * rng() * rng() - mod);
          tin[i] += Math.sin(w * i) * gain * mod * env;
        }
      }

      filterBiquad(grit, sr, 'bandpass', 1240, 0.82);
      filterBiquad(grit, sr, 'highpass', 280, S2);
      filterBiquad(tin, sr, 'bandpass', 820, 1.0);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = grit[i] * 0.9 + tin[i] * 0.18;
      fadeEnd(out, sr, 10);
      return normalizePeak(out, 0.9);
    },
  };
}

/** Accelerating dark wooden-shelf gap rush for ArchiveOpening dive. */
function archiveGapRushSpec(): LayerBufferSpec {
  return {
    key: 'sec:archive-gap-rush-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.58;
      const len = Math.round(dur * sr);
      const cavity = new Float32Array(len);
      const edge = new Float32Array(len);

      // Accelerates steeply into the shelf opening (u = 0.86), then cuts behind the camera
      const speedAt = (u: number): number => {
        if (u < 0.86) return 0.12 + 0.88 * Math.pow(u / 0.86, 2.2);
        return Math.max(0, 1 - (u - 0.86) / 0.14);
      };

      // Hollow wooden shelf cavity air (darker & woodier than CaseOpening's cotton stamp)
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const spd = speedAt(u);
        const fcHz = 180 + 680 * spd;
        const a = 1 - Math.exp((-TWO_PI * fcHz) / sr);
        lp += a * (rng() * 2 - 1 - lp);
        const pass = u > 0.74 && u < 0.92 ? Math.sin(((u - 0.74) / 0.18) * Math.PI) : 0;
        cavity[i] = lp * (0.28 + 0.82 * spd) + lp * pass * 0.52;
      }

      // Dry wooden shelf-edge & tin-flange rush grains
      let t = 0.005;
      while (t < dur - 0.008) {
        const u = t / dur;
        const spd = speedAt(u);
        const rate = 42 + 125 * spd;
        t += Math.max(0.0016, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= dur - 0.008) break;
        const gMs = 1.6 + (1 - 0.3 * spd) * 2.0 + rng() * 0.9;
        const gLen = Math.max(6, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.18 + 0.82 * Math.pow(rng(), 1.8)) * (0.18 + 0.92 * spd);
        const tau = (gMs / 1000) * 0.42;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          edge[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      filterBiquad(cavity, sr, 'bandpass', 330, 1.35);
      filterBiquad(cavity, sr, 'highpass', 110, S2);
      filterBiquad(edge, sr, 'bandpass', 1420, 0.9);
      filterBiquad(edge, sr, 'highpass', 280, S2);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = cavity[i] * 0.68 + edge[i] * 0.64;
      fadeEnd(out, sr, 14);
      return normalizePeak(out, 0.9);
    },
  };
}

/**
 * Desk-coupled fountain-pen signature buffer, matching PaperMint's warm penStrokeSpec timbre:
 * woody desk-under-paper body (320-1150 Hz) + dry organic paper-tooth nib grit (1.2-4.5 kHz).
 */
function penSignatureSpec(style: 'short' | 'long'): LayerBufferSpec {
  const durS = style === 'short' ? 0.31 : 0.46;
  return {
    key: `sec:pen-signature:${style}`,
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(durS * sr));
      const body = new Float32Array(len);
      const grit = new Float32Array(len);

      const profile = (u: number): [speed: number, press: number] => {
        if (style === 'short') {
          // Out-card initials: brisk stroke 1 -> pivot -> stroke 2 -> underline flourish
          if (u < 0.35) {
            const e = Math.sin((u / 0.35) * Math.PI);
            return [0.6 + 0.7 * e, 0.9 * e];
          }
          if (u < 0.43) return [0.08, 0.08];
          if (u < 0.72) {
            const e = Math.sin(((u - 0.43) / 0.29) * Math.PI);
            return [0.7 + 0.75 * e, 0.95 * e];
          }
          if (u < 0.78) return [0.1, 0.12];
          const e = Math.sin(((u - 0.78) / 0.22) * Math.PI);
          return [0.85 + 0.85 * e, 0.8 * e];
        }
        // 'long': Monday welcome letter signature — measured first name -> brief lift -> surname -> underline
        if (u < 0.37) {
          const p = u / 0.37;
          const e = Math.sin(Math.pow(p, 0.65) * Math.PI) * (0.72 + 0.28 * Math.sin(p * Math.PI * 3));
          return [0.55 + 0.65 * e, 0.92 * e];
        }
        if (u < 0.49) return [0.04, 0.04];
        if (u < 0.79) {
          const p = (u - 0.49) / 0.3;
          const e = Math.sin(Math.pow(p, 0.62) * Math.PI) * (0.75 + 0.25 * Math.sin(p * Math.PI * 2.5));
          return [0.62 + 0.7 * e, 0.96 * e];
        }
        if (u < 0.84) return [0.12, 0.14];
        const e = Math.sin(((u - 0.84) / 0.16) * Math.PI);
        return [0.9 + 0.8 * e, 0.78 * e];
      };

      let rough = 0.75;
      let lp = 0;
      const aRough = 1 - Math.exp((-TWO_PI * 82) / sr);
      const aLp = 1 - Math.exp((-TWO_PI * 1150) / sr);
      for (let i = 0; i < len; i++) {
        const [spd, press] = profile(i / len);
        rough += aRough * (0.45 + 1.05 * rng() - rough);
        lp += aLp * (rng() * 2 - 1 - lp);
        body[i] = lp * rough * press * (0.55 + 0.45 * spd);
      }

      let t = 0.002;
      const baseRate = style === 'short' ? 148 : 138;
      while (t < durS - 0.004) {
        const [spd, press] = profile(t / durS);
        const rate = Math.max(28, baseRate * (0.45 + 0.85 * spd));
        t += Math.max(0.0018, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= durS - 0.004 || press < 0.1) continue;
        const gMs = 1.4 + rng() * 2.1;
        const gLen = Math.max(8, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.28 + 0.72 * Math.pow(rng(), 1.5)) * press * (0.6 + 0.5 * spd);
        const tau = (gMs / 1000) * 0.42;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          grit[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      const touch = (atU: number, amp: number) => {
        const start = Math.floor(atU * durS * sr);
        const nLen = Math.round(0.005 * sr);
        for (let i = 0; i < nLen && start + i < len; i++) {
          const e = Math.exp(-(i / sr) / 0.0016);
          body[start + i] += (rng() * 2 - 1) * amp * 0.65 * e;
          grit[start + i] += (rng() * 2 - 1) * amp * 0.55 * e;
        }
      };
      touch(0, 0.85);
      touch(style === 'short' ? 0.43 : 0.49, 0.76);
      touch(style === 'short' ? 0.78 : 0.84, 0.68);

      filterBiquad(body, sr, 'bandpass', 660, 0.85);
      filterBiquad(body, sr, 'highpass', 240, S2);
      filterBiquad(grit, sr, 'bandpass', style === 'short' ? 2550 : 2420, 1.0);
      filterBiquad(grit, sr, 'highpass', 1120, S2);
      filterBiquad(grit, sr, 'lowpass', 4550, 0.72);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = body[i] * 0.48 + grit[i] * 0.94;
      filterBiquad(out, sr, 'lowpass', 4500, 0.72);
      filterBiquad(out, sr, 'highpass', 230, S2);
      fadeEnd(out, sr, 8);
      return normalizePeak(out, 0.92);
    },
  };
}

/** Heavy bottle / thick jar / glass-eye contact body (short damped glass tap, never tom-like or Claim-bright). */
function vesselGlassSpec(key: string, baseHz: number, decayS: number): LayerBufferSpec {
  return {
    key: `sec:vessel-glass-v2:${key}`,
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(decayS * 1.2 * sr));
      const out = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.00025 * sr));
      // Crisp 2.5 ms hard-glass contact impulse so the material reads immediately as glass, not a hollow drum
      const impLen = Math.min(len, Math.round(0.0032 * sr));
      const imp = new Float32Array(impLen);
      for (let i = 0; i < impLen; i++) {
        imp[i] = (rng() * 2 - 1) * (i < attN ? (i + 1) / attN : 1) * Math.exp(-(i / sr) / 0.0009);
      }
      filterBiquad(imp, sr, 'bandpass', Math.min(4200, baseHz * 1.45), 1.0);
      normalizePeak(imp, 0.85);
      for (let i = 0; i < impLen; i++) out[i] += imp[i];

      // Tightly damped inharmonic thick-glass modes (short tail, no tonal ring)
      const ratios = [1, 1.43, 2.04, 2.71];
      for (let p = 0; p < ratios.length; p++) {
        const freq = baseHz * ratios[p] * (0.97 + rng() * 0.06);
        if (freq >= sr * 0.42) continue;
        const tau = Math.max(0.0025, decayS / Math.pow(ratios[p], 1.15) / 8.5);
        const amp = 0.48 * Math.pow(ratios[p], -1.0) * (0.85 + rng() * 0.3);
        const w = (TWO_PI * freq) / sr;
        const ph = rng() * TWO_PI * 0.25;
        for (let i = 0; i < len; i++) {
          const env = Math.exp(-(i / sr) / tau);
          if (env < 1e-4) break;
          out[i] += Math.sin(w * i + ph) * amp * env * (i < attN ? (i + 1) / attN : 1);
        }
      }
      filterBiquad(out, sr, 'lowpass', 4200, 0.72);
      filterBiquad(out, sr, 'highpass', 340, S2);
      fadeEnd(out, sr, 4);
      return normalizePeak(out, 0.9);
    },
  };
}

/**
 * Hollow panelled oak office door knocked from across the room:
 * distance-softened knuckle contact + hollow panel cavity (142 Hz) + short hall/room early reflections.
 */
function doorKnockPanelSpec(): LayerBufferSpec {
  return {
    key: 'sec:door-knock-panel-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.165;
      const len = Math.round(dur * sr);
      const dry = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.0005 * sr));

      // Softened knuckle-on-oak impulse (crisp enough to read as knuckles on oak, distance-rolled above ~1.8 kHz)
      const impLen = Math.min(len, Math.round(0.005 * sr));
      const imp = new Float32Array(impLen);
      for (let i = 0; i < impLen; i++) {
        imp[i] = (rng() * 2 - 1) * (i < attN ? (i + 1) / attN : 1) * Math.exp(-(i / sr) / 0.0014);
      }
      filterBiquad(imp, sr, 'bandpass', 1020, 0.85);
      normalizePeak(imp, 0.82);
      for (let i = 0; i < impLen; i++) dry[i] += imp[i];

      // Hollow panelled oak door cavity + oak stile modes (woody mid presence so it reads as oak, not a bass drum)
      const modes: readonly [hz: number, tau: number, amp: number][] = [
        [162, 0.015, 0.72],
        [295, 0.013, 0.86],
        [520, 0.0095, 0.62],
        [890, 0.0065, 0.36],
      ];
      for (const [f0, tau, amp] of modes) {
        const freq = f0 * (0.97 + rng() * 0.06);
        const w = (TWO_PI * freq) / sr;
        const ph = rng() * TWO_PI * 0.18;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          const env = Math.exp(-t / tau);
          if (env < 1e-4) break;
          const bend = f0 === 162 ? 1 + 0.08 * Math.exp(-t / 0.005) : 1;
          dry[i] += Math.sin(w * i * bend + ph) * amp * env * (i < attN ? (i + 1) / attN : 1);
        }
      }

      filterBiquad(dry, sr, 'lowpass', 1900, 0.72);
      filterBiquad(dry, sr, 'highpass', 105, S2);

      // Bake subtle across-the-office early wall reflections so it clearly sits across the room
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = dry[i];
      const taps: readonly [delayS: number, gain: number][] = [
        [0.013, 0.22],
        [0.024, 0.16],
        [0.038, 0.1],
        [0.054, 0.06],
      ];
      for (const [dS, g] of taps) {
        const shift = Math.round((dS + (rng() - 0.5) * 0.003) * sr);
        for (let i = 0; i + shift < len; i++) {
          out[i + shift] += dry[i] * g;
        }
      }
      filterBiquad(out, sr, 'lowpass', 1950, 0.72);
      fadeEnd(out, sr, 10);
      return normalizePeak(out, 0.9);
    },
  };
}

/** Stitched cloth-bound ledger spine flex & board grain (dry, serious — zero rubbery squeak). */
function bookSpineCreakSpec(): LayerBufferSpec {
  return {
    key: 'sec:book-spine-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.088;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      let t = 0.002;
      while (t < dur - 0.005) {
        const u = t / dur;
        const env = Math.sin(Math.pow(u, 0.75) * Math.PI);
        t += Math.max(0.0018, -Math.log(Math.max(1e-4, 1 - rng())) / (72 + 88 * env));
        if (t >= dur - 0.005) break;
        const gMs = 1.8 + rng() * 2.4;
        const gLen = Math.max(8, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.22 + 0.78 * Math.pow(rng(), 1.7)) * (0.35 + 0.65 * env);
        const tau = (gMs / 1000) * 0.42;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          out[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }
      filterBiquad(out, sr, 'bandpass', 1280, 0.92);
      filterBiquad(out, sr, 'highpass', 320, S2);
      filterBiquad(out, sr, 'lowpass', 3200, 0.72);
      fadeEnd(out, sr, 8);
      return normalizePeak(out, 0.9);
    },
  };
}

/**
 * Single decisive left-to-right fountain-pen strikethrough across a ruled ledger row,
 * sharing PaperMint's warm desk-coupled pen voice (wood-under-paper body + dry nib grit).
 */
function penStrikeThroughSpec(): LayerBufferSpec {
  return {
    key: 'sec:pen-strikethrough-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const durS = 0.225;
      const len = Math.round(durS * sr);
      const body = new Float32Array(len);
      const grit = new Float32Array(len);

      const profile = (u: number): [speed: number, press: number] => {
        // Quick confident start, brisk steady horizontal sweep, crisp brake and lift at right margin
        const attack = Math.min(1, u / 0.08);
        const tail = u > 0.86 ? Math.max(0, 1 - (u - 0.86) / 0.14) : 1;
        const arch = 0.72 + 0.28 * Math.sin(u * Math.PI);
        return [0.55 + 0.85 * arch * tail, attack * tail * (0.85 + 0.15 * arch)];
      };

      let rough = 0.75;
      let lp = 0;
      const aRough = 1 - Math.exp((-TWO_PI * 86) / sr);
      const aLp = 1 - Math.exp((-TWO_PI * 1120) / sr);
      for (let i = 0; i < len; i++) {
        const [spd, press] = profile(i / len);
        rough += aRough * (0.45 + 1.05 * rng() - rough);
        lp += aLp * (rng() * 2 - 1 - lp);
        body[i] = lp * rough * press * (0.55 + 0.45 * spd);
      }

      let t = 0.002;
      while (t < durS - 0.004) {
        const [spd, press] = profile(t / durS);
        const rate = Math.max(36, 158 * (0.5 + 0.8 * spd));
        t += Math.max(0.0016, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= durS - 0.004 || press < 0.08) continue;
        const gMs = 1.3 + rng() * 1.9;
        const gLen = Math.max(8, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.28 + 0.72 * Math.pow(rng(), 1.5)) * press * (0.62 + 0.48 * spd);
        const tau = (gMs / 1000) * 0.4;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          grit[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      // Firm initial nib touchdown on the ruled line
      const nLen = Math.round(0.0048 * sr);
      for (let i = 0; i < nLen && i < len; i++) {
        const e = Math.exp(-(i / sr) / 0.0015);
        body[i] += (rng() * 2 - 1) * 0.85 * e;
        grit[i] += (rng() * 2 - 1) * 0.72 * e;
      }

      filterBiquad(body, sr, 'bandpass', 640, 0.88);
      filterBiquad(body, sr, 'highpass', 235, S2);
      filterBiquad(grit, sr, 'bandpass', 2480, 1.0);
      filterBiquad(grit, sr, 'highpass', 1100, S2);
      filterBiquad(grit, sr, 'lowpass', 4500, 0.72);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = body[i] * 0.48 + grit[i] * 0.94;
      filterBiquad(out, sr, 'lowpass', 4450, 0.72);
      filterBiquad(out, sr, 'highpass', 225, S2);
      fadeEnd(out, sr, 7);
      return normalizePeak(out, 0.92);
    },
  };
}

type ClothKind = 'microfibre' | 'chamois' | 'linen' | 'wool' | 'tissue';

/** Material-matched cloth/tissue surface brush under each personal desk object (clothArt.ts). */
function clothBrushSpec(kind: ClothKind, durationS = 0.072): LayerBufferSpec {
  const cfg: Record<
    ClothKind,
    { bpHz: number; q: number; hpHz: number; lpHz: number; rate: number; gMs: number; smoothMix: number }
  > = {
    microfibre: { bpHz: 1450, q: 0.85, hpHz: 420, lpHz: 2600, rate: 115, gMs: 1.6, smoothMix: 0.45 },
    chamois: { bpHz: 780, q: 0.82, hpHz: 220, lpHz: 1700, rate: 85, gMs: 2.4, smoothMix: 0.55 },
    linen: { bpHz: 1120, q: 0.85, hpHz: 280, lpHz: 2250, rate: 105, gMs: 2.0, smoothMix: 0.4 },
    wool: { bpHz: 440, q: 0.78, hpHz: 130, lpHz: 1050, rate: 68, gMs: 3.0, smoothMix: 0.65 },
    tissue: { bpHz: 3200, q: 0.85, hpHz: 1150, lpHz: 5200, rate: 175, gMs: 1.2, smoothMix: 0.08 },
  };
  const c = cfg[kind];
  return {
    key: `sec:cloth:${kind}:${Math.round(durationS * 1000)}`,
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(durationS * sr));
      const grains = new Float32Array(len);
      const bed = new Float32Array(len);

      let t = 0.001;
      while (t < durationS - 0.004) {
        const u = t / durationS;
        const env = Math.pow(1 - u, kind === 'tissue' ? 0.9 : 1.25) * Math.min(1, u / 0.08);
        t += Math.max(0.0012, -Math.log(Math.max(1e-4, 1 - rng())) / (c.rate * (0.45 + 0.8 * env)));
        if (t >= durationS - 0.004) break;
        const gMs = c.gMs * (0.65 + rng() * 0.85);
        const gLen = Math.max(6, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.2 + 0.8 * Math.pow(rng(), kind === 'tissue' ? 2.1 : 1.6)) * env;
        const tau = (gMs / 1000) * (kind === 'tissue' ? 0.34 : 0.44);
        for (let i = 0; i < gLen && idx + i < len; i++) {
          grains[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      for (let i = 0; i < len; i++) {
        const u = i / len;
        const env = Math.min(1, u / 0.1) * Math.pow(1 - u, 1.35);
        bed[i] = (rng() * 2 - 1) * env * c.smoothMix;
      }

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = grains[i] + bed[i] * 0.35;
      filterBiquad(out, sr, 'bandpass', c.bpHz, c.q);
      filterBiquad(out, sr, 'highpass', c.hpHz, S2);
      filterBiquad(out, sr, 'lowpass', c.lpHz, 0.72);
      fadeEnd(out, sr, 6);
      return normalizePeak(out, 0.9);
    },
  };
}

// =========================================================================
// A. Company Archive Door, Loose Sign & Hidden Key (Archive.tsx)
// =========================================================================

/** Brass door plaque loose on one screw rattling against oak door (sign-rattle 700 ms). */
export function playSignRattle(runner: CueRunner): void {
  runner.playCue('archive-sign-rattle', { tier: 3, space: 'room' }, (r) => {
    // 0 ms: knuckle/finger tap on the brass plaque
    r.l(mc(0.7, 3150), 1.05, 0, 0.35, 0.9);
    r.l(mb(780, 0.14, 0.56), 0.72, 0, 0.3, 0.9);
    r.l(wb(240, 0.065, 0.52), 0.56, 0.002, 0.35, 0.9);
    // ~175 ms & ~425 ms: loose screw-shank rattle as sign rocks 7 deg and settles back
    r.l(mc(0.5, 2700), 0.62, 0.175, 0.45, 1.1, 0.94);
    r.l(mb(740, 0.095, 0.42), 0.4, 0.176, 0.4, 1, 0.96);
    r.l(wc(0.45, 1350), 0.52, 0.18, 0.4, 1);
    r.l(mc(0.36, 2350), 0.42, 0.425, 0.45, 1.1, 0.88);
    r.l(wc(0.38, 1200), 0.44, 0.43, 0.4, 1);
  });
}

/** Loose brass plaque swinging down 77 deg on one screw to reveal the nail & key behind it. */
export function playSignSwingDown(runner: CueRunner): void {
  runner.playCue('archive-sign-swing', { tier: 2, space: 'room' }, (r) => {
    // 0 ms: brass screw pivot & scrape as plaque slips loose
    r.l(mc(0.72, 2900), 0.82, 0, 0.35, 0.9);
    r.l(pb('thin', 0.085, 'fast-start', 2450, 95), 0.62, 0.008, 0.4, 1, 0.95);
    // ~185 ms: dull damped brass-against-oak stop as it hangs down
    r.landing([0.182, 0.194], [0.8, 0.64], (at, f, i) => {
      r.l(i === 0 ? mc(f, 2250) : wc(f, 1250), i === 0 ? 0.92 : 0.78, at, 0.35, 0.9);
    });
    r.l(mb(540, 0.15, 0.62), 0.68, 0.184, 0.3, 0.9);
    r.l(wb(215, 0.09, 0.68), 0.72, 0.186, 0.35, 0.9);
    // ~270 ms: faint iron-key micro-chink on the exposed nail
    r.l(mc(0.45, 3650), 0.38, 0.27, 0.4, 1, 1.06);
    r.l(mb(1480, 0.11, 0.35), 0.26, 0.271, 0.35, 1);
  });
}

/** Heavy cast-brass strongroom key lifted off nail (0 ms), inserted (840 ms), turned & deadbolt thrown (940-1240 ms). */
export function playArchiveKeyTurn(runner: CueRunner, reducedMotion = false): void {
  runner.playCue('archive-key-turn', { tier: 2, space: 'room' }, (r) => {
    const boltAt = reducedMotion ? 0.11 : 1.24;
    if (!reducedMotion) {
      // 0 ms: brass key lifted off iron nail + light card tag rustle
      r.l(mc(0.62, 3450), 0.72, 0, 0.35, 0.9);
      r.l(mb(1320, 0.16, 0.48), 0.44, 0.002, 0.3, 0.9);
      r.l(pc('card', 0.45), 0.42, 0.03, 0.45, 1);
      // 840 ms: brass key blade slides into mortise keyhole (matches clip-path 850 ms)
      r.landing([0.84, 0.868], [0.74, 0.62], (at, f, i) => {
        r.l(mc(f, i === 0 ? 3100 : 2300), i === 0 ? 0.86 : 0.72, at, 0.3, 0.9);
      });
      r.l(mb(920, 0.1, 0.52), 0.52, 0.842, 0.3, 0.9);
      // 940 ms: stiff iron mortise tumblers turning (matches key-turn 900-1400 ms)
      r.l(tumblerTurnSpec(), 0.78, 0.94, 0.28, 0.8);
    } else {
      r.l(tumblerTurnSpec(), 0.65, 0, 0.28, 0.8, 1.35);
    }
    // Heavy iron deadbolt sliding home with solid wooden-door body
    r.landing([boltAt, boltAt + 0.011], [0.92, 0.82], (at, f, i) => {
      r.l(i === 0 ? mc(f, 2450) : wc(f, 1180), i === 0 ? 0.96 : 0.82, at, 0.25, 0.8);
    });
    r.l(proofBody('bolt-throw', 142, 62, 18, 0.14, 1.0, 235, 0.52, 0.38, 920), 0.8, boltAt + 0.002, 0.25, 0.8);
    r.l(mb(590, 0.16, 0.68), 0.54, boltAt + 0.003, 0.25, 0.8);
  });
}

/** Heavy oak-and-iron strongroom door unlatching and swinging slowly open (archive-door 2.1s). */
export function playArchiveDoorOpen(runner: CueRunner, reducedMotion = false): void {
  runner.playCue(
    'archive-door-open',
    { tier: 1, space: 'room', duck: true, duckHold: reducedMotion ? 0.3 : 1.15 },
    (r) => {
      // 0 ms: heavy iron latch release & deep wooden frame unstick
      r.landing([0, 0.014], [0.88, 0.78], (at, f, i) => {
        r.l(i === 0 ? mc(f, 2150) : wc(f, 1080), i === 0 ? 0.86 : 0.82, at, 0.25, 0.8);
      });
      r.l(proofBody('door-latch', 124, 54, 22, 0.17, 1.05, 190, 0.48, 0.34, 720), 0.88, 0.004, 0.25, 0.8);
      if (reducedMotion) return;

      // 0.12 - 1.34 s: slow heavy door swing (left-hinged, subtle stereo sweep left -> centre)
      const p = r.pan(-0.42, -0.05, 1.2, 0.12);
      r.l(doorSwingSpec(), 0.86, 0.12, 0.22, 0.7, 1, undefined, p);

      // 1.32 s: muffled timber door stop settling against the archive wall
      r.l(proofBody('door-stop', 112, 52, 20, 0.15, 0.92, 175, 0.35, 0.22, 520), 0.56, 1.32, 0.25, 0.8, 0.94, -0.18);
      r.l(wt(0.14, 340), 0.42, 1.33, 0.3, 0.9, 1, -0.18);
    }
  );
}

// =========================================================================
// B. Archive Case Opening (ArchiveOpening.tsx)
// =========================================================================

/** Painted sheet-tin deed box pulled by its wire handle off an engraved wooden archive shelf. */
export function playTinPull(runner: CueRunner): void {
  runner.playCue('archive-tin-pull', { tier: 2, space: 'room' }, (r) => {
    // 0 ms: wire handle lift & brief hollow tin knock
    r.l(mc(0.68, 3250), 0.62, 0, 0.35, 0.9);
    r.l(mb(420, 0.12, 0.52), 0.42, 0.002, 0.3, 0.9);
    // 22 ms: dry painted tin bottom sliding over varnished wooden shelf
    r.l(tinSlideSpec(), 0.54, 0.022, 0.35, 0.9);
    // 185 ms: papers inside shifting softly as the box clears the shelf lip
    r.l(pb('stack', 0.11, 'swell', 1850, 75), 0.36, 0.185, 0.45, 1);
  });
}

/** Stiff buff archive out-card dropping into the empty wooden shelf slot (CARD_AT + 215 ms). */
export function playOutCardDrop(runner: CueRunner): void {
  runner.playCue('archive-out-card', { tier: 2, space: 'room' }, (r) => {
    r.l(pb('card', 0.068, 'fast-end', 1950, 72), 0.78, 0, 0.4, 0.95);
    r.landing([0.022, 0.035], [0.8, 0.66], (at, f, i) => {
      r.l(pc('card', f), i === 0 ? 1.02 : 0.78, at, 0.35, 0.9, i === 0 ? 0.96 : 0.86);
      if (i === 0) r.l(wc(0.62, 1380), 0.78, at + 0.002, 0.35, 0.9);
    });
    r.l(cardFlexSpec(), 0.68, 0.022, 0.35, 0.9, 1.18);
    r.l(wb(285, 0.068, 0.6), 0.66, 0.024, 0.35, 0.9);
  });
}

/** Desk-coupled fountain-pen signature ('short' = 310 ms out-card; 'long' = 460 ms Monday welcome letter). */
export function playPenSignature(runner: CueRunner, style: 'short' | 'long' = 'short'): void {
  const tier = style === 'long' ? 2 : 3;
  runner.playCue(`pen-signature-${style}`, { tier, space: 'room' }, (r) => {
    r.l(penSignatureSpec(style), style === 'long' ? 0.76 : 0.86, 0, 0.32, 0.85);
    if (style === 'long') {
      // Quiet final dry paper settle as the pen lifts off the welcome letter
      r.l(pc('sheet', 0.42), 0.38, 0.44, 0.4, 0.95);
    }
  });
}

/** Archive dive through the dark wooden shelf gap (THROUGH_AT, 640 ms) — Archive counterpart to playFolderOpen. */
export function playArchiveDive(runner: CueRunner, isOut = false): void {
  runner.playCue('archive-dive', { tier: 1, space: 'room', duck: true, duckHold: 0.55 }, (r) => {
    // 0 ms: out-card drops down out of the shelf gap
    r.l(pc('card', 0.66), 0.56, 0, 0.4, 0.9);
    r.l(pb('card', 0.14, 'fast-start', 1750, 75), 0.58, 0.004, 0.4, 0.9, 1, undefined, undefined, [
      'bandpass',
      2100,
      1050,
      0.85,
    ]);

    // 60 - 640 ms: dark wooden shelf gap sweeps wide past both ears
    const rushAt = isOut ? 0.04 : 0.06;
    r.l(archiveGapRushSpec(), 0.72, rushAt, 0.25, 0.7, 1.0, -0.82);
    r.l(archiveGapRushSpec(), 0.72, rushAt + 0.012, 0.25, 0.7, 0.965, 0.82);

    // 595 ms: subtle hollow wooden cavity settle as the camera clears the shelf frame
    r.l(wb(205, 0.095, 0.65), 0.5, rushAt + 0.54, 0.3, 0.8, 0.94);
    r.l(pc('card', 0.52), 0.48, rushAt + 0.55, 0.35, 0.85);
  });
}

/** Deed-box lid resting back & top case sheet emerging on arrival (ArchiveOpening isReady). */
export function playArchiveArrive(runner: CueRunner): void {
  runner.playCue('archive-arrive', { tier: 3, space: 'room' }, (r) => {
    r.l(mc(0.54, 2450), 0.72, 0, 0.35, 0.9, 0.92);
    r.l(mb(450, 0.11, 0.48), 0.52, 0.002, 0.3, 0.9);
    r.l(pc('card', 0.7), 1.18, 0.032, 0.4, 0.95);
    r.l(pb('sheet', 0.12, 'fast-start'), 1.05, 0.036, 0.4, 0.95);
  });
}

// =========================================================================
// C. Noor's Archive Index & Deed-Box Margin Notes (ArchiveIndex.tsx)
// =========================================================================

/** Calm wooden category stamp pressed onto Noor's archive access slip (replaces rapid playIntakeStamp). */
export function playArchiveStamp(runner: CueRunner): void {
  runner.playCue('archive-stamp', { tier: 3, space: 'room' }, (r) => {
    r.landing([0, 0.008], [0.74, 0.66], (at, f, i) => {
      r.l(rc(f, i === 1), i === 0 ? 1.04 : 0.9, at, 0.35, 0.9);
    });
    r.l(proofBody('arch-stamp', 142, 72, 16, 0.095, 0.78, 285, 0.52, 0.4, 1180), 0.92, 0.002, 0.35, 0.9);
    r.l(wc(0.56, 1550), 0.64, 0.003, 0.35, 0.9);
  });
}

/** Turning over Noor's margin note card tucked into a deed box label to read a colleague's reply. */
export function playNoteFlip(runner: CueRunner): void {
  runner.playCue('archive-note-flip', { tier: 3, space: 'room' }, (r) => {
    r.l(pc('card', 0.62), 1.38, 0, 0.45, 1.0, 1.06);
    r.l(pb('sheet', 0.072, 'swell', 2650, 95), 1.15, 0.005, 0.45, 1.0);
    r.l(pc('card', 0.48), 0.95, 0.056, 0.45, 1.0, 0.88);
  });
}

// =========================================================================
// D. Personal Desk Objects (DeskObject.tsx & InterviewRoom.tsx)
// =========================================================================

/** Picking up one of the personal desk objects off its cloth on the desk (clothArt.ts). */
export function playDeskObjectPickup(runner: CueRunner, art: DeskObjectArt): void {
  runner.playCue(`desk-object-pickup-${art}`, { tier: 3, space: 'room' }, (r) => {
    if (art === 'box') {
      // Wooden polariscope box lifted off folded microfibre glasses cloth
      r.l(clothBrushSpec('microfibre', 0.062), 0.42, 0, 0.4, 1);
      r.l(wc(0.4, 1340), 0.84, 0.004, 0.4, 0.95);
      r.l(wb(225, 0.068, 0.46), 0.88, 0.005, 0.35, 0.95);
    } else if (art === 'barometer') {
      // Brass pocket barometer in leather case lifted off supple chamois leather
      r.l(clothBrushSpec('chamois', 0.068), 0.48, 0, 0.4, 1);
      r.l(fc(0.48), 0.78, 0.002, 0.4, 1);
      r.l(fb(0.052, 0.46), 0.68, 0.003, 0.4, 1);
      r.l(mc(0.44, 3450), 0.78, 0.018, 0.4, 1, 1.04);
      r.l(mb(1220, 0.11, 0.36), 0.42, 0.019, 0.35, 1);
    } else if (art === 'jar') {
      // Heavy glass marmalade jar lifted off folded linen tea towel (softened cloth lift, no oak stick)
      r.l(clothBrushSpec('linen', 0.072), 0.48, 0, 0.4, 1);
      r.l(vesselGlassSpec('jar-lift', 1650, 0.052), 0.76, 0.004, 0.35, 0.9);
      r.l(pb('thin', 0.054, 'fast-start', 2250, 82), 0.52, 0.014, 0.45, 1);
    } else if (art === 'card') {
      // Folded dinner-menu card + brass tag #117 lifted off two sheets of crisp laundry tissue paper
      r.l(clothBrushSpec('tissue', 0.082), 0.84, 0, 0.45, 1);
      r.l(pc('card', 0.64), 1.18, 0.004, 0.45, 1);
      r.l(pb('card', 0.08, 'fast-start'), 0.94, 0.006, 0.45, 1);
      r.l(mc(0.42, 3900), 0.6, 0.024, 0.4, 1);
    } else if (art === 'glove') {
      // Knitted wool glove lifted off a cotton lever cloth: only cloth, with no weight in it
      r.l(clothBrushSpec('wool', 0.07), 0.56, 0, 0.4, 1);
      r.l(fc(0.3), 0.4, 0.004, 0.4, 1);
    } else {
      // Ship in a bottle cradle lifted off thick folded wool blanket
      r.l(clothBrushSpec('wool', 0.078), 0.54, 0, 0.4, 1);
      r.l(fc(0.42), 0.66, 0.002, 0.4, 0.95);
      r.l(vesselGlassSpec('ship-lift', 1420, 0.06), 0.68, 0.008, 0.35, 0.9);
      r.l(wb(265, 0.058, 0.38), 0.48, 0.005, 0.35, 0.95);
    }
  });
}

/**
 * Setting down one of the desk objects:
 * - 'cloth' (default, DeskObject.tsx): cushioned by each owner's cloth (glasses cloth, chamois, tea towel, blanket, tissue)
 * - 'table' (InterviewRoom.tsx): crisp bare wooden interview table
 */
export function playDeskObjectPutDown(
  runner: CueRunner,
  art: DeskObjectArt,
  surface: DeskObjectSurface = 'cloth'
): void {
  const cueId = surface === 'table' ? `desk-object-table-${art}` : `desk-object-putdown-${art}`;
  runner.playCue(cueId, { tier: 3, space: 'room' }, (r) => {
    if (surface === 'table') {
      if (art === 'box') {
        r.landing([0, 0.01], [0.76, 0.66], (at, f, i) => {
          r.l(wc(f, i === 0 ? 1520 : 1120), i === 0 ? 0.94 : 0.72, at, 0.35, 0.9);
        });
        r.l(wb(215, 0.085, 0.74), 0.92, 0.002, 0.35, 0.9);
        r.l(wt(0.075, 390), 0.4, 0.012, 0.35, 0.9);
      } else if (art === 'barometer') {
        r.landing([0, 0.009], [0.74, 0.62], (at, f) => r.l(fc(f), 0.98, at, 0.4, 0.95));
        r.l(fb(0.062, 0.72), 1.0, 0.002, 0.35, 0.9);
        r.l(mc(0.5, 3200), 0.58, 0.012, 0.35, 0.95);
        r.l(mb(1150, 0.11, 0.4), 0.36, 0.013, 0.35, 0.95);
      } else if (art === 'jar') {
        r.landing([0, 0.009], [0.78, 0.64], (at, f, i) => {
          r.l(wc(f, i === 0 ? 1480 : 1080), i === 0 ? 0.88 : 0.68, at, 0.35, 0.9);
        });
        r.l(vesselGlassSpec('jar-set', 1720, 0.064), 0.82, 0.001, 0.3, 0.9);
        r.l(wb(205, 0.082, 0.7), 0.84, 0.002, 0.3, 0.9);
      } else if (art === 'card') {
        r.landing([0, 0.011], [0.7, 0.56], (at, f, i) => r.l(pc('card', f), i === 0 ? 1.24 : 0.9, at, 0.4, 0.95));
        r.l(pb('card', 0.062, 'fast-start'), 0.96, 0.002, 0.4, 0.95, 1, undefined, undefined, [
          'lowpass',
          3000,
          1450,
          0.7,
        ]);
        r.l(mc(0.46, 3750), 0.74, 0.018, 0.4, 1);
        r.l(mb(1650, 0.085, 0.36), 0.42, 0.019, 0.35, 1);
      } else if (art === 'glove') {
        r.landing([0, 0.012], [0.5, 0.38], (at, f) => r.l(fc(f), 0.72, at, 0.35, 0.9));
        r.l(clothBrushSpec('wool', 0.056), 0.5, 0.003, 0.35, 0.95);
      } else {
        r.landing([0, 0.011], [0.74, 0.62], (at, f, i) => {
          r.l(wc(f, i === 0 ? 1580 : 1140), i === 0 ? 0.9 : 0.68, at, 0.35, 0.9);
        });
        r.l(wb(235, 0.082, 0.66), 0.82, 0.002, 0.35, 0.9);
        r.l(vesselGlassSpec('ship-set', 1480, 0.072), 0.72, 0.004, 0.3, 0.9);
      }
      return;
    }

    // Surface === 'cloth': each object lands softly back onto its own desk cloth (quieter & warmer than bare oak)
    if (art === 'box') {
      // Wooden polariscope box cushioned by thin microfibre glasses cloth over oak
      r.l(clothBrushSpec('microfibre', 0.058), 0.42, 0, 0.4, 0.95);
      r.landing([0.002, 0.012], [0.62, 0.5], (at, f) => r.l(fc(f), 0.72, at, 0.35, 0.9));
      r.l(wb(205, 0.078, 0.64), 0.74, 0.003, 0.35, 0.9, 1, undefined, undefined, ['lowpass', 1250, 820, 0.72]);
      r.l(wt(0.062, 340), 0.3, 0.014, 0.35, 0.9);
    } else if (art === 'barometer') {
      // Leather-cased barometer landing softly into supple chamois leather + faint internal brass chink
      r.l(clothBrushSpec('chamois', 0.064), 0.48, 0, 0.4, 0.95);
      r.landing([0.002, 0.011], [0.62, 0.5], (at, f) => r.l(fc(f), 0.76, at, 0.4, 0.95));
      r.l(fb(0.062, 0.66), 0.82, 0.003, 0.35, 0.9);
      r.l(mc(0.44, 3150), 0.46, 0.014, 0.35, 0.95);
      r.l(mb(1150, 0.1, 0.34), 0.3, 0.015, 0.35, 0.95);
    } else if (art === 'jar') {
      // Heavy glass marmalade jar settling into folded linen tea towel (oak weight muted through woven cloth)
      r.l(clothBrushSpec('linen', 0.07), 0.5, 0, 0.35, 0.95);
      r.landing([0.002, 0.011], [0.64, 0.52], (at, f) => r.l(fc(f), 0.74, at, 0.35, 0.9));
      r.l(vesselGlassSpec('jar-cloth', 1680, 0.046), 0.46, 0.002, 0.35, 0.9, 1, undefined, undefined, [
        'lowpass',
        2400,
        1800,
        0.72,
      ]);
      r.l(wb(195, 0.074, 0.64), 0.74, 0.003, 0.35, 0.9, 1, undefined, undefined, ['lowpass', 1100, 740, 0.72]);
    } else if (art === 'card') {
      // Folded dinner menu + brass tag #117 settling onto two sheets of crisp laundry tissue paper
      r.l(clothBrushSpec('tissue', 0.086), 0.9, 0, 0.4, 0.95);
      r.landing([0.003, 0.015], [0.64, 0.52], (at, f, i) => r.l(pc('card', f), i === 0 ? 1.0 : 0.76, at, 0.4, 0.95));
      r.l(mc(0.42, 3750), 0.6, 0.02, 0.4, 1);
      r.l(mb(1650, 0.08, 0.32), 0.34, 0.021, 0.35, 1);
    } else if (art === 'glove') {
      r.l(clothBrushSpec('wool', 0.066), 0.54, 0, 0.35, 0.95);
      r.landing([0.003, 0.014], [0.42, 0.32], (at, f) => r.l(fc(f), 0.56, at, 0.35, 0.9));
    } else {
      // Ship in a bottle cradle landing dead & muffled on a folded wool blanket + soft internal glass shift
      r.l(clothBrushSpec('wool', 0.078), 0.54, 0, 0.35, 0.95);
      r.landing([0.003, 0.014], [0.64, 0.52], (at, f) => r.l(fc(f), 0.76, at, 0.35, 0.9));
      r.l(fb(0.072, 0.66), 0.84, 0.004, 0.35, 0.9);
      r.l(vesselGlassSpec('ship-cloth', 1420, 0.052), 0.44, 0.008, 0.35, 0.9, 1, undefined, undefined, [
        'lowpass',
        2050,
        1550,
        0.72,
      ]);
    }
  });
}

/** Small blown-glass eye placed into or lifted out of the wooden polariscope cradle (Box). */
export function playGlassEyePlace(runner: CueRunner, placing: boolean): void {
  runner.playCue(placing ? 'desk-eye-in' : 'desk-eye-out', { tier: 3, space: 'room' }, (r) => {
    if (placing) {
      r.landing([0, 0.015], [0.68, 0.5], (at, f, i) => {
        r.l(wc(f, i === 0 ? 1950 : 1480), i === 0 ? 0.82 : 0.6, at, 0.35, 0.9);
      });
      r.l(vesselGlassSpec('eye-in', 2480, 0.036), 0.86, 0.001, 0.35, 0.9);
      r.l(wb(310, 0.055, 0.52), 0.72, 0.002, 0.35, 0.9);
    } else {
      r.l(vesselGlassSpec('eye-out', 2650, 0.032), 0.84, 0, 0.4, 1, 1.06);
      r.l(wc(0.4, 1750), 0.74, 0.003, 0.4, 1);
    }
  });
}

/** Vintage bakelite/brass lamp toggle switch mounted in the wooden polariscope box (Box). */
export function playLampSwitch(runner: CueRunner, on: boolean): void {
  runner.playCue(on ? 'desk-lamp-on' : 'desk-lamp-off', { tier: 3, space: 'room' }, (r) => {
    // 0 ms: spring pre-tension click; 11 ms: decisive mechanical toggle snap into wooden box
    r.l(mc(0.62, on ? 2850 : 2350), 1.12, 0, 0.3, 0.85, on ? 1.06 : 0.92);
    r.l(mc(0.84, on ? 3350 : 2150), 1.48, 0.011, 0.3, 0.85, on ? 1.08 : 0.88);
    r.l(wc(0.64, on ? 1680 : 1280), 1.16, 0.012, 0.3, 0.85);
    r.l(wb(on ? 375 : 295, 0.048, 0.62), 1.02, 0.012, 0.3, 0.85);
  });
}

/** Delicate dry brass ratchet micro-tick on the pocket barometer dial (identical on every step — zero hint). */
export function playBarometerTick(runner: CueRunner): void {
  runner.playCue('desk-barometer-tick', { tier: 4, space: 'room' }, (r) => {
    r.l(mc(0.56, 3650), 1.52, 0, 0.55, 1.2);
    r.l(mb(1420, 0.036, 0.42), 0.86, 0.001, 0.5, 1.2);
    r.l(wc(0.38, 1600), 0.72, 0.002, 0.5, 1.2);
  });
}

/** Stepping through the six pencilled waltz footprints on the folded card with brass tag #117 (Card). */
export function playWaltzStep(runner: CueRunner, stepNumber: number): void {
  // Subtle dry 3/4 weight (steps 1 & 4 slightly firmer) — strictly desk card & brass tag, zero pitch/music
  const downbeat = stepNumber === 1 || stepNumber === 4;
  runner.playCue(downbeat ? 'desk-waltz-downbeat' : 'desk-waltz-step', { tier: 3, space: 'room' }, (r) => {
    r.l(pc('card', downbeat ? 0.74 : 0.58), downbeat ? 1.48 : 1.18, 0, 0.4, 0.95, downbeat ? 0.94 : 1.04);
    r.l(wc(downbeat ? 0.64 : 0.46, downbeat ? 1320 : 1680), downbeat ? 1.18 : 0.84, 0.002, 0.35, 0.9);
    if (downbeat) {
      r.l(wb(255, 0.056, 0.62), 0.96, 0.003, 0.35, 0.9);
    }
    // Faint brass laundry tag #117 settling at the corner
    r.l(mc(0.42, 3950), downbeat ? 0.66 : 0.48, 0.014, 0.4, 1);
  });
}

// =========================================================================
// E. Canteen Cup on Doubted Files (CaseRoom.tsx)
// =========================================================================

/** Lifting the stoneware canteen cup off the oak desk or off a paper file (no sip!). */
export function playMugLift(runner: CueRunner): void {
  runner.playCue('mug-lift', { tier: 3, space: 'room' }, (r) => {
    r.l(ceramicBodySpec('lift-v2', 940, 0.045, 0.14), 1.0, 0, 0.35, 0.95);
    r.l(wc(0.42, 1480), 0.82, 0.003, 0.4, 1);
  });
}

/** Standing the stoneware canteen cup firmly onto a doubted paper file (leaves a tea ring). */
export function playMugSetOnFile(runner: CueRunner): void {
  runner.playCue('mug-set-file', { tier: 3, space: 'room' }, (r) => {
    r.landing([0, 0.009], [0.74, 0.62], (at, f, i) => {
      r.l(i === 0 ? pc('sheet', f) : wc(f, 1280), i === 0 ? 0.92 : 0.78, at, 0.35, 0.9);
    });
    r.l(ceramicBodySpec('set-file-v2', 860, 0.082, 0.42), 0.94, 0.001, 0.3, 0.9);
    r.l(wb(235, 0.072, 0.64), 0.74, 0.003, 0.35, 0.9);
    // Subtle wet-rim settle onto cotton paper
    r.l(pt('sheet', 0.055), 0.36, 0.022, 0.45, 1);
  });
}

/** Returning the stoneware canteen cup dryly back to its bare oak desk spot. */
export function playMugReturn(runner: CueRunner): void {
  runner.playCue('mug-return', { tier: 3, space: 'room' }, (r) => {
    r.landing([0, 0.008], [0.7, 0.58], (at, f, i) => {
      r.l(wc(f, i === 0 ? 1580 : 1220), i === 0 ? 0.9 : 0.72, at, 0.35, 0.9);
    });
    r.l(ceramicBodySpec('return-v2', 960, 0.076, 0.36), 0.9, 0.001, 0.3, 0.9);
    r.l(wb(245, 0.064, 0.58), 0.72, 0.002, 0.35, 0.9);
  });
}

// =========================================================================
// F. Tea Break With a Colleague (TeaBreak.tsx)
// =========================================================================

/** Quiet, reflective stoneware cup-on-saucer settle during a five-minute tea break (voice-free). */
export function playTeaBreakSip(runner: CueRunner): void {
  runner.playCue('tea-break-cup', { tier: 3, space: 'room' }, (r) => {
    r.l(ceramicBodySpec('saucer-touch-v2', 1240, 0.095, 0.1), 0.84, 0, 0.35, 0.9);
    r.l(mc(0.36, 2650), 0.36, 0, 0.35, 0.95);
    r.l(wc(0.46, 1280), 0.66, 0.105, 0.35, 0.95);
    r.l(wb(235, 0.058, 0.45), 0.62, 0.106, 0.35, 0.95);
  });
}

// =========================================================================
// G. Last Friday — Back Room & Handover (LastFriday.tsx, CaseRoom.tsx)
// =========================================================================

/** Quiet dry paper-note touch as Mrs Lumb checks her pencil record in the back room. */
export function playBackRoomReply(runner: CueRunner): void {
  runner.playCue('friday-backroom-reply', { tier: 3, space: 'room' }, (r) => {
    r.l(pc('sheet', 0.56), 1.18, 0, 0.4, 0.95);
    r.l(pb('sheet', 0.082, 'fast-start', 2250, 82), 0.96, 0.004, 0.4, 0.95);
    r.l(wc(0.44, 1320), 0.78, 0.052, 0.35, 0.9);
    r.l(wb(240, 0.055, 0.48), 0.7, 0.053, 0.35, 0.9);
  });
}

/** Sliding the closed, stamped case folder across the back-room wooden table to Mrs Lumb. */
export function playFolderHandover(runner: CueRunner): void {
  runner.playCue('friday-folder-handover', { tier: 2, space: 'room' }, (r) => {
    const p = r.pan(-0.22, 0.24, 0.19, 0);
    r.l(pc('card', 0.68), 0.82, 0, 0.35, 0.9, 0.94, undefined, p);
    r.l(pb('card', 0.185, 'swell', 1550, 74), 0.98, 0.006, 0.35, 0.9, 1, undefined, p, [
      'bandpass',
      1150,
      2050,
      0.85,
    ]);
    // 175 ms: folder lands flat and stops on the oak table
    r.landing([0.172, 0.184], [0.78, 0.66], (at, f, i) => {
      r.l(i === 0 ? pc('card', f) : wc(f, 1280), i === 0 ? 0.92 : 0.86, at, 0.35, 0.9, 0.92, 0.22);
    });
    r.l(wb(225, 0.088, 0.68), 0.86, 0.174, 0.35, 0.9, 1, 0.22);
    r.l(pt('card', 0.085), 0.36, 0.186, 0.4, 1, 1, 0.22);
  });
}

// =========================================================================
// H. Curio Cabinet (Souvenirs.tsx) & Follow-up Review (Remediation.tsx)
// =========================================================================

/** Returning a small cast keepsake into its wooden pigeonhole cubby. */
export function playCubbyPlace(runner: CueRunner): void {
  runner.playCue('curio-cubby-place', { tier: 3, space: 'room' }, (r) => {
    r.landing([0, 0.009], [0.64, 0.54], (at, f, i) => {
      r.l(wc(f, i === 0 ? 1750 : 1380), i === 0 ? 1.18 : 0.92, at, 0.4, 0.95);
    });
    r.l(wb(315, 0.072, 0.62), 1.14, 0.002, 0.4, 0.95);
  });
}

/** Clearing keepsakes off the play ledge back into wooden pigeonholes (wood counterpart to playCardsTidy). */
export function playCubbyTidy(runner: CueRunner): void {
  runner.playCue('curio-cubby-tidy', { tier: 3, space: 'room' }, (r) => {
    for (const [at, pan, rt] of [
      [0, -0.26, 1.06],
      [0.052, 0.04, 0.96],
      [0.108, 0.28, 0.9],
    ] as const) {
      r.l(wc(0.62, 1620), 1.04, at, 0.4, 0.95, rt, pan);
      r.l(wb(300, 0.062, 0.58), 0.96, at + 0.002, 0.4, 0.95, rt, pan);
    }
  });
}

/** Subtle dry shift inside wooden pigeonholes when cubbies stir after a wrong souvenir introduction. */
export function playCubbyStir(runner: CueRunner): void {
  runner.playCue('curio-cubby-stir', { tier: 3, space: 'room' }, (r) => {
    for (const [at, pan, rt, sc] of [
      [0, -0.28, 1.08, 0.78],
      [0.064, 0.22, 0.96, 1],
      [0.136, -0.06, 1.02, 0.72],
    ] as const) {
      r.l(wc(0.42, 1420), 0.68 * sc, at, 0.45, 1.0, rt, pan);
      r.l(wb(325, 0.048, 0.42), 0.66 * sc, at + 0.002, 0.45, 1.0, rt, pan);
    }
    // Faint cast-keepsake micro-shift on the second cubby
    r.l(mc(0.32, 3150), 0.34, 0.068, 0.45, 1.0, 1.02, 0.22);
  });
}

/** Filing a binding follow-up client review — crisp sheet fold + compact dry desk stamp ("Final once filed"). */
export function playReviewFiled(runner: CueRunner): void {
  runner.playCue('review-filed', { tier: 2, space: 'room' }, (r) => {
    // 0 ms: crisp cotton review sheet folded flat
    r.l(pc('sheet', 0.72), 0.78, 0, 0.35, 0.9);
    r.l(pb('sheet', 0.1, 'fast-start', 2450, 88), 0.84, 0.004, 0.35, 0.9);
    // 132 ms: compact dry mono proof stamp ("Filed")
    r.landing([0.132, 0.141], [0.84, 0.74], (at, f, i) => {
      r.l(rc(f, i === 1), i === 0 ? 0.92 : 0.82, at, 0.3, 0.85);
    });
    r.l(proofBody('review-stamp', 148, 68, 17, 0.115, 0.94, 265, 0.52, 0.42, 1120), 0.94, 0.134, 0.3, 0.85);
  });
}

// =========================================================================
// I. Player's Own Stamp, Bound Office Books, Thursday Door & Tea Reply
// =========================================================================

/** Fresh 140 g wooden oval rubber stamp pressed firmly once into Noor's thick specimen book. */
export function playOwnStampStrike(runner: CueRunner): void {
  runner.playCue('own-stamp-strike', { tier: 2, space: 'room' }, (r) => {
    // 0 ms leading rubber rim -> 9 ms full oval die sealing onto heavy cream paper block
    r.landing([0, 0.009], [0.84, 0.76], (at, f, i) => {
      r.l(rc(f, i === 1), i === 0 ? 0.94 : 0.88, at, 0.25, 0.85);
      if (i === 0) r.l(wc(0.72, 1620), 0.84, at + 0.001, 0.25, 0.85);
    });
    // Solid mono proof low-end thump + balanced wood/paper-block partials for phone-speaker weight
    r.l(proofBody('own-stamp-v2', 155, 76, 17, 0.12, 0.82, 265, 0.58, 0.45, 1340), 0.84, 0.002, 0.25, 0.85);
    // Damped book-block felt settle + subtle fresh-rubber lift off the page
    r.l(fb(0.078, 0.52), 0.42, 0.016, 0.3, 0.9);
    r.l(rc(0.36, true), 0.32, 0.058, 0.35, 0.95, 1.12);
  });
}

/** Unwrapping the player's new stamp from the folded office form Noor left on the desk. */
export function playStampUnwrap(runner: CueRunner): void {
  runner.playCue('stamp-unwrap', { tier: 3, space: 'room' }, (r) => {
    // Two folded paper flaps unfolding back
    r.l(pc('sheet', 0.64), 1.12, 0, 0.4, 0.95);
    r.l(pb('sheet', 0.078, 'fast-start', 2350, 88), 1.02, 0.003, 0.4, 0.95);
    r.l(pc('sheet', 0.52), 0.92, 0.058, 0.4, 0.95, 0.94);
    r.l(pb('sheet', 0.068, 'swell', 2100, 82), 0.86, 0.062, 0.4, 0.95);
    // Small wooden rubber stamp settling gently onto the unfolded form
    r.l(wc(0.54, 1450), 0.88, 0.108, 0.35, 0.9);
    r.l(wb(290, 0.058, 0.54), 0.82, 0.11, 0.35, 0.9);
  });
}

/** Unsealing Noor's thick manila envelope and sliding two heavy reports out side by side. */
export function playThickEnvelopeOpen(runner: CueRunner, reducedMotion = false): void {
  runner.playCue('thick-envelope-open', { tier: 2, space: 'room' }, (r) => {
    if (reducedMotion) {
      r.l(pc('card', 0.72), 0.92, 0, 0.35, 0.9);
      r.l(pb('stack', 0.11, 'fast-start', 1750, 74), 0.88, 0.004, 0.35, 0.9);
      r.l(wb(195, 0.06, 0.56), 0.58, 0.02, 0.35, 0.9);
      return;
    }
    // 0 ms: heavy kraft/manila envelope flap peeling open
    r.l(pc('card', 0.74), 0.86, 0, 0.35, 0.9, 0.92);
    r.l(pb('card', 0.11, 'fast-start', 1950, 84), 0.92, 0.005, 0.35, 0.9);
    // 125 ms & 195 ms: two heavy reports sliding out onto oak (left then right, matching .two-reports)
    for (const [at, pan, rate] of [
      [0.125, -0.22, 1.02],
      [0.195, 0.22, 0.95],
    ] as const) {
      r.l(pb('stack', 0.092, 'fast-start', 1720, 72), 0.76, at, 0.35, 0.9, rate, pan);
      r.l(pc('card', 0.68), 0.82, at + 0.048, 0.35, 0.9, rate * 0.94, pan);
      r.l(wb(200, 0.055, 0.52), 0.52, at + 0.05, 0.35, 0.9, rate, pan);
    }
  });
}

/** Opening a stitched cloth-bound office ledger (Visitors' book, Your stamp book) flat onto oak. */
export function playBookOpen(runner: CueRunner): void {
  runner.playCue('book-open', { tier: 3, space: 'room' }, (r) => {
    // 0 ms: stiff cloth board lifting off the block
    r.l(pc('card', 0.66), 1.04, 0, 0.4, 0.95, 0.92);
    r.l(cardFlexSpec(), 0.78, 0.006, 0.35, 0.9, 0.92);
    // 45 ms: dry stitched-spine grain flex + heavy ruled pages fanning flat
    r.l(bookSpineCreakSpec(), 0.74, 0.045, 0.4, 0.95);
    r.l(pb('stack', 0.11, 'swell', 1750, 78), 0.92, 0.055, 0.4, 0.95);
    // 152 ms: front board settling flat onto oak desk
    r.landing([0.152, 0.164], [0.68, 0.56], (at, f, i) => {
      r.l(i === 0 ? pc('card', f) : fc(f), i === 0 ? 0.94 : 0.76, at, 0.35, 0.9, 0.9);
    });
    r.l(wb(195, 0.065, 0.58), 0.72, 0.154, 0.35, 0.9);
  });
}

/** Dropping a bound office ledger cover cleanly shut (shorter and darker than opening). */
export function playBookClose(runner: CueRunner): void {
  runner.playCue('book-close', { tier: 3, space: 'room' }, (r) => {
    // 0 ms: brief downward page air puff
    r.l(pb('card', 0.048, 'fast-end', 1550, 72), 0.76, 0, 0.4, 0.95, 0.9, undefined, undefined, [
      'lowpass',
      2200,
      1350,
      0.72,
    ]);
    // 26 ms: stiff cloth board catching and landing flat on the paper block
    r.landing([0.026, 0.036], [0.76, 0.64], (at, f, i) => {
      r.l(i === 0 ? fc(f) : pc('card', f), i === 0 ? 0.98 : 0.74, at, 0.35, 0.9, 0.86);
    });
    r.l(wb(165, 0.075, 0.72), 0.94, 0.028, 0.35, 0.9, 0.92, undefined, undefined, ['lowpass', 1600, 950, 0.72]);
    r.l(fb(0.068, 0.62), 0.68, 0.03, 0.35, 0.9);
  });
}

/** Single decisive left-to-right fountain-pen strikethrough across a caller's row in the Visitors' book. */
export function playBookStrikeThrough(runner: CueRunner): void {
  runner.playCue('book-strikethrough', { tier: 3, space: 'room' }, (r) => {
    const p = r.pan(-0.25, 0.25, 0.22, 0);
    r.l(penStrikeThroughSpec(), 1.04, 0, 0.32, 0.85, 1, undefined, p);
    // Tiny dry nib lift off the right margin
    r.l(pc('sheet', 0.38), 0.48, 0.214, 0.4, 0.95, 1.08, 0.25);
  });
}

/** Three natural knuckle knocks on the hollow panelled oak office door, from across the room. */
export function playDoorKnock(runner: CueRunner): void {
  runner.playCue('door-knock', { tier: 2, space: 'room' }, (r) => {
    const doorPan = -0.38;
    const forces = [0.66, 0.54, 0.8];
    const rates = [0.99, 1.03, 0.96];
    r.landing([0, 0.185, 0.365], forces, (at, f, i) => {
      r.l(doorKnockPanelSpec(), 0.92 * (0.76 + 0.34 * f), at, 0.32, 0.85, rates[i], doorPan);
    });
  });
}

/** Quiet stoneware teacup settled onto its saucer when answering a colleague at the end of a tea break. */
export function playTeaBreakReply(runner: CueRunner): void {
  runner.playCue('tea-break-reply', { tier: 3, space: 'room' }, (r) => {
    r.l(ceramicBodySpec('saucer-reply-v1', 1180, 0.072, 0.08), 0.68, 0, 0.35, 0.9);
    r.l(fc(0.32), 0.48, 0.008, 0.4, 0.95);
  });
}

// =========================================================================
// J. Analyst Desk Pencil, Case Hand, Proof Underlining & Evidence Drawer
// =========================================================================

const clampSharpened = (sharpened: number): number =>
  Math.max(0, Math.min(8, Number.isFinite(sharpened) ? sharpened : 0));

const pencilLengthRate = (sharpened: number): number => 1 + (clampSharpened(sharpened) / 8) * 0.26;

/** Light hexagonal cedar pencil facet clack (~5-6 g dowel tipping onto its next flat face). */
function cedarFacetSpec(): LayerBufferSpec {
  return {
    key: 'sec:cedar-facet-v1',
    variants: 5,
    build: (sr, _v, rng) => {
      const dur = 0.026;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const attN = Math.max(1, Math.round(0.00025 * sr));

      const impLen = Math.min(len, Math.round(0.0028 * sr));
      const imp = new Float32Array(impLen);
      for (let i = 0; i < impLen; i++) {
        imp[i] = (rng() * 2 - 1) * (i < attN ? (i + 1) / attN : 1) * Math.exp(-(i / sr) / 0.0008);
      }
      filterBiquad(imp, sr, 'bandpass', 2950 * (0.93 + rng() * 0.14), 1.05);
      normalizePeak(imp, 0.78);
      for (let i = 0; i < impLen; i++) out[i] += imp[i];

      const modes: readonly [hz: number, tau: number, amp: number][] = [
        [1040, 0.0052, 0.72],
        [1780, 0.0038, 0.52],
        [2920, 0.0024, 0.34],
      ];
      for (const [f0, tau, amp] of modes) {
        const w = (TWO_PI * f0 * (0.96 + rng() * 0.08)) / sr;
        const ph = rng() * TWO_PI * 0.2;
        for (let i = 0; i < len; i++) {
          const e = Math.exp(-(i / sr) / tau);
          if (e < 1e-4) break;
          out[i] += Math.sin(w * i + ph) * amp * e * (i < attN ? (i + 1) / attN : 1);
        }
      }
      filterBiquad(out, sr, 'highpass', 480, S2);
      filterBiquad(out, sr, 'lowpass', 4600, 0.72);
      fadeEnd(out, sr, 4);
      return normalizePeak(out, 0.88);
    },
  };
}

/** Velvety graphite underline stroke across heavy cotton paper, weighted by hunch / likely / certain. */
function graphiteStrokeSpec(weight: 1 | 2 | 3): LayerBufferSpec {
  const durS = weight === 1 ? 0.125 : weight === 2 ? 0.17 : 0.215;
  const gritHz = weight === 1 ? 2250 : weight === 2 ? 1950 : 1720;
  return {
    key: `sec:graphite-underline-v1:${weight}`,
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(durS * sr));
      const body = new Float32Array(len);
      const grit = new Float32Array(len);
      let rough = 0.7;
      let lp = 0;
      const aRough = 1 - Math.exp((-TWO_PI * 65) / sr);
      const aLp = 1 - Math.exp((-TWO_PI * 980) / sr);

      const profile = (u: number): [speed: number, press: number] => {
        const att = Math.min(1, u / 0.1);
        const rel = u > 0.82 ? Math.max(0, 1 - (u - 0.82) / 0.18) : 1;
        const arch = 0.7 + 0.3 * Math.sin(u * Math.PI);
        return [0.55 + 0.65 * arch * rel, att * rel * (0.72 + 0.28 * arch)];
      };

      for (let i = 0; i < len; i++) {
        const [spd, press] = profile(i / len);
        rough += aRough * (0.5 + 0.9 * rng() - rough);
        lp += aLp * (rng() * 2 - 1 - lp);
        body[i] = lp * rough * press * (0.5 + 0.5 * spd);
      }

      let t = 0.002;
      const rateBase = weight === 1 ? 115 : weight === 2 ? 132 : 148;
      while (t < durS - 0.004) {
        const [spd, press] = profile(t / durS);
        t += Math.max(0.0018, -Math.log(Math.max(1e-4, 1 - rng())) / Math.max(30, rateBase * (0.5 + 0.75 * spd)));
        if (t >= durS - 0.004 || press < 0.08) continue;
        const gMs = 1.8 + rng() * 2.4;
        const gLen = Math.max(8, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.28 + 0.72 * Math.pow(rng(), 1.5)) * press;
        const tau = (gMs / 1000) * 0.45;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          grit[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      filterBiquad(body, sr, 'bandpass', weight === 3 ? 520 : 620, 0.85);
      filterBiquad(body, sr, 'highpass', 210, S2);
      filterBiquad(grit, sr, 'bandpass', gritHz, 0.95);
      filterBiquad(grit, sr, 'highpass', 900, S2);
      filterBiquad(grit, sr, 'lowpass', 3400, 0.72);

      const out = new Float32Array(len);
      const bMix = weight === 1 ? 0.42 : weight === 2 ? 0.58 : 0.74;
      for (let i = 0; i < len; i++) out[i] = body[i] * bMix + grit[i] * 0.86;
      filterBiquad(out, sr, 'lowpass', 3500, 0.72);
      fadeEnd(out, sr, 9);
      return normalizePeak(out, 0.9);
    },
  };
}

/** Soft vinyl/gum eraser rubbing graphite off cotton paper (two quick back-and-forth passes). */
function eraserRubSpec(): LayerBufferSpec {
  return {
    key: 'sec:eraser-rub-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.225;
      const len = Math.round(dur * sr);
      const rub = new Float32Array(len);
      const stick = new Float32Array(len);
      const envAt = (u: number): number => {
        if (u < 0.44) return Math.sin((u / 0.44) * Math.PI);
        if (u > 0.52 && u < 0.96) return 0.88 * Math.sin(((u - 0.52) / 0.44) * Math.PI);
        return 0;
      };

      let lp = 0;
      const aLp = 1 - Math.exp((-TWO_PI * 1150) / sr);
      for (let i = 0; i < len; i++) {
        const e = envAt(i / len);
        lp += aLp * (rng() * 2 - 1 - lp);
        rub[i] = lp * e;
      }

      let t = 0.005;
      while (t < dur - 0.008) {
        const e = envAt(t / dur);
        if (e < 0.1) {
          t += 0.008;
          continue;
        }
        t += Math.max(0.0025, -Math.log(Math.max(1e-4, 1 - rng())) / (82 + 65 * e));
        if (t >= dur - 0.008) break;
        const gMs = 3.2 + rng() * 4.0;
        const gLen = Math.max(12, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.25 + 0.75 * Math.pow(rng(), 1.6)) * e;
        const tau = (gMs / 1000) * 0.48;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          stick[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      filterBiquad(rub, sr, 'bandpass', 640, 0.78);
      filterBiquad(rub, sr, 'highpass', 200, S2);
      filterBiquad(stick, sr, 'bandpass', 1180, 0.9);
      filterBiquad(stick, sr, 'lowpass', 2350, 0.72);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = rub[i] * 0.65 + stick[i] * 0.82;
      filterBiquad(out, sr, 'lowpass', 2400, 0.72);
      fadeEnd(out, sr, 10);
      return normalizePeak(out, 0.88);
    },
  };
}

/** Dry wooden card-index drawer glide for turning out the whole evidence drawer. */
function drawerSlideSpec(): LayerBufferSpec {
  return {
    key: 'sec:drawer-slide-v1',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 0.165;
      const len = Math.round(dur * sr);
      const wood = new Float32Array(len);
      let t = 0.003;
      while (t < dur - 0.006) {
        const u = t / dur;
        const spd = Math.sin(Math.pow(u, 0.7) * Math.PI);
        t += Math.max(0.0022, -Math.log(Math.max(1e-4, 1 - rng())) / (65 + 75 * spd));
        if (t >= dur - 0.006) break;
        const gMs = 2.6 + rng() * 3.4;
        const gLen = Math.max(10, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.2 + 0.8 * Math.pow(rng(), 1.7)) * (0.3 + 0.7 * spd);
        const tau = (gMs / 1000) * 0.44;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          wood[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }
      filterBiquad(wood, sr, 'bandpass', 560, 0.82);
      filterBiquad(wood, sr, 'highpass', 170, S2);
      filterBiquad(wood, sr, 'lowpass', 1900, 0.72);
      fadeEnd(wood, sr, 10);
      return normalizePeak(wood, 0.88);
    },
  };
}

/** Hexagonal cedar pencil rolling across one facet on the desk; lighter & higher as the pencil shortens. */
export function playPencilRoll(runner: CueRunner, sharpened = 0): void {
  const rate = pencilLengthRate(sharpened);
  runner.playCue('pencil-roll', { tier: 4, space: 'room' }, (r) => {
    r.l(cedarFacetSpec(), 1.38, 0, 0.5, 1.1, rate);
    r.l(wc(0.28, 2500), 0.58, 0.001, 0.55, 1.2, rate);
  });
}

/** Lifting the hexagonal cedar pencil off the staff pass or desk. */
export function playPencilLift(runner: CueRunner, sharpened = 0): void {
  const rate = pencilLengthRate(sharpened);
  runner.playCue('pencil-lift', { tier: 4, space: 'room' }, (r) => {
    r.l(fc(0.28), 0.76, 0, 0.5, 1.1, rate);
    r.l(cedarFacetSpec(), 0.72, 0.004, 0.5, 1.1, rate * 1.05);
  });
}

/** Setting the hexagonal cedar pencil back down: crisp two-bounce cedar settle that quickens as the stub shortens. */
export function playPencilSettle(runner: CueRunner, sharpened = 0): void {
  const s = clampSharpened(sharpened);
  const rate = pencilLengthRate(s);
  const bounceGap = 0.022 - (s / 8) * 0.007;
  runner.playCue('pencil-settle', { tier: 3, space: 'room' }, (r) => {
    r.l(cedarFacetSpec(), 0.92, 0, 0.4, 0.9, rate * 0.96);
    r.l(wc(0.42, 2350), 0.52, 0.001, 0.4, 0.9, rate);
    r.l(cedarFacetSpec(), 0.58, bounceGap, 0.4, 0.9, rate * 1.06);
  });
}

/** Sweeping across 280 gsm engraved stamp cards held in the hand (stereo panned across the fan). */
export function playHandRiffle(runner: CueRunner, pan = 0): void {
  const p = Math.max(-0.55, Math.min(0.55, Number.isFinite(pan) ? pan : 0));
  runner.playCue('hand-riffle', { tier: 4, space: 'room' }, (r) => {
    r.l(pc('card', 0.44), 1.08, 0, 0.55, 1.2, 1, p);
    r.l(pb('card', 0.06, 'fast-start', 1750, 105), 0.92, 0.002, 0.55, 1.2, 1, p);
  });
}

/** Gathering the fanned hand of stamp cards back onto the pile under the lamp. */
export function playHandGather(runner: CueRunner, reducedMotion = false): void {
  runner.playCue('hand-gather', { tier: 3, space: 'room' }, (r) => {
    if (reducedMotion) {
      r.l(pc('card', 0.76), 1.04, 0, 0.4, 0.95, 0.88);
      r.l(cardFlexSpec(), 0.52, 0.003, 0.4, 0.95, 0.88);
      return;
    }
    for (const [at, pan, rt, g] of [
      [0, -0.34, 1.04, 0.78],
      [0.042, 0.3, 0.98, 0.84],
      [0.084, -0.1, 0.94, 0.92],
    ] as const) {
      r.l(pb('card', 0.072, 'swell', 1750, 105), g, at, 0.4, 0.95, rt, pan);
      r.l(pc('card', 0.54), g * 0.88, at + 0.018, 0.4, 0.95, rt, pan);
    }
    r.l(pc('card', 0.76), 1.04, 0.145, 0.4, 0.95, 0.88);
    r.l(cardFlexSpec(), 0.52, 0.148, 0.4, 0.95, 0.88);
    // The stack slides under, and the case on top settles on it (caseHand GATHER_MS).
    r.l(pb('card', 0.16, 'swell', 1500, 95), 0.6, 0.2, 0.4, 0.95, 0.92);
    r.l(pc('card', 0.6), 0.82, 0.505, 0.4, 0.95, 0.84);
  });
}

/** Soft graphite tip touching down on the first word of a quote underline. */
export function playUnderlineStart(runner: CueRunner): void {
  runner.playCue('underline-start', { tier: 3, space: 'room' }, (r) => {
    r.l(pc('sheet', 0.42), 0.72, 0, 0.45, 1.0, 0.92, -0.12);
    r.l(wc(0.32, 1450), 0.54, 0.002, 0.45, 1.0, 0.95, -0.12);
  });
}

/** Continuous L→R graphite underline stroke across a proof quote (1 = hunch, 2 = likely, 3 = certain). */
export function playUnderlineStroke(runner: CueRunner, weight = 2): void {
  const n = Math.max(1, Math.min(3, Math.round(weight))) as 1 | 2 | 3;
  const dur = n === 1 ? 0.12 : n === 2 ? 0.16 : 0.21;
  const span = n === 1 ? 0.18 : n === 2 ? 0.22 : 0.25;
  const gain = n === 1 ? 0.68 : n === 2 ? 0.74 : 0.8;
  runner.playCue(`underline-stroke-${n}`, { tier: 3, space: 'room' }, (r) => {
    const p = r.pan(-span, span, dur, 0);
    r.l(graphiteStrokeSpec(n), gain, 0, 0.35, 0.85, 1, undefined, p);
  });
}

/** Soft rubber eraser rubbing out an underlined quote on cotton paper. */
export function playEraserRub(runner: CueRunner): void {
  runner.playCue('eraser-rub', { tier: 3, space: 'room' }, (r) => {
    const p = r.pan(-0.12, 0.12, 0.22, 0);
    r.l(eraserRubSpec(), 0.82, 0, 0.35, 0.85, 1, undefined, p);
    r.l(fc(0.36), 0.42, 0.006, 0.4, 0.9, 0.95, -0.08);
  });
}

/** Asking the proof-first evidence drawer with a word: cotton index slip on matches, dry neutral stop when empty. */
export function playDrawerAsk(runner: CueRunner, hasMatches: boolean): void {
  runner.playCue(hasMatches ? 'drawer-ask-match' : 'drawer-ask-empty', { tier: 3, space: 'room' }, (r) => {
    if (hasMatches) {
      r.l(pc('card', 0.52), 0.88, 0, 0.5, 1.0, 1.04, 0.08);
      r.l(pb('sheet', 0.068, 'fast-start', 2250, 105), 0.84, 0.003, 0.5, 1.0, 1.02, 0.08);
    } else {
      r.l(fc(0.45), 0.72, 0, 0.4, 0.9, 0.88);
      r.l(wc(0.34, 1180), 0.62, 0.003, 0.4, 0.9, 0.92);
    }
  });
}

/** Turning out the whole shut evidence drawer: wooden drawer pull + sheaf of cotton strips settling. */
export function playDrawerTurnOut(runner: CueRunner): void {
  runner.playCue('drawer-turnout', { tier: 3, space: 'room' }, (r) => {
    const p = r.pan(-0.16, 0.16, 0.16, 0);
    r.l(drawerSlideSpec(), 0.78, 0, 0.35, 0.85, 1, undefined, p);
    r.l(pb('stack', 0.15, 'swell', 1850, 76), 0.94, 0.045, 0.4, 0.9);
    r.l(pc('card', 0.64), 0.82, 0.15, 0.4, 0.9, 0.92, 0.12);
  });
}
