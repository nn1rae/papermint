/// <reference types="vite/client" />
import rainUrl from '../assets/sounds/rain-on-window.m4a';
import { BufferBank, getWhiteNoise } from './audio/buffers';
import {
  cardFlexSpec,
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

  /** Tiny dry snaps of paper fibre, scattered over a time. */
  private legacyCrackle(
    r: RecipeContext,
    at: number,
    duration: number,
    count: number,
    peakGain: number,
    dest?: AudioNode
  ): void {
    for (let i = 0; i < count; i++) {
      const t = at + ((i + Math.random()) / count) * duration;
      const gain = peakGain * (0.4 + Math.random() * 0.6);
      this.legacyNoise(r, t, 0.014, this.jitter(4600, 0.4), 1.2, gain, undefined, dest);
    }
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

  /** Pinning or unpinning a line of evidence (fixed pitch on pin; no rising scale). */
  public playPin(adding: boolean): void {
    if (adding) {
      playCorePinLine(this);
      return;
    }
    this.playCue('pin-remove', { tier: 2, space: 'room' }, (r) => {
      const base = this.jitter(340, 0.04);
      this.legacyTone(r, 0, 0.095, base, base * 0.6, 'triangle', 0.28);
      this.legacyNoise(r, 0, 0.045, this.jitter(2200, 0.12), 1.6, 0.15);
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

  /** The verdict stamp comes off its pad: a wooden lift and a wet touch of ink. */
  public playStampPickup(): void {
    this.playCue('stamp-pickup', { tier: 2, space: 'room' }, (r) => {
      this.legacyTone(r, 0, 0.05, 260, 380, 'triangle', 0.2);
      this.legacyNoise(r, 0.09, 0.1, 620, 2, 0.32, 1500);
      this.legacyTone(r, 0.1, 0.09, 180, 130, 'sine', 0.18);
    });
  }

  /** A wrong accusation: a dull thud, then the page is crumpled up. */
  public playFindingRejected(): void {
    this.playCue('finding-rejected', { tier: 2, space: 'room' }, (r) => {
      this.legacyTone(r, 0, 0.24, 84, 48, 'sine', 0.6);
      this.legacyNoise(r, 0, 0.05, 420, 0.8, 0.4);
      this.legacyNoise(r, 0.22, 0.5, 1900, 0.7, 0.2, 1200);
      this.legacyCrackle(r, 0.2, 0.5, 26, 0.5);
    });
  }

  /** A finding the committee has already heard: a limp page dropped on the pile. */
  public playFindingRepeated(): void {
    this.playCue('finding-repeated', { tier: 2, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.15, 1500, 0.8, 0.3, 700);
      this.legacyTone(r, 0.12, 0.09, 165, 100, 'sine', 0.26);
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

  /** A crisp sheet slides from left to right, with cold, bright drops on top. */
  public playStartupReveal(): void {
    this.playCue('startup-reveal', { tier: 2, space: 'claim' }, (r) => {
      const moving = r.pan(-0.7, 0.7, 0.6);
      this.legacyNoise(r, 0, 0.6, 2400, 0.7, 0.26, 5600, moving);
      this.legacyCrackle(r, 0.05, 0.48, 14, 0.36, moving);
      [1318.5, 1568, 1975.5, 2349.3, 2637].forEach((freq, i) =>
        this.legacyTone(r, 0.12 + i * 0.07, 0.28, freq, freq * 1.004, 'sine', 0.075, moving)
      );
    });
  }

  /** The same sheet pulled back, lower and drier. */
  public playStartupWipe(): void {
    this.playCue('startup-wipe', { tier: 2, space: 'room' }, (r) => {
      const moving = r.pan(0.7, -0.7, 0.45);
      this.legacyNoise(r, 0, 0.45, 4800, 0.7, 0.32, 1900, moving);
      this.legacyCrackle(r, 0.05, 0.34, 8, 0.3, moving);
    });
  }

  /** A light rush of air as the sprig leaves for the heading. */
  public playStartupFlight(): void {
    this.playCue('startup-flight', { tier: 3, space: 'room' }, (r) => {
      const left = r.pan(-0.2, -0.6, 0.5);
      this.legacyNoise(r, 0, 0.5, 1500, 0.9, 0.36, 5200, left);
    });
  }

  /** It lands: a paper tap, a glassy chord and a breath of menthol. */
  public playStartupLand(): void {
    this.playCue('startup-land', { tier: 2, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.03, 3200, 1, 0.42);
      this.legacyTone(r, 0, 0.05, 520, 300, 'triangle', 0.14);
      [1568, 2349.3, 3136].forEach((freq, i) =>
        this.legacyTone(r, 0.02 + i * 0.045, 0.75, freq, freq, 'sine', 0.13 - i * 0.03)
      );
      this.legacyNoise(r, 0.04, 0.55, 6500, 0.6, 0.08, 9500);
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

  /** An envelope: a quick rip along the flap, then the letter slides out. */
  public playEnvelopeOpen(delay = 0): void {
    this.playCue('envelope-open', { tier: 2, space: 'room' }, (r) => {
      const t = delay;
      this.legacyNoise(r, t, 0.17, this.jitter(1300, 0.08), 0.8, 0.26, 2900);
      for (let i = 0; i < 18; i++) {
        const at = 0.17 * Math.sqrt(i / 18);
        this.legacyNoise(r, t + at, 0.012, this.jitter(2300, 0.3), 1, 0.14 + Math.random() * 0.2);
      }
      this.legacyNoise(r, t + 0.22, 0.2, this.jitter(1700, 0.08), 0.8, 0.22, 1000);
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

  private scheduleNoteTaking(r: RecipeContext, baseAt = 0): void {
    let at = baseAt + 0.03;
    [0.09, 0.05, 0.12, 0.07].forEach((length) => {
      const stroke = this.jitter(length, 0.25);
      const freq = this.jitter(2300, 0.12);
      this.legacyNoise(r, at, stroke, freq, 1.3, 0.24, freq * 1.3);
      at += stroke + 0.025 + Math.random() * 0.03;
    });
    this.legacyNoise(r, at + 0.04, 0.014, 1900, 1.2, 0.36);
  }

  /** The answer goes into your notebook: a few pen strokes of uneven length, then a full stop. */
  public playNoteTaking(): void {
    this.playCue('note-taking', { tier: 3, space: 'room' }, (r) => {
      this.scheduleNoteTaking(r);
    });
  }

  /** One low note and a held breath before the person speaks again. */
  public playNewStatement(): void {
    this.playCue('new-statement', { tier: 2, space: 'room' }, (r) => {
      this.legacyTone(r, 0, 0.6, 110, 82, 'sine', 0.42);
      this.legacyNoise(r, 0, 0.3, 300, 0.7, 0.1);
      this.scheduleNoteTaking(r, 0.7);
    });
  }

  /** Desk-clock chime + mechanical click when spending working slots. */
  public playSlotAdvance(): void {
    this.playCue('slot-advance', { tier: 2, space: 'room' }, (r) => {
      this.legacyTone(r, 0, 0.065, this.jitter(280, 0.05), 125, 'triangle', 0.22);
      this.legacyTone(r, 0.045, 0.32, 587.33, 585, 'sine', 0.2);
      this.legacyTone(r, 0.09, 0.3, 880, 876, 'sine', 0.14);
    });
  }

  /** One wheel of an old adding machine clicks round. */
  public playScoreEscalationTick(step: number): void {
    const climb = 1 + Math.min(14, step) * 0.03;
    this.playCue('score-tick', { tier: 2, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.007, this.jitter(2100 * climb, 0.04), 1.2, 1.4);
      this.legacyNoise(r, 0.016, 0.018, this.jitter(1100 * climb, 0.04), 1.4, 1.0);
    });
  }

  /** A finding goes on file: the sheet slides in, and a bulldog clip snaps shut on it. */
  public playFindingSaved(): void {
    this.playCue('finding-saved', { tier: 2, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.18, this.jitter(1600, 0.08), 0.8, 0.32, 3200);
      this.legacyNoise(r, 0.22, 0.008, 3300, 1, 0.8);
      this.legacyNoise(r, 0.233, 0.02, 1500, 1, 0.65);
      this.legacyNoise(r, 0.25, 0.05, 2700, 2.5, 0.22);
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

  /** Quiet brush of a sheet landing in the case folder. */
  public playFilingPaper(): void {
    this.playCue('filing-paper', { tier: 2, space: 'room' }, (r) => {
      this.legacyNoise(r, 0, 0.07, this.jitter(1300, 0.12), 0.8, 0.12);
    });
  }

  /** Short, dry knock of a wooden stamp on a desk, with no chord, when the final report is filed. */
  public playSealReport(): void {
    this.playCue('seal-report', { tier: 1, space: 'room', duck: true, duckHold: 0.18 }, (r) => {
      this.legacyTone(r, 0, 0.17, 98, 60, 'sine', 0.6);
      this.legacyTone(r, 0, 0.07, 215, 196, 'sine', 0.24);
      this.legacyTone(r, 0, 0.045, 342, 325, 'sine', 0.13);
      this.legacyNoise(r, 0, 0.03, 700, 0.7, 0.5);
      this.legacyNoise(r, 0.02, 0.09, 360, 0.7, 0.16);
    });
  }
}

export const soundEngine = new ProceduralSoundEngine();

// In development, a live update would swap in a new engine that is switched off, so reload instead.
import.meta.hot?.accept(() => window.location.reload());
