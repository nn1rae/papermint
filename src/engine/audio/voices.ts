import type { Tier } from './variation';

export const MAX_VOICES = 16;
export const MAX_PER_CUE = 3;
export const STEAL_FADE_S = 0.005;

export interface VoiceStats {
  activeVoices: number;
  peakVoices: number;
  activeNodes: number;
  peakNodes: number;
  totalStarted: number;
  stolen: number;
  dropped: number;
}

export interface ManagedVoice {
  readonly id: number;
  readonly cueId: string;
  readonly tier: Tier;
  readonly startTime: number;
  endTime: number;
  released: boolean;
  fadeOut: (atTime: number, fadeSeconds: number) => void;
}

interface TrackedSource {
  n: AudioScheduledSourceNode;
  t0: number;
  t1: number;
  done: boolean;
}

/**
 * Tracks active cue voices with a hard cap (16 total, 3 per cue).
 * Steals the lowest priority tier first (4 -> 3 -> 2), then oldest, with a 5 ms fade.
 * Never cuts Tier 1, and never lets a lower-priority tier steal a higher-priority tier.
 */
export class VoicePool {
  private list: ManagedVoice[] = [];
  private seq = 1;
  private peakV = 0;
  private curN = 0;
  private peakN = 0;
  private total = 0;
  private cut = 0;
  private drop = 0;

  constructor(
    public readonly maxVoices = MAX_VOICES,
    public readonly maxPerCue = MAX_PER_CUE,
    public readonly stealFadeSeconds = STEAL_FADE_S
  ) {}

  public prune(now: number): void {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const v = this.list[i];
      if (v.released || v.endTime <= now) this.list.splice(i, 1);
    }
  }

  public admit(
    cueId: string,
    tier: Tier,
    now: number,
    endTime: number,
    fadeOut: (atTime: number, fadeSeconds: number) => void
  ): ManagedVoice | null {
    this.prune(now);

    while (this.list.filter((v) => v.cueId === cueId).length >= this.maxPerCue) {
      const victim = this.pickVictim(tier, cueId);
      if (!victim) {
        this.drop++;
        return null;
      }
      this.steal(victim, now);
    }

    while (this.list.length >= this.maxVoices) {
      const victim = this.pickVictim(tier);
      if (!victim) {
        this.drop++;
        return null;
      }
      this.steal(victim, now);
    }

    const voice: ManagedVoice = {
      id: this.seq++,
      cueId,
      tier,
      startTime: now,
      endTime: Math.max(now + 0.005, endTime),
      released: false,
      fadeOut,
    };
    this.list.push(voice);
    this.total++;
    if (this.list.length > this.peakV) this.peakV = this.list.length;
    return voice;
  }

  public remove(voice: ManagedVoice): void {
    const i = this.list.indexOf(voice);
    if (i >= 0) this.list.splice(i, 1);
  }

  /** Muting also retires future starts, even if sound comes straight back on. */
  public silence(now: number): void {
    for (const voice of this.list.splice(0)) voice.fadeOut(now, this.stealFadeSeconds);
  }

  public addNodes(delta: number): void {
    this.curN = Math.max(0, this.curN + delta);
    if (this.curN > this.peakN) this.peakN = this.curN;
  }

  public getActiveCount(now?: number): number {
    if (now !== undefined) this.prune(now);
    return this.list.length;
  }

  public getStats(now?: number): VoiceStats {
    if (now !== undefined) this.prune(now);
    return {
      activeVoices: this.list.length,
      peakVoices: this.peakV,
      activeNodes: this.curN,
      peakNodes: this.peakN,
      totalStarted: this.total,
      stolen: this.cut,
      dropped: this.drop,
    };
  }

  public resetStats(): void {
    this.peakV = this.list.length;
    this.peakN = this.curN;
    this.total = 0;
    this.cut = 0;
    this.drop = 0;
  }

  private pickVictim(incomingTier: Tier, cueId?: string): ManagedVoice | null {
    let best: ManagedVoice | null = null;
    for (const v of this.list) {
      if (cueId !== undefined && v.cueId !== cueId) continue;
      if (v.tier === 1 || v.tier < incomingTier) continue;
      if (!best || v.tier > best.tier || (v.tier === best.tier && v.id < best.id)) best = v;
    }
    return best;
  }

  private steal(victim: ManagedVoice, now: number): void {
    this.remove(victim);
    this.cut++;
    victim.fadeOut(now, this.stealFadeSeconds);
  }
}

/**
 * Owns the Web Audio nodes for one played cue: stops every source, fades out
 * cleanly over 5 ms if stolen, and disconnects all nodes once done.
 */
