import { getRoomImpulse } from './buffers';
import { dbToGain, TIER_DB, volumeToGain, type Tier } from './variation';
import { VoicePool, type VoiceStats } from './voices';

export type SpaceMode = 'room' | 'claim' | 'dry';

const ROOM_SEND = dbToGain(-18);
const MAKEUP_CANCEL = dbToGain(-1.7);

let limiterCurve: Float32Array<ArrayBuffer> | null = null;
function safetyCurve(): Float32Array<ArrayBuffer> {
  if (limiterCurve) return limiterCurve;
  const n = 4097;
  const curve = new Float32Array(new ArrayBuffer(n * 4));
  const knee = dbToGain(-1.6);
  const ceil = dbToGain(-1.05);
  const head = ceil - knee;
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    const ax = Math.abs(x);
    curve[i] = ax <= knee ? x : Math.sign(x) * (knee + head * Math.tanh((ax - knee) / head));
  }
  limiterCurve = curve;
  return curve;
}

/**
 * Section 5 signal path:
 *   cue -> tierBus (1..4) -> master (volume^2) -> safetyLimiter -> dest
 *   proof/paper -> parallel -18 dB stereo room send -> master
 *   claim -> 400 Hz HPF -> tierBus (no room send)
 *   room & tier 4 -> duckBus -> master (Tier 1 ducks ~9 dB: 30 ms down, ~700 ms back)
 */
export class AudioGraph {
  public readonly master: GainNode;
  public readonly roomInput: GainNode;
  public readonly pool = new VoicePool();

  private readonly dry: Record<Tier, GainNode>;
  private readonly wet: Record<Tier, GainNode>;
  private readonly claim: Record<Tier, AudioNode>;
  private readonly duckBus: GainNode;
  private ducks: Array<{ id: number; at: number; releaseAt: number; depthDb: number }> = [];
  private duckSeq = 1;

  constructor(
    public readonly ctx: BaseAudioContext,
    dest: AudioNode = ctx.destination,
    volume = 1
  ) {
    const t0 = ctx.currentTime;
    this.master = ctx.createGain();
    this.master.gain.setValueAtTime(volumeToGain(volume), t0);

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-3, t0);
    comp.knee.setValueAtTime(0, t0);
    comp.ratio.setValueAtTime(20, t0);
    comp.attack.setValueAtTime(0.001, t0);
    comp.release.setValueAtTime(0.08, t0);

    const trim = ctx.createGain();
    trim.gain.setValueAtTime(MAKEUP_CANCEL, t0);
    this.master.connect(comp);
    comp.connect(trim);

    if (typeof ctx.createWaveShaper === 'function') {
      const shaper = ctx.createWaveShaper();
      shaper.curve = safetyCurve();
      trim.connect(shaper);
      shaper.connect(dest);
    } else {
      trim.connect(dest);
    }

    this.duckBus = ctx.createGain();
    this.duckBus.gain.setValueAtTime(1, t0);
    this.duckBus.connect(this.master);

    this.roomInput = ctx.createGain();
    this.roomInput.gain.setValueAtTime(1, t0);
    this.roomInput.connect(this.duckBus);

    let send: GainNode | null = null;
    if (typeof ctx.createConvolver === 'function' && typeof ctx.createBuffer === 'function') {
      send = ctx.createGain();
      send.gain.setValueAtTime(1, t0);
      const conv = ctx.createConvolver();
      conv.normalize = false;
      conv.buffer = getRoomImpulse(ctx);
      send.connect(conv);
      conv.connect(this.master);
    }

    const dry = {} as Record<Tier, GainNode>;
    const wet = {} as Record<Tier, GainNode>;
    const claim = {} as Record<Tier, AudioNode>;
    for (const tier of [1, 2, 3, 4] as const) {
      const g = dbToGain(TIER_DB[tier]);
      const bus = ctx.createGain();
      bus.gain.setValueAtTime(g, t0);
      bus.connect(tier === 4 ? this.duckBus : this.master);

      const roomIn = ctx.createGain();
      roomIn.gain.setValueAtTime(1, t0);
      roomIn.connect(bus);
      if (send) {
        const tap = ctx.createGain();
        tap.gain.setValueAtTime(g * ROOM_SEND, t0);
        roomIn.connect(tap);
        tap.connect(send);
      }

      let claimIn: AudioNode = bus;
      if (typeof ctx.createBiquadFilter === 'function') {
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(400, t0);
        hp.Q.setValueAtTime(Math.SQRT1_2, t0);
        hp.connect(bus);
        claimIn = hp;
      }
      dry[tier] = bus;
      wet[tier] = roomIn;
      claim[tier] = claimIn;
    }
    this.dry = dry;
    this.wet = wet;
    this.claim = claim;
  }

  public inputFor(tier: Tier, space: SpaceMode): AudioNode {
    return space === 'claim' ? this.claim[tier] : space === 'room' ? this.wet[tier] : this.dry[tier];
  }

  public setVolume(volume: number): void {
    const g = volumeToGain(volume);
    if (typeof this.master.gain.setTargetAtTime === 'function') {
      this.master.gain.setTargetAtTime(g, this.ctx.currentTime, 0.015);
    } else {
      this.master.gain.value = g;
    }
  }

  public silence(): void {
    this.setVolume(0);
    this.pool.silence(this.ctx.currentTime);
    this.ducks = [];
    this.applyDucks(this.ctx.currentTime);
  }

  public duck(atTime: number, holdSeconds = 0.08, depthDb = 9): () => void {
    const now = this.ctx.currentTime;
    const id = this.duckSeq++;
    const releaseAt = atTime + 0.03 + holdSeconds;
    if (now > 0) this.ducks = this.ducks.filter((d) => d.releaseAt + 1.5 >= now);
    this.ducks.push({ id, at: atTime, releaseAt, depthDb: Math.abs(depthDb) });
    this.applyDucks(atTime);
    return () => {
      const prevLen = this.ducks.length;
      this.ducks = this.ducks.filter((d) => d.id !== id);
      if (this.ducks.length !== prevLen) this.applyDucks(this.ctx.currentTime);
    };
  }

  private applyDucks(fromTime: number): void {
    try {
      const now = this.ctx.currentTime;
      const t = Math.max(now, fromTime);
      const g = this.duckBus.gain as AudioParam & { cancelAndHoldAtTime?: (time: number) => AudioParam };
      if (typeof g.cancelAndHoldAtTime === 'function') {
        g.cancelAndHoldAtTime(t);
      } else {
        g.cancelScheduledValues(t);
        if (t <= now + 0.001) g.setValueAtTime(g.value, t);
      }
      const pending = this.ducks.filter((d) => d.releaseAt > t).sort((a, b) => a.at - b.at);
      if (pending.length === 0) {
        if (t <= now + 0.001) g.setTargetAtTime(1, now, 0.08);
        return;
      }
      let curRelease = 0;
      for (const d of pending) {
        const start = Math.max(t, d.at);
        if (curRelease > 0 && start > curRelease) {
          g.setTargetAtTime(1, curRelease, 0.233);
        }
        g.setTargetAtTime(dbToGain(-d.depthDb), start, 0.01);
        curRelease = Math.max(curRelease, d.releaseAt);
      }
      g.setTargetAtTime(1, curRelease, 0.233);
    } catch {
      /* mock context */
    }
  }

  public getStats(now?: number): VoiceStats {
    return this.pool.getStats(now);
  }

  public resetStats(): void {
    this.pool.resetStats();
  }
}
