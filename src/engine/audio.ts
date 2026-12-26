/// <reference types="vite/client" />
import rainUrl from '../assets/sounds/rain-on-window.m4a';
import { BufferBank, getWhiteNoise, type LayerBufferSpec } from './audio/buffers';
import {
  cardFlexSpec,
  foilGlideSpec,
  playClaimStripLand as playCoreClaimStripLand,
  playClaimVoided as playCoreClaimVoided,
  playFileClose as playCoreFileClose,
  playFileOpen as playCoreFileOpen,
  playHologramTip as playCoreHologramTip,
  playPinLine as playCorePinLine,
  playProofStripLand as playCoreProofStripLand,
  playVerdictStamp as playCoreVerdictStamp,
  proofBody,
  wetInkSmackSpec,
} from './audio/coreCues';
import { AudioGraph, type SpaceMode } from './audio/graph';
import {
  fadeEnd,
  filterBiquad,
  materials as M,
  normalizePeak,
  RecipeContext,
  type SpeedContour,
} from './audio/materials';
import { VariantPicker, type Tier } from './audio/variation';
import { VoiceHandle, type VoiceStats } from './audio/voices';

/** What a file feels like in the hand. */
export type Paper = 'sheet' | 'card' | 'thin' | 'stack';
export type RoomLight = 'morning' | 'noon' | 'evening';
export type SouvenirSound =
  | 'bell'
  | 'coin'
  | 'drip'
  | 'metal'
  | 'soft'
  | 'spark'
  | 'squeak'
  | 'tick'
  | 'whoosh'
  | 'wood';

export interface CueOptions {
  tier: Tier;
  space?: SpaceMode;
  duck?: boolean;
  duckAt?: number;
  duckHold?: number;
}

// Compact internal material spec builders (preserve identical buffer keys & DSP)
const pc = (stock: Paper, force: number) => M.paper.contact({ stock, force });
const pb = (stock: Paper, duration: number, contour: SpeedContour = 'fast-start', freqHz?: number, density?: number) =>
  M.paper.body({ stock, duration, contour, freqHz, density });
const pt = (stock: Paper, duration: number) => M.paper.tail({ stock, duration });
const wc = (force: number, freqHz: number) => M.wood.contact({ force, freqHz });
const wb = (baseHz: number, decay: number, force: number) => M.wood.body({ baseHz, decay, force });
const rc = (force: number, wet = false) => M.rubber.contact({ force, wet });
const mc = (force: number, freqHz: number) => M.metal.contact({ force, freqHz });
const mb = (baseHz: number, decay: number, force: number) => M.metal.body({ baseHz, decay, force });
const fc = (force: number) => M.felt.contact({ force });
const fb = (decay: number, force: number) => M.felt.body({ decay, force });
const ft = (duration: number) => M.felt.tail({ duration });