export class VoiceHandle {
  public readonly out: GainNode;
  private outs: GainNode[] = [];
  private nodes: AudioNode[] = [];
  private srcs: TrackedSource[] = [];
  private mv: ManagedVoice | null = null;
  private dead = false;
  private left = 0;
  private maxT: number;

  constructor(
    public readonly ctx: BaseAudioContext,
    dest: AudioNode,
    private readonly pool: VoicePool,
    public readonly startTime: number
  ) {
    this.maxT = startTime + 0.01;
    this.out = ctx.createGain();
    this.out.gain.setValueAtTime(1, startTime);
    this.out.connect(dest);
    this.outs.push(this.out);
    this.track(this.out);
  }

  /** Creates a secondary output gain routed to another bus (e.g. claim bus), faded if stolen. */
  public branch(dest: AudioNode): GainNode {
    const g = this.track(this.ctx.createGain());
    g.gain.setValueAtTime(1, this.startTime);
    g.connect(dest);
    this.outs.push(g);
    return g;
  }

  public bind(managed: ManagedVoice): void {
    this.mv = managed;
    managed.endTime = this.maxT;
  }

  public track<T extends AudioNode>(node: T): T {
    if (!this.dead) {
      this.nodes.push(node);
      this.pool.addNodes(1);
    }
    return node;
  }

  public trackSource<T extends AudioScheduledSourceNode>(src: T, t0: number, t1: number): T {
    this.track(src);
    const stopAt = Math.max(t0 + 0.001, t1);
    if (stopAt > this.maxT) {
      this.maxT = stopAt;
      if (this.mv) this.mv.endTime = stopAt;
    }
    const rec: TrackedSource = { n: src, t0, t1: stopAt, done: false };
    this.srcs.push(rec);
    this.left++;
    src.onended = () => {
      if (rec.done) return;
      rec.done = true;
      if (--this.left <= 0) this.release();
    };
    return src;
  }

  public done(): void {
    if (this.srcs.length === 0) this.release();
  }

  public cancel(atTime: number): void {
    if (this.dead) return;
    const t = Math.max(this.ctx.currentTime, atTime);
    if (t < this.startTime) {
      for (const g of this.outs) {
        try {
          g.gain.cancelScheduledValues(t);
          g.gain.setValueAtTime(0, t);
        } catch {
          /* mock context */
        }
      }
      for (const s of this.srcs) {
        if (s.done) continue;
        try {
          s.n.disconnect();
          s.n.stop(s.t0);
        } catch {
          /* ignore */
        }
        s.done = true;
      }
      this.left = 0;
      this.release();
      return;
    }
    this.fadeOut(t, STEAL_FADE_S);
  }

  public fadeOut(atTime: number, fadeSeconds: number): void {
    if (this.dead) return;
    const t = Math.max(this.ctx.currentTime, atTime);
    const cutAt = t + Math.max(0.002, fadeSeconds);
    for (const g of this.outs) {
      try {
        const param = g.gain as AudioParam & { cancelAndHoldAtTime?: (time: number) => AudioParam };
        if (typeof param.cancelAndHoldAtTime === 'function') {
          param.cancelAndHoldAtTime(t);
        } else {
          param.cancelScheduledValues(t);
          param.setValueAtTime(param.value, t);
        }
        param.linearRampToValueAtTime(0, cutAt);
      } catch {
        /* mock context */
      }
    }
    let live = 0;
    for (const s of this.srcs) {
      if (s.done) continue;
      if (s.t0 >= t) {
        try {
          s.n.disconnect();
          s.n.stop(s.t0);
        } catch {
          /* ignore */
        }
        s.done = true;
        this.left = Math.max(0, this.left - 1);
      } else {
        try {
          s.n.stop(Math.min(s.t1, cutAt + 0.002));
        } catch {
          /* ignore */
        }
        live++;
      }
    }
    if (this.mv) this.mv.endTime = cutAt + 0.002;
    if (live === 0) this.release();
  }

  public release(): void {
    if (this.dead) return;
    this.dead = true;
    const count = this.nodes.length;
    for (const s of this.srcs) s.n.onended = null;
    for (const node of this.nodes) {
      try {
        node.disconnect();
      } catch {
        /* ignore */
      }
    }
    this.nodes.length = 0;
    this.outs.length = 0;
    this.srcs.length = 0;
    this.pool.addNodes(-count);
    if (this.mv) {
      this.mv.released = true;
      this.pool.remove(this.mv);
      this.mv = null;
    }
  }
}
