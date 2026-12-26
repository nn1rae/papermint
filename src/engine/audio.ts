/// <reference types="vite/client" />
import rainUrl from '../assets/sounds/rain-on-window.m4a';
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

/**
 * Procedural cozy + tactile Web Audio foley engine for PaperMint.
 * Inspired by Stardew Valley (randomized pitch variation & material foley)
 * and Balatro (snappy card-shuffle ticks, spring snaps & pitch-escalating chimes).
 * On by default (choice persisted in localStorage). The rain is the only recording.
 */
class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private volume = 1;
  private lastHoverAt = 0;
  private pinComboCount = 0;
  private lastPinAt = 0;
  private unlockBound = false;
  private lastScribbleAt = 0;
  private ambience = false;
  private urgency = 0;
  private stopRoom: (() => void) | null = null;
  private rainLoop: Promise<AudioBuffer> | null = null;
  private target: { ctx: BaseAudioContext; out: AudioNode; time: number } | null = null;

  /** Schedules cues triggered inside fn onto any audio context and output node at a given time. */
  public at(ctx: BaseAudioContext, out: AudioNode, time: number, fn: () => void): void {
    const prev = this.target;
    this.target = { ctx, out, time };
    try {
      fn();
    } finally {
      this.target = prev;
    }
  }

  /** Builds the engine's master gain and compressor chain on any audio context. */
  public createBus(ctx: BaseAudioContext, dest: AudioNode = ctx.destination): GainNode {
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-12, ctx.currentTime);
    compressor.knee.setValueAtTime(18, ctx.currentTime);
    compressor.ratio.setValueAtTime(6, ctx.currentTime);
    compressor.attack.setValueAtTime(0.003, ctx.currentTime);
    compressor.release.setValueAtTime(0.12, ctx.currentTime);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.85 * this.volume, ctx.currentTime);
    master.connect(compressor);
    compressor.connect(dest);
    return master;
  }

  /** Starts the live office room atmosphere on a given context and output node. */
  public startRoomOn(ctx: AudioContext, out: AudioNode): () => void {
    return this.startRoom(ctx, out);
  }

  /** Schedules steady room air and clock ticks without timers, for offline measurement and previews. */
  public playRoomSample(duration = 2.5, urgency = this.urgency): void {
    this.withAudio((ctx, out, now) => {
      const noise = this.startRoomAir(ctx, out, now);
      noise.stop(now + duration);
      let tick = 1;
      for (let t = 0.25; t < duration - 0.05; t += 1) {
        this.scheduleClockTick(ctx, out, now + t, tick % 2 === 1, urgency);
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
      this.stopRoom = this.startRoom(this.ctx!, this.masterGain!);
    } else if (!wanted && this.stopRoom) {
      this.stopRoom();
      this.stopRoom = null;
    }
  }

  private startRoomAir(ctx: BaseAudioContext, out: AudioNode, startTime: number): AudioBufferSourceNode {
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 170;
    const gain = ctx.createGain();
    gain.gain.value = 0.07;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    noise.start(startTime);
    return noise;
  }

  private scheduleClockTick(
    ctx: BaseAudioContext,
    out: AudioNode,
    at: number,
    odd: boolean,
    urgency = this.urgency
  ): void {
    const level = 0.02 + urgency * 0.07;
    this.playFilteredNoise(ctx, out, at, 0.012, odd ? 2600 : 2100, 3, level * 2);
    this.playTone(ctx, out, at, 0.03, odd ? 1250 : 1050, 900, 'sine', level * 0.5);
  }

  private startRoom(ctx: AudioContext, out: AudioNode): () => void {
    const room = ctx.createGain();
    room.gain.setValueAtTime(0, ctx.currentTime);
    room.gain.linearRampToValueAtTime(1, ctx.currentTime + 3);
    room.connect(out);

    const noise = this.startRoomAir(ctx, room, ctx.currentTime);

    let second = 0;
    const clock = window.setInterval(() => {
      second++;
      const now = ctx.currentTime + 0.01;
      this.scheduleClockTick(ctx, room, now, second % 2 === 1);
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
      noise.onended = () => room.disconnect();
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
    rain.start(now);
    rain.stop(now + 38);
  }

  /** Takes a volume from 0 to 1. */
  public setVolume(volume: number): void {
    this.volume = volume;
    if (this.masterGain) this.masterGain.gain.value = 0.85 * volume;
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
    const graph = this.getOrCreateGraph();
    if (!graph) return false;
    // Without a click, resume() can stay pending for ever.
    await Promise.race([
      graph.ctx.resume().catch(() => {}),
      new Promise((resolve) => window.setTimeout(resolve, 120)),
    ]);
    return graph.ctx.state === 'running';
  }

  private getOrCreateGraph(): { ctx: AudioContext; out: AudioNode } | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      // Without this, an iPhone in silent mode mutes all Web Audio. Only Safari has audioSession.
      const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
      if (session) session.type = 'playback';
      const ctx = new AudioCtx();
      const master = this.createBus(ctx, ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      ctx.onstatechange = () => this.updateRoom();
    }
    return { ctx: this.ctx, out: this.masterGain! };
  }

  /**
   * Schedules audio safely even when AudioContext is waking up from 'suspended',
   * preventing silent dropped notes in Safari and Chrome.
   */
  private withAudio(fn: (ctx: BaseAudioContext, out: AudioNode, now: number) => void): void {
    if (this.target) {
      fn(this.target.ctx, this.target.out, this.target.time);
      return;
    }
    // Before the first gesture, resume() stays pending and hover sounds would all play at once later.
    if (this.ctx?.state !== 'running' && navigator.userActivation?.hasBeenActive === false) return;
    const graph = this.getOrCreateGraph();
    if (!graph) return;
    const { ctx, out } = graph;
    if (ctx.state === 'running') {
      fn(ctx, out, ctx.currentTime + 0.004);
    } else {
      void ctx
        .resume()
        .then(() => {
          if (this.enabled && ctx.state === 'running') {
            fn(ctx, out, ctx.currentTime + 0.012);
          }
        })
        .catch(() => {
          // Ignore autoplay restriction errors before a user gesture
        });
    }
  }

  private jitter(base: number, spread = 0.07): number {
    return base * (1 + (Math.random() * 2 - 1) * spread);
  }

  private playFilteredNoise(
    ctx: BaseAudioContext,
    out: AudioNode,
    startTime: number,
    duration: number,
    centerFreq: number,
    q: number,
    peakGain: number,
    endFreq = centerFreq
  ): void {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq, startTime);
    filter.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
    filter.Q.setValueAtTime(q, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + duration * 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    noise.start(startTime);
  }

  private playTone(
    ctx: BaseAudioContext,
    out: AudioNode,
    startTime: number,
    duration: number,
    startFreq: number,
    endFreq: number,
    type: OscillatorType,
    peakGain: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration * 0.85);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(out);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  /** Crisp ascending Balatro-meets-Stardew chime when toggling sound ON. */
  public playSoundEnabledChime(): void {
    this.withAudio((ctx, out, now) => {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        this.playTone(ctx, out, now + i * 0.055, 0.22, freq, freq * 1.01, 'triangle', 0.22);
      });
    });
  }

  /** Snappy Balatro-style cardstock hover flick + soft paper brush (debounced & pitch-varied). */
  public playHoverPaper(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverAt < 120) return;
      this.lastHoverAt = nowMs;
    }

    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.055, this.jitter(1900, 0.14), 1.4, 0.16);
      this.playTone(ctx, out, now, 0.038, this.jitter(620, 0.1), 840, 'triangle', 0.08);
    });
  }

  /** Crisp Liquid Glass tap for nav tabs & floating glass controls. */
  public playGlassTap(): void {
    this.withAudio((ctx, out, now) => {
      const f = this.jitter(880, 0.07);
      this.playTone(ctx, out, now, 0.075, f, f * 1.24, 'sine', 0.18);
      this.playTone(ctx, out, now + 0.01, 0.05, f * 2, f * 2.1, 'sine', 0.07);
    });
  }

  /**
   * Tactile Balatro/Stardew tack pop with escalating pentatonic combo pitch
   * when pinning multiple evidence items in a streak.
   */
  public playPin(adding: boolean): void {
    const offline =
      this.target !== null &&
      typeof OfflineAudioContext !== 'undefined' &&
      this.target.ctx instanceof OfflineAudioContext;
    let combo = 0;
    if (!offline) {
      const nowMs = performance.now();
      if (adding && nowMs - this.lastPinAt < 4500) {
        this.pinComboCount = Math.min(6, this.pinComboCount + 1);
      } else {
        this.pinComboCount = 0;
      }
      this.lastPinAt = nowMs;
      combo = this.pinComboCount;
    }

    const scale = [1, 1.122, 1.26, 1.498, 1.682, 2.0, 2.245];
    const mult = adding ? scale[combo] : 1;

    this.withAudio((ctx, out, now) => {
      const base = this.jitter(adding ? 440 * mult : 340, 0.04);
      // Tactile wooden/card pop body
      this.playTone(ctx, out, now, 0.095, base, adding ? base * 1.55 : base * 0.6, 'triangle', 0.28);
      // Crisp bright harmonic ping
      if (adding) {
        this.playTone(ctx, out, now + 0.025, 0.13, base * 2, base * 2.02, 'sine', 0.14);
      }
      // Subtle paper tack fiber snap
      this.playFilteredNoise(ctx, out, now, 0.045, this.jitter(2200, 0.12), 1.6, 0.15);
    });
  }

  /** A fresh sheet flicked open: a dry snap, a bright slide, loose fibres and a touch of cool air. */
  public playSheetOpen(paper: Paper = 'sheet'): void {
    // Stiff card is lower and has few loose fibres. Thin printer paper is the opposite.
    const { pitch, length, fibres } = {
      sheet: { pitch: 1, length: 1, fibres: 6 },
      card: { pitch: 0.62, length: 0.8, fibres: 1 },
      thin: { pitch: 1.3, length: 1.15, fibres: 11 },
      stack: { pitch: 0.75, length: 1.2, fibres: 5 },
    }[paper];
    this.withAudio((ctx, out, now) => {
      const freq = (base: number) => this.jitter(base * pitch, 0.1);
      this.playFilteredNoise(ctx, out, now, 0.02, freq(3400), 1, 0.42);
      this.playFilteredNoise(ctx, out, now + 0.015, 0.17 * length, freq(2300), 0.8, 0.4, 6200 * pitch);
      this.playPaperCrackle(ctx, out, now + 0.04, 0.16 * length, fibres, 0.32);
      this.playFilteredNoise(ctx, out, now + 0.13, 0.05, freq(2900), 1.2, 0.26);
      if (paper === 'card') this.playTone(ctx, out, now, 0.05, 330, 210, 'triangle', 0.16);
      if (paper === 'stack') {
        this.playTone(ctx, out, now + 0.02, 0.08, 170, 95, 'sine', 0.24);
        this.playFilteredNoise(ctx, out, now + 0.19, 0.08, freq(2000), 1, 0.26);
      }
      this.playTone(ctx, out, now + 0.05, 0.22, this.jitter(2349.3, 0.02), 2360, 'sine', 0.045);
      this.playFilteredNoise(ctx, out, now + 0.08, 0.28, 6500, 0.6, 0.06, 9000);
    });
  }

  /** Pencil on paper, from one light tick to a firm underline. Takes a weight from 1 to 3. */
  public playPencil(weight: number): void {
    this.withAudio((ctx, out, now) => {
      const length = 0.035 + weight * 0.035;
      this.playFilteredNoise(ctx, out, now, length, this.jitter(3300, 0.08), 1.6, 0.14 + weight * 0.08, 4300);
      this.playTone(ctx, out, now, 0.025, 900 - weight * 130, 600, 'triangle', 0.03 + weight * 0.025);
      if (weight >= 3) {
        this.playFilteredNoise(ctx, out, now + 0.17, 0.16, this.jitter(3000, 0.08), 1.6, 0.36, 4600);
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
    this.withAudio((ctx, out, now) => {
      const freq = this.jitter(3500, 0.2);
      this.playFilteredNoise(ctx, out, now, 0.045 + Math.random() * 0.04, freq, 1.8, 0.22, freq * 1.25);
    });
  }

  /** A small card slides in over the desk, or back out. */
  public playCardSlide(opening: boolean): void {
    this.withAudio((ctx, out, now) => {
      const [from, to] = opening ? [1500, 3400] : [3000, 1300];
      this.playFilteredNoise(ctx, out, now, 0.13, this.jitter(from, 0.08), 1, 0.26, to);
      this.playTone(ctx, out, now + 0.1, 0.045, opening ? 420 : 300, opening ? 340 : 200, 'triangle', 0.1);
    });
  }

  /** Every section of the desk has its own object: wood, cork, a door latch and a turned page. */
  public playSection(section: 'desk' | 'board' | 'interviews' | 'findings'): void {
    this.withAudio((ctx, out, now) => {
      if (section === 'desk') {
        this.playTone(ctx, out, now, 0.09, this.jitter(230, 0.05), 150, 'triangle', 0.26);
        this.playFilteredNoise(ctx, out, now, 0.03, 1300, 1, 0.24);
      } else if (section === 'board') {
        this.playTone(ctx, out, now, 0.06, this.jitter(410, 0.05), 250, 'sine', 0.3);
        this.playFilteredNoise(ctx, out, now, 0.025, 850, 0.8, 0.34);
      } else if (section === 'interviews') {
        [0, 0.085].forEach((at, i) => {
          this.playFilteredNoise(ctx, out, now + at, 0.016, 2300 - i * 700, 2, 0.42);
          this.playTone(ctx, out, now + at, 0.05, 520 - i * 220, 260 - i * 80, 'triangle', 0.15);
        });
      } else {
        this.playFilteredNoise(ctx, out, now, 0.2, this.jitter(1700, 0.08), 0.9, 0.34, 4800);
        this.playFilteredNoise(ctx, out, now + 0.19, 0.04, 2400, 1, 0.26);
      }
    });
  }

  /** The verdict stamp comes off its pad: a wooden lift and a wet touch of ink. */
  public playStampPickup(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.05, 260, 380, 'triangle', 0.2);
      this.playFilteredNoise(ctx, out, now + 0.09, 0.1, 620, 2, 0.32, 1500);
      this.playTone(ctx, out, now + 0.1, 0.09, 180, 130, 'sine', 0.18);
    });
  }

  /** A wrong accusation: a dull thud, then the page is crumpled up. */
  public playFindingRejected(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.24, 84, 48, 'sine', 0.6);
      this.playFilteredNoise(ctx, out, now, 0.05, 420, 0.8, 0.4);
      this.playFilteredNoise(ctx, out, now + 0.22, 0.5, 1900, 0.7, 0.2, 1200);
      this.playPaperCrackle(ctx, out, now + 0.2, 0.5, 26, 0.5);
    });
  }

  /** A finding the committee has already heard: a limp page dropped on the pile. */
  public playFindingRepeated(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.15, 1500, 0.8, 0.3, 700);
      this.playTone(ctx, out, now + 0.12, 0.09, 165, 100, 'sine', 0.26);
    });
  }

  /** Crisp cardstock folder close pat. */
  public playSheetClose(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.08, this.jitter(820, 0.1), 1.1, 0.22);
      this.playTone(ctx, out, now, 0.075, this.jitter(240, 0.06), 125, 'triangle', 0.18);
    });
  }

  /** Balatro-style crisp card-lift swish + wooden snap when picking up a board pin card. */
  public playCardPickup(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.06, this.jitter(1850, 0.12), 1.4, 0.2);
      this.playTone(ctx, out, now, 0.06, this.jitter(320, 0.06), 540, 'triangle', 0.2);
    });
  }

  /** Authoritative magnetic snap-down thock when dropping a board card onto the desk. */
  public playCardDrop(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.08, this.jitter(245, 0.07), 110, 'triangle', 0.28);
      this.playFilteredNoise(ctx, out, now, 0.045, this.jitter(1100, 0.1), 1.3, 0.16);
    });
  }

  /** Balatro-style snappy card select/lock-in pop. */
  public playCardSelect(selected: boolean): void {
    this.withAudio((ctx, out, now) => {
      const f = this.jitter(selected ? 560 : 390, 0.05);
      this.playTone(ctx, out, now, 0.075, f, selected ? f * 1.45 : f * 0.72, 'triangle', 0.22);
    });
  }

  /** Twine pulled across the board and wound tight round a pin. */
  public playConnect(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.17, this.jitter(1500, 0.08), 1.6, 0.34, 3300);
      // The twist of the fibres, felt as a fast run of tiny catches.
      for (let i = 0; i < 9; i++) {
        this.playFilteredNoise(ctx, out, now + 0.02 + i * 0.016, 0.008, this.jitter(2600, 0.15), 1.2, 0.2);
      }
      this.playFilteredNoise(ctx, out, now + 0.19, 0.016, 1500, 1, 0.8);
      this.playFilteredNoise(ctx, out, now + 0.2, 0.05, 750, 1, 0.3);
    });
  }

  /** Cozy botanical leaf rustle + bright dew chime when interacting with PaperMint leaves. */
  public playLeafRustle(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.1, this.jitter(2450, 0.14), 1.7, 0.22);
      const f = this.jitter(1046, 0.07);
      this.playTone(ctx, out, now + 0.025, 0.15, f, f * 1.26, 'sine', 0.18);
    });
  }

  /** Moves everything played into it from one ear to the other. -1 is left and 1 is right. */
  private panAcross(
    ctx: BaseAudioContext,
    out: AudioNode,
    startTime: number,
    duration: number,
    from: number,
    to: number
  ): AudioNode {
    const pan = ctx.createStereoPanner();
    pan.pan.setValueAtTime(from, startTime);
    pan.pan.linearRampToValueAtTime(to, startTime + duration);
    pan.connect(out);
    return pan;
  }

  /** Tiny dry snaps of paper fibre, scattered over a time. */
  private playPaperCrackle(
    ctx: BaseAudioContext,
    out: AudioNode,
    startTime: number,
    duration: number,
    count: number,
    peakGain: number
  ): void {
    for (let i = 0; i < count; i++) {
      const t = startTime + ((i + Math.random()) / count) * duration;
      const gain = peakGain * (0.4 + Math.random() * 0.6);
      this.playFilteredNoise(ctx, out, t, 0.014, this.jitter(4600, 0.4), 1.2, gain);
    }
  }

  /** The startup sprig flutters up from below: cool air and a few turns of a leaf. */
  public playStartupRise(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.45, 1100, 0.8, 0.28, 3800);
      [0.02, 0.09, 0.17, 0.27].forEach((at, i) =>
        this.playFilteredNoise(ctx, out, now + at, 0.06, this.jitter(2300, 0.12), 1.3, 0.34 - i * 0.06)
      );
    });
  }

  /** A crisp sheet slides from left to right, with cold, bright drops on top. */
  public playStartupReveal(): void {
    this.withAudio((ctx, out, now) => {
      const moving = this.panAcross(ctx, out, now, 0.6, -0.7, 0.7);
      this.playFilteredNoise(ctx, moving, now, 0.6, 2400, 0.7, 0.26, 5600);
      this.playPaperCrackle(ctx, moving, now + 0.05, 0.48, 14, 0.36);
      [1318.5, 1568, 1975.5, 2349.3, 2637].forEach((freq, i) =>
        this.playTone(ctx, moving, now + 0.12 + i * 0.07, 0.28, freq, freq * 1.004, 'sine', 0.075)
      );
    });
  }

  /** The same sheet pulled back, lower and drier. */
  public playStartupWipe(): void {
    this.withAudio((ctx, out, now) => {
      const moving = this.panAcross(ctx, out, now, 0.45, 0.7, -0.7);
      this.playFilteredNoise(ctx, moving, now, 0.45, 4800, 0.7, 0.32, 1900);
      this.playPaperCrackle(ctx, moving, now + 0.05, 0.34, 8, 0.3);
    });
  }

  /** A light rush of air as the sprig leaves for the heading. */
  public playStartupFlight(): void {
    this.withAudio((ctx, out, now) => {
      const left = this.panAcross(ctx, out, now, 0.5, -0.2, -0.6);
      this.playFilteredNoise(ctx, left, now, 0.5, 1500, 0.9, 0.36, 5200);
    });
  }

  /** It lands: a paper tap, a glassy chord and a breath of menthol. */
  public playStartupLand(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.03, 3200, 1, 0.42);
      this.playTone(ctx, out, now, 0.05, 520, 300, 'triangle', 0.14);
      [1568, 2349.3, 3136].forEach((freq, i) =>
        this.playTone(ctx, out, now + 0.02 + i * 0.045, 0.75, freq, freq, 'sine', 0.13 - i * 0.03)
      );
      this.playFilteredNoise(ctx, out, now + 0.04, 0.55, 6500, 0.6, 0.08, 9500);
    });
  }

  /** The case folder: its seal cracks, the cover brushes open and the pages inside slide out. */
  public playFolderOpen(): void {
    this.withAudio((ctx, out, now) => {
      // The crack is two snaps almost at once, then crumbs. A low note here sounds like a knock on wood.
      this.playFilteredNoise(ctx, out, now, 0.007, this.jitter(2600, 0.06), 0.7, 2.4);
      this.playFilteredNoise(ctx, out, now + 0.013, 0.012, this.jitter(1700, 0.06), 0.9, 2.8);
      this.playFilteredNoise(ctx, out, now + 0.014, 0.035, 3800, 0.8, 0.7, 2200);
      [0.034, 0.05, 0.071, 0.1].forEach((at, i) =>
        this.playFilteredNoise(ctx, out, now + at, 0.006, this.jitter(3200, 0.25), 1, 0.7 - i * 0.14)
      );
      this.playFilteredNoise(ctx, out, now + 0.05, 0.3, this.jitter(1200, 0.08), 0.7, 0.24, 3000);
      this.playPaperCrackle(ctx, out, now + 0.11, 0.2, 5, 0.12);
      this.playFilteredNoise(ctx, out, now + 0.21, 0.24, this.jitter(2000, 0.08), 0.8, 0.22, 3800);
      this.playFilteredNoise(ctx, out, now + 0.32, 0.22, this.jitter(2300, 0.08), 0.8, 0.16, 1500);
    });
  }

  /** An envelope: a quick rip along the flap, then the letter slides out. */
  public playEnvelopeOpen(delay = 0): void {
    this.withAudio((ctx, out, now) => {
      const t = now + delay;
      this.playFilteredNoise(ctx, out, t, 0.17, this.jitter(1300, 0.08), 0.8, 0.26, 2900);
      // A rip is fibres giving way one after another, faster and faster.
      for (let i = 0; i < 18; i++) {
        const at = 0.17 * Math.sqrt(i / 18);
        this.playFilteredNoise(ctx, out, t + at, 0.012, this.jitter(2300, 0.3), 1, 0.14 + Math.random() * 0.2);
      }
      this.playFilteredNoise(ctx, out, t + 0.22, 0.2, this.jitter(1700, 0.08), 0.8, 0.22, 1000);
    });
  }

  /** The tea mug: a porcelain clink, a small sip, and the cup set down again. */
  public playTeaClink(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.24, this.jitter(1760, 0.03), 1750, 'sine', 0.2);
      this.playTone(ctx, out, now + 0.015, 0.22, this.jitter(2637, 0.03), 2620, 'sine', 0.12);
      this.playFilteredNoise(ctx, out, now + 0.32, 0.26, 1300, 2.2, 0.2, 3100);
      this.playTone(ctx, out, now + 0.85, 0.07, 300, 190, 'triangle', 0.16);
      this.playTone(ctx, out, now + 0.85, 0.16, this.jitter(1480, 0.03), 1470, 'sine', 0.08);
    });
  }

  private scheduleNoteTaking(ctx: BaseAudioContext, out: AudioNode, now: number): void {
    let at = 0.03;
    [0.09, 0.05, 0.12, 0.07].forEach((length) => {
      const stroke = this.jitter(length, 0.25);
      const freq = this.jitter(2300, 0.12);
      this.playFilteredNoise(ctx, out, now + at, stroke, freq, 1.3, 0.24, freq * 1.3);
      at += stroke + 0.025 + Math.random() * 0.03;
    });
    this.playFilteredNoise(ctx, out, now + at + 0.04, 0.014, 1900, 1.2, 0.36);
  }

  /** The answer goes into your notebook: a few pen strokes of uneven length, then a full stop. */
  public playNoteTaking(): void {
    this.withAudio((ctx, out, now) => this.scheduleNoteTaking(ctx, out, now));
  }

  /** One low note and a held breath before the person speaks again. */
  public playNewStatement(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.6, 110, 82, 'sine', 0.42);
      this.playFilteredNoise(ctx, out, now, 0.3, 300, 0.7, 0.1);
      this.scheduleNoteTaking(ctx, out, now + 0.7);
    });
  }

  /** Warm antique desk-clock chime + mechanical click when spending working slots. */
  public playSlotAdvance(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.065, this.jitter(280, 0.05), 125, 'triangle', 0.22);
      this.playTone(ctx, out, now + 0.045, 0.32, 587.33, 585, 'sine', 0.2);
      this.playTone(ctx, out, now + 0.09, 0.3, 880, 876, 'sine', 0.14);
    });
  }

  /** One wheel of an old adding machine clicks round. It grows a little brighter as the total climbs. */
  public playScoreEscalationTick(step: number): void {
    const climb = 1 + Math.min(14, step) * 0.03;
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.007, this.jitter(2100 * climb, 0.04), 1.2, 2);
      this.playFilteredNoise(ctx, out, now + 0.016, 0.018, this.jitter(1100 * climb, 0.04), 1.4, 1.4);
    });
  }

  /** A finding goes on file: the sheet slides in, and a bulldog clip snaps shut on it. */
  public playFindingSaved(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.18, this.jitter(1600, 0.08), 0.8, 0.32, 3200);
      this.playFilteredNoise(ctx, out, now + 0.22, 0.008, 3300, 1, 0.8);
      this.playFilteredNoise(ctx, out, now + 0.233, 0.02, 1500, 1, 0.65);
      this.playFilteredNoise(ctx, out, now + 0.25, 0.05, 2700, 2.5, 0.22);
    });
  }

  /** The office cat: four slow breaths of purring, louder on the way in. */
  public playPurr(): void {
    this.withAudio((ctx, out, now) => {
      for (let i = 0; i < 52; i++) {
        const breath = 0.35 + 0.65 * Math.abs(Math.sin((i / 13) * Math.PI));
        this.playFilteredNoise(ctx, out, now + i * 0.042, 0.034, 190, 1.2, 0.5 * breath);
        this.playTone(ctx, out, now + i * 0.042, 0.034, 92, 74, 'triangle', 0.16 * breath);
      }
    });
  }

  /** Hot water reaches an old pipe: two clanks, then a third that thinks about it first. */
  public playRadiator(): void {
    this.withAudio((ctx, out, now) => {
      [0, 0.16, 0.72].forEach((at) => {
        [523, 1387, 2210].forEach((freq, i) => {
          this.playTone(ctx, out, now + at, 0.4 - i * 0.1, this.jitter(freq, 0.02), freq, 'sine', 0.2 / (i + 1));
        });
        this.playFilteredNoise(ctx, out, now + at, 0.02, 1800, 1, 0.5);
      });
    });
  }

  /** A souvenir does its trick. */
  public playSouvenir(sound: SouvenirSound): void {
    const [from, to, length, wave, level, air] = SOUVENIR_SOUNDS[sound];
    this.withAudio((ctx, out, now) => {
      const pitch = this.jitter(1, 0.05);
      this.playTone(ctx, out, now, length, from * pitch, to * pitch, wave, level);
      if (air) this.playFilteredNoise(ctx, out, now, Math.min(length, 0.2), from * 2, 0.9, air);
    });
  }

  /** Two souvenirs knock together, or one lands on the shelf. Takes a force from 0 to 1. */
  public playKnock(force: number): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.07, this.jitter(260, 0.15), 170, 'sine', 0.08 + force * 0.3);
      this.playFilteredNoise(ctx, out, now, 0.025, this.jitter(1500, 0.15), 1, 0.05 + force * 0.25);
    });
  }

  /** Quiet brush of a sheet landing in the case folder. */
  public playFilingPaper(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.07, this.jitter(1300, 0.12), 0.8, 0.12);
    });
  }

  /** Short, dry knock of a wooden stamp on a desk, with no chord, when the final report is filed. */
  public playSealReport(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.17, 98, 60, 'sine', 0.6);
      this.playTone(ctx, out, now, 0.07, 215, 196, 'sine', 0.24);
      this.playTone(ctx, out, now, 0.045, 342, 325, 'sine', 0.13);
      this.playFilteredNoise(ctx, out, now, 0.03, 700, 0.7, 0.5);
      this.playFilteredNoise(ctx, out, now + 0.02, 0.09, 360, 0.7, 0.16);
    });
  }
}

export const soundEngine = new ProceduralSoundEngine();

// In development, a live update would swap in a new engine that is switched off, so reload instead.
import.meta.hot?.accept(() => window.location.reload());
