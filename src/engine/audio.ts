/// <reference types="vite/client" />
import rainUrl from '../assets/sounds/rain-on-window.m4a';
import { BufferBank, getWhiteNoise } from './audio/buffers';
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
import { materials, RecipeContext } from './audio/materials';
import { VariantPicker, type Tier } from './audio/variation';
import { VoiceHandle, type VoiceStats } from './audio/voices';

/** What a file feels like in the hand. */
export type Paper = 'sheet' | 'card' | 'thin' | 'stack';

/** What a souvenir sounds like: from, to (Hz), length (s), wave, loudness, and how much air is in it. */
const SOUVENIR_SOUNDS = {
  bell: [1568, 1560, 0.9, 'sine', 0.22, 0],
  coin: [2300, 2900, 0.16, 'triangle', 0.16, 0.2],
  drip: [520, 1500, 0.11, 'sine', 0.3, 0],
  metal: [920, 880, 0.35, 'triangle', 0.2, 0.15],
  soft: [190, 120, 0.12, 'sine', 0.35, 0.12],
  spark: [110, 116, 0.4, 'sawtooth', 0.07, 0.1],
  squeak: [880, 1500, 0.16, 'triangle', 0.18, 0],
  tick: [1250, 900, 0.04, 'sine', 0.25, 0.4],
  whoosh: [240, 520, 0.22, 'sine', 0.08, 0.35],
  wood: [310, 210, 0.09, 'sine', 0.4, 0.3],
} as const;
export type SouvenirSound = keyof typeof SOUVENIR_SOUNDS;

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
  public playRoomSample(duration = 2.5, urgency = this.urgency): void {
    this.withGraph((graph, now) => {
      const ctx = graph.ctx;
      const air = this.startRoomAir(ctx, graph.roomInput, now);
      air.stop(now + duration);
      let tick = 1;
      for (let t = 0.25; t < duration - 0.05; t += 1) {
        this.scheduleClockTick(graph, now + t, tick % 2 === 1, urgency);
        tick++;
      }
    });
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
    startTime: number
  ): AudioBufferSourceNode {
    const noise = ctx.createBufferSource();
    noise.buffer = getWhiteNoise(ctx);
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 170;
    const gain = ctx.createGain();
    gain.gain.value = 0.07;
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
    return noise;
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
    const level = 0.02 + urgency * 0.07;
    r.noise({ duration: 0.012, freq: odd ? 2600 : 2100, q: 3, gain: level * 2, attack: 0.0025 });
    r.tone({ duration: 0.03, from: odd ? 1250 : 1050, to: 900, type: 'sine', gain: level * 0.5 });
    voice.done();
  }

  private startRoom(ctx: AudioContext, graph: AudioGraph): () => void {
    const room = ctx.createGain();
    room.gain.setValueAtTime(0, ctx.currentTime);
    room.gain.linearRampToValueAtTime(1, ctx.currentTime + 3);
    room.connect(graph.roomInput);

    const noise = this.startRoomAir(ctx, room, ctx.currentTime);

    let second = 0;
    const clock = window.setInterval(() => {
      second++;
      const now = ctx.currentTime + 0.01;
      this.scheduleClockTick(graph, now, second % 2 === 1);
      // Every five minutes or so, a shower may pass the window.
      if (second % 300 === 120 && Math.random() < 0.6) {
        void this.playShower(ctx, room);
      }
    }, 1000);

    return () => {
      window.clearInterval(clock);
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

  private jitter(base: number, spread = 0.07): number {
    return base * (1 + (Math.random() * 2 - 1) * spread);
  }

  /** Legacy filtered-noise helper routed through RecipeContext's reused shared noise buffer. */
  private legacyNoise(
    r: RecipeContext,
    at: number,
    duration: number,
    centerFreq: number,
    q: number,
    peakGain: number,
    endFreq = centerFreq,
    dest?: AudioNode
  ): void {
    r.noise({
      at,
      duration,
      freq: centerFreq,
      endFreq,
      q,
      gain: peakGain,
      attack: duration * 0.22,
      dest,
    });
  }

  /** Legacy tone helper routed through RecipeContext with clean stop and release. */
  private legacyTone(
    r: RecipeContext,
    at: number,
    duration: number,
    startFreq: number,
    endFreq: number,
    type: OscillatorType,
    peakGain: number,
    dest?: AudioNode
  ): void {
    r.tone({ at, duration, from: startFreq, to: endFreq, type, gain: peakGain, dest });
  }


  // --- Existing cues (kept for now, routed through the new Section 5 system) ---

  /** Crisp ascending chime when toggling sound ON. */
  public playSoundEnabledChime(): void {
    this.playCue('sound-enabled', { tier: 2, space: 'room' }, (r) => {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        this.legacyTone(r, i * 0.055, 0.22, freq, freq * 1.01, 'triangle', 0.22);
      });
    });
  }

  /** Cardstock hover flick + soft paper brush (debounced & pitch-varied). */
  public playHoverPaper(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverAt < 120) return;
      this.lastHoverAt = nowMs;
    }
    this.playCue('hover-paper', { tier: 4, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.055, this.jitter(1900, 0.14), 1.4, 0.16);
      this.legacyTone(r, 0, 0.038, this.jitter(620, 0.1), 840, 'triangle', 0.08);
    });
  }

  /** Glass tap for nav tabs & floating controls. */
  public playGlassTap(): void {
    this.playCue('glass-tap', { tier: 3, space: 'claim' }, (r) => {
      const f = this.jitter(880, 0.07);
      this.legacyTone(r, 0, 0.075, f, f * 1.24, 'sine', 0.18);
      this.legacyTone(r, 0.01, 0.05, f * 2, f * 2.1, 'sine', 0.07);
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

  /** Pencil on paper, from one light tick to a firm underline. Takes a weight from 1 to 3. */
  public playPencil(weight: number): void {
    this.playCue(`pencil-${weight}`, { tier: 3, space: 'room' }, (r) => {
      const length = 0.035 + weight * 0.035;
      this.legacyNoise(r, 0, length, this.jitter(3300, 0.08), 1.6, 0.14 + weight * 0.08, 4300);
      this.legacyTone(r, 0, 0.025, 900 - weight * 130, 600, 'triangle', 0.03 + weight * 0.025);
      if (weight >= 3) {
        this.legacyNoise(r, 0.17, 0.16, this.jitter(3000, 0.08), 1.6, 0.36, 4600);
      }
    });
  }

  /** A quiet scribble while the player writes, limited so that fast typing does not chatter. */
  public playScribble(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastScribbleAt < 110) return;
      this.lastScribbleAt = nowMs;
    }
    this.playCue('scribble', { tier: 4, space: 'room' }, (r) => {
      const freq = this.jitter(3500, 0.2);
      this.legacyNoise(r, 0, 0.045 + Math.random() * 0.04, freq, 1.8, 0.22, freq * 1.25);
    });
  }

  /** A small card slides in over the desk, or back out. */
  public playCardSlide(opening: boolean): void {
    this.playCue(opening ? 'card-slide-open' : 'card-slide-close', { tier: 3, space: 'room' }, (r) => {
      const [from, to] = opening ? [1500, 3400] : [3000, 1300];
      this.legacyNoise(r, 0, 0.13, this.jitter(from, 0.08), 1, 0.26, to);
      this.legacyTone(r, 0.1, 0.045, opening ? 420 : 300, opening ? 340 : 200, 'triangle', 0.1);
    });
  }

  /** Every section of the desk has its own object: wood, cork, a door latch and a turned page. */
  public playSection(section: 'desk' | 'board' | 'interviews' | 'findings'): void {
    this.playCue(`section-${section}`, { tier: 3, space: 'room' }, (r) => {
      if (section === 'desk') {
        this.legacyTone(r, 0, 0.09, this.jitter(230, 0.05), 150, 'triangle', 0.26);
        this.legacyNoise(r, 0, 0.03, 1300, 1, 0.24);
      } else if (section === 'board') {
        this.legacyTone(r, 0, 0.06, this.jitter(410, 0.05), 250, 'sine', 0.3);
        this.legacyNoise(r, 0, 0.025, 850, 0.8, 0.34);
      } else if (section === 'interviews') {
        [0, 0.085].forEach((at, i) => {
          this.legacyNoise(r, at, 0.016, 2300 - i * 700, 2, 0.42);
          this.legacyTone(r, at, 0.05, 520 - i * 220, 260 - i * 80, 'triangle', 0.15);
        });
      } else {
        this.legacyNoise(r, 0, 0.2, this.jitter(1700, 0.08), 0.9, 0.34, 4800);
        this.legacyNoise(r, 0.19, 0.04, 2400, 1, 0.26);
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

  /** Card-lift swish + snap when picking up a board pin card. */
  public playCardPickup(): void {
    this.playCue('card-pickup', { tier: 3, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.06, this.jitter(1850, 0.12), 1.4, 0.2);
      this.legacyTone(r, 0, 0.06, this.jitter(320, 0.06), 540, 'triangle', 0.2);
    });
  }

  /** Snap-down thock when dropping a board card onto the desk. */
  public playCardDrop(): void {
    this.playCue('card-drop', { tier: 3, space: 'room' }, (r) => {
      this.legacyTone(r, 0, 0.08, this.jitter(245, 0.07), 110, 'triangle', 0.28);
      this.legacyNoise(r, 0, 0.045, this.jitter(1100, 0.1), 1.3, 0.16);
    });
  }

  /** Card select/lock-in pop. */
  public playCardSelect(selected: boolean): void {
    this.playCue(selected ? 'card-select-on' : 'card-select-off', { tier: 3, space: 'room' }, (r) => {
      const f = this.jitter(selected ? 560 : 390, 0.05);
      this.legacyTone(r, 0, 0.075, f, selected ? f * 1.45 : f * 0.72, 'triangle', 0.22);
    });
  }

  /** Twine pulled across the board and wound tight round a pin. */
  public playConnect(): void {
    this.playCue('connect', { tier: 3, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.17, this.jitter(1500, 0.08), 1.6, 0.34, 3300);
      for (let i = 0; i < 9; i++) {
        this.legacyNoise(r, 0.02 + i * 0.016, 0.008, this.jitter(2600, 0.15), 1.2, 0.2);
      }
      this.legacyNoise(r, 0.19, 0.016, 1500, 1, 0.8);
      this.legacyNoise(r, 0.2, 0.05, 750, 1, 0.3);
    });
  }

  /** Leaf rustle + dew chime when interacting with PaperMint leaves. */
  public playLeafRustle(): void {
    this.playCue('leaf-rustle', { tier: 3, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.1, this.jitter(2450, 0.14), 1.7, 0.22);
      const f = this.jitter(1046, 0.07);
      this.legacyTone(r, 0.025, 0.15, f, f * 1.26, 'sine', 0.18);
    });
  }

  /** The startup sprig flutters up from below: cool air and a few turns of a leaf. */
  public playStartupRise(): void {
    this.playCue('startup-rise', { tier: 3, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.45, 1100, 0.8, 0.28, 3800);
      [0.02, 0.09, 0.17, 0.27].forEach((at, i) =>
        this.legacyNoise(r, at, 0.06, this.jitter(2300, 0.12), 1.3, 0.34 - i * 0.06)
      );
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

  /** A light rush of air as the sprig leaves for the heading. */
  public playStartupFlight(): void {
    this.playCue('startup-flight', { tier: 3, space: 'room' }, (r) => {
      const left = r.pan(-0.2, -0.6, 0.5);
      this.legacyNoise(r, 0, 0.5, 1500, 0.9, 0.36, 5200, left);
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

  /** The tea mug: a porcelain clink, a small sip, and the cup set down again. */
  public playTeaClink(): void {
    this.playCue('tea-clink', { tier: 3, space: 'room' }, (r) => {
      this.legacyTone(r, 0, 0.24, this.jitter(1760, 0.03), 1750, 'sine', 0.2);
      this.legacyTone(r, 0.015, 0.22, this.jitter(2637, 0.03), 2620, 'sine', 0.12);
      this.legacyNoise(r, 0.32, 0.26, 1300, 2.2, 0.2, 3100);
      this.legacyTone(r, 0.85, 0.07, 300, 190, 'triangle', 0.16);
      this.legacyTone(r, 0.85, 0.16, this.jitter(1480, 0.03), 1470, 'sine', 0.08);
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

  /** The office cat: four slow breaths of purring, louder on the way in. */
  public playPurr(): void {
    this.playCue('purr', { tier: 3, space: 'room' }, (r) => {
      for (let i = 0; i < 52; i++) {
        const breath = 0.35 + 0.65 * Math.abs(Math.sin((i / 13) * Math.PI));
        this.legacyNoise(r, i * 0.042, 0.034, 190, 1.2, 0.5 * breath);
        this.legacyTone(r, i * 0.042, 0.034, 92, 74, 'triangle', 0.16 * breath);
      }
    });
  }

  /** Hot water reaches an old pipe: two clanks, then a third that thinks about it first. */
  public playRadiator(): void {
    this.playCue('radiator', { tier: 3, space: 'room' }, (r) => {
      [0, 0.16, 0.72].forEach((at) => {
        [523, 1387, 2210].forEach((freq, i) => {
          this.legacyTone(r, at, 0.4 - i * 0.1, this.jitter(freq, 0.02), freq, 'sine', 0.2 / (i + 1));
        });
        this.legacyNoise(r, at, 0.02, 1800, 1, 0.5);
      });
    });
  }

  /** A souvenir does its trick. */
  public playSouvenir(sound: SouvenirSound): void {
    const [from, to, length, wave, level, air] = SOUVENIR_SOUNDS[sound];
    this.playCue(`souvenir-${sound}`, { tier: 3, space: 'room' }, (r) => {
      const pitch = this.jitter(1, 0.05);
      this.legacyTone(r, 0, length, from * pitch, to * pitch, wave, level);
      if (air) this.legacyNoise(r, 0, Math.min(length, 0.2), from * 2, 0.9, air);
    });
  }

  /** Two souvenirs knock together, or one lands on the shelf. Takes a force from 0 to 1. */
  public playKnock(force: number): void {
    this.playCue('knock', { tier: 3, space: 'room' }, (r) => {
      this.legacyTone(r, 0, 0.07, this.jitter(260, 0.15), 170, 'sine', 0.08 + force * 0.3);
      this.legacyNoise(r, 0, 0.025, this.jitter(1500, 0.15), 1, 0.05 + force * 0.25);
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
