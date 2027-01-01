import type { LayerBufferSpec } from './buffers';
import { fadeEnd, filterBiquad, normalizePeak } from './materials';

export type OutsideLight = 'morning' | 'noon' | 'evening';
export type OutsideWeatherMood = 'quiet' | 'drips' | 'drizzle' | 'steady' | 'gusts' | 'downpour';
export type WorldPulseKind = 'chair' | 'car' | 'bicycle' | 'bus' | 'pigeon';
export type OutsideEventKind = 'car' | 'bicycle' | 'bus' | 'pigeon' | 'gust' | 'cloud';

export interface OutsideEvent {
  kind: OutsideEventKind;
  dir: -1 | 1;
  durationMs: number;
  wet?: boolean;
  light: OutsideLight;
  audible: boolean;
}

export const OUTSIDE_EVENT = 'papermint:outside';

const TWO_PI = Math.PI * 2;
const S2 = Math.SQRT1_2;

export const isWetMood = (mood: OutsideWeatherMood): boolean =>
  mood !== 'quiet' && mood !== 'drips';

/** Broadcasts an outside-the-window event so WindowLight can sync subtle light or shadow passes. */
export function emitOutsideEvent(detail: OutsideEvent): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<OutsideEvent>(OUTSIDE_EVENT, { detail }));
}

export function onOutsideEvent(fn: (event: OutsideEvent) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = (evt: Event) => fn((evt as CustomEvent<OutsideEvent>).detail);
  window.addEventListener(OUTSIDE_EVENT, handler);
  return () => window.removeEventListener(OUTSIDE_EVENT, handler);
}

function fadeStart(samples: Float32Array, sr: number, headMs = 15): void {
  const n = Math.min(samples.length, Math.max(1, Math.round((headMs / 1000) * sr)));
  for (let i = 0; i < n; i++) samples[i] *= i / n;
}

function addStreetReflections(
  dry: Float32Array,
  sr: number,
  rng: () => number,
  taps: readonly (readonly [delayS: number, gain: number])[]
): Float32Array {
  const out = new Float32Array(dry.length);
  out.set(dry);
  for (const [dS, g] of taps) {
    const shift = Math.round((dS + (rng() - 0.5) * 0.004) * sr);
    for (let i = 0; i + shift < dry.length; i++) out[i + shift] += dry[i] * g;
  }
  return out;
}

/**
 * Passing car or late taxi two floors below, filtered through a closed sash window.
 * Wet tarmac adds a gentle Doppler tire-spray swell; dry roads stay warm low-mid chassis rumble.
 */
export function passingCarSpec(wet: boolean): LayerBufferSpec {
  return {
    key: `outside:car:${wet ? 'wet' : 'dry'}-v1`,
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = (wet ? 3.35 : 3.05) + rng() * 0.35;
      const len = Math.round(dur * sr);
      const spray = new Float32Array(len);
      const body = new Float32Array(len);
      let ph1 = rng() * TWO_PI;
      let ph2 = rng() * TWO_PI;
      let lp1 = 0;
      let lp2 = 0;
      let rough = 0.7;
      const aRough = 1 - Math.exp((-TWO_PI * 9) / sr);
      const baseEng = (wet ? 64 : 70) + rng() * 14;
      const peakU = 0.42 + rng() * 0.08;

      for (let i = 0; i < len; i++) {
        const u = i / len;
        const dist = u < peakU ? (peakU - u) / peakU : (u - peakU) / (1 - peakU);
        const prox = Math.pow(Math.max(0, 1 - dist * dist), wet ? 1.55 : 1.7);
        const doppler = 1 - 0.08 * Math.tanh((u - peakU) * 5.2);
        const w = rng() * 2 - 1;
        rough += aRough * (0.65 + 0.7 * rng() - rough);

        const sprayFc = (wet ? 280 + 760 * prox : 150 + 330 * prox) * doppler;
        const aS = 1 - Math.exp((-TWO_PI * sprayFc) / sr);
        lp1 += aS * (w - lp1);
        spray[i] = lp1 * prox * rough * (wet ? 1 : 0.42);

        const engHz = baseEng * doppler;
        ph1 += (TWO_PI * engHz) / sr;
        ph2 += (TWO_PI * engHz * 1.98) / sr;
        const eng = Math.sin(ph1) * 0.54 + Math.sin(ph2) * 0.28 + Math.sin(ph1 * 3.01) * 0.12;
        const aB = 1 - Math.exp((-TWO_PI * (140 + 180 * prox)) / sr);
        lp2 += aB * (w - lp2);
        body[i] = (eng * 0.34 + lp2 * 0.78) * Math.pow(prox, 0.9);
      }

      filterBiquad(spray, sr, 'highpass', wet ? 210 : 120, S2);
      filterBiquad(spray, sr, 'lowpass', wet ? 1000 : 620, 0.72);
      filterBiquad(body, sr, 'highpass', 52, S2);
      filterBiquad(body, sr, 'lowpass', 320, 0.75);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        out[i] = spray[i] * (wet ? 0.76 : 0.42) + body[i] * 0.68;
      }
      filterBiquad(out, sr, 'lowpass', wet ? 960 : 640, 0.72);
      fadeStart(out, sr, 95);
      fadeEnd(out, sr, 180);
      return normalizePeak(out, 0.88);
    },
  };
}

