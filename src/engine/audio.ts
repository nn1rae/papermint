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
  proofBodySpec,
  wetInkSmackSpec,
} from './audio/coreCues';
import { AudioGraph, type SpaceMode } from './audio/graph';
import {
  fadeEnd,
  filterBiquad,
  materials,
  normalizePeak,
  RecipeContext,
} from './audio/materials';
import { VariantPicker, type Tier } from './audio/variation';
import { VoiceHandle, type VoiceStats } from './audio/voices';

/** What a file feels like in the hand. */
export type Paper = 'sheet' | 'card' | 'thin' | 'stack';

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

/** Room time-of-day light setting (affects room air warmth). */
export type RoomLight = 'morning' | 'noon' | 'evening';

/** Precomputed 5-variant whisper grain cloud for high-repeat hover/typing/intake cues. */
function whisperGrainSpec(key: string, durS: number, density: number, freqHz: number, q: number): LayerBufferSpec {
  return {
    key: `whisper:${key}`,
    variants: 5,
    build: (sr, _v, rng) => {
      const len = Math.max(32, Math.round(durS * sr));
      const out = new Float32Array(len);
      let t = 0.001;
      while (t < durS - 0.002) {
        const u = t / durS;
        const speed = 0.35 + 0.65 * Math.sin(u * Math.PI);
        t += Math.max(0.0012, -Math.log(Math.max(1e-4, 1 - rng())) / (density * speed));
        if (t >= durS - 0.002) break;
        const gLen = Math.max(4, Math.round(((1.1 + rng() * 1.4) / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.14 + 0.86 * Math.pow(rng(), 2.1)) * speed;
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
        const grain = (rng() * 2 - 1) * (0.35 + 0.65 * pulse * pulse);
        out[i] = (Math.sin(ph) * 0.32 + grain * 0.68) * breath * env;
      }
      filterBiquad(out, sr, 'lowpass', 320, 0.9);
      filterBiquad(out, sr, 'highpass', 55, Math.SQRT1_2);
      fadeEnd(out, sr, 24);
      return normalizePeak(out, 0.85);
    },
  };
}

export interface CueOptions {
  tier: Tier;
  space?: SpaceMode;
  duck?: boolean;
  duckAt?: number;
  duckHold?: number;
}

const graphsByBus = new WeakMap<AudioNode, AudioGraph>();

/**
 * Procedural Web Audio engine for PaperMint.
 * Routes all cues through the Section 5 architecture: 4 tier buses, parallel stereo room send,
 * Tier 1 ducking, safety limiter, reused noise & precomputed buffers, 16-voice / 3-per-cue limit,
 * non-repeating variants, clean starts/stops/release, and quadratic hearing volume curve.
 * The rain is the only recording.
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

  /** Schedules cues triggered inside fn onto any audio context and bus at a given time. */
  public at(ctx: BaseAudioContext, out: AudioNode, time: number, fn: () => void): void {
    const prev = this.target;
    const graph = this.resolveGraph(ctx, out);
    this.target = { ctx, graph, time };
    try {
      fn();
    } finally {
      this.target = prev;
    }
  }

  /** Builds the engine's full Section 5 bus graph on any audio context and returns its master node. */
  public createBus(ctx: BaseAudioContext, dest: AudioNode = ctx.destination): GainNode {
    const graph = new AudioGraph(ctx, dest, this.volume);
    graphsByBus.set(graph.master, graph);
    return graph.master;
  }

  /** Returns live voice & node telemetry for a bus created by createBus (or the live engine). */
  public getGraphStats(bus?: AudioNode, atTime?: number): VoiceStats | null {
    const g = bus ? graphsByBus.get(bus) : this.graph;
    return g ? g.getStats(atTime) : null;
  }

  /** Resets high-water counters on a bus created by createBus (or the live engine). */
  public resetGraphStats(bus?: AudioNode): void {
    const g = bus ? graphsByBus.get(bus) : this.graph;
    g?.resetStats();
  }

  /** Starts the live office room atmosphere on a given context and bus node. */
  public startRoomOn(ctx: AudioContext, out: AudioNode): () => void {
    return this.startRoom(ctx, this.resolveGraph(ctx, out));
  }

  /** Schedules steady room air and clock ticks without timers, for offline measurement and previews. */
  public playRoomSample(duration = 2.5, urgency = this.urgency, light: RoomLight = this.light): void {
    this.withGraph((graph, now) => {
      const ctx = graph.ctx;
      const { noise } = this.startRoomAir(ctx, graph.roomInput, now, light);
      noise.stop(now + duration);
      let tick = 1;
      for (let t = 0.25; t < duration - 0.05; t += 1) {
        this.scheduleClockTick(graph, now + t, tick % 2 === 1, urgency);
        tick++;
      }
    });
  }

  /** Shifts office room air warmth gently across morning, noon, and evening. */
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
    if (enabled) {
      this.bindGestureUnlock();
    }
    this.updateRoom();
  }

  /** The quiet office behind the game. */
  public setAmbience(on: boolean): void {
    this.ambience = on;
    this.updateRoom();
  }

  /** From 0 to 1. The clock grows clearer as the deadline comes closer. */
  public setUrgency(urgency: number): void {
    this.urgency = urgency;
  }

  /** The room is only heard while sound is on, the browser allows it and the tab is in front. */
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

  private scheduleClockTick(
    graph: AudioGraph,
    at: number,
    odd: boolean,
    urgency = this.urgency
  ): void {
    const voice = new VoiceHandle(graph.ctx, graph.roomInput, graph.pool, at);
    const managed = graph.pool.admit('room-clock', 4, at, at + 0.06, (t, f) => voice.fadeOut(t, f));
    if (!managed) {
      voice.release();
      return;
    }
    voice.bind(managed);
    const r = new RecipeContext(voice, this.bank);
    const u = Math.max(0, Math.min(1, urgency));
    const level = 0.032 + u * 0.14;
    r.layer(materials.metal.contact({ force: 0.35 + u * 0.4, freqHz: odd ? 2900 : 2300 }), {
      at: 0,
      gain: level,
      rate: odd ? 1.04 : 0.94,
      semitones: 0.15,
      gainDb: 0.5,
    });
    r.layer(materials.wood.contact({ force: 0.3 + u * 0.3, freqHz: odd ? 1450 : 1200 }), {
      at: 0.001,
      gain: level * 0.72,
      semitones: 0.15,
      gainDb: 0.5,
    });
    voice.done();
  }

  private scheduleDistantRadiatorTick(graph: AudioGraph, at: number): void {
    const voice = new VoiceHandle(graph.ctx, graph.roomInput, graph.pool, at);
    const managed = graph.pool.admit('room-radiator', 4, at, at + 0.25, (t, f) => voice.fadeOut(t, f));
    if (!managed) {
      voice.release();
      return;
    }
    voice.bind(managed);
    const r = new RecipeContext(voice, this.bank);
    r.layer(materials.metal.body({ baseHz: 465, decay: 0.2, force: 0.4 }), {
      at: 0,
      gain: 0.03,
      semitones: 0.6,
      gainDb: 1.5,
    });
    voice.done();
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
      // Occasional distant cast-iron radiator tick in the quiet room.
      if (second % 95 === 40 && Math.random() < 0.55) {
        this.scheduleDistantRadiatorTick(graph, now + 0.3);
      }
      // Every five minutes or so, a shower may pass the window.
      if (second % 300 === 120 && Math.random() < 0.6) {
        void this.playShower(ctx, room);
      }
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

  /** One shower passes: it fades in, stays a while and fades out. The recording loads when first needed. */
  private async playShower(ctx: AudioContext, out: AudioNode): Promise<void> {
    this.rainLoop ??= fetch(rainUrl)
      .then((response) => response.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data));
    const rain = ctx.createBufferSource();
    try {
      rain.buffer = await this.rainLoop;
    } catch {
      // The game works without rain. The next shower tries again.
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

  /** Takes a volume from 0 to 1 and applies a quadratic curve that fits hearing. */
  public setVolume(volume: number): void {
    this.volume = volume;
    if (this.graph) this.graph.setVolume(volume);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Ensures AudioContext wakes cleanly on the first user gesture when
   * sound is already on at page load.
   */
  public bindGestureUnlock(): void {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    const unlock = () => {
      if (!this.enabled) return;
      const setup = this.getOrCreateGraph();
      // iOS also has an 'interrupted' state, after a call or a locked screen.
      if (setup && setup.ctx.state !== 'running') {
        setup.ctx.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    // iOS does not count the start of a touch as a gesture, only its end.
    window.addEventListener('touchend', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    document.addEventListener('visibilitychange', () => this.updateRoom());
  }

  /** Tries to start the audio. False when sound is off, or when the browser wants a click first. */
  public async wake(): Promise<boolean> {
    const setup = this.getOrCreateGraph();
    if (!setup) return false;
    // Without a click, resume() can stay pending for ever.
    await Promise.race([
      setup.ctx.resume().catch(() => {}),
      new Promise((resolve) => window.setTimeout(resolve, 120)),
    ]);
    return setup.ctx.state === 'running';
  }

  private resolveGraph(ctx: BaseAudioContext, out: AudioNode): AudioGraph {
    let graph = graphsByBus.get(out);
    if (!graph) {
      graph = new AudioGraph(ctx, out, this.volume);
      graphsByBus.set(out, graph);
      graphsByBus.set(graph.master, graph);
    }
    return graph;
  }

  private getOrCreateGraph(): { ctx: AudioContext; graph: AudioGraph } | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      // Without this, an iPhone in silent mode mutes all Web Audio. Only Safari has audioSession.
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

  /**
   * Schedules audio safely even when AudioContext is waking up from 'suspended',
   * preventing silent dropped notes in Safari and Chrome.
   */
  private withGraph(fn: (graph: AudioGraph, now: number) => void): void {
    if (this.target) {
      fn(this.target.graph, this.target.time);
      return;
    }
    // Before the first gesture, resume() stays pending and hover sounds would all play at once later.
    if (this.ctx?.state !== 'running' && navigator.userActivation?.hasBeenActive === false) return;
    const setup = this.getOrCreateGraph();
    if (!setup) return;
    const { ctx, graph } = setup;
    if (ctx.state === 'running') {
      fn(graph, ctx.currentTime + 0.004);
    } else {
      void ctx
        .resume()
        .then(() => {
          if (this.enabled && ctx.state === 'running') {
            fn(graph, ctx.currentTime + 0.012);
          }
        })
        .catch(() => {
          // Ignore autoplay restriction errors before a user gesture
        });
    }
  }

  /**
   * Plays one cue as a single managed voice through its tier bus, optional room send,
   * voice pool (16 total / 3 per cue), and Tier 1 ducking.
   */
  public playCue(
    cueId: string,
    opts: CueOptions,
    recipe: (r: RecipeContext) => void
  ): void {
    this.withGraph((graph, now) => {
      const space = opts.space ?? 'room';
      const dest = graph.inputFor(opts.tier, space);
      const voice = new VoiceHandle(graph.ctx, dest, graph.pool, now);
      const managed = graph.pool.admit(cueId, opts.tier, now, now + 0.5, (t, f) =>
        voice.fadeOut(t, f)
      );
      if (!managed) {
        voice.release();
        return;
      }
      voice.bind(managed);
      if (opts.duck ?? opts.tier === 1) {
        graph.duck(now + (opts.duckAt ?? 0), opts.duckHold ?? 0.12);
      }
      const r = new RecipeContext(voice, this.bank, (sp) => graph.inputFor(opts.tier, sp));
      recipe(r);
      voice.done();
    });
  }

  // --- Cues across all four tiers ---

  /**
   * Plain button press (Tier 3 Touch, Paper / Desk).
   * Object, weight, surface: Dry card-and-wood desk button tap (replaces old glass sine tap).
   */
  public playControlTap(): void {
    this.playCue('control-tap', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'card', force: 0.64 }), {
        at: 0,
        gain: 3.4,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(materials.wood.contact({ force: 0.56, freqHz: 1700 }), {
        at: 0.002,
        gain: 2.8,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(materials.wood.body({ baseHz: 340, decay: 0.042, force: 0.55 }), {
        at: 0.001,
        gain: 1.8,
        semitones: 0.45,
        gainDb: 1.0,
      });
    });
  }

  /**
   * Volume slider check tap (Tier 3 Touch, Desk).
   * Object, weight, surface: Clean dry wood-and-paper desk tick to judge level.
   */
  public playVolumeCheck(): void {
    this.playCue('volume-check', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.wood.contact({ force: 0.7, freqHz: 1850 }), {
        at: 0,
        gain: 3.6,
        semitones: 0.3,
        gainDb: 0.8,
      });
      r.layer(materials.wood.body({ baseHz: 320, decay: 0.055, force: 0.62 }), {
        at: 0,
        gain: 3.4,
        semitones: 0.3,
        gainDb: 0.8,
      });
    });
  }

  /**
   * Turning a page tab in the report booklet (Tier 3 Touch, Paper).
   * Object, weight, surface: Crisp cotton report page edge flicked to the next tab (no hover debounce).
   */
  public playPageTurn(): void {
    this.playCue('page-turn', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'sheet', force: 0.72 }), {
        at: 0,
        gain: 1.5,
        semitones: 0.5,
        gainDb: 1.1,
      });
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.095, contour: 'fast-start' }), {
        at: 0.002,
        gain: 1.35,
        semitones: 0.5,
        gainDb: 1.1,
      });
    });
  }

  /**
   * Intake tray right-answer counter click (Tier 3 gentle, Office).
   * Object, weight, surface: Small dry mechanical counter tick, flat pitch, soft and varied.
   */
  public playIntakeClick(): void {
    this.playCue('intake-click', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.metal.contact({ force: 0.58, freqHz: 2650 }), {
        at: 0,
        gain: 3.2,
        semitones: 0.85,
        gainDb: 1.6,
      });
      r.layer(materials.paper.contact({ stock: 'thin', force: 0.45 }), {
        at: 0.005,
        gain: 2.1,
        semitones: 0.85,
        gainDb: 1.6,
      });
    });
  }

  /**
   * Hidden office secret or souvenir-friend acknowledgement (Tier 3 Touch, Objects).
   * Object, weight, surface: Small dry brass desk clip and card snap (replaces 4-note arpeggio).
   */
  public playSecretFound(): void {
    this.playCue('secret-found', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'card', force: 0.68 }), {
        at: 0,
        gain: 1.25,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.metal.contact({ force: 0.65, freqHz: 2950 }), {
        at: 0.032,
        gain: 1.4,
        semitones: 0.3,
        gainDb: 0.9,
      });
      r.layer(materials.metal.body({ baseHz: 1260, decay: 0.2, force: 0.52 }), {
        at: 0.032,
        gain: 0.85,
        semitones: 0.3,
        gainDb: 0.9,
      });
    });
  }

  /**
   * Opening an empty gap in a finding (Tier 3 Touch, Gap — wired in Step 6).
   * Object, weight, surface: Small hollow cardboard/drawer cavity breath: soft noise through
   * two resonances between 250 and 450 Hz, ~120 ms.
   */
  public playGapOpen(): void {
    this.playCue('gap-open', { tier: 3, space: 'room' }, (r) => {
      r.noise({
        at: 0,
        duration: 0.12,
        freq: 285,
        endFreq: 315,
        q: 2.8,
        gain: 6.2,
        attack: 0.012,
      });
      r.noise({
        at: 0.004,
        duration: 0.115,
        freq: 420,
        endFreq: 395,
        q: 3.1,
        gain: 4.0,
        attack: 0.014,
      });
      r.layer(materials.paper.contact({ stock: 'card', force: 0.42 }), {
        at: 0,
        gain: 1.4,
        rate: 0.8,
        semitones: 0.4,
        gainDb: 1.0,
      });
    });
  }

  /**
   * Clipped evidence strip landing on the wooden interview table (Tier 3 Touch, Paper — wired in Step 6).
   * Object, weight, surface: Cotton paper strip sliding across an oak table and stopping cleanly.
   */
  public playTablePaperLand(): void {
    this.playCue('table-paper-land', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.068, contour: 'fast-start' }), {
        at: 0,
        gain: 1.35,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.landing([0.024, 0.036], [0.72, 0.6], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: 'card', force }), {
          at,
          gain: idx === 0 ? 1.4 : 1.05,
          rate: idx === 0 ? 0.94 : 0.84,
          semitones: 0.4,
          gainDb: 1.0,
        });
        if (idx === 0) {
          r.layer(materials.wood.contact({ force: 0.55, freqHz: 1450 }), {
            at,
            gain: 1.05,
            semitones: 0.4,
            gainDb: 1.0,
          });
        }
      });
    });
  }

  /**
   * Printed email notice landing on corner of desk (Tier 3 Touch, Paper — wired in Step 6).
   * Object, weight, surface: Thin folded notice slip sliding onto the bottom-right corner of the desk.
   */
  public playEmailArrive(): void {
    this.playCue('email-arrive', { tier: 3, space: 'room' }, (r) => {
      const slidePan = r.pan(0.45, 0.18, 0.09, 0);
      r.layer(materials.paper.body({ stock: 'thin', duration: 0.095, contour: 'fast-start' }), {
        at: 0,
        gain: 1.25,
        semitones: 0.45,
        gainDb: 1.0,
        dest: slidePan,
      });
      r.landing([0.04, 0.054], [0.68, 0.54], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: 'sheet', force }), {
          at,
          gain: idx === 0 ? 1.3 : 0.9,
          pan: 0.18,
          semitones: 0.45,
          gainDb: 1.0,
        });
      });
    });
  }

  /**
   * Side-by-side compare sheet slid out or tucked back (Tier 3 Touch, Paper — wired in Step 6).
   * Object, weight, surface: Second cotton document sheet slid alongside the open file.
   */
  public playCompareSlide(opening: boolean): void {
    this.playCue(opening ? 'compare-open' : 'compare-close', { tier: 3, space: 'room' }, (r) => {
      const p = r.pan(opening ? -0.15 : 0.35, opening ? 0.35 : -0.15, 0.12, 0);
      r.layer(materials.paper.contact({ stock: 'sheet', force: opening ? 0.68 : 0.58 }), {
        at: 0,
        gain: 2.1,
        rate: opening ? 1.04 : 0.9,
        semitones: 0.45,
        gainDb: 1.0,
        dest: p,
      });
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.12, contour: 'fast-start' }), {
        at: 0.002,
        gain: 2.1,
        semitones: 0.45,
        gainDb: 1.0,
        filter: { type: 'bandpass', freq: opening ? 2100 : 2900, endFreq: opening ? 3300 : 1700, q: 0.8 },
        dest: p,
      });
    });
  }

  /**
   * Selecting another visitor pass in Interviews (Tier 3 Touch, Paper — wired in Step 6).
   * Object, weight, surface: Stiff laminated visitor card pass lifted cleanly off the desk.
   */
  public playVisitorSelect(): void {
    this.playCue('visitor-select', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'card', force: 0.72 }), {
        at: 0,
        gain: 3.4,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(cardFlexSpec(), {
        at: 0.004,
        gain: 1.9,
        rate: 1.25,
        semitones: 0.45,
        gainDb: 1.0,
      });
    });
  }

  // --- Eight approved core cues (Step 4) ---

  /** Committee voids a supplier claim: stamp, gold ring, L->R wet ink wipe, held silence. */
  public playClaimVoided(): void {
    playCoreClaimVoided(this);
  }

  /** Heavy wooden-handled verdict stamp landing on the closed case folder. */
  public playVerdictStamp(): void {
    playCoreVerdictStamp(this);
  }

  /**
   * Final grade stamp on the debrief cover (Tier 1 Signature, Proof).
   * Object, weight, surface: A 260 g turned-wood grade stamp with inked rubber die pressed
   * onto the debrief sheet — same family as playVerdictStamp, ~2 dB lighter and shorter so
   * the verdict drop remains the heaviest single hit in the game.
   */
  public playScoreStamp(): void {
    this.playCue('score-stamp', { tier: 1, space: 'room', duck: true, duckHold: 0.18 }, (r) => {
      r.landing([0, 0.0095], [0.85, 0.96], (at, force, idx) => {
        r.layer(materials.rubber.contact({ force, wet: true }), {
          at,
          gain: idx === 0 ? 1.95 : 2.25,
          rate: 0.96,
          semitones: 0.25,
          gainDb: 0.6,
        });
        if (idx === 0) {
          r.layer(materials.wood.contact({ force: 0.9, freqHz: 1920 }), {
            at,
            gain: 1.58,
            semitones: 0.25,
            gainDb: 0.6,
          });
        }
      });
      r.layer(wetInkSmackSpec(), { at: 0.009, gain: 1.3, rate: 1.06, semitones: 0.25, gainDb: 0.7 });
      r.layer(
        proofBodySpec({
          key: 'score-stamp',
          startHz: 148,
          endHz: 64,
          dropMs: 16,
          decayS: 0.082,
          lowWeight: 1.06,
          woodBaseHz: 405,
          woodMix: 0.54,
          slapMix: 0.78,
          slapHz: 1320,
        }),
        { at: 0, gain: 2.58, semitones: 0.22, gainDb: 0.6 }
      );
      r.layer(materials.rubber.tail({ duration: 0.044 }), {
        at: 0.009,
        gain: 0.44,
        semitones: 0.25,
        gainDb: 0.8,
      });
    });
  }

  /** Supplier's gold claim strip gliding into a finding gap. */
  public playClaimStripLand(): void {
    playCoreClaimStripLand(this);
  }

  /** Player's violet proof strip pressed into a finding gap, closing the cavity. */
  public playProofStripLand(): void {
    playCoreProofStripLand(this);
  }

  /** Hologram seal pressed and tipped to the light. */
  public playHologramTip(): void {
    playCoreHologramTip(this);
  }

  /**
   * Pinning or unpinning a line of evidence (Tier 2 Decision, Proof).
   * Pin: approved playPinLine (fixed pitch, zero combo climb).
   * Unpin: steel pin pulled cleanly off cotton bond paper and cutting mat — dry lift, zero thump.
   */
  public playPin(adding: boolean): void {
    if (adding) {
      playCorePinLine(this);
      return;
    }
    this.playCue('pin-remove', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.paper.body({ stock: 'thin', duration: 0.038, density: 110, contour: 'fast-start', freqHz: 3200 }), {
        at: 0,
        gain: 1.45,
        semitones: 0.5,
        gainDb: 1.1,
      });
      r.layer(materials.metal.contact({ force: 0.45, freqHz: 3900 }), {
        at: 0.005,
        gain: 1.55,
        rate: 1.18,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(materials.paper.contact({ stock: 'sheet', force: 0.48 }), {
        at: 0.011,
        gain: 1.1,
        rate: 1.08,
        semitones: 0.45,
        gainDb: 1.0,
      });
    });
  }

  /**
   * One dry tactile desk check confirming sound is on (Tier 2 Decision, Office).
   * Object, weight, surface: A wooden desk stamp set squarely onto a paper blotter (replaces 4-note arpeggio).
   */
  public playSoundReady(): void {
    this.playCue('sound-ready', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'card', force: 0.72 }), {
        at: 0,
        gain: 0.85,
        semitones: 0.3,
        gainDb: 0.8,
      });
      r.layer(materials.wood.contact({ force: 0.78, freqHz: 1950 }), {
        at: 0.044,
        gain: 0.92,
        semitones: 0.25,
        gainDb: 0.8,
      });
      r.layer(materials.wood.body({ baseHz: 330, decay: 0.075, force: 0.75 }), {
        at: 0.044,
        gain: 0.88,
        semitones: 0.25,
        gainDb: 0.8,
      });
      r.layer(materials.felt.tail({ duration: 0.055 }), {
        at: 0.052,
        gain: 0.26,
        semitones: 0.3,
        gainDb: 0.8,
      });
    });
  }

  /**
   * Committee "NOT QUITE" navy rubber stamp (Tier 2 Decision, Proof).
   * Object, weight, surface: Dry rubber committee stamp pressed cleanly onto cotton finding sheet,
   * lighter and drier than Tier 1 stamps, with no gold ring or void wipe.
   */
  public playCommitteeStamp(): void {
    this.playCue('committee-stamp', { tier: 2, space: 'room' }, (r) => {
      r.landing([0, 0.0085], [0.82, 0.9], (at, force, idx) => {
        r.layer(materials.rubber.contact({ force, wet: false }), {
          at,
          gain: idx === 0 ? 1.7 : 1.95,
          rate: 1.02,
          semitones: 0.3,
          gainDb: 0.8,
        });
      });
      r.layer(
        proofBodySpec({
          key: 'committee-stamp',
          startHz: 140,
          endHz: 66,
          dropMs: 14,
          decayS: 0.072,
          lowWeight: 1.0,
          woodBaseHz: 385,
          woodMix: 0.5,
          slapMix: 0.84,
          slapHz: 1420,
        }),
        { at: 0, gain: 2.25, semitones: 0.28, gainDb: 0.8 }
      );
      r.layer(materials.felt.tail({ duration: 0.045 }), {
        at: 0.01,
        gain: 0.34,
        semitones: 0.3,
        gainDb: 0.8,
      });
    });
  }

  /**
   * Perforated calendar page torn off the desk planner at day's end (Tier 2 Decision, Paper).
   * Object, weight, surface: Buff perforated calendar card torn steadily along its notches and detached.
   */
  public playDayTear(): void {
    this.playCue('day-tear', { tier: 2, space: 'room' }, (r) => {
      const tearPan = r.pan(-0.28, 0.32, 0.21, 0);
      r.landing([0, 0.032, 0.068, 0.11, 0.155], [0.85, 0.72, 0.8, 0.76, 0.88], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: idx % 2 === 0 ? 'card' : 'thin', force }), {
          at,
          gain: idx === 0 ? 1.55 : 0.95 + idx * 0.06,
          rate: 0.9 + idx * 0.07,
          semitones: 0.45,
          gainDb: 1.0,
          dest: tearPan,
        });
      });
      r.layer(
        materials.paper.body({ stock: 'card', duration: 0.19, density: 115, contour: 'swell', freqHz: 2400 }),
        {
          at: 0.004,
          gain: 1.55,
          semitones: 0.4,
          gainDb: 1.0,
          filter: { type: 'bandpass', freq: 1450, endFreq: 3500, q: 0.75 },
          dest: tearPan,
        }
      );
      r.layer(materials.paper.contact({ stock: 'sheet', force: 0.82 }), {
        at: 0.195,
        gain: 1.25,
        rate: 1.15,
        pan: 0.32,
        semitones: 0.4,
        gainDb: 1.0,
      });
      r.layer(materials.paper.tail({ stock: 'sheet', duration: 0.09 }), {
        at: 0.18,
        gain: 0.42,
        pan: 0.28,
        semitones: 0.4,
        gainDb: 1.0,
      });
    });
  }

  /**
   * Requested document sheaf landing in the desk in-tray (Tier 2 Decision, Paper / Tray).
   * Object, weight, surface: Heavy paper pack sliding across the rim of a walnut in-tray and stopping flat.
   */
  public playFileArrives(): void {
    this.playCue('file-arrives', { tier: 2, space: 'room' }, (r) => {
      const slidePan = r.pan(0.32, 0.04, 0.09, 0);
      r.layer(materials.paper.contact({ stock: 'stack', force: 0.78 }), {
        at: 0,
        gain: 0.85,
        semitones: 0.4,
        gainDb: 1.0,
        dest: slidePan,
      });
      r.layer(materials.paper.body({ stock: 'stack', duration: 0.095, contour: 'fast-start' }), {
        at: 0.002,
        gain: 0.95,
        semitones: 0.4,
        gainDb: 1.0,
        dest: slidePan,
      });
      r.landing([0.048, 0.062], [0.85, 0.72], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: 'card', force }), {
          at,
          gain: idx === 0 ? 0.95 : 0.72,
          rate: idx === 0 ? 0.92 : 0.82,
          semitones: 0.4,
          gainDb: 1.0,
        });
        if (idx === 0) {
          r.layer(materials.wood.contact({ force: 0.72, freqHz: 1550 }), {
            at,
            gain: 0.88,
            semitones: 0.35,
            gainDb: 0.9,
          });
          r.layer(materials.wood.body({ baseHz: 245, decay: 0.072, force: 0.7 }), {
            at,
            gain: 0.8,
            semitones: 0.35,
            gainDb: 0.9,
          });
        }
      });
    });
  }

  /**
   * Heavy manila case folder slapping shut before the verdict stamp (Tier 2 Decision, Paper / Card).
   * Object, weight, surface: 320 gsm manila cover folded flat over filed sheets onto oak desk.
   */
  public playFolderShut(): void {
    this.playCue('folder-shut', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.paper.body({ stock: 'card', duration: 0.06, contour: 'fast-end', freqHz: 1900 }), {
        at: 0,
        gain: 0.75,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.landing([0.028, 0.04], [0.92, 0.82], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: 'card', force }), {
          at,
          gain: idx === 0 ? 1.42 : 1.1,
          rate: idx === 0 ? 0.88 : 0.78,
          semitones: 0.3,
          gainDb: 0.8,
        });
      });
      r.layer(
        proofBodySpec({
          key: 'folder-shut',
          startHz: 136,
          endHz: 68,
          dropMs: 14,
          decayS: 0.065,
          lowWeight: 0.68,
          woodBaseHz: 310,
          woodMix: 0.44,
          slapMix: 0.95,
          slapHz: 1180,
        }),
        { at: 0.028, gain: 1.45, semitones: 0.3, gainDb: 0.8 }
      );
      r.layer(materials.paper.tail({ stock: 'card', duration: 0.068 }), {
        at: 0.036,
        gain: 0.45,
        semitones: 0.3,
        gainDb: 0.9,
      });
    });
  }

  /**
   * Booking a meeting (Tier 2 Decision, Room / Office).
   * Object, weight, surface: Brass office door latch releasing, wooden chair drawn in on oak floor,
   * then two brief dry pen strokes.
   */
  public playMeetingBooked(): void {
    this.playCue('meeting-booked', { tier: 2, space: 'room' }, (r) => {
      // Door latch release (0, 56 ms)
      r.landing([0, 0.056], [0.82, 0.74], (at, force, idx) => {
        r.layer(materials.metal.contact({ force, freqHz: idx === 0 ? 3100 : 2100 }), {
          at,
          gain: idx === 0 ? 0.88 : 0.72,
          semitones: 0.35,
          gainDb: 0.9,
        });
        r.layer(materials.wood.body({ baseHz: idx === 0 ? 290 : 240, decay: 0.058, force: 0.65 }), {
          at,
          gain: idx === 0 ? 0.7 : 0.55,
          semitones: 0.35,
          gainDb: 0.9,
        });
      });
      // Wooden chair leg drawn briefly across floor (118..220 ms)
      r.layer(materials.wood.tail({ duration: 0.11, freqHz: 420 }), {
        at: 0.115,
        gain: 0.55,
        semitones: 0.4,
        gainDb: 1.0,
      });
      r.layer(materials.wood.contact({ force: 0.58, freqHz: 1350 }), {
        at: 0.21,
        gain: 0.6,
        semitones: 0.4,
        gainDb: 1.0,
      });
      // Two quick dry notebook pen strokes
      this.schedulePenStrokes(r, 0.25, 0.68, 2);
    });
  }

  /**
   * Intake tray: new house-rule memo slip landing (Tier 2 gentle, Paper).
   * Soft and varied for rapid intake play.
   */
  public playIntakeRule(): void {
    this.playCue('intake-rule', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'thin', force: 0.65 }), {
        at: 0,
        gain: 1.0,
        semitones: 0.75,
        gainDb: 1.5,
      });
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.085, contour: 'fast-start' }), {
        at: 0.002,
        gain: 0.95,
        semitones: 0.75,
        gainDb: 1.5,
      });
    });
  }

  /**
   * Intake tray mistake: hand metal ticket-punch biting a clean round notch out of card stock
   * (Tier 2 gentle, Office / Paper — dry, non-mocking, varied).
   */
  public playIntakePunch(): void {
    this.playCue('intake-punch', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.metal.contact({ force: 0.78, freqHz: 3200 }), {
        at: 0,
        gain: 1.85,
        semitones: 0.75,
        gainDb: 1.4,
      });
      r.layer(materials.paper.contact({ stock: 'card', force: 0.82 }), {
        at: 0.0055,
        gain: 1.9,
        rate: 1.15,
        semitones: 0.75,
        gainDb: 1.4,
      });
      r.layer(cardFlexSpec(), {
        at: 0.005,
        gain: 0.95,
        rate: 1.38,
        semitones: 0.7,
        gainDb: 1.4,
      });
    });
  }

  /**
   * Intake tray right answer: fast, light rubber hand-stamp tapping certificate paper
   * (Tier 2 gentle — softest & most varied stamp in the game to protect the ear).
   */
  public playIntakeStamp(): void {
    this.playCue('intake-stamp', { tier: 2, space: 'room' }, (r) => {
      r.landing([0, 0.0065], [0.72, 0.78], (at, force, idx) => {
        r.layer(materials.rubber.contact({ force, wet: false }), {
          at,
          gain: idx === 0 ? 1.38 : 1.55,
          rate: 1.14,
          semitones: 0.85,
          gainDb: 1.6,
        });
      });
      r.layer(
        proofBodySpec({
          key: 'intake-stamp',
          startHz: 146,
          endHz: 78,
          dropMs: 11,
          decayS: 0.048,
          lowWeight: 0.82,
          woodBaseHz: 450,
          woodMix: 0.45,
          slapMix: 0.85,
          slapHz: 1580,
          variants: 5,
        }),
        { at: 0, gain: 1.72, semitones: 0.8, gainDb: 1.6 }
      );
    });
  }

  /** Open a file close to the ear, matched to its paper stock. */
  public playSheetOpen(paper: Paper = 'sheet'): void {
    playCoreFileOpen(paper, this);
  }

  /**
   * Graphite pencil marking risk, control, clause, or confidence (Tier 3 Touch, Pencil).
   * Object, weight, surface: Wooden HB pencil making 1, 2, or 3 dry graphite strokes on cotton form.
   * Loudness is equalized across weights so "Certain" (3) is never louder than the eye expects.
   */
  public playPencil(weight: number): void {
    const strokes = Math.max(1, Math.min(3, Math.round(weight)));
    this.playCue(`pencil-${strokes}`, { tier: 3, space: 'room' }, (r) => {
      const gainPerStroke = strokes === 1 ? 1.95 : strokes === 2 ? 1.38 : 1.32;
      const offs = strokes === 1 ? [0] : strokes === 2 ? [0, 0.072] : [0, 0.068, 0.145];
      const durs = strokes === 1 ? [0.055] : strokes === 2 ? [0.055, 0.068] : [0.052, 0.058, 0.095];
      for (let i = 0; i < offs.length; i++) {
        r.layer(
          materials.paper.body({
            stock: 'thin',
            duration: durs[i],
            density: 138,
            contour: i === offs.length - 1 ? 'fast-start' : 'swell',
            freqHz: 2950,
          }),
          {
            at: offs[i],
            gain: gainPerStroke,
            rate: 0.96 + i * 0.06,
            semitones: 0.5,
            gainDb: 1.1,
            filter: { type: 'bandpass', freq: 2450, endFreq: 3750, q: 1.15 },
          }
        );
        if (i === 0) {
          r.layer(materials.wood.contact({ force: 0.45, freqHz: 2250 }), {
            at: 0,
            gain: 0.9,
            semitones: 0.45,
            gainDb: 1.0,
          });
        }
      }
    });
  }

  /**
   * Hovering a file on the desk (Tier 4 Whisper, Paper — softest & most varied).
   * Object, weight, surface: Fingertip brushing a cotton paper corner — grain-only whisper,
   * hardly noticed, missed when off (5 precomputed variants, wide subtle jitter).
   */
  public playHoverPaper(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverAt < 120) return;
      this.lastHoverAt = nowMs;
    }
    this.playCue('hover-paper', { tier: 4, space: 'room' }, (r) => {
      r.layer(whisperGrainSpec('hover', 0.044, 115, 2550, 1.1), {
        at: 0,
        gain: 1.9,
        semitones: 0.9,
        gainDb: 1.8,
      });
    });
  }

  /**
   * Typing in notes or rationale (Tier 4 Whisper, Pencil / Paper — softest & most varied).
   * Object, weight, surface: Dry graphite pencil tip brushing cotton paper — 5 grain variants,
   * debounced so fast typing never chatters.
   */
  public playScribble(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastScribbleAt < 110) return;
      this.lastScribbleAt = nowMs;
    }
    this.playCue('scribble', { tier: 4, space: 'room' }, (r) => {
      r.layer(whisperGrainSpec('scribble', 0.042, 138, 3250, 1.35), {
        at: 0,
        gain: 4.5,
        semitones: 0.95,
        gainDb: 1.8,
      });
    });
  }

  /**
   * Strip or clipped paper taking off from a tray (Tier 4 Whisper, Paper — wired in Step 6).
   * Object, weight, surface: Very quiet paper edge lifted from tray on press, identical for every strip.
   */
  public playStripTakeoff(): void {
    this.playCue('strip-takeoff', { tier: 4, space: 'room' }, (r) => {
      r.layer(whisperGrainSpec('takeoff', 0.046, 105, 2900, 1.0), {
        at: 0,
        gain: 2.1,
        semitones: 0.75,
        gainDb: 1.5,
      });
      r.layer(materials.paper.contact({ stock: 'thin', force: 0.35 }), {
        at: 0,
        gain: 1.5,
        semitones: 0.75,
        gainDb: 1.5,
      });
    });
  }

  /**
   * Intake tray stamped certificate sliding off the pile (Tier 4 Whisper, Paper — wired in Step 6).
   * Object, weight, surface: Soft dry paper slip gliding off stack — 5 variants, ear-safe.
   */
  public playIntakeSlideAway(): void {
    this.playCue('intake-slide-away', { tier: 4, space: 'room' }, (r) => {
      const slidePan = r.pan(0, 0.45, 0.14, 0);
      r.layer(whisperGrainSpec('intake-slide', 0.135, 95, 2250, 0.95), {
        at: 0,
        gain: 1.5,
        semitones: 0.85,
        gainDb: 1.7,
        dest: slidePan,
      });
    });
  }

  /**
   * Small index card or dialog sliding onto or off the desk (Tier 3 Touch, Paper).
   * Object, weight, surface: Thick cotton index card gliding dryly across cutting mat.
   */
  public playCardSlide(opening: boolean): void {
    this.playCue(opening ? 'card-slide-open' : 'card-slide-close', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'card', force: opening ? 0.65 : 0.55 }), {
        at: 0,
        gain: 1.25,
        rate: opening ? 1.04 : 0.88,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(materials.paper.body({ stock: 'card', duration: 0.105, contour: 'fast-start' }), {
        at: 0.002,
        gain: 1.35,
        semitones: 0.45,
        gainDb: 1.0,
        filter: { type: 'bandpass', freq: opening ? 1650 : 2800, endFreq: opening ? 2950 : 1350, q: 0.85 },
      });
      r.layer(materials.paper.tail({ stock: 'card', duration: 0.055 }), {
        at: 0.045,
        gain: 0.42,
        semitones: 0.45,
        gainDb: 1.0,
      });
    });
  }

  /**
   * Workspace tabs — one short desk-object family (Tier 3 Touch, Desk objects).
   * desk: walnut wood tap; board: dense rubber cutting-mat tap;
   * interviews: brass door latch double-click; findings: stiff folder page turn.
   */
  public playSection(section: 'desk' | 'board' | 'interviews' | 'findings'): void {
    this.playCue(`section-${section}`, { tier: 3, space: 'room' }, (r) => {
      if (section === 'desk') {
        r.layer(materials.wood.contact({ force: 0.72, freqHz: 1800 }), { at: 0, gain: 3.4, semitones: 0.4, gainDb: 1.0 });
        r.layer(materials.wood.body({ baseHz: 255, decay: 0.068, force: 0.68 }), { at: 0, gain: 3.4, semitones: 0.4, gainDb: 1.0 });
      } else if (section === 'board') {
        r.layer(materials.rubber.contact({ force: 0.72, wet: false }), { at: 0, gain: 2.9, rate: 1.08, semitones: 0.4, gainDb: 1.0 });
        r.layer(materials.felt.body({ decay: 0.052, force: 0.65 }), { at: 0, gain: 2.55, semitones: 0.4, gainDb: 1.0 });
      } else if (section === 'interviews') {
        r.landing([0, 0.062], [0.76, 0.66], (at, force, idx) => {
          r.layer(materials.metal.contact({ force, freqHz: idx === 0 ? 2950 : 2100 }), {
            at,
            gain: idx === 0 ? 1.5 : 1.25,
            semitones: 0.4,
            gainDb: 1.0,
          });
          r.layer(materials.wood.contact({ force: 0.52, freqHz: 1450 }), {
            at: at + 0.002,
            gain: 0.9,
            semitones: 0.4,
            gainDb: 1.0,
          });
        });
      } else {
        r.layer(materials.paper.contact({ stock: 'card', force: 0.75 }), { at: 0, gain: 1.45, semitones: 0.45, gainDb: 1.0 });
        r.layer(materials.paper.body({ stock: 'card', duration: 0.13, contour: 'fast-start' }), {
          at: 0.002,
          gain: 1.45,
          semitones: 0.45,
          gainDb: 1.0,
          filter: { type: 'bandpass', freq: 1750, endFreq: 3150, q: 0.78 },
        });
        r.layer(materials.paper.contact({ stock: 'sheet', force: 0.52 }), { at: 0.115, gain: 0.9, semitones: 0.45, gainDb: 1.0 });
      }
    });
  }

  /**
   * Verdict stamp lifted off its wet violet felt pad (Tier 2 Decision, Proof).
   * Object, weight, surface: Turned walnut stamp handle lifted cleanly off a damp ink pad.
   */
  public playStampPickup(): void {
    this.playCue('stamp-pickup', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.wood.contact({ force: 0.68, freqHz: 1550 }), {
        at: 0,
        gain: 0.84,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.wood.body({ baseHz: 295, decay: 0.055, force: 0.62 }), {
        at: 0,
        gain: 0.75,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(wetInkSmackSpec(), {
        at: 0.068,
        gain: 0.82,
        rate: 0.84,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.felt.contact({ force: 0.58 }), {
        at: 0.072,
        gain: 0.68,
        semitones: 0.35,
        gainDb: 0.9,
      });
    });
  }

  /**
   * Committee "FALSE ALARM" — dull, short rubber-and-card drop, never mocking (Tier 2 Decision, Proof / Paper).
   * Object, weight, surface: Flat dry stamp and buff sheet laid dull onto the desk (no cartoon crumple).
   */
  public playFindingRejected(): void {
    this.playCue('finding-rejected', { tier: 2, space: 'room' }, (r) => {
      r.landing([0, 0.012], [0.78, 0.68], (at, force, idx) => {
        r.layer(
          idx === 0
            ? materials.rubber.contact({ force, wet: false })
            : materials.paper.contact({ stock: 'card', force }),
          {
            at,
            gain: idx === 0 ? 2.15 : 1.6,
            rate: 0.82,
            semitones: 0.35,
            gainDb: 0.9,
          }
        );
      });
      r.layer(
        proofBodySpec({
          key: 'finding-rejected',
          startHz: 124,
          endHz: 68,
          dropMs: 14,
          decayS: 0.064,
          lowWeight: 0.88,
          woodBaseHz: 290,
          woodMix: 0.36,
          slapMix: 0.68,
          slapHz: 940,
        }),
        { at: 0, gain: 2.55, semitones: 0.3, gainDb: 0.9 }
      );
      r.layer(materials.felt.tail({ duration: 0.052 }), {
        at: 0.012,
        gain: 0.56,
        semitones: 0.35,
        gainDb: 0.9,
      });
    });
  }

  /**
   * Committee "SAID ALREADY" — short flat sheet laid aside on pile, never mocking (Tier 2 Decision, Paper).
   * Object, weight, surface: Single cotton finding sheet dropped flat onto an existing stack.
   */
  public playFindingRepeated(): void {
    this.playCue('finding-repeated', { tier: 2, space: 'room' }, (r) => {
      r.landing([0, 0.013], [0.8, 0.72], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: 'card', force }), {
          at,
          gain: idx === 0 ? 1.45 : 1.15,
          rate: idx === 0 ? 0.92 : 0.8,
          semitones: 0.4,
          gainDb: 1.0,
        });
      });
      r.layer(
        materials.paper.body({ stock: 'card', duration: 0.082, density: 76, contour: 'fast-start', freqHz: 1950 }),
        {
          at: 0.002,
          gain: 1.5,
          semitones: 0.4,
          gainDb: 1.0,
          filter: { type: 'lowpass', freq: 2700, endFreq: 1150, q: 0.7 },
        }
      );
      r.layer(materials.paper.tail({ stock: 'card', duration: 0.055 }), {
        at: 0.015,
        gain: 0.48,
        semitones: 0.4,
        gainDb: 1.0,
      });
    });
  }

  /** Close a file flat onto the cutting mat. */
  public playSheetClose(): void {
    playCoreFileClose(this);
  }

  /**
   * Picking up a board evidence card (Tier 3 Touch, Paper).
   * Object, weight, surface: Almost nothing on the way up — tiny dry paper corner lift off mat.
   */
  public playCardPickup(): void {
    this.playCue('card-pickup', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'thin', force: 0.42 }), {
        at: 0,
        gain: 1.45,
        rate: 1.12,
        semitones: 0.55,
        gainDb: 1.2,
      });
      r.layer(materials.paper.body({ stock: 'thin', duration: 0.038, contour: 'fast-start' }), {
        at: 0.002,
        gain: 1.2,
        semitones: 0.55,
        gainDb: 1.2,
      });
    });
  }

  /**
   * Dropping an evidence card back onto the rubberized cutting mat (Tier 3 Touch, Paper / Mat).
   * Object, weight, surface: Soft paper weight landing flat on a dead cutting mat.
   */
  public playCardDrop(): void {
    this.playCue('card-drop', { tier: 3, space: 'room' }, (r) => {
      r.landing([0, 0.008], [0.76, 0.72], (at, force, idx) => {
        r.layer(
          idx === 0
            ? materials.paper.contact({ stock: 'card', force })
            : materials.rubber.contact({ force, wet: false }),
          {
            at,
            gain: idx === 0 ? 2.4 : 2.1,
            rate: 0.96,
            semitones: 0.45,
            gainDb: 1.0,
          }
        );
      });
      r.layer(materials.felt.body({ decay: 0.046, force: 0.62 }), {
        at: 0.002,
        gain: 2.2,
        semitones: 0.4,
        gainDb: 1.0,
      });
    });
  }

  /**
   * Tidying loose board cards into rows (Tier 3 Touch, Paper).
   * Object, weight, surface: Quick dry cascade of three small cards settling onto the cutting mat.
   */
  public playCardsTidy(): void {
    this.playCue('cards-tidy', { tier: 3, space: 'room' }, (r) => {
      const steps: ReadonlyArray<[number, number, number]> = [
        [0, -0.22, 1.04],
        [0.045, 0.02, 0.96],
        [0.092, 0.24, 0.9],
      ];
      for (const [at, pan, rate] of steps) {
        r.layer(materials.paper.contact({ stock: 'card', force: 0.68 }), {
          at,
          gain: 1.25,
          rate,
          pan,
          semitones: 0.45,
          gainDb: 1.0,
        });
        r.layer(materials.paper.body({ stock: 'sheet', duration: 0.045, contour: 'fast-start' }), {
          at: at + 0.003,
          gain: 0.95,
          rate,
          pan,
          semitones: 0.45,
          gainDb: 1.0,
        });
      }
    });
  }

  /**
   * Selecting or deselecting an evidence card on the board (Tier 3 Touch, Paper / Mat).
   * Object, weight, surface: Dry muted paper tap on cutting mat (crisper on select, lower on deselect).
   */
  public playCardSelect(selected: boolean): void {
    this.playCue(selected ? 'card-select-on' : 'card-select-off', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: selected ? 'sheet' : 'card', force: selected ? 0.72 : 0.56 }), {
        at: 0,
        gain: selected ? 4.2 : 3.5,
        rate: selected ? 1.08 : 0.86,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(materials.rubber.contact({ force: selected ? 0.58 : 0.48, wet: false }), {
        at: 0.004,
        gain: selected ? 3.5 : 2.9,
        rate: selected ? 1.15 : 0.88,
        semitones: 0.45,
        gainDb: 1.0,
      });
    });
  }

  /**
   * Linking two board cards with twine (Tier 3 Touch, Thread).
   * Object, weight, surface: Cotton twine pulled taut across board (0..190 ms) and caught tight around pin (190 ms).
   */
  public playConnect(): void {
    this.playCue('connect', { tier: 3, space: 'room' }, (r) => {
      r.layer(
        materials.paper.body({ stock: 'thin', duration: 0.185, density: 142, contour: 'fast-end', freqHz: 2650 }),
        {
          at: 0,
          gain: 0.96,
          semitones: 0.4,
          gainDb: 1.0,
          filter: { type: 'bandpass', freq: 1850, endFreq: 3500, q: 1.2 },
        }
      );
      // Tight catch around pin head at 190 ms (matches string-twang)
      r.layer(materials.metal.contact({ force: 0.78, freqHz: 2700 }), {
        at: 0.19,
        gain: 1.35,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.wood.contact({ force: 0.65, freqHz: 1450 }), {
        at: 0.193,
        gain: 0.95,
        semitones: 0.35,
        gainDb: 0.9,
      });
    });
  }

  /**
   * Unhooking or cutting twine between board cards (Tier 3 Touch, Thread).
   * Object, weight, surface: Cotton twine unhooked loose — quick soft release, no taut stop.
   */
  public playDisconnect(): void {
    this.playCue('disconnect', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'thin', force: 0.56 }), {
        at: 0,
        gain: 2.4,
        rate: 0.95,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(materials.paper.body({ stock: 'thin', duration: 0.068, contour: 'fast-start', freqHz: 2400 }), {
        at: 0.003,
        gain: 2.1,
        semitones: 0.45,
        gainDb: 1.0,
        filter: { type: 'bandpass', freq: 2700, endFreq: 1350, q: 1.1 },
      });
    });
  }

  /**
   * Clicking the engraved logo sprig (Tier 3 Touch, Claim / Paper).
   * Object, weight, surface: Small embossed gold-foil sprig brushed lightly on dark cotton paper (no dew chime).
   */
  public playLogoFoil(): void {
    this.playCue('logo-foil', { tier: 3, space: 'room' }, (r) => {
      const claimBus = r.bus('claim');
      r.layer(materials.paper.contact({ stock: 'thin', force: 0.58 }), {
        at: 0,
        gain: 2.2,
        semitones: 0.45,
        gainDb: 1.0,
      });
      r.layer(materials.foil.contact({ force: 0.62, freqHz: 5600 }), {
        at: 0.003,
        gain: 1.85,
        pan: 0.25,
        semitones: 0.4,
        gainDb: 1.0,
        dest: claimBus,
      });
      r.layer(materials.foil.body({ baseHz: 3250, decay: 0.34, force: 0.52 }), {
        at: 0.004,
        gain: 0.96,
        pan: -0.35,
        semitones: 0.35,
        gainDb: 1.0,
        dest: claimBus,
      });
    });
  }

  /**
   * Startup sprig rises from the engraved plate (Tier 3 Touch, Claim / Paper).
   * Object, weight, surface: Thin engraved banknote foil lifting softly off cotton stock.
   */
  public playStartupRise(): void {
    this.playCue('startup-rise', { tier: 3, space: 'room' }, (r) => {
      const claimBus = r.bus('claim');
      r.layer(materials.paper.body({ stock: 'thin', duration: 0.26, contour: 'swell' }), {
        at: 0,
        gain: 1.25,
        semitones: 0.35,
        gainDb: 0.9,
        filter: { type: 'bandpass', freq: 1650, endFreq: 3400, q: 0.8 },
      });
      r.layer(materials.foil.tail({ duration: 0.28, freqHz: 5400 }), {
        at: 0.03,
        gain: 0.45,
        pan: -0.25,
        semitones: 0.35,
        gainDb: 0.9,
        dest: claimBus,
      });
    });
  }

  /**
   * Startup reveal (Tier 2 Decision, Claim).
   * Object, weight, surface: Gold-foil banknote title catching the light L->R — thin glassy foil
   * shimmer, wide stereo, 400 Hz HPF, zero room send (replaces sine pentatonic drops).
   */
  public playStartupReveal(): void {
    this.playCue('startup-reveal', { tier: 2, space: 'claim' }, (r) => {
      const sweep = r.pan(-0.68, 0.68, 0.52, 0);
      r.layer(materials.foil.contact({ force: 0.78, freqHz: 5900 }), {
        at: 0,
        gain: 0.92,
        semitones: 0.3,
        gainDb: 0.8,
        dest: sweep,
      });
      r.layer(foilGlideSpec(), {
        at: 0.002,
        gain: 0.68,
        rate: 0.72,
        semitones: 0.3,
        gainDb: 0.8,
        dest: sweep,
      });
      r.layer(materials.foil.body({ baseHz: 2920, decay: 0.72, force: 0.58 }), {
        at: 0.015,
        gain: 0.48,
        semitones: 0.25,
        gainDb: 0.8,
        dest: sweep,
      });
      r.layer(materials.foil.tail({ duration: 0.4, freqHz: 6100 }), {
        at: 0.04,
        gain: 0.34,
        semitones: 0.3,
        gainDb: 0.8,
        dest: sweep,
      });
    });
  }

  /**
   * Startup wipe (Tier 2 Decision, Proof / Paper).
   * Object, weight, surface: Dry ink-and-paper brush sweeping R->L to clear the gold title.
   */
  public playStartupWipe(): void {
    this.playCue('startup-wipe', { tier: 2, space: 'room' }, (r) => {
      const sweep = r.pan(0.68, -0.68, 0.38, 0);
      r.layer(materials.paper.contact({ stock: 'card', force: 0.72 }), {
        at: 0,
        gain: 1.05,
        semitones: 0.35,
        gainDb: 0.8,
        dest: sweep,
      });
      r.layer(
        materials.paper.body({ stock: 'card', duration: 0.36, density: 96, contour: 'swell', freqHz: 2100 }),
        {
          at: 0.004,
          gain: 1.35,
          semitones: 0.35,
          gainDb: 0.8,
          filter: { type: 'bandpass', freq: 3100, endFreq: 1250, q: 0.75 },
          dest: sweep,
        }
      );
      r.layer(materials.felt.contact({ force: 0.6 }), {
        at: 0.35,
        gain: 0.9,
        pan: -0.68,
        semitones: 0.3,
        gainDb: 0.8,
      });
    });
  }

  /**
   * Startup sprig flight up to the masthead (Tier 3 Touch, Paper).
   * Object, weight, surface: Brief dry paper-air glide moving left toward the heading.
   */
  public playStartupFlight(): void {
    this.playCue('startup-flight', { tier: 3, space: 'room' }, (r) => {
      const left = r.pan(-0.15, -0.6, 0.34, 0);
      r.layer(materials.paper.body({ stock: 'thin', duration: 0.32, contour: 'swell' }), {
        at: 0,
        gain: 1.25,
        semitones: 0.35,
        gainDb: 0.9,
        filter: { type: 'bandpass', freq: 1850, endFreq: 3700, q: 0.85 },
        dest: left,
      });
    });
  }

  /**
   * Startup logo settles into the masthead (Tier 2 Decision, Proof / Paper).
   * Object, weight, surface: Dry engraved card tap and quiet ink weight settling flat
   * (replaces old glassy triad chord and cool air tail).
   */
  public playStartupLand(): void {
    this.playCue('startup-land', { tier: 2, space: 'room' }, (r) => {
      r.landing([0, 0.01], [0.85, 0.78], (at, force, idx) => {
        r.layer(
          idx === 0
            ? materials.paper.contact({ stock: 'card', force })
            : materials.rubber.contact({ force, wet: false }),
          {
            at,
            gain: idx === 0 ? 2.1 : 1.8,
            semitones: 0.3,
            gainDb: 0.8,
          }
        );
      });
      r.layer(
        proofBodySpec({
          key: 'startup-land',
          startHz: 142,
          endHz: 72,
          dropMs: 14,
          decayS: 0.068,
          lowWeight: 0.78,
          woodBaseHz: 390,
          woodMix: 0.44,
          slapMix: 0.85,
          slapHz: 1460,
        }),
        { at: 0, gain: 2.25, semitones: 0.28, gainDb: 0.8 }
      );
      r.layer(materials.paper.tail({ stock: 'card', duration: 0.065 }), {
        at: 0.012,
        gain: 0.6,
        semitones: 0.3,
        gainDb: 0.8,
      });
    });
  }

  /**
   * Case folder opens (Tier 1 Signature, Paper).
   * Object, weight, surface: A thick 280 gsm perforated banknote-stock case stamp cover
   * peeled along its perforations and turned flat onto the desk (0..300 ms, case-opening-cover),
   * followed by three staggered evidence files sliding out (+360, +440, +520 ms, case-file-out).
   */
  public playFolderOpen(): void {
    this.playCue('folder-open', { tier: 1, space: 'room', duck: true, duckHold: 0.45 }, (r) => {
      // Stage 1a: Perforated banknote-stamp edge peel (6 crisp uneven perforation snaps, 0..48 ms)
      r.landing(
        [0, 0.0085, 0.0175, 0.028, 0.039, 0.048],
        [0.96, 0.84, 0.9, 0.78, 0.86, 0.72],
        (at, force, idx) => {
          r.layer(materials.paper.contact({ stock: idx % 2 === 0 ? 'card' : 'thin', force }), {
            at,
            gain: idx === 0 ? 1.28 : 0.74 - idx * 0.06,
            rate: 0.96 + idx * 0.05,
            semitones: 0.35,
            gainDb: 0.8,
            pan: -0.18 + idx * 0.05,
          });
        }
      );

      // Stage 1b: Stiff cotton-card cover turn (25..280 ms) + flat landing on brief page (248, 262 ms)
      r.layer(cardFlexSpec(), { at: 0.018, gain: 0.68, rate: 0.94, semitones: 0.3, gainDb: 0.8 });
      const coverPan = r.pan(-0.22, 0.16, 0.25, 0.02);
      r.layer(
        materials.paper.body({
          stock: 'card',
          duration: 0.24,
          density: 84,
          contour: 'swell',
          freqHz: 2100,
        }),
        {
          at: 0.022,
          gain: 1.15,
          semitones: 0.3,
          gainDb: 0.8,
          filter: { type: 'bandpass', freq: 1150, endFreq: 2650, q: 0.75 },
          dest: coverPan,
        }
      );
      r.landing([0.248, 0.262], [0.76, 0.62], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: 'card', force }), {
          at,
          gain: idx === 0 ? 0.7 : 0.54,
          rate: idx === 0 ? 0.86 : 0.78,
          semitones: 0.3,
          gainDb: 0.8,
          pan: 0.14,
        });
      });

      // Stage 2: Three starting files slide out (+360, +440, +520 ms matching case-file-out)
      const slides: ReadonlyArray<[number, Paper, number, number, number]> = [
        [0.36, 'sheet', 1.0, 0.12, 0.14],
        [0.44, 'stack', 0.88, 0.22, 0.16],
        [0.52, 'thin', 1.12, 0.34, 0.15],
      ];
      for (const [at, stock, rate, pan, dur] of slides) {
        r.layer(materials.paper.contact({ stock, force: 0.72 }), {
          at,
          gain: 0.72,
          rate,
          semitones: 0.35,
          gainDb: 0.9,
          pan,
        });
        r.layer(materials.paper.body({ stock, duration: dur, contour: 'fast-start' }), {
          at: at + 0.004,
          gain: 0.86,
          rate,
          semitones: 0.35,
          gainDb: 0.9,
          pan,
        });
      }
      r.layer(materials.paper.tail({ stock: 'sheet', duration: 0.13 }), {
        at: 0.56,
        gain: 0.34,
        semitones: 0.35,
        gainDb: 0.9,
        pan: 0.24,
      });
    });
  }

  /**
   * Envelope opened (Tier 2 Decision, Paper).
   * Object, weight, surface: Paper envelope strip torn smoothly along its serrated flap,
   * followed by the folded letter sliding out.
   */
  public playEnvelopeOpen(delay = 0): void {
    this.playCue('envelope-open', { tier: 2, space: 'room' }, (r) => {
      const t = delay;
      const tearPan = r.pan(-0.34, 0.34, 0.17, t);
      r.landing(
        [t, t + 0.026, t + 0.056, t + 0.088, t + 0.122, t + 0.152],
        [0.84, 0.72, 0.78, 0.74, 0.82, 0.68],
        (at, force, idx) => {
          r.layer(materials.paper.contact({ stock: 'thin', force }), {
            at,
            gain: idx === 0 ? 1.12 : 0.74,
            rate: 0.92 + idx * 0.05,
            semitones: 0.45,
            gainDb: 1.0,
            dest: tearPan,
          });
        }
      );
      r.layer(
        materials.paper.body({ stock: 'thin', duration: 0.165, density: 132, contour: 'swell', freqHz: 2900 }),
        {
          at: t + 0.002,
          gain: 1.2,
          semitones: 0.4,
          gainDb: 1.0,
          filter: { type: 'bandpass', freq: 1650, endFreq: 3650, q: 0.8 },
          dest: tearPan,
        }
      );
      // Folded letter sliding out
      r.layer(materials.paper.contact({ stock: 'sheet', force: 0.65 }), {
        at: t + 0.2,
        gain: 0.8,
        semitones: 0.4,
        gainDb: 1.0,
      });
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.155, contour: 'fast-start' }), {
        at: t + 0.205,
        gain: 1.05,
        semitones: 0.4,
        gainDb: 1.0,
        filter: { type: 'bandpass', freq: 2500, endFreq: 1450, q: 0.75 },
      });
      r.layer(materials.paper.tail({ stock: 'sheet', duration: 0.095 }), {
        at: t + 0.29,
        gain: 0.36,
        semitones: 0.4,
        gainDb: 1.0,
      });
    });
  }

  /**
   * Thick stoneware office tea mug (Tier 3 Touch, Office object).
   * Object, weight, surface: Dry ceramic mug tap, quiet sip, and mug set flat back on oak desk.
   */
  public playTeaClink(): void {
    this.playCue('tea-clink', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.metal.contact({ force: 0.56, freqHz: 2950 }), {
        at: 0,
        gain: 0.82,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.metal.body({ baseHz: 1120, decay: 0.14, force: 0.45 }), {
        at: 0,
        gain: 0.56,
        semitones: 0.3,
        gainDb: 0.9,
      });
      // Quiet sip
      r.layer(materials.paper.body({ stock: 'thin', duration: 0.18, density: 88, contour: 'swell', freqHz: 1550 }), {
        at: 0.24,
        gain: 0.68,
        semitones: 0.4,
        gainDb: 1.0,
        filter: { type: 'bandpass', freq: 1150, endFreq: 2150, q: 1.4 },
      });
      // Mug set dryly back onto oak desk
      r.layer(materials.wood.contact({ force: 0.62, freqHz: 1450 }), {
        at: 0.62,
        gain: 0.72,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.wood.body({ baseHz: 240, decay: 0.062, force: 0.58 }), {
        at: 0.62,
        gain: 0.68,
        semitones: 0.35,
        gainDb: 0.9,
      });
    });
  }

  /** Dry fountain-pen / nib grain strokes on notebook paper, shared by interviews. */
  private schedulePenStrokes(r: RecipeContext, baseAt = 0, gain = 1.0, count = 4): void {
    const lengths = [0.075, 0.048, 0.105, 0.062];
    let at = baseAt + 0.015;
    for (let i = 0; i < Math.min(count, lengths.length); i++) {
      const dur = lengths[i];
      r.layer(
        materials.paper.body({ stock: 'thin', duration: dur, density: 135, contour: 'swell', freqHz: 2650 }),
        {
          at,
          gain: gain * (0.9 + (i % 2) * 0.18),
          rate: 0.94 + i * 0.05,
          semitones: 0.55,
          gainDb: 1.2,
          filter: { type: 'bandpass', freq: 2400, endFreq: 3350, q: 1.1 },
        }
      );
      at += dur + 0.026;
    }
    // Dry full-stop nib dot
    r.layer(materials.paper.contact({ stock: 'sheet', force: 0.62 }), {
      at: at + 0.025,
      gain: gain * 0.95,
      rate: 0.92,
      semitones: 0.45,
      gainDb: 1.0,
    });
  }

  /** The answer goes into your notebook: a few dry pen strokes of uneven length, then a full stop. */
  public playNoteTaking(): void {
    this.playCue('note-taking', { tier: 3, space: 'room' }, (r) => {
      this.schedulePenStrokes(r, 0, 1.35, 4);
    });
  }

  /**
   * Paper brings out a new pinnable statement in interviews (Tier 2 Decision, Room / Pen).
   * Object, weight, surface: The room holds its breath (ducked room air + soft hollow room cavity),
   * followed by dry notebook pen strokes (no low sine drone).
   */
  public playNewStatement(): void {
    this.playCue('new-statement', { tier: 2, space: 'room', duck: true, duckHold: 0.55 }, (r) => {
      // Soft hollow room-cavity hush (two damped resonances at 285 & 415 Hz, no pitched sine)
      r.noise({
        at: 0,
        duration: 0.34,
        freq: 285,
        endFreq: 240,
        q: 3.4,
        gain: 0.52,
        attack: 0.045,
      });
      r.noise({
        at: 0.015,
        duration: 0.3,
        freq: 415,
        endFreq: 350,
        q: 3.8,
        gain: 0.28,
        attack: 0.05,
      });
      // Subtle chair/paper hush settle
      r.layer(materials.felt.tail({ duration: 0.11 }), {
        at: 0.01,
        gain: 0.32,
        semitones: 0.3,
        gainDb: 0.9,
      });
      // Pen strokes noting the new statement (Step 6 aligns to room-hush / HUSH_MS)
      this.schedulePenStrokes(r, 0.7, 1.25, 4);
    });
  }

  /**
   * Time slot spent on a file request (Tier 2 Decision, Office).
   * Object, weight, surface: Mechanical brass desk-clock escapement stepping one notch in a wooden case
   * (replaces old two-note antique chime).
   */
  public playSlotAdvance(): void {
    this.playCue('slot-advance', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.metal.contact({ force: 0.82, freqHz: 3450 }), {
        at: 0,
        gain: 2.0,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.wood.contact({ force: 0.72, freqHz: 1800 }), {
        at: 0.002,
        gain: 1.55,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.wood.body({ baseHz: 295, decay: 0.058, force: 0.68 }), {
        at: 0.002,
        gain: 1.65,
        semitones: 0.35,
        gainDb: 0.9,
      });
      // Second escapement tooth catch 26 ms later
      r.layer(materials.metal.contact({ force: 0.76, freqHz: 2350 }), {
        at: 0.026,
        gain: 1.75,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.metal.body({ baseHz: 1140, decay: 0.048, force: 0.52 }), {
        at: 0.026,
        gain: 0.88,
        semitones: 0.35,
        gainDb: 0.9,
      });
    });
  }

  /**
   * Score counter wheel click on debrief (Tier 2 Decision, Office).
   * Object, weight, surface: Mechanical numbering-machine wheel clicking — dry clicks, all of one height.
   */
  public playScoreEscalationTick(_step = 0): void {
    void _step;
    this.playCue('score-tick', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.metal.contact({ force: 0.82, freqHz: 3000 }), {
        at: 0,
        gain: 2.8,
        semitones: 0.28,
        gainDb: 0.9,
      });
      r.layer(materials.metal.contact({ force: 0.68, freqHz: 1850 }), {
        at: 0.013,
        gain: 2.2,
        semitones: 0.28,
        gainDb: 0.9,
      });
      r.layer(materials.wood.contact({ force: 0.6, freqHz: 1350 }), {
        at: 0.014,
        gain: 1.6,
        semitones: 0.28,
        gainDb: 0.9,
      });
    });
  }

  /**
   * Finding saved into the report booklet (Tier 2 Decision, Proof / Paper).
   * Object, weight, surface: Cotton finding sheet slid into place, then clamped tight by a steel bulldog clip.
   */
  public playFindingSaved(): void {
    this.playCue('finding-saved', { tier: 2, space: 'room' }, (r) => {
      r.layer(materials.paper.contact({ stock: 'sheet', force: 0.74 }), {
        at: 0,
        gain: 0.72,
        semitones: 0.35,
        gainDb: 0.9,
      });
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.12, contour: 'fast-start' }), {
        at: 0.004,
        gain: 0.85,
        semitones: 0.35,
        gainDb: 0.9,
      });
      // Heavy steel bulldog clip jaw snap at 150 ms + clamped stop at 161 ms
      r.landing([0.15, 0.161], [0.92, 0.84], (at, force, idx) => {
        r.layer(materials.metal.contact({ force, freqHz: idx === 0 ? 3750 : 2100 }), {
          at,
          gain: idx === 0 ? 1.05 : 0.86,
          semitones: 0.3,
          gainDb: 0.8,
        });
      });
      r.layer(materials.metal.body({ baseHz: 1180, decay: 0.068, force: 0.72 }), {
        at: 0.151,
        gain: 0.54,
        semitones: 0.3,
        gainDb: 0.8,
      });
      r.layer(materials.paper.contact({ stock: 'card', force: 0.76 }), {
        at: 0.162,
        gain: 0.68,
        rate: 0.9,
        semitones: 0.3,
        gainDb: 0.8,
      });
    });
  }

  /**
   * Ledger the office cat (Tier 3 Touch, Office cat).
   * Object, weight, surface: Four slow dry low-frequency purr breaths from one precomputed buffer.
   */
  public playPurr(): void {
    this.playCue('purr', { tier: 3, space: 'room' }, (r) => {
      r.layer(purrSpec(), { at: 0, gain: 0.28, semitones: 0.35, gainDb: 0.8 });
    });
  }

  /**
   * Old cast-iron office radiator (Tier 3 Touch, Metal pipe).
   * Object, weight, surface: Two resonant iron pipe clanks, then a third after a pause.
   */
  public playRadiator(): void {
    this.playCue('radiator', { tier: 3, space: 'room' }, (r) => {
      const hits: ReadonlyArray<[number, number]> = [
        [0, 1.0],
        [0.165, 0.88],
        [0.68, 0.94],
      ];
      for (const [at, scale] of hits) {
        r.layer(materials.metal.contact({ force: 0.78, freqHz: 2450 }), {
          at,
          gain: 0.68 * scale,
          semitones: 0.3,
          gainDb: 0.9,
        });
        r.layer(materials.metal.body({ baseHz: 465, decay: 0.34, force: 0.72 }), {
          at,
          gain: 0.62 * scale,
          semitones: 0.25,
          gainDb: 0.9,
        });
        r.layer(materials.wood.body({ baseHz: 210, decay: 0.11, force: 0.65 }), {
          at,
          gain: 0.38 * scale,
          semitones: 0.3,
          gainDb: 0.9,
        });
      }
    });
  }

  /**
   * Lifting a cast souvenir off the wooden shelf (Tier 3 Touch, Objects).
   * Object, weight, surface: Tiny dry fingertip grip lifting a small brass/wood trinket off oak.
   */
  public playSouvenirPickup(): void {
    this.playCue('souvenir-pickup', { tier: 3, space: 'room' }, (r) => {
      r.layer(materials.wood.contact({ force: 0.4, freqHz: 1750 }), {
        at: 0,
        gain: 2.6,
        semitones: 0.55,
        gainDb: 1.1,
      });
      r.layer(materials.felt.contact({ force: 0.35 }), {
        at: 0.004,
        gain: 2.0,
        semitones: 0.5,
        gainDb: 1.1,
      });
    });
  }

  /**
   * Small, real, dry desk souvenir micro-objects (Tier 3 Touch, Objects).
   * Replaces raw sine/sawtooth oscillators with material contacts, resonators, and grains.
   */
  public playSouvenir(sound: SouvenirSound): void {
    this.playCue(`souvenir-${sound}`, { tier: 3, space: 'room' }, (r) => {
      if (sound === 'bell') {
        r.layer(materials.metal.contact({ force: 0.65, freqHz: 3800 }), { at: 0, gain: 0.75, semitones: 0.3, gainDb: 0.9 });
        r.layer(materials.metal.body({ baseHz: 1480, decay: 0.52, force: 0.55 }), { at: 0, gain: 0.62, semitones: 0.25, gainDb: 0.9 });
      } else if (sound === 'coin') {
        r.landing([0, 0.048], [0.75, 0.52], (at, force, idx) => {
          r.layer(materials.metal.contact({ force, freqHz: 4800 }), { at, gain: idx === 0 ? 1.3 : 0.85, semitones: 0.4, gainDb: 1.0 });
          r.layer(materials.metal.body({ baseHz: 2150, decay: 0.24, force }), { at, gain: idx === 0 ? 0.85 : 0.52, semitones: 0.35, gainDb: 1.0 });
        });
      } else if (sound === 'drip') {
        r.layer(materials.glass.contact({ force: 0.58, freqHz: 2650 }), { at: 0, gain: 2.1, semitones: 0.45, gainDb: 1.0 });
        r.layer(materials.cork.body({ baseHz: 540, decay: 0.075, force: 0.58 }), { at: 0.002, gain: 2.4, semitones: 0.45, gainDb: 1.0 });
      } else if (sound === 'metal') {
        r.layer(materials.metal.contact({ force: 0.72, freqHz: 3250 }), { at: 0, gain: 1.7, semitones: 0.4, gainDb: 1.0 });
        r.layer(materials.metal.body({ baseHz: 840, decay: 0.22, force: 0.62 }), { at: 0, gain: 1.35, semitones: 0.35, gainDb: 1.0 });
      } else if (sound === 'soft') {
        r.layer(materials.felt.contact({ force: 0.62 }), { at: 0, gain: 1.9, semitones: 0.45, gainDb: 1.0 });
        r.layer(materials.felt.body({ decay: 0.065, force: 0.62 }), { at: 0, gain: 1.9, semitones: 0.4, gainDb: 1.0 });
      } else if (sound === 'spark') {
        r.layer(materials.metal.contact({ force: 0.85, freqHz: 5200 }), { at: 0, gain: 1.35, semitones: 0.5, gainDb: 1.1 });
        r.layer(materials.paper.body({ stock: 'thin', duration: 0.072, density: 150, contour: 'fast-start', freqHz: 4600 }), {
          at: 0.003,
          gain: 1.25,
          semitones: 0.5,
          gainDb: 1.1,
        });
      } else if (sound === 'squeak') {
        r.landing([0, 0.026], [0.68, 0.55], (at, force, idx) => {
          r.layer(materials.wood.contact({ force, freqHz: 2300 }), { at, gain: 1.1, semitones: 0.45, gainDb: 1.0 });
          r.layer(materials.cork.body({ baseHz: idx === 0 ? 740 : 880, decay: 0.052, force }), { at, gain: 1.2, semitones: 0.45, gainDb: 1.0 });
        });
      } else if (sound === 'tick') {
        r.layer(materials.metal.contact({ force: 0.68, freqHz: 3900 }), { at: 0, gain: 3.4, semitones: 0.45, gainDb: 1.0 });
        r.layer(materials.wood.contact({ force: 0.5, freqHz: 1850 }), { at: 0.01, gain: 2.3, semitones: 0.45, gainDb: 1.0 });
      } else if (sound === 'whoosh') {
        r.layer(materials.paper.body({ stock: 'thin', duration: 0.145, density: 110, contour: 'swell', freqHz: 2150 }), {
          at: 0,
          gain: 1.4,
          semitones: 0.45,
          gainDb: 1.0,
          filter: { type: 'bandpass', freq: 1450, endFreq: 2950, q: 0.85 },
        });
      } else {
        r.layer(materials.wood.contact({ force: 0.72, freqHz: 1750 }), { at: 0, gain: 2.4, semitones: 0.45, gainDb: 1.0 });
        r.layer(materials.wood.body({ baseHz: 315, decay: 0.075, force: 0.68 }), { at: 0, gain: 2.3, semitones: 0.4, gainDb: 1.0 });
      }
    });
  }

  /**
   * Two souvenirs knocking together, or one landing on the oak shelf (Tier 3 Touch, Objects).
   * Force (0..1) shifts both timbre brightness and level.
   */
  public playKnock(force: number): void {
    const f = Math.max(0.15, Math.min(1, force));
    this.playCue('knock', { tier: 3, space: 'room' }, (r) => {
      const lvl = 1.05 + f * 2.1;
      r.layer(materials.wood.contact({ force: f, freqHz: 1450 + f * 950 }), {
        at: 0,
        gain: lvl * 1.15,
        semitones: 0.55,
        gainDb: 1.1,
      });
      r.layer(materials.wood.body({ baseHz: 280, decay: 0.062, force: f }), {
        at: 0,
        gain: lvl * 1.1,
        semitones: 0.5,
        gainDb: 1.1,
      });
      if (f > 0.45) {
        r.layer(materials.metal.contact({ force: f, freqHz: 2900 }), {
          at: 0.001,
          gain: (f - 0.35) * 1.85,
          semitones: 0.5,
          gainDb: 1.1,
        });
      }
    });
  }

  /**
   * Report sheet settling into the open case folder (Tier 2 Decision, Paper).
   * Object, weight, surface: Single 90 gsm cotton report page landing flat onto manila folder.
   */
  public playFilingPaper(): void {
    this.playCue('filing-paper', { tier: 2, space: 'room' }, (r) => {
      r.landing([0, 0.011], [0.82, 0.74], (at, force, idx) => {
        r.layer(materials.paper.contact({ stock: 'sheet', force }), {
          at,
          gain: idx === 0 ? 1.75 : 1.38,
          rate: idx === 0 ? 0.98 : 0.86,
          semitones: 0.45,
          gainDb: 1.0,
        });
      });
      r.layer(materials.paper.body({ stock: 'sheet', duration: 0.088, contour: 'fast-start' }), {
        at: 0.002,
        gain: 1.82,
        semitones: 0.45,
        gainDb: 1.0,
        filter: { type: 'lowpass', freq: 3600, endFreq: 1750, q: 0.7 },
      });
      r.layer(materials.paper.tail({ stock: 'sheet', duration: 0.058 }), {
        at: 0.012,
        gain: 0.56,
        semitones: 0.45,
        gainDb: 1.0,
      });
    });
  }
}

export const soundEngine = new ProceduralSoundEngine();

// In development, a live update would swap in a new engine that is switched off, so reload instead.
import.meta.hot?.accept(() => window.location.reload());
