import { seededRandom, VariantPicker } from './variation';

const whiteCache = new Map<number, AudioBuffer>();
const roomIrCache = new Map<number, AudioBuffer>();

/** Reused 5 s seamless mono white noise buffer, shared by filtered noise bursts and room air. */
export function getWhiteNoise(ctx: BaseAudioContext): AudioBuffer {
  const sr = ctx.sampleRate || 48000;
  let buf = whiteCache.get(sr);
  if (!buf) {
    const len = Math.max(1, Math.round(sr * 5));
    buf = ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);
    const rng = seededRandom(0x51a7c0de);
    for (let i = 0; i < len; i++) d[i] = rng() * 2 - 1;
    // Crossfade 40 ms wrap so looping room air never clicks.
    const fade = Math.min(Math.round(sr * 0.04), len >> 2);
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      d[i] = d[i] * t + d[len - fade + i] * (1 - t);
    }
    whiteCache.set(sr, buf);
  }
  return buf;
}

/**
 * Small shared office room impulse response (brief §5):
 * stereo, 0.30 s, 8 uneven early reflections in 0..25 ms,
 * followed by stereo diffuse noise that gets darker as it fades.
 */
export function getRoomImpulse(ctx: BaseAudioContext): AudioBuffer {
  const sr = ctx.sampleRate || 48000;
  let buf = roomIrCache.get(sr);
  if (!buf) {
    const len = Math.max(1, Math.round(sr * 0.3));
    buf = ctx.createBuffer(2, len, sr);
    const L = buf.getChannelData(0);
    const R = buf.getChannelData(1);

    // 8 uneven early reflections within 0..25 ms: [ms, gain, stereo pan]
    const refs: ReadonlyArray<[number, number, number]> = [
      [2.4, 0.42, -0.35],
      [5.1, -0.36, 0.4],
      [8.3, 0.31, -0.2],
      [11.7, -0.27, 0.45],
      [14.2, 0.24, -0.5],
      [17.9, -0.21, 0.25],
      [21.3, 0.18, -0.3],
      [24.4, -0.15, 0.35],
    ];
    for (const [ms, amp, pan] of refs) {
      const li = Math.round((ms / 1000) * sr);
      const ri = Math.max(0, Math.min(len - 1, li + Math.round(((pan * 0.65) / 1000) * sr)));
      const lg = amp * (0.85 - pan * 0.3);
      const rg = amp * (0.85 + pan * 0.3);
      if (li < len) L[li] += lg;
      if (li + 1 < len) L[li + 1] += lg * 0.35;
      R[ri] += rg;
      if (ri + 1 < len) R[ri + 1] += rg * 0.35;
    }

    const rng = seededRandom(0x0ff1ce01);
    const start = Math.round(0.012 * sr);
    let lpL = 0;
    let lpR = 0;
    for (let i = start; i < len; i++) {
      const frac = (i - start) / Math.max(1, len - start);
      const env =
        Math.min(1, (i - start) / Math.max(1, start)) *
        Math.exp(-(i - start) / (0.026 * sr)) *
        (1 - frac * frac);
      // Darkening one-pole lowpass: ~5200 Hz down to ~650 Hz
      const alpha = 1 - Math.exp((-2 * Math.PI * 5200 * Math.pow(650 / 5200, frac)) / sr);
      lpL += alpha * (rng() * 2 - 1 - lpL);
      lpR += alpha * (rng() * 2 - 1 - lpR);
      L[i] += lpL * env * 0.22;
      R[i] += lpR * env * 0.22;
    }

    let energy = 0;
    for (let i = 0; i < len; i++) energy += 0.5 * (L[i] * L[i] + R[i] * R[i]);
    const norm = energy > 0 ? 1 / Math.sqrt(energy) : 1;
    for (let i = 0; i < len; i++) {
      L[i] *= norm;
      R[i] *= norm;
    }
    roomIrCache.set(sr, buf);
  }
  return buf;
}

export interface LayerBufferSpec {
  key: string;
  variants: number;
  build: (sampleRate: number, variantIndex: number, rng: () => number) => Float32Array;
}

/** Lazy cache of 3-5 precomputed AudioBuffer variants per layer with non-repeating selection. */
export class BufferBank {
  private readonly cache = new Map<string, AudioBuffer[]>();

  constructor(private readonly picker = new VariantPicker()) {}

  public getVariant(ctx: BaseAudioContext, spec: LayerBufferSpec): AudioBuffer {
    const sr = ctx.sampleRate || 48000;
    const key = `${sr}:${spec.key}`;
    let list = this.cache.get(key);
    if (!list) {
      const count = Math.max(1, spec.variants);
      let h = 2166136261;
      for (let i = 0; i < spec.key.length; i++) h = Math.imul(h ^ spec.key.charCodeAt(i), 16777619);
      list = [];
      for (let i = 0; i < count; i++) {
        const samples = spec.build(sr, i, seededRandom(h ^ Math.imul(i + 1, 0x9e3779b1)));
        const buf = ctx.createBuffer(1, Math.max(1, samples.length), sr);
        buf.getChannelData(0).set(samples);
        list.push(buf);
      }
      this.cache.set(key, list);
    }
    return list[this.picker.pick(spec.key, list.length)];
  }
}