/**
 * Quiet-morning passing bicycle two floors down: faint freewheel tick whisper
 * and one brief, glass-muffled double-strike brass bell drifting past.
 */
export function bicyclePassSpec(): LayerBufferSpec {
  return {
    key: 'outside:bicycle-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 2.55;
      const len = Math.round(dur * sr);
      const wheel = new Float32Array(len);
      const bell = new Float32Array(len);

      let t = 0.24;
      while (t < 2.15) {
        const prox = Math.sin((t / dur) * Math.PI);
        t += 0.036 + rng() * 0.013;
        const idx = Math.floor(t * sr);
        const gLen = Math.round(0.004 * sr);
        for (let i = 0; i < gLen && idx + i < len; i++) {
          wheel[idx + i] += (rng() * 2 - 1) * 0.22 * prox * Math.exp(-(i / sr) / 0.0012);
        }
      }
      filterBiquad(wheel, sr, 'bandpass', 720, 0.9);
      filterBiquad(wheel, sr, 'lowpass', 1080, 0.72);

      const baseF = 1140 + rng() * 170;
      const partials: readonly (readonly [ratio: number, amp: number, decay: number])[] = [
        [1, 1, 0.4],
        [1.58, 0.42, 0.23],
        [2.13, 0.2, 0.14],
        [2.76, 0.1, 0.08],
      ];
      const firstAt = 0.68 + rng() * 0.16;
      const strikes: readonly (readonly [at: number, gain: number])[] = [
        [firstAt, 0.72],
        [firstAt + 0.14 + rng() * 0.025, 1],
      ];
      for (const [at, gain] of strikes) {
        const start = Math.floor(at * sr);
        const nLen = Math.round(1.0 * sr);
        for (const [ratio, amp, decay] of partials) {
          const w = (TWO_PI * baseF * ratio) / sr;
          const tau = decay / 4.2;
          const ph = rng() * 0.4;
          for (let i = 0; i < nLen && start + i < len; i++) {
            const lt = i / sr;
            const att = Math.min(1, lt / 0.003);
            bell[start + i] += Math.sin(w * i + ph) * amp * gain * att * Math.exp(-lt / tau);
          }
        }
      }

      filterBiquad(bell, sr, 'lowpass', 1480, 0.72);
      filterBiquad(bell, sr, 'highpass', 320, S2);
      const bellWet = addStreetReflections(bell, sr, rng, [
        [0.032, 0.34],
        [0.068, 0.21],
        [0.112, 0.12],
      ]);
      filterBiquad(bellWet, sr, 'lowpass', 1380, 0.72);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = wheel[i] * 0.34 + bellWet[i] * 0.85;
      fadeEnd(out, sr, 85);
      return normalizePeak(out, 0.85);
    },
  };
}

/**
 * Daytime bus pulling away from a stop down the lane: subtle pneumatic sigh and deep
 * 46–145 Hz diesel rumble — the exact low-frequency band that tunnels through closed windows.
 */
export function distantBusSpec(): LayerBufferSpec {
  return {
    key: 'outside:bus-v1',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 4.2 + rng() * 0.3;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);

      const brkStart = Math.floor((0.28 + rng() * 0.1) * sr);
      const brkLen = Math.round(0.32 * sr);
      const brk = new Float32Array(len);
      for (let i = 0; i < brkLen && brkStart + i < len; i++) {
        brk[brkStart + i] = (rng() * 2 - 1) * Math.sin(Math.pow(i / brkLen, 0.55) * Math.PI);
      }
      filterBiquad(brk, sr, 'bandpass', 600, 0.9);
      filterBiquad(brk, sr, 'lowpass', 880, 0.72);

      let ph = rng() * TWO_PI;
      let phPulse = rng() * TWO_PI;
      let lp = 0;
      const baseHz = 44 + rng() * 6;
      const shiftAt = 2.25 + rng() * 0.25;

      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const u = t / dur;
        const env = Math.min(1, t / 0.48) * Math.pow(Math.max(0, 1 - Math.max(0, (u - 0.56) / 0.44)), 1.5);
        let rpm = 1;
        if (t > 0.72 && t <= shiftAt) rpm = 1 + 0.56 * ((t - 0.72) / (shiftAt - 0.72));
        else if (t > shiftAt) rpm = 1.22 + 0.16 * Math.min(1, (t - shiftAt) / 1.4);
        ph += (TWO_PI * baseHz * rpm) / sr;
        phPulse += (TWO_PI * 14.5 * rpm) / sr;
        const chug = 0.68 + 0.32 * Math.sin(phPulse);
        const eng =
          Math.sin(ph) * 0.52 +
          Math.sin(ph * 2) * 0.34 +
          Math.sin(ph * 3) * 0.18 +
          Math.sin(ph * 4.02) * 0.08;
        const a = 1 - Math.exp((-TWO_PI * 185) / sr);
        lp += a * (rng() * 2 - 1 - lp);
        out[i] = (eng * chug * 0.68 + lp * 0.48) * env + brk[i] * 0.22;
      }

      filterBiquad(out, sr, 'highpass', 42, S2);
      filterBiquad(out, sr, 'lowpass', 320, 0.78);
      fadeStart(out, sr, 100);
      fadeEnd(out, sr, 240);
      return normalizePeak(out, 0.88);
    },
  };
}