/** Precomputed 5-variant whisper grain cloud for high-repeat hover/typing/intake cues. */
function whisperSpec(key: string, durS: number, density: number, freqHz: number, q: number): LayerBufferSpec {
  return {
    key: `whisper:${key}`,
    variants: 5,
    build: (sr, _v, rng) => {
      const len = Math.max(32, Math.round(durS * sr));
      const out = new Float32Array(len);
      let t = 0.001;
      const maxGap = Math.max(0.006, durS * 0.28);
      while (t < durS - 0.002) {
        const spd = 0.35 + 0.65 * Math.sin((t / durS) * Math.PI);
        const gap = Math.min(maxGap, Math.max(0.0012, -Math.log(Math.max(1e-4, 1 - rng())) / (density * spd)));
        t += gap;
        if (t >= durS - 0.002) break;
        const gLen = Math.max(4, Math.round(((1.1 + rng() * 1.4) / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.14 + 0.86 * Math.pow(rng(), 2.1)) * spd;
        const tau = (gLen / sr) * 0.36;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          out[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }
      filterBiquad(out, sr, 'bandpass', freqHz * (0.9 + rng() * 0.2), q);
      filterBiquad(out, sr, 'highpass', 380, Math.SQRT1_2);
      fadeEnd(out, sr, 4);
      return normalizePeak(out, 0.88);
    },
  };
}

/** Precomputed 2.1 s office-cat purr (4 slow dry low-frequency breaths in one buffer). */
function purrSpec(): LayerBufferSpec {
  return {
    key: 'office:cat-purr',
    variants: 3,
    build: (sr, _v, rng) => {
      const dur = 2.08;
      const len = Math.round(dur * sr);
      const out = new Float32Array(len);
      const purrHz = 24.5 + rng() * 2.5;
      const breathHz = 4 / dur;
      let ph = 0;
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const env = Math.min(1, t / 0.08) * Math.min(1, (dur - t) / 0.14);
        const breath = 0.28 + 0.72 * Math.pow(Math.abs(Math.sin(Math.PI * breathHz * t)), 1.3);
        const pulse = 0.5 + 0.5 * Math.sin(Math.PI * 2 * purrHz * t);
        ph += (Math.PI * 2 * (76 + 14 * pulse)) / sr;
        out[i] = (Math.sin(ph) * 0.32 + (rng() * 2 - 1) * (0.35 + 0.65 * pulse * pulse) * 0.68) * breath * env;
      }
      filterBiquad(out, sr, 'lowpass', 320, 0.9);
      filterBiquad(out, sr, 'highpass', 55, Math.SQRT1_2);
      fadeEnd(out, sr, 24);
      return normalizePeak(out, 0.85);
    },
  };
}

const graphsByBus = new WeakMap<AudioNode, AudioGraph>();

/**
 * Procedural Web Audio engine for PaperMint.
 * Routes all cues through 4 tier buses, parallel stereo room send, Tier 1 ducking,
 * safety limiter, precomputed non-repeating buffers, 16-voice / 3-per-cue voice pool,
 * and quadratic volume scaling. Rain is the only recording.
 */
class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private graph: AudioGraph | null = null;
  private readonly picker = new VariantPicker();
  private readonly bank = new BufferBank(this.picker);
  private enabled = false;
  private volume = 1;
  private lastHoverAt = 0;
  private unlockBound = false;
  private lastScribbleAt = 0;
  private ambience = false;
  private urgency = 0;
  private light: RoomLight = 'noon';
  private roomAirFilter: BiquadFilterNode | null = null;
  private stopRoom: (() => void) | null = null;
  private rainLoop: Promise<AudioBuffer> | null = null;
  private target: { ctx: BaseAudioContext; graph: AudioGraph; time: number } | null = null;

  public at(ctx: BaseAudioContext, out: AudioNode, time: number, fn: () => void): void {
    const prev = this.target;
    this.target = { ctx, graph: this.resolveGraph(ctx, out), time };
    try {
      fn();
    } finally {
      this.target = prev;
    }
  }

  public createBus(ctx: BaseAudioContext, dest: AudioNode = ctx.destination): GainNode {
    const g = new AudioGraph(ctx, dest, this.volume);
    graphsByBus.set(g.master, g);
    return g.master;
  }

  public getGraphStats(bus?: AudioNode, atTime?: number): VoiceStats | null {
    const g = bus ? graphsByBus.get(bus) : this.graph;
    return g ? g.getStats(atTime) : null;
  }

  public resetGraphStats(bus?: AudioNode): void {
    (bus ? graphsByBus.get(bus) : this.graph)?.resetStats();
  }

  public startRoomOn(ctx: AudioContext, out: AudioNode): () => void {
    return this.startRoom(ctx, this.resolveGraph(ctx, out));
  }

  public playRoomSample(duration = 2.5, urgency = this.urgency, light: RoomLight = this.light): void {
    this.withGraph((graph, now) => {
      const { noise } = this.startRoomAir(graph.ctx, graph.roomInput, now, light);
      noise.stop(now + duration);
      let tick = 1;
      for (let t = 0.25; t < duration - 0.05; t += 1) {
        this.scheduleClockTick(graph, now + t, tick++ % 2 === 1, urgency);
      }
    });
  }

  public setLight(light: RoomLight): void {
    this.light = light;
    if (this.roomAirFilter && this.ctx) {
      const freq = light === 'morning' ? 215 : light === 'evening' ? 130 : 170;
      if (typeof this.roomAirFilter.frequency.setTargetAtTime === 'function') {
        this.roomAirFilter.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.45);
      } else {
        this.roomAirFilter.frequency.value = freq;
      }
    }
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) this.bindGestureUnlock();
    this.updateRoom();
  }

  public setAmbience(on: boolean): void {
    this.ambience = on;
    this.updateRoom();
  }

  public setUrgency(urgency: number): void {
    this.urgency = urgency;
  }

  private updateRoom(): void {
    const wanted =
      this.enabled && this.ambience && this.ctx?.state === 'running' && !document.hidden;
    if (wanted && !this.stopRoom) {
      this.stopRoom = this.startRoom(this.ctx!, this.graph!);
    } else if (!wanted && this.stopRoom) {
      this.stopRoom();
      this.stopRoom = null;
    }
  }

  private startRoomAir(
    ctx: BaseAudioContext,
    out: AudioNode,
    startTime: number,
    light: RoomLight = this.light
  ): { noise: AudioBufferSourceNode; filter: BiquadFilterNode } {
    const noise = ctx.createBufferSource();
    noise.buffer = getWhiteNoise(ctx);
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = light === 'morning' ? 215 : light === 'evening' ? 130 : 170;
    const gain = ctx.createGain();
    gain.gain.value = 0.052;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    noise.onended = () => {
      try {
        noise.disconnect();
        filter.disconnect();
        gain.disconnect();
      } catch {
        // already disconnected
      }
    };
    noise.start(startTime);
    return { noise, filter };
  }

  private scheduleRoomVoice(graph: AudioGraph, id: string, at: number, dur: number, fn: (r: RecipeContext) => void): void {
    const v = new VoiceHandle(graph.ctx, graph.roomInput, graph.pool, at);
    const mv = graph.pool.admit(id, 4, at, at + dur, (t, f) => v.fadeOut(t, f));
    if (!mv) return v.release();
    v.bind(mv);
    fn(new RecipeContext(v, this.bank));
    v.done();
  }

  private scheduleClockTick(graph: AudioGraph, at: number, odd: boolean, urgency = this.urgency): void {
    this.scheduleRoomVoice(graph, 'room-clock', at, 0.06, (r) => {
      const u = Math.max(0, Math.min(1, urgency));
      const lvl = 0.032 + u * 0.14;
      r.l(mc(0.35 + u * 0.4, odd ? 2900 : 2300), lvl, 0, 0.15, 0.5, odd ? 1.04 : 0.94);
      r.l(wc(0.3 + u * 0.3, odd ? 1450 : 1200), lvl * 0.72, 0.001, 0.15, 0.5);
    });
  }

  private startRoom(ctx: AudioContext, graph: AudioGraph): () => void {
    const room = ctx.createGain();
    room.gain.setValueAtTime(0, ctx.currentTime);
    room.gain.linearRampToValueAtTime(1, ctx.currentTime + 3);
    room.connect(graph.roomInput);

    const { noise, filter } = this.startRoomAir(ctx, room, ctx.currentTime);
    this.roomAirFilter = filter;

    let second = 0;
    const clock = window.setInterval(() => {
      second++;
      const now = ctx.currentTime + 0.01;
      this.scheduleClockTick(graph, now, second % 2 === 1);
      if (second % 95 === 40 && Math.random() < 0.55) {
        this.scheduleRoomVoice(graph, 'room-radiator', now + 0.3, 0.25, (r) => {
          r.l(mb(465, 0.2, 0.4), 0.03, 0, 0.6, 1.5);
        });
      }
      if (second % 300 === 120 && Math.random() < 0.6) void this.playShower(ctx, room);
    }, 1000);

    return () => {
      window.clearInterval(clock);
      if (this.roomAirFilter === filter) this.roomAirFilter = null;
      const now = ctx.currentTime;
      room.gain.cancelScheduledValues(now);
      room.gain.setTargetAtTime(0, now, 0.15);
      noise.stop(now + 1);
      const prevEnded = noise.onended;
      noise.onended = (ev) => {
        if (prevEnded) prevEnded.call(noise, ev);
        try {
          room.disconnect();
        } catch {
          // already disconnected
        }
      };
    };
  }

  private async playShower(ctx: AudioContext, out: AudioNode): Promise<void> {
    this.rainLoop ??= fetch(rainUrl)
      .then((r) => r.arrayBuffer())
      .then((d) => ctx.decodeAudioData(d));
    const rain = ctx.createBufferSource();
    try {
      rain.buffer = await this.rainLoop;
    } catch {
      this.rainLoop = null;
      return;
    }
    rain.loop = true;
    const shower = ctx.createGain();
    const now = ctx.currentTime;
    shower.gain.setValueAtTime(0, now);
    shower.gain.linearRampToValueAtTime(0.06, now + 7);
    shower.gain.setValueAtTime(0.06, now + 26);
    shower.gain.linearRampToValueAtTime(0, now + 38);
    rain.connect(shower).connect(out);
    rain.onended = () => {
      try {
        rain.disconnect();
        shower.disconnect();
      } catch {
        // already disconnected
      }
    };
    rain.start(now);
    rain.stop(now + 38);
  }

  public setVolume(volume: number): void {
    this.volume = volume;
    if (this.graph) this.graph.setVolume(volume);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public bindGestureUnlock(): void {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    const unlock = () => {
      if (!this.enabled) return;
      const s = this.getOrCreateGraph();
      if (s && s.ctx.state !== 'running') s.ctx.resume().catch(() => {});
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchend', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    document.addEventListener('visibilitychange', () => this.updateRoom());
  }

  public async wake(): Promise<boolean> {
    const s = this.getOrCreateGraph();
    if (!s) return false;
    await Promise.race([
      s.ctx.resume().catch(() => {}),
      new Promise((resolve) => window.setTimeout(resolve, 120)),
    ]);
    return s.ctx.state === 'running';
  }

  private resolveGraph(ctx: BaseAudioContext, out: AudioNode): AudioGraph {
    let g = graphsByBus.get(out);
    if (!g) {
      g = new AudioGraph(ctx, out, this.volume);
      graphsByBus.set(out, g);
      graphsByBus.set(g.master, g);
    }
    return g;
  }

  private getOrCreateGraph(): { ctx: AudioContext; graph: AudioGraph } | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
      if (session) session.type = 'playback';
      const ctx = new AudioCtx({ latencyHint: 'interactive' });
      const graph = new AudioGraph(ctx, ctx.destination, this.volume);
      graphsByBus.set(graph.master, graph);
      this.ctx = ctx;
      this.graph = graph;
      ctx.onstatechange = () => this.updateRoom();
    }
    return { ctx: this.ctx, graph: this.graph! };
  }

  private withGraph(fn: (graph: AudioGraph, now: number) => void): void {
    if (this.target) return fn(this.target.graph, this.target.time);
    if (this.ctx?.state !== 'running' && navigator.userActivation?.hasBeenActive === false) return;
    const s = this.getOrCreateGraph();
    if (!s) return;
    const { ctx, graph } = s;
    if (ctx.state === 'running') {
      fn(graph, ctx.currentTime + 0.004);
    } else {
      void ctx
        .resume()
        .then(() => {
          if (this.enabled && ctx.state === 'running') fn(graph, ctx.currentTime + 0.012);
        })
        .catch(() => {});
    }
  }

  public playCue(cueId: string, opts: CueOptions, recipe: (r: RecipeContext) => void): void {
    this.withGraph((graph, now) => {
      const dest = graph.inputFor(opts.tier, opts.space ?? 'room');
      const v = new VoiceHandle(graph.ctx, dest, graph.pool, now);
      const mv = graph.pool.admit(cueId, opts.tier, now, now + 0.5, (t, f) => v.fadeOut(t, f));
      if (!mv) return v.release();
      v.bind(mv);
      if (opts.duck ?? opts.tier === 1) graph.duck(now + (opts.duckAt ?? 0), opts.duckHold ?? 0.12);
      recipe(new RecipeContext(v, this.bank, (sp) => graph.inputFor(opts.tier, sp)));
      v.done();
    });
  }

  private cue(id: string, tier: Tier, fn: (r: RecipeContext) => void, space: SpaceMode = 'room'): void {
    this.playCue(id, { tier, space }, fn);
  }

  // --- Eight approved core cues (Step 4) ---

  public playClaimVoided(): void {
    playCoreClaimVoided(this);
  }
  public playVerdictStamp(): void {
    playCoreVerdictStamp(this);
  }
  public playClaimStripLand(): void {
    playCoreClaimStripLand(this);
  }
  public playProofStripLand(): void {
    playCoreProofStripLand(this);
  }
  public playHologramTip(): void {
    playCoreHologramTip(this);
  }
  public playSheetOpen(paper: Paper = 'sheet'): void {
    playCoreFileOpen(paper, this);
  }
  public playSheetClose(): void {
    playCoreFileClose(this);
  }

  // --- Tier 1 Signature ---

  public playScoreStamp(): void {
    this.playCue('score-stamp', { tier: 1, space: 'room', duck: true, duckHold: 0.18 }, (r) => {
      r.landing([0, 0.0095], [0.85, 0.96], (at, f, i) => {
        r.l(rc(f, true), i === 0 ? 1.95 : 2.25, at, 0.25, 0.6, 0.96);
        if (i === 0) r.l(wc(0.9, 1920), 1.58, at, 0.25, 0.6);
      });
      r.l(wetInkSmackSpec(), 1.3, 0.009, 0.25, 0.7, 1.06);
      r.l(proofBody('score-stamp', 148, 64, 16, 0.082, 1.06, 405, 0.54, 0.78, 1320), 2.58, 0, 0.22, 0.6);
      r.l(M.rubber.tail({ duration: 0.044 }), 0.44, 0.009, 0.25, 0.8);
    });
  }

  public playFolderOpen(): void {
    this.playCue('folder-open', { tier: 1, space: 'room', duck: true, duckHold: 0.45 }, (r) => {
      r.landing([0, 0.0085, 0.0175, 0.028, 0.039, 0.048], [0.96, 0.84, 0.9, 0.78, 0.86, 0.72], (at, f, i) => {
        r.l(pc(i % 2 === 0 ? 'card' : 'thin', f), i === 0 ? 1.28 : 0.74 - i * 0.06, at, 0.35, 0.8, 0.96 + i * 0.05, -0.18 + i * 0.05);
      });
      r.l(cardFlexSpec(), 0.68, 0.018, 0.3, 0.8, 0.94);
      const cp = r.pan(-0.22, 0.16, 0.25, 0.02);
      r.l(pb('card', 0.24, 'swell', 2100, 84), 1.15, 0.022, 0.3, 0.8, 1, undefined, cp, ['bandpass', 1150, 2650, 0.75]);
      r.landing([0.248, 0.262], [0.76, 0.62], (at, f, i) => {
        r.l(pc('card', f), i === 0 ? 0.7 : 0.54, at, 0.3, 0.8, i === 0 ? 0.86 : 0.78, 0.14);
      });
      const slides: ReadonlyArray<[number, Paper, number, number, number]> = [
        [0.36, 'sheet', 1, 0.12, 0.14],
        [0.44, 'stack', 0.88, 0.22, 0.16],
        [0.52, 'thin', 1.12, 0.34, 0.15],
      ];
      for (const [at, s, rt, pan, dur] of slides) {
        r.l(pc(s, 0.72), 0.72, at, 0.35, 0.9, rt, pan);
        r.l(pb(s, dur), 0.86, at + 0.004, 0.35, 0.9, rt, pan);
      }
      r.l(pt('sheet', 0.13), 0.34, 0.56, 0.35, 0.9, 1, 0.24);
    });
  }

  // --- Tier 2 Decision ---

  public playPin(adding: boolean): void {
    if (adding) return playCorePinLine(this);
    this.cue('pin-remove', 2, (r) => {
      r.l(pb('thin', 0.038, 'fast-start', 3200, 110), 1.45, 0, 0.5, 1.1);
      r.l(mc(0.45, 3900), 1.55, 0.005, 0.45, 1, 1.18);
      r.l(pc('sheet', 0.48), 1.1, 0.011, 0.45, 1, 1.08);
    });
  }

  public playSoundReady(): void {
    this.cue('sound-ready', 2, (r) => {
      r.l(pc('card', 0.72), 0.85, 0, 0.3, 0.8);
      r.l(wc(0.78, 1950), 0.92, 0.044, 0.25, 0.8);
      r.l(wb(330, 0.075, 0.75), 0.88, 0.044, 0.25, 0.8);
      r.l(ft(0.055), 0.26, 0.052, 0.3, 0.8);
    });
  }

  public playCommitteeStamp(): void {
    this.cue('committee-stamp', 2, (r) => {
      r.landing([0, 0.0085], [0.82, 0.9], (at, f, i) => r.l(rc(f), i === 0 ? 1.7 : 1.95, at, 0.3, 0.8, 1.02));
      r.l(proofBody('committee-stamp', 140, 66, 14, 0.072, 1, 385, 0.5, 0.84, 1420), 2.25, 0, 0.28, 0.8);
      r.l(ft(0.045), 0.34, 0.01, 0.3, 0.8);
    });
  }

  public playDayTear(): void {
    this.cue('day-tear', 2, (r) => {
      const p = r.pan(-0.28, 0.32, 0.21, 0);
      r.landing([0, 0.032, 0.068, 0.11, 0.155], [0.85, 0.72, 0.8, 0.76, 0.88], (at, f, i) => {
        r.l(pc(i % 2 === 0 ? 'card' : 'thin', f), i === 0 ? 1.55 : 0.95 + i * 0.06, at, 0.45, 1, 0.9 + i * 0.07, undefined, p);
      });
      r.l(pb('card', 0.19, 'swell', 2400, 115), 1.55, 0.004, 0.4, 1, 1, undefined, p, ['bandpass', 1450, 3500, 0.75]);
      r.l(pc('sheet', 0.82), 1.25, 0.195, 0.4, 1, 1.15, 0.32);
      r.l(pt('sheet', 0.09), 0.42, 0.18, 0.4, 1, 1, 0.28);
    });
  }

  public playFileArrives(): void {
    this.cue('file-arrives', 2, (r) => {
      const p = r.pan(0.32, 0.04, 0.09, 0);
      r.l(pc('stack', 0.78), 0.85, 0, 0.4, 1, 1, undefined, p);
      r.l(pb('stack', 0.095), 0.95, 0.002, 0.4, 1, 1, undefined, p);
      r.landing([0.048, 0.062], [0.85, 0.72], (at, f, i) => {
        r.l(pc('card', f), i === 0 ? 0.95 : 0.72, at, 0.4, 1, i === 0 ? 0.92 : 0.82);
        if (i === 0) {
          r.l(wc(0.72, 1550), 0.88, at, 0.35, 0.9);
          r.l(wb(245, 0.072, 0.7), 0.8, at, 0.35, 0.9);
        }
      });
    });
  }

  public playFolderShut(): void {
    this.cue('folder-shut', 2, (r) => {
      r.l(pb('card', 0.06, 'fast-end', 1900), 0.75, 0, 0.35, 0.9);
      r.landing([0.028, 0.04], [0.92, 0.82], (at, f, i) => r.l(pc('card', f), i === 0 ? 1.42 : 1.1, at, 0.3, 0.8, i === 0 ? 0.88 : 0.78));
      r.l(proofBody('folder-shut', 136, 68, 14, 0.065, 0.68, 310, 0.44, 0.95, 1180), 1.45, 0.028, 0.3, 0.8);
      r.l(pt('card', 0.068), 0.45, 0.036, 0.3, 0.9);
    });
  }

  public playMeetingBooked(): void {
    this.cue('meeting-booked', 2, (r) => {
      r.landing([0, 0.056], [0.82, 0.74], (at, f, i) => {
        r.l(mc(f, i === 0 ? 3100 : 2100), i === 0 ? 0.88 : 0.72, at, 0.35, 0.9);
        r.l(wb(i === 0 ? 290 : 240, 0.058, 0.65), i === 0 ? 0.7 : 0.55, at, 0.35, 0.9);
      });
      r.l(M.wood.tail({ duration: 0.11, freqHz: 420 }), 0.55, 0.115, 0.4, 1);
      r.l(wc(0.58, 1350), 0.6, 0.21, 0.4, 1);
      this.schedulePenStrokes(r, 0.25, 0.68, 2);
    });
  }

  public playIntakeRule(): void {
    this.cue('intake-rule', 2, (r) => {
      r.l(pc('thin', 0.65), 1, 0, 0.75, 1.5);
      r.l(pb('sheet', 0.085), 0.95, 0.002, 0.75, 1.5);
    });
  }

  public playIntakePunch(): void {
    this.cue('intake-punch', 2, (r) => {
      r.l(mc(0.78, 3200), 1.85, 0, 0.75, 1.4);
      r.l(pc('card', 0.82), 1.9, 0.0055, 0.75, 1.4, 1.15);
      r.l(cardFlexSpec(), 0.95, 0.005, 0.7, 1.4, 1.38);
    });
  }

  public playIntakeStamp(): void {
    this.cue('intake-stamp', 2, (r) => {
      r.landing([0, 0.0065], [0.72, 0.78], (at, f, i) => r.l(rc(f), i === 0 ? 1.38 : 1.55, at, 0.85, 1.6, 1.14));
      r.l(proofBody('intake-stamp', 146, 78, 11, 0.048, 0.82, 450, 0.45, 0.85, 1580, 5), 1.72, 0, 0.8, 1.6);
    });
  }

  public playStampPickup(): void {
    this.cue('stamp-pickup', 2, (r) => {
      r.l(wc(0.68, 1550), 0.84, 0, 0.35, 0.9);
      r.l(wb(295, 0.055, 0.62), 0.75, 0, 0.35, 0.9);
      r.l(wetInkSmackSpec(), 0.82, 0.068, 0.35, 0.9, 0.84);
      r.l(fc(0.58), 0.68, 0.072, 0.35, 0.9);
    });
  }

  public playFindingRejected(): void {
    this.cue('finding-rejected', 2, (r) => {
      r.landing([0, 0.012], [0.78, 0.68], (at, f, i) => {
        r.l(i === 0 ? rc(f) : pc('card', f), i === 0 ? 2.15 : 1.6, at, 0.35, 0.9, 0.82);
      });
      r.l(proofBody('finding-rejected', 124, 68, 14, 0.064, 0.88, 290, 0.36, 0.68, 940), 2.55, 0, 0.3, 0.9);
      r.l(ft(0.052), 0.56, 0.012, 0.35, 0.9);
    });
  }

  public playFindingRepeated(): void {
    this.cue('finding-repeated', 2, (r) => {
      r.landing([0, 0.013], [0.8, 0.72], (at, f, i) => r.l(pc('card', f), i === 0 ? 1.45 : 1.15, at, 0.4, 1, i === 0 ? 0.92 : 0.8));
      r.l(pb('card', 0.082, 'fast-start', 1950, 76), 1.5, 0.002, 0.4, 1, 1, undefined, undefined, ['lowpass', 2700, 1150, 0.7]);
      r.l(pt('card', 0.055), 0.48, 0.015, 0.4, 1);
    });
  }

  public playStartupReveal(): void {
    this.cue(
      'startup-reveal',
      2,
      (r) => {
        const s = r.pan(-0.68, 0.68, 0.52, 0);
        r.l(M.foil.contact({ force: 0.78, freqHz: 5900 }), 0.92, 0, 0.3, 0.8, 1, undefined, s);
        r.l(foilGlideSpec(), 0.68, 0.002, 0.3, 0.8, 0.72, undefined, s);
        r.l(M.foil.body({ baseHz: 2920, decay: 0.72, force: 0.58 }), 0.48, 0.015, 0.25, 0.8, 1, undefined, s);
        r.l(M.foil.tail({ duration: 0.4, freqHz: 6100 }), 0.34, 0.04, 0.3, 0.8, 1, undefined, s);
      },
      'claim'
    );
  }

  public playStartupWipe(): void {
    this.cue('startup-wipe', 2, (r) => {
      const s = r.pan(0.68, -0.68, 0.38, 0);
      r.l(pc('card', 0.72), 1.05, 0, 0.35, 0.8, 1, undefined, s);
      r.l(pb('card', 0.36, 'swell', 2100, 96), 1.35, 0.004, 0.35, 0.8, 1, undefined, s, ['bandpass', 3100, 1250, 0.75]);
      r.l(fc(0.6), 0.9, 0.35, 0.3, 0.8, 1, -0.68);
    });
  }

  public playStartupLand(): void {
    this.cue('startup-land', 2, (r) => {
      r.landing([0, 0.01], [0.85, 0.78], (at, f, i) => r.l(i === 0 ? pc('card', f) : rc(f), i === 0 ? 2.1 : 1.8, at, 0.3, 0.8));
      r.l(proofBody('startup-land', 142, 72, 14, 0.068, 0.78, 390, 0.44, 0.85, 1460), 2.25, 0, 0.28, 0.8);
      r.l(pt('card', 0.065), 0.6, 0.012, 0.3, 0.8);
    });
  }

  public playEnvelopeOpen(delay = 0): void {
    this.cue('envelope-open', 2, (r) => {
      const t = delay;
      const p = r.pan(-0.34, 0.34, 0.17, t);
      r.landing([t, t + 0.026, t + 0.056, t + 0.088, t + 0.122, t + 0.152], [0.84, 0.72, 0.78, 0.74, 0.82, 0.68], (at, f, i) => {
        r.l(pc('thin', f), i === 0 ? 1.12 : 0.74, at, 0.45, 1, 0.92 + i * 0.05, undefined, p);
      });
      r.l(pb('thin', 0.165, 'swell', 2900, 132), 1.2, t + 0.002, 0.4, 1, 1, undefined, p, ['bandpass', 1650, 3650, 0.8]);
      r.l(pc('sheet', 0.65), 0.8, t + 0.2, 0.4, 1);
      r.l(pb('sheet', 0.155), 1.05, t + 0.205, 0.4, 1, 1, undefined, undefined, ['bandpass', 2500, 1450, 0.75]);
      r.l(pt('sheet', 0.095), 0.36, t + 0.29, 0.4, 1);
    });
  }

  private schedulePenStrokes(r: RecipeContext, baseAt = 0, gain = 1, count = 4): void {
    const lens = [0.075, 0.048, 0.105, 0.062];
    let at = baseAt + 0.015;
    for (let i = 0; i < Math.min(count, lens.length); i++) {
      r.l(pb('thin', lens[i], 'swell', 2650, 135), gain * (0.9 + (i % 2) * 0.18), at, 0.55, 1.2, 0.94 + i * 0.05, undefined, undefined, [
        'bandpass',
        2400,
        3350,
        1.1,
      ]);
      at += lens[i] + 0.026;
    }
    r.l(pc('sheet', 0.62), gain * 0.95, at + 0.025, 0.45, 1, 0.92);
  }

  public playNewStatement(): void {
    this.playCue('new-statement', { tier: 2, space: 'room', duck: true, duckHold: 0.55 }, (r) => {
      r.noise({ at: 0, duration: 0.34, freq: 285, endFreq: 240, q: 3.4, gain: 0.52, attack: 0.045 });
      r.noise({ at: 0.015, duration: 0.3, freq: 415, endFreq: 350, q: 3.8, gain: 0.28, attack: 0.05 });
      r.l(ft(0.11), 0.32, 0.01, 0.3, 0.9);
      this.schedulePenStrokes(r, 0.7, 1.25, 4);
    });
  }

  public playSlotAdvance(): void {
    this.cue('slot-advance', 2, (r) => {
      r.l(mc(0.82, 3450), 2, 0, 0.35, 0.9);
      r.l(wc(0.72, 1800), 1.55, 0.002, 0.35, 0.9);
      r.l(wb(295, 0.058, 0.68), 1.65, 0.002, 0.35, 0.9);
      r.l(mc(0.76, 2350), 1.75, 0.026, 0.35, 0.9);
      r.l(mb(1140, 0.048, 0.52), 0.88, 0.026, 0.35, 0.9);
    });
  }

  public playScoreEscalationTick(_step = 0): void {
    void _step;
    this.cue('score-tick', 2, (r) => {
      r.l(mc(0.82, 3000), 2.8, 0, 0.28, 0.9);
      r.l(mc(0.68, 1850), 2.2, 0.013, 0.28, 0.9);
      r.l(wc(0.6, 1350), 1.6, 0.014, 0.28, 0.9);
    });
  }

  public playFindingSaved(): void {
    this.cue('finding-saved', 2, (r) => {
      r.l(pc('sheet', 0.74), 0.72, 0, 0.35, 0.9);
      r.l(pb('sheet', 0.12), 0.85, 0.004, 0.35, 0.9);
      r.landing([0.15, 0.161], [0.92, 0.84], (at, f, i) => r.l(mc(f, i === 0 ? 3750 : 2100), i === 0 ? 1.05 : 0.86, at, 0.3, 0.8));
      r.l(mb(1180, 0.068, 0.72), 0.54, 0.151, 0.3, 0.8);
      r.l(pc('card', 0.76), 0.68, 0.162, 0.3, 0.8, 0.9);
    });
  }

  public playFilingPaper(): void {
    this.cue('filing-paper', 2, (r) => {
      r.landing([0, 0.011], [0.82, 0.74], (at, f, i) => r.l(pc('sheet', f), i === 0 ? 1.75 : 1.38, at, 0.45, 1, i === 0 ? 0.98 : 0.86));
      r.l(pb('sheet', 0.088), 1.82, 0.002, 0.45, 1, 1, undefined, undefined, ['lowpass', 3600, 1750, 0.7]);
      r.l(pt('sheet', 0.058), 0.56, 0.012, 0.45, 1);
    });
  }

  // --- Tier 3 Touch ---

  public playControlTap(): void {
    this.cue('control-tap', 3, (r) => {
      r.l(pc('card', 0.64), 3.4, 0, 0.45, 1);
      r.l(wc(0.56, 1700), 2.8, 0.002, 0.45, 1);
      r.l(wb(340, 0.042, 0.55), 1.8, 0.001, 0.45, 1);
    });
  }

  public playVolumeCheck(): void {
    this.cue('volume-check', 3, (r) => {
      r.l(wc(0.7, 1850), 3.6, 0, 0.3, 0.8);
      r.l(wb(320, 0.055, 0.62), 3.4, 0, 0.3, 0.8);
    });
  }

  public playPageTurn(): void {
    this.cue('page-turn', 3, (r) => {
      r.l(pc('sheet', 0.72), 1.5, 0, 0.5, 1.1);
      r.l(pb('sheet', 0.095), 1.35, 0.002, 0.5, 1.1);
    });
  }

  public playIntakeClick(): void {
    this.cue('intake-click', 3, (r) => {
      r.l(mc(0.58, 2650), 3.2, 0, 0.85, 1.6);
      r.l(pc('thin', 0.45), 2.1, 0.005, 0.85, 1.6);
    });
  }

  public playSecretFound(): void {
    this.cue('secret-found', 3, (r) => {
      r.l(pc('card', 0.68), 1.25, 0, 0.35, 0.9);
      r.l(mc(0.65, 2950), 1.4, 0.032, 0.3, 0.9);
      r.l(mb(1260, 0.2, 0.52), 0.85, 0.032, 0.3, 0.9);
    });
  }

  public playGapOpen(): void {
    this.cue('gap-open', 3, (r) => {
      r.noise({ at: 0, duration: 0.12, freq: 285, endFreq: 315, q: 2.8, gain: 6.2, attack: 0.012 });
      r.noise({ at: 0.004, duration: 0.115, freq: 420, endFreq: 395, q: 3.1, gain: 4, attack: 0.014 });
      r.l(pc('card', 0.42), 1.4, 0, 0.4, 1, 0.8);
    });
  }

  public playTablePaperLand(): void {
    this.cue('table-paper-land', 3, (r) => {
      r.l(pb('sheet', 0.068), 1.35, 0, 0.45, 1);
      r.landing([0.024, 0.036], [0.72, 0.6], (at, f, i) => {
        r.l(pc('card', f), i === 0 ? 1.4 : 1.05, at, 0.4, 1, i === 0 ? 0.94 : 0.84);
        if (i === 0) r.l(wc(0.55, 1450), 1.05, at, 0.4, 1);
      });
    });
  }

  public playEmailArrive(): void {
    this.cue('email-arrive', 3, (r) => {
      const p = r.pan(0.45, 0.18, 0.09, 0);
      r.l(pb('thin', 0.095), 1.25, 0, 0.45, 1, 1, undefined, p);
      r.landing([0.04, 0.054], [0.68, 0.54], (at, f, i) => r.l(pc('sheet', f), i === 0 ? 1.3 : 0.9, at, 0.45, 1, 1, 0.18));
    });
  }

  public playCompareSlide(opening: boolean): void {
    this.cue(opening ? 'compare-open' : 'compare-close', 3, (r) => {
      const p = r.pan(opening ? -0.15 : 0.35, opening ? 0.35 : -0.15, 0.12, 0);
      r.l(pc('sheet', opening ? 0.68 : 0.58), 2.1, 0, 0.45, 1, opening ? 1.04 : 0.9, undefined, p);
      r.l(pb('sheet', 0.12), 2.1, 0.002, 0.45, 1, 1, undefined, p, ['bandpass', opening ? 2100 : 2900, opening ? 3300 : 1700, 0.8]);
    });
  }

  public playVisitorSelect(): void {
    this.cue('visitor-select', 3, (r) => {
      r.l(pc('card', 0.72), 3.4, 0, 0.45, 1);
      r.l(cardFlexSpec(), 1.9, 0.004, 0.45, 1, 1.25);
    });
  }

  public playPencil(weight: number): void {
    const n = Math.max(1, Math.min(3, Math.round(weight)));
    this.cue(`pencil-${n}`, 3, (r) => {
      const g = n === 1 ? 1.95 : n === 2 ? 1.38 : 1.32;
      const offs = n === 1 ? [0] : n === 2 ? [0, 0.072] : [0, 0.068, 0.145];
      const durs = n === 1 ? [0.055] : n === 2 ? [0.055, 0.068] : [0.052, 0.058, 0.095];
      for (let i = 0; i < offs.length; i++) {
        r.l(pb('thin', durs[i], i === offs.length - 1 ? 'fast-start' : 'swell', 2950, 138), g, offs[i], 0.5, 1.1, 0.96 + i * 0.06, undefined, undefined, [
          'bandpass',
          2450,
          3750,
          1.15,
        ]);
        if (i === 0) r.l(wc(0.45, 2250), 0.9, 0, 0.45, 1);
      }
    });
  }

  public playNoteTaking(): void {
    this.cue('note-taking', 3, (r) => this.schedulePenStrokes(r, 0, 1.35, 4));
  }

  public playCardSlide(opening: boolean): void {
    this.cue(opening ? 'card-slide-open' : 'card-slide-close', 3, (r) => {
      r.l(pc('card', opening ? 0.65 : 0.55), 1.25, 0, 0.45, 1, opening ? 1.04 : 0.88);
      r.l(pb('card', 0.105), 1.35, 0.002, 0.45, 1, 1, undefined, undefined, ['bandpass', opening ? 1650 : 2800, opening ? 2950 : 1350, 0.85]);
      r.l(pt('card', 0.055), 0.42, 0.045, 0.45, 1);
    });
  }

  public playSection(section: 'desk' | 'board' | 'interviews' | 'findings'): void {
    this.cue(`section-${section}`, 3, (r) => {
      if (section === 'desk') {
        r.l(wc(0.72, 1800), 3.4, 0, 0.4, 1);
        r.l(wb(255, 0.068, 0.68), 3.4, 0, 0.4, 1);
      } else if (section === 'board') {
        r.l(rc(0.72), 2.9, 0, 0.4, 1, 1.08);
        r.l(fb(0.052, 0.65), 2.55, 0, 0.4, 1);
      } else if (section === 'interviews') {
        r.landing([0, 0.062], [0.76, 0.66], (at, f, i) => {
          r.l(mc(f, i === 0 ? 2950 : 2100), i === 0 ? 1.5 : 1.25, at, 0.4, 1);
          r.l(wc(0.52, 1450), 0.9, at + 0.002, 0.4, 1);
        });
      } else {
        r.l(pc('card', 0.75), 1.45, 0, 0.45, 1);
        r.l(pb('card', 0.13), 1.45, 0.002, 0.45, 1, 1, undefined, undefined, ['bandpass', 1750, 3150, 0.78]);
        r.l(pc('sheet', 0.52), 0.9, 0.115, 0.45, 1);
      }
    });
  }

  public playCardPickup(): void {
    this.cue('card-pickup', 3, (r) => {
      r.l(pc('thin', 0.42), 1.45, 0, 0.55, 1.2, 1.12);
      r.l(pb('thin', 0.038), 1.2, 0.002, 0.55, 1.2);
    });
  }

  public playCardDrop(): void {
    this.cue('card-drop', 3, (r) => {
      r.landing([0, 0.008], [0.76, 0.72], (at, f, i) => r.l(i === 0 ? pc('card', f) : rc(f), i === 0 ? 2.4 : 2.1, at, 0.45, 1, 0.96));
      r.l(fb(0.046, 0.62), 2.2, 0.002, 0.4, 1);
    });
  }

  public playCardsTidy(): void {
    this.cue('cards-tidy', 3, (r) => {
      for (const [at, pan, rt] of [
        [0, -0.22, 1.04],
        [0.045, 0.02, 0.96],
        [0.092, 0.24, 0.9],
      ] as const) {
        r.l(pc('card', 0.68), 1.25, at, 0.45, 1, rt, pan);
        r.l(pb('sheet', 0.045), 0.95, at + 0.003, 0.45, 1, rt, pan);
      }
    });
  }

  public playCardSelect(sel: boolean): void {
    this.cue(sel ? 'card-select-on' : 'card-select-off', 3, (r) => {
      r.l(pc(sel ? 'sheet' : 'card', sel ? 0.72 : 0.56), sel ? 4.2 : 3.5, 0, 0.45, 1, sel ? 1.08 : 0.86);
      r.l(rc(sel ? 0.58 : 0.48), sel ? 3.5 : 2.9, 0.004, 0.45, 1, sel ? 1.15 : 0.88);
    });
  }

  public playConnect(): void {
    this.cue('connect', 3, (r) => {
      r.l(pb('thin', 0.185, 'fast-end', 2650, 142), 0.96, 0, 0.4, 1, 1, undefined, undefined, ['bandpass', 1850, 3500, 1.2]);
      r.l(mc(0.78, 2700), 1.35, 0.19, 0.35, 0.9);
      r.l(wc(0.65, 1450), 0.95, 0.193, 0.35, 0.9);
    });
  }

  public playDisconnect(): void {
    this.cue('disconnect', 3, (r) => {
      r.l(pc('thin', 0.56), 2.4, 0, 0.45, 1, 0.95);
      r.l(pb('thin', 0.068, 'fast-start', 2400), 2.1, 0.003, 0.45, 1, 1, undefined, undefined, ['bandpass', 2700, 1350, 1.1]);
    });
  }

  public playLogoFoil(): void {
    this.cue('logo-foil', 3, (r) => {
      const cb = r.bus('claim');
      r.l(pc('thin', 0.58), 2.2, 0, 0.45, 1);
      r.l(M.foil.contact({ force: 0.62, freqHz: 5600 }), 1.85, 0.003, 0.4, 1, 1, 0.25, cb);
      r.l(M.foil.body({ baseHz: 3250, decay: 0.34, force: 0.52 }), 0.96, 0.004, 0.35, 1, 1, -0.35, cb);
    });
  }

  public playStartupRise(): void {
    this.cue('startup-rise', 3, (r) => {
      const cb = r.bus('claim');
      r.l(pb('thin', 0.26, 'swell'), 1.25, 0, 0.35, 0.9, 1, undefined, undefined, ['bandpass', 1650, 3400, 0.8]);
      r.l(M.foil.tail({ duration: 0.28, freqHz: 5400 }), 0.45, 0.03, 0.35, 0.9, 1, -0.25, cb);
    });
  }

  public playStartupFlight(): void {
    this.cue('startup-flight', 3, (r) => {
      const p = r.pan(-0.15, -0.6, 0.34, 0);
      r.l(pb('thin', 0.32, 'swell'), 1.25, 0, 0.35, 0.9, 1, undefined, p, ['bandpass', 1850, 3700, 0.85]);
    });
  }

  public playTeaClink(): void {
    this.cue('tea-clink', 3, (r) => {
      r.l(mc(0.56, 2950), 0.82, 0, 0.35, 0.9);
      r.l(mb(1120, 0.14, 0.45), 0.56, 0, 0.3, 0.9);
      r.l(pb('thin', 0.18, 'swell', 1550, 88), 0.68, 0.24, 0.4, 1, 1, undefined, undefined, ['bandpass', 1150, 2150, 1.4]);
      r.l(wc(0.62, 1450), 0.72, 0.62, 0.35, 0.9);
      r.l(wb(240, 0.062, 0.58), 0.68, 0.62, 0.35, 0.9);
    });
  }

  public playPurr(): void {
    this.cue('purr', 3, (r) => r.l(purrSpec(), 0.28, 0, 0.35, 0.8));
  }

  public playRadiator(): void {
    this.cue('radiator', 3, (r) => {
      for (const [at, sc] of [
        [0, 1],
        [0.165, 0.88],
        [0.68, 0.94],
      ] as const) {
        r.l(mc(0.78, 2450), 0.68 * sc, at, 0.3, 0.9);
        r.l(mb(465, 0.34, 0.72), 0.62 * sc, at, 0.25, 0.9);
        r.l(wb(210, 0.11, 0.65), 0.38 * sc, at, 0.3, 0.9);
      }
    });
  }

  public playSouvenirPickup(): void {
    this.cue('souvenir-pickup', 3, (r) => {
      r.l(wc(0.4, 1750), 2.6, 0, 0.55, 1.1);
      r.l(fc(0.35), 2, 0.004, 0.5, 1.1);
    });
  }

  public playSouvenir(sound: SouvenirSound): void {
    this.cue(`souvenir-${sound}`, 3, (r) => {
      if (sound === 'bell') {
        r.l(mc(0.65, 3800), 0.75, 0, 0.3, 0.9);
        r.l(mb(1480, 0.52, 0.55), 0.62, 0, 0.25, 0.9);
      } else if (sound === 'coin') {
        r.landing([0, 0.048], [0.75, 0.52], (at, f, i) => {
          r.l(mc(f, 4800), i === 0 ? 1.3 : 0.85, at, 0.4, 1);
          r.l(mb(2150, 0.24, f), i === 0 ? 0.85 : 0.52, at, 0.35, 1);
        });
      } else if (sound === 'drip') {
        r.l(M.glass.contact({ force: 0.58, freqHz: 2650 }), 2.1, 0, 0.45, 1);
        r.l(M.cork.body({ baseHz: 540, decay: 0.075, force: 0.58 }), 2.4, 0.002, 0.45, 1);
      } else if (sound === 'metal') {
        r.l(mc(0.72, 3250), 1.7, 0, 0.4, 1);
        r.l(mb(840, 0.22, 0.62), 1.35, 0, 0.35, 1);
      } else if (sound === 'soft') {
        r.l(fc(0.62), 1.9, 0, 0.45, 1);
        r.l(fb(0.065, 0.62), 1.9, 0, 0.4, 1);
      } else if (sound === 'spark') {
        r.l(mc(0.85, 5200), 1.35, 0, 0.5, 1.1);
        r.l(pb('thin', 0.072, 'fast-start', 4600, 150), 1.25, 0.003, 0.5, 1.1);
      } else if (sound === 'squeak') {
        r.landing([0, 0.026], [0.68, 0.55], (at, f, i) => {
          r.l(wc(f, 2300), 1.1, at, 0.45, 1);
          r.l(M.cork.body({ baseHz: i === 0 ? 740 : 880, decay: 0.052, force: f }), 1.2, at, 0.45, 1);
        });
      } else if (sound === 'tick') {
        r.l(mc(0.68, 3900), 3.4, 0, 0.45, 1);
        r.l(wc(0.5, 1850), 2.3, 0.01, 0.45, 1);
      } else if (sound === 'whoosh') {
        r.l(pb('thin', 0.145, 'swell', 2150, 110), 1.4, 0, 0.45, 1, 1, undefined, undefined, ['bandpass', 1450, 2950, 0.85]);
      } else {
        r.l(wc(0.72, 1750), 2.4, 0, 0.45, 1);
        r.l(wb(315, 0.075, 0.68), 2.3, 0, 0.4, 1);
      }
    });
  }

  public playKnock(force: number): void {
    const f = Math.max(0.15, Math.min(1, force));
    this.cue('knock', 3, (r) => {
      const lvl = 1.05 + f * 2.1;
      r.l(wc(f, 1450 + f * 950), lvl * 1.15, 0, 0.55, 1.1);
      r.l(wb(280, 0.062, f), lvl * 1.1, 0, 0.5, 1.1);
      if (f > 0.45) r.l(mc(f, 2900), (f - 0.35) * 1.85, 0.001, 0.5, 1.1);
    });
  }

  // --- Tier 4 Whisper ---

  public playHoverPaper(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverAt < 120) return;
      this.lastHoverAt = nowMs;
    }
    this.cue('hover-paper', 4, (r) => r.l(whisperSpec('hover', 0.044, 115, 2550, 1.1), 1.9, 0, 0.9, 1.8));
  }

  public playScribble(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastScribbleAt < 110) return;
      this.lastScribbleAt = nowMs;
    }
    this.cue('scribble', 4, (r) => r.l(whisperSpec('scribble', 0.042, 138, 3250, 1.35), 2.1, 0, 0.95, 1.8));
  }

  public playStripTakeoff(): void {
    this.cue('strip-takeoff', 4, (r) => {
      r.l(whisperSpec('takeoff', 0.046, 105, 2900, 1), 2.1, 0, 0.75, 1.5);
      r.l(pc('thin', 0.35), 1.5, 0, 0.75, 1.5);
    });
  }

  public playIntakeSlideAway(): void {
    this.cue('intake-slide-away', 4, (r) => {
      const p = r.pan(0, 0.45, 0.14, 0);
      r.l(whisperSpec('intake-slide', 0.135, 95, 2250, 0.95), 1.5, 0, 0.85, 1.7, 1, undefined, p);
    });
  }
}

export const soundEngine = new ProceduralSoundEngine();

// In development, a live update would swap in a new engine that is switched off, so reload instead.
import.meta.hot?.accept(() => window.location.reload());
