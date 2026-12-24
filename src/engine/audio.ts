/// <reference types="vite/client" />
/**
 * Procedural cozy + tactile Web Audio foley engine for PaperMint.
 * Inspired by Stardew Valley (randomized pitch variation & material foley)
 * and Balatro (snappy card-shuffle ticks, spring snaps & pitch-escalating chimes).
 * On by default (choice persisted in localStorage); zero external audio assets.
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

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) {
      this.bindGestureUnlock();
    }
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
      if (setup && setup.ctx.state === 'suspended') {
        void setup.ctx.resume();
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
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
      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(6, ctx.currentTime);
      compressor.attack.setValueAtTime(0.003, ctx.currentTime);
      compressor.release.setValueAtTime(0.12, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.85 * this.volume, ctx.currentTime);
      master.connect(compressor);
      compressor.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
    }
    return { ctx: this.ctx, out: this.masterGain! };
  }

  /**
   * Schedules audio safely even when AudioContext is waking up from 'suspended',
   * preventing silent dropped notes in Safari and Chrome.
   */
  private withAudio(fn: (ctx: AudioContext, out: AudioNode, now: number) => void): void {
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
    ctx: AudioContext,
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
    ctx: AudioContext,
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
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 120) return;
    this.lastHoverAt = nowMs;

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
    const nowMs = performance.now();
    if (adding && nowMs - this.lastPinAt < 4500) {
      this.pinComboCount = Math.min(6, this.pinComboCount + 1);
    } else {
      this.pinComboCount = 0;
    }
    this.lastPinAt = nowMs;

    const scale = [1, 1.122, 1.26, 1.498, 1.682, 2.0, 2.245];
    const mult = adding ? scale[this.pinComboCount] : 1;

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

  /** Warm two-stage paper unfold rustle when opening an evidence sheet. */
  public playSheetOpen(): void {
    this.withAudio((ctx, out, now) => {
      this.playFilteredNoise(ctx, out, now, 0.11, this.jitter(1150, 0.1), 1.1, 0.26);
      this.playFilteredNoise(ctx, out, now + 0.055, 0.09, this.jitter(2000, 0.1), 1.4, 0.18);
      this.playTone(ctx, out, now + 0.02, 0.07, 260, 390, 'sine', 0.1);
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

  /** Plucked twine harmonic interval when linking two pins on the Evidence Board. */
  public playConnect(): void {
    this.withAudio((ctx, out, now) => {
      [440, 659.25].forEach((base, idx) => {
        const f = this.jitter(base, 0.03);
        this.playTone(ctx, out, now + idx * 0.045, 0.18, f, f * 1.01, 'triangle', 0.22);
      });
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
    ctx: AudioContext,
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
    ctx: AudioContext,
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

  /** A minty pop as a folder or envelope comes open: a cork, a crisp tear and two cold notes. */
  public playEnvelopeOpen(delay = 0): void {
    this.withAudio((ctx, out, now) => {
      const t = now + delay;
      this.playTone(ctx, out, t, 0.07, this.jitter(400, 0.05), 1250, 'sine', 0.34);
      this.playFilteredNoise(ctx, out, t, 0.022, 3000, 1, 0.4);
      this.playFilteredNoise(ctx, out, t + 0.02, 0.2, 2200, 0.8, 0.34, 6000);
      this.playPaperCrackle(ctx, out, t + 0.03, 0.18, 6, 0.32);
      [1568, 2349.3].forEach((freq, i) =>
        this.playTone(ctx, out, t + 0.05 + i * 0.05, 0.45, freq, freq, 'sine', 0.11 - i * 0.03)
      );
      this.playFilteredNoise(ctx, out, t + 0.08, 0.4, 6500, 0.6, 0.07, 9500);
    });
  }

  /** Delicate porcelain mint-tea mug clink when tapping the desk tea sprite. */
  public playTeaClink(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.24, this.jitter(1760, 0.03), 1750, 'sine', 0.2);
      this.playTone(ctx, out, now + 0.015, 0.22, this.jitter(2637, 0.03), 2620, 'sine', 0.12);
    });
  }

  /** Characterful Stardew-style dialogue blip cadence when an interviewee speaks. */
  public playDialogueBlip(voiceVariant = 1): void {
    this.withAudio((ctx, out, now) => {
      const registers = [250, 355, 290, 410, 270, 330];
      const baseFreq = registers[(voiceVariant - 1) % registers.length];
      for (let i = 0; i < 4; i++) {
        const t = now + i * 0.062;
        const f = this.jitter(baseFreq * (i === 3 ? 1.12 : 1), 0.1);
        this.playTone(ctx, out, t, 0.055, f, f * 0.9, 'triangle', 0.2);
      }
    });
  }

  /** One low note and a held breath before the person speaks again. */
  public playNewStatement(voiceVariant = 1): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.6, 110, 82, 'sine', 0.42);
      this.playFilteredNoise(ctx, out, now, 0.3, 300, 0.7, 0.1);
    });
    window.setTimeout(() => this.playDialogueBlip(voiceVariant), 700);
  }

  /** Warm antique desk-clock chime + mechanical click when spending working slots. */
  public playSlotAdvance(): void {
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.065, this.jitter(280, 0.05), 125, 'triangle', 0.22);
      this.playTone(ctx, out, now + 0.045, 0.32, 587.33, 585, 'sine', 0.2);
      this.playTone(ctx, out, now + 0.09, 0.3, 880, 876, 'sine', 0.14);
    });
  }

  /** Balatro-style pitch-escalating chip/counter tick for Debrief score tallying. */
  public playScoreEscalationTick(step: number): void {
    const semitones = Math.min(14, step);
    const freq = 392 * Math.pow(2, semitones / 12);
    this.withAudio((ctx, out, now) => {
      this.playTone(ctx, out, now, 0.11, freq, freq * 1.06, 'triangle', 0.22);
      this.playTone(ctx, out, now + 0.01, 0.09, freq * 2, freq * 2.02, 'sine', 0.1);
    });
  }

  /** Cozy ascending marimba arpeggio when adding a Finding to the report. */
  public playFindingSaved(): void {
    this.withAudio((ctx, out, now) => {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        this.playTone(ctx, out, now + idx * 0.065, 0.25, this.jitter(freq, 0.02), freq, 'triangle', 0.24);
      });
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