/**
 * Pigeon 412 on the outer stone window ledge: muffled British wood-pigeon 5-note cadence
 * ("coo, COO-coo, coo, coo"), with an optional soft wing settle onto the sill beforehand.
 */
export function woodPigeonSpec(withFlutter: boolean): LayerBufferSpec {
  return {
    key: `outside:pigeon:${withFlutter ? 'settle' : 'coo'}-v1`,
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = withFlutter ? 2.85 : 2.25;
      const len = Math.round(dur * sr);
      const coo = new Float32Array(len);
      const flutter = new Float32Array(len);
      const offset = withFlutter ? 0.56 : 0.08;

      if (withFlutter) {
        const puffs: readonly (readonly [at: number, pDur: number, g: number])[] = [
          [0.06, 0.11, 0.68],
          [0.18, 0.1, 1],
          [0.3, 0.09, 0.62],
        ];
        for (const [at, pDur, g] of puffs) {
          const st = Math.floor(at * sr);
          const n = Math.round(pDur * sr);
          for (let i = 0; i < n && st + i < len; i++) {
            flutter[st + i] += (rng() * 2 - 1) * Math.sin((i / n) * Math.PI) * g;
          }
        }
        filterBiquad(flutter, sr, 'bandpass', 340, 0.85);
        filterBiquad(flutter, sr, 'lowpass', 620, 0.72);
      }

      const baseHz = 460 + rng() * 44;
      const pace = 0.94 + rng() * 0.12;
      const notes = [
        { t: offset + 0, d: 0.24 * pace, f0: baseHz * 0.98, f1: baseHz * 1.03, g: 0.74 },
        { t: offset + 0.3 * pace, d: 0.34 * pace, f0: baseHz * 1.08, f1: baseHz * 1.18, g: 1 },
        { t: offset + 0.67 * pace, d: 0.19 * pace, f0: baseHz * 1.04, f1: baseHz * 0.94, g: 0.66 },
        { t: offset + 1.02 * pace, d: 0.28 * pace, f0: baseHz * 0.96, f1: baseHz * 1.01, g: 0.72 },
        { t: offset + 1.38 * pace, d: 0.2 * pace, f0: baseHz * 0.94, f1: baseHz * 0.88, g: 0.5 },
      ];

      for (const n of notes) {
        const st = Math.floor(n.t * sr);
        const nLen = Math.round(n.d * sr);
        let ph = 0;
        let breathLp = 0;
        const aB = 1 - Math.exp((-TWO_PI * 740) / sr);
        for (let i = 0; i < nLen && st + i < len; i++) {
          const u = i / nLen;
          const env = Math.pow(Math.sin(u * Math.PI), 0.75);
          const f =
            n.f0 +
            (n.f1 - n.f0) * Math.sin(u * Math.PI * 0.72) +
            Math.sin(TWO_PI * 24 * (i / sr)) * 4.2;
          ph += (TWO_PI * f) / sr;
          breathLp += aB * (rng() * 2 - 1 - breathLp);
          coo[st + i] += (Math.sin(ph) * 0.82 + Math.sin(ph * 2) * 0.12 + breathLp * 0.22) * env * n.g;
        }
      }

      filterBiquad(coo, sr, 'bandpass', baseHz * 1.08, 0.95);
      filterBiquad(coo, sr, 'lowpass', 920, 0.72);
      const cooWet = addStreetReflections(coo, sr, rng, [
        [0.024, 0.28],
        [0.056, 0.16],
        [0.095, 0.09],
      ]);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = cooWet[i] * 0.85 + flutter[i] * 0.46;
      filterBiquad(out, sr, 'lowpass', 960, 0.72);
      fadeEnd(out, sr, 45);
      return normalizePeak(out, 0.86);
    },
  };
}

