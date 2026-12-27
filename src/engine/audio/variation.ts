/** Cue priority tiers from brief §5. Lower number = higher priority. */
export type Tier = 1 | 2 | 3 | 4;

/** Starting bus levels (dB) relative to Tier 1 signature reference. */
export const TIER_DB: Readonly<Record<Tier, number>> = {
  1: 0,
  2: -6,
  3: -12,
  4: -20,
};

/** Converts decibels to linear gain. */
export function dbToGain(db: number): number {
  return Math.pow(10, db / 20);
}

/**
 * Perceptual volume curve (quadratic): squaring the 0..1 slider value
 * gives ~-12 dB at 50% and ~-40 dB at 10% instead of clustering near full scale.
 */
export function volumeToGain(volume: number, maxGain = 0.85): number {
  if (!Number.isFinite(volume)) return 0;
  const v = Math.max(0, Math.min(1, volume));
  return maxGain * v * v;
}

/** Small deterministic PRNG (Mulberry32) for repeatable precomputed buffers. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Small pitch multiplier within ±semitones (default ±1 semitone). */
export function varyRate(semitones = 1, rng: () => number = Math.random): number {
  if (semitones <= 0) return 1;
  return Math.pow(2, ((rng() * 2 - 1) * semitones) / 12);
}

/** Small linear gain multiplier within ±maxDb (default ±2 dB). */
export function varyGainDb(maxDb = 2, rng: () => number = Math.random): number {
  if (maxDb <= 0) return 1;
  return dbToGain((rng() * 2 - 1) * maxDb);
}

/** Picks a variant index in [0, count) without ever repeating the previous index back-to-back. */
export class VariantPicker {
  private last = new Map<string, number>();

  public pick(key: string, count: number, rng: () => number = Math.random): number {
    if (count <= 1) return 0;
    const prev = this.last.get(key);
    let next: number;
    if (prev === undefined || prev < 0 || prev >= count) {
      next = Math.min(count - 1, Math.floor(rng() * count));
    } else {
      const r = Math.min(count - 2, Math.floor(rng() * (count - 1)));
      next = r >= prev ? r + 1 : r;
    }
    this.last.set(key, next);
    return next;
  }

  public reset(key?: string): void {
    if (key === undefined) this.last.clear();
    else this.last.delete(key);
  }
}