/**
 * Painted wooden sash window frame settling softly with a muted glass-in-putty shudder
 * when a wind gust pushes against the panes.
 */
export function sashCreakSpec(): LayerBufferSpec {
  return {
    key: 'outside:sash-creak-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.9;
      const len = Math.round(dur * sr);
      const timber = new Float32Array(len);
      const rattle = new Float32Array(len);

      let t = 0.05;
      while (t < 0.6) {
        const pressure = Math.sin(((t - 0.05) / 0.55) * Math.PI);
        const rate = 24 + 54 * pressure;
        t += Math.max(0.006, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= 0.6) break;
        const idx = Math.floor(t * sr);
        const gLen = Math.round((0.008 + rng() * 0.008) * sr);
        const f1 = 150 + rng() * 44;
        const f2 = f1 * 2.38;
        const amp = (0.3 + 0.7 * rng()) * pressure;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          const e = Math.exp(-(i / sr) / 0.0045);
          timber[idx + i] +=
            (Math.sin((TWO_PI * f1 * i) / sr) * 0.55 +
              Math.sin((TWO_PI * f2 * i) / sr) * 0.35 +
              (rng() * 2 - 1) * 0.3) *
            amp *
            e;
        }
      }
      filterBiquad(timber, sr, 'bandpass', 275, 0.9);

      const rAt = 0.3 + rng() * 0.08;
      for (const [at, g] of [
        [rAt, 0.52],
        [rAt + 0.068, 0.35],
      ] as const) {
        const st = Math.floor(at * sr);
        const n = Math.round(0.045 * sr);
        for (let i = 0; i < n && st + i < len; i++) {
          const lt = i / sr;
          rattle[st + i] +=
            (Math.sin(TWO_PI * 520 * lt) * 0.45 +
              Math.sin(TWO_PI * 785 * lt) * 0.3 +
              (rng() * 2 - 1) * 0.4) *
            g *
            Math.exp(-lt / 0.012);
        }
      }
      filterBiquad(rattle, sr, 'bandpass', 630, 1.2);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = timber[i] * 0.85 + rattle[i] * 0.34;
      filterBiquad(out, sr, 'lowpass', 940, 0.72);
      fadeEnd(out, sr, 35);
      return normalizePeak(out, 0.85);
    },
  };
}

export interface WorldPulseState {
  light: OutsideLight;
  mood: OutsideWeatherMood;
  nowMs: number;
  lastKind: WorldPulseKind | null;
  lastPlayedAt: Partial<Record<WorldPulseKind, number>>;
}

const PULSE_COOLDOWN_MS: Record<WorldPulseKind, number> = {
  chair: 150_000,
  car: 130_000,
  bus: 240_000,
  bicycle: 320_000,
  pigeon: 280_000,
};

/**
 * Picks at most one calm room or outside-the-window event for the shared world-pulse slot.
 * Respects light, weather, per-event cooldowns, and no direct repeats so the room stays still.
 */
export function pickWorldPulseEvent(
  state: WorldPulseState,
  rand: () => number = Math.random
): WorldPulseKind | null {
  const wet = isWetMood(state.mood);
  const heavyRain = state.mood === 'steady' || state.mood === 'gusts' || state.mood === 'downpour';
  const evening = state.light === 'evening';

  const weights: Record<WorldPulseKind, number> = {
    chair: evening ? 0.45 : 1,
    car: evening ? 1.2 : 0.9,
    bus: evening ? 0 : 0.65,
    bicycle: evening || wet ? 0 : 0.42,
    pigeon: evening || heavyRain ? 0 : state.light === 'morning' ? 0.68 : 0.44,
  };

  const eligible = (Object.keys(weights) as WorldPulseKind[]).filter((kind) => {
    if (weights[kind] <= 0) return false;
    const prev = state.lastPlayedAt[kind];
    return prev === undefined || state.nowMs - prev >= PULSE_COOLDOWN_MS[kind];
  });
  if (eligible.length === 0) return null;

  const pool =
    eligible.length > 1 && state.lastKind
      ? eligible.filter((kind) => kind !== state.lastKind)
      : eligible;
  const total = pool.reduce((sum, kind) => sum + weights[kind], 0);
  if (total <= 0) return null;

  let pick = rand() * total;
  for (const kind of pool) {
    pick -= weights[kind];
    if (pick <= 0) return kind;
  }
  return pool[pool.length - 1];
}

/** Shared quiet gap between non-weather world-pulse events (longer in evening & near deadlines). */
export function nextWorldPulseWaitMs(
  light: OutsideLight,
  urgency: number,
  rand: () => number = Math.random
): number {
  const u = Math.max(0, Math.min(1, urgency));
  const base = light === 'evening' ? 105_000 : 75_000;
  const spread = light === 'evening' ? 80_000 : 60_000;
  return Math.round((base + rand() * spread) * (1 + u * 0.65));
}
