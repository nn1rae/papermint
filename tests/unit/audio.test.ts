// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { soundEngine } from '../../src/engine/audio';
import {
  playClaimStripLand,
  playClaimVoided,
  playFileClose,
  playFileOpen,
  playHologramTip,
  playPinLine,
  playProofStripLand,
  playVerdictStamp,
} from '../../src/engine/audio/coreCues';
import { materials } from '../../src/engine/audio/materials';
import { seededRandom, VariantPicker, volumeToGain } from '../../src/engine/audio/variation';
import { VoicePool } from '../../src/engine/audio/voices';

it('plays in silent mode and wakes at the end of a touch on an iPhone', () => {
  const param = { setValueAtTime: vi.fn() };
  const node = {
    connect: vi.fn(),
    gain: param,
    threshold: param,
    knee: param,
    ratio: param,
    attack: param,
    release: param,
  };
  const resume = vi.fn(() => Promise.resolve());
  vi.stubGlobal(
    'AudioContext',
    class {
      state = 'interrupted';
      currentTime = 0;
      resume = resume;
      createGain = () => node;
      createDynamicsCompressor = () => node;
    }
  );
  const audioSession = { type: 'auto' };
  Object.assign(navigator, { audioSession });

  soundEngine.setEnabled(true);
  window.dispatchEvent(new Event('touchend'));

  expect(audioSession.type).toBe('playback');
  expect(resume).toHaveBeenCalledOnce();
});

describe('VoicePool (voice limit and priority stealing)', () => {
  it('caps total active voices at 16, stealing lowest tier then oldest with a 5 ms fade', () => {
    const pool = new VoicePool(16, 3, 0.005);
    const faded: Array<{ id: string; at: number; fade: number }> = [];

    // Fill 16 voices: 2x Tier 1, 4x Tier 2, 6x Tier 3, 4x Tier 4
    for (let i = 0; i < 2; i++) {
      pool.admit(`t1-${i}`, 1, 0, 5, (at, fade) => faded.push({ id: `t1-${i}`, at, fade }));
    }
    for (let i = 0; i < 4; i++) {
      pool.admit(`t2-${i}`, 2, 0.01 * i, 5, (at, fade) => faded.push({ id: `t2-${i}`, at, fade }));
    }
    for (let i = 0; i < 6; i++) {
      pool.admit(`t3-${i}`, 3, 0.01 * i, 5, (at, fade) => faded.push({ id: `t3-${i}`, at, fade }));
    }
    for (let i = 0; i < 4; i++) {
      pool.admit(`t4-${i}`, 4, 0.01 * i, 5, (at, fade) => faded.push({ id: `t4-${i}`, at, fade }));
    }
    expect(pool.getActiveCount(0.1)).toBe(16);

    // 5 new Tier 2 cues arrive: must steal all 4 Tier 4s (oldest first), then the oldest Tier 3.
    for (let i = 0; i < 5; i++) {
      const v = pool.admit(`new-t2-${i}`, 2, 0.2 + i * 0.01, 5, () => {});
      expect(v).not.toBeNull();
      expect(pool.getActiveCount()).toBe(16);
    }

    expect(faded.map((f) => f.id)).toEqual(['t4-0', 't4-1', 't4-2', 't4-3', 't3-0']);
    for (const f of faded) expect(f.fade).toBe(0.005);
    expect(pool.getStats().peakVoices).toBe(16);
  });

  it('caps identical cues at 3 active voices and steals the oldest of that cue', () => {
    const pool = new VoicePool(16, 3, 0.005);
    const faded: number[] = [];

    for (let i = 0; i < 5; i++) {
      const v = pool.admit('hover', 4, i * 0.05, 2, () => faded.push(i));
      expect(v).not.toBeNull();
    }

    expect(pool.getActiveCount()).toBe(3);
    expect(faded).toEqual([0, 1]);
  });

  it('never cuts Tier 1 voices and never lets a lower tier steal a higher tier', () => {
    const pool = new VoicePool(4, 3, 0.005);
    const cutT1 = vi.fn();
    const cutT2 = vi.fn();

    pool.admit('sig-a', 1, 0, 5, cutT1);
    pool.admit('sig-b', 1, 0, 5, cutT1);
    pool.admit('dec-a', 2, 0, 5, cutT2);
    pool.admit('dec-b', 2, 0, 5, cutT2);

    // A Tier 4 whisper must be dropped rather than cutting Tier 2 or Tier 1.
    expect(pool.admit('hover', 4, 0.1, 5, () => {})).toBeNull();
    expect(cutT1).not.toHaveBeenCalled();
    expect(cutT2).not.toHaveBeenCalled();

    // Fill all 4 slots with Tier 1 (stealing the two Tier 2s first), then a 5th Tier 1 must NOT cut Tier 1.
    expect(pool.admit('sig-c', 1, 0.2, 5, cutT1)).not.toBeNull();
    expect(pool.admit('sig-d', 1, 0.2, 5, cutT1)).not.toBeNull();
    expect(cutT2).toHaveBeenCalledTimes(2);
    expect(pool.admit('sig-e', 1, 0.3, 5, () => {})).toBeNull();
    expect(cutT1).not.toHaveBeenCalled();

    // 4th of the same Tier 1 cue must also never cut Tier 1.
    const pool2 = new VoicePool(16, 3, 0.005);
    const cutSameT1 = vi.fn();
    expect(pool2.admit('stamp', 1, 0, 5, cutSameT1)).not.toBeNull();
    expect(pool2.admit('stamp', 1, 0.01, 5, cutSameT1)).not.toBeNull();
    expect(pool2.admit('stamp', 1, 0.02, 5, cutSameT1)).not.toBeNull();
    expect(pool2.admit('stamp', 1, 0.03, 5, cutSameT1)).toBeNull();
    expect(cutSameT1).not.toHaveBeenCalled();
  });

  it('prunes expired voices before stealing', () => {
    const pool = new VoicePool(2, 3, 0.005);
    const faded = vi.fn();
    pool.admit('a', 3, 0, 0.1, faded);
    pool.admit('b', 3, 0, 0.1, faded);

    // At t = 0.2 both voices have finished, so admitting a 3rd does not steal anything.
    expect(pool.admit('c', 3, 0.2, 0.5, () => {})).not.toBeNull();
    expect(faded).not.toHaveBeenCalled();
    expect(pool.getActiveCount(0.2)).toBe(1);
  });
});

describe('VariantPicker (no direct repeats)', () => {
  it('never repeats the same variant back-to-back across random or adversarial RNGs', () => {
    const picker = new VariantPicker();
    const rng = seededRandom(42);

    for (const count of [2, 3, 4, 5]) {
      let prev = -1;
      for (let i = 0; i < 200; i++) {
        const idx = picker.pick(`k-${count}`, count, rng);
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(idx).toBeLessThan(count);
        expect(idx).not.toBe(prev);
        prev = idx;
      }
    }

    // Even a stuck RNG returning 0 or 0.999999 must alternate rather than repeat.
    for (const stuck of [() => 0, () => 0.999999]) {
      picker.reset('stuck');
      let prev = -1;
      for (let i = 0; i < 20; i++) {
        const idx = picker.pick('stuck', 3, stuck);
        expect(idx).not.toBe(prev);
        prev = idx;
      }
    }

    expect(picker.pick('single', 1, rng)).toBe(0);
  });
});

describe('volumeToGain (perceptual quadratic hearing curve)', () => {
  it('squares the 0..1 slider, clamps out-of-range values, and stays strictly monotonic', () => {
    expect(volumeToGain(0)).toBe(0);
    expect(volumeToGain(1)).toBeCloseTo(0.85, 6);
    // Half slider = 1/4 amplitude (-12 dB), well below linear half (0.425)
    expect(volumeToGain(0.5)).toBeCloseTo(0.85 * 0.25, 6);
    expect(volumeToGain(0.5)).toBeLessThan(0.85 * 0.5);
    // 10% slider = 1/100 amplitude (-40 dB)
    expect(volumeToGain(0.1)).toBeCloseTo(0.85 * 0.01, 6);

    // Clamping & non-finite safety
    expect(volumeToGain(-0.5)).toBe(0);
    expect(volumeToGain(1.5)).toBeCloseTo(0.85, 6);
    expect(volumeToGain(Number.NaN)).toBe(0);

    // Strictly monotonic on [0, 1]
    let prev = -1;
    for (let step = 0; step <= 20; step++) {
      const g = volumeToGain(step / 20);
      expect(g).toBeGreaterThan(prev);
      prev = g;
    }
  });
});

describe('material tools (contact, body, tail buffers)', () => {
  it('builds finite, non-silent buffers with >= 3 variants for all 7 materials', () => {
    const sr = 48000;
    const rng = seededRandom(12345);
    const list = [
      materials.paper,
      materials.wood,
      materials.rubber,
      materials.metal,
      materials.glass,
      materials.foil,
      materials.felt,
      materials.cork,
    ];

    for (const mat of list) {
      for (const spec of [mat.contact(), mat.body(), mat.tail()]) {
        expect(spec.variants).toBeGreaterThanOrEqual(3);
        const samples = spec.build(sr, 0, rng);
        expect(samples.length).toBeGreaterThan(16);
        let peak = 0;
        for (let i = 0; i < samples.length; i++) {
          expect(Number.isFinite(samples[i])).toBe(true);
          const a = Math.abs(samples[i]);
          if (a > peak) peak = a;
        }
        expect(peak).toBeGreaterThan(0.1);
        expect(peak).toBeLessThanOrEqual(1);
      }
    }
  });
});

describe('Step 4 core cues (dedicated functions)', () => {
  it('routes all eight core cues through playCue with proper tier, space, and ducking', () => {
    const calls: Array<{ id: string; tier: number; space?: string; duck?: boolean }> = [];
    const runner = {
      playCue: (
        id: string,
        opts: { tier: number; space?: string; duck?: boolean },
        _recipe: unknown
      ) => {
        calls.push({ id, tier: opts.tier, space: opts.space, duck: opts.duck });
      },
    };

    playClaimVoided(runner as never);
    playVerdictStamp(runner as never);
    playPinLine(runner as never);
    playProofStripLand(runner as never);
    playClaimStripLand(runner as never);
    playHologramTip(runner as never);
    playFileOpen('sheet', runner as never);
    playFileOpen('card', runner as never);
    playFileOpen('thin', runner as never);
    playFileOpen('stack', runner as never);
    playFileClose(runner as never);

    expect(calls.map((c) => c.id)).toEqual([
      'claim-voided',
      'verdict-stamp',
      'pin-line',
      'proof-strip-land',
      'claim-strip-land',
      'hologram-tip',
      'file-open-sheet',
      'file-open-card',
      'file-open-thin',
      'file-open-stack',
      'file-close',
    ]);
    // Claims use 'claim' bus (400 Hz HPF, no room send); proof & paper use 'room' bus
    expect(calls.find((c) => c.id === 'claim-strip-land')?.space).toBe('claim');
    expect(calls.find((c) => c.id === 'hologram-tip')?.space).toBe('claim');
    expect(calls.find((c) => c.id === 'proof-strip-land')?.space).toBe('room');
    expect(calls.find((c) => c.id === 'verdict-stamp')?.duck).toBe(true);
    expect(calls.find((c) => c.id === 'claim-voided')?.duck).toBe(true);
  });
});

describe('Step 5 full cue family routing', () => {
  it('routes every tier cue through playCue and removes legacy identity methods', () => {
    const spy = vi.spyOn(soundEngine, 'playCue').mockImplementation(() => {});
    try {
      soundEngine.playScoreStamp();
      soundEngine.playFolderOpen();
      soundEngine.playCaseLift();
      soundEngine.playCommitteeStamp();
      soundEngine.playDayTear();
      soundEngine.playFileArrives();
      soundEngine.playFolderShut();
      soundEngine.playMeetingBooked();
      soundEngine.playSoundReady();
      soundEngine.playIntakeRule();
      soundEngine.playIntakePunch();
      soundEngine.playIntakeStamp();
      soundEngine.playStartupReveal();
      soundEngine.playControlTap();
      soundEngine.playVolumeCheck();
      soundEngine.playPageTurn();
      soundEngine.playIntakeClick();
      soundEngine.playSecretFound();
      soundEngine.playGapOpen();
      soundEngine.playTablePaperLand();
      soundEngine.playEmailArrive();
      soundEngine.playCompareSlide(true);
      soundEngine.playVisitorSelect();
      soundEngine.playDisconnect();
      soundEngine.playLogoFoil();
      soundEngine.playSouvenirPickup();
      soundEngine.playStripTakeoff();
      soundEngine.playIntakeSlideAway();

      const byId = new Map(spy.mock.calls.map(([id, opts]) => [id, opts]));
      expect(byId.get('score-stamp')?.tier).toBe(1);
      expect(byId.get('folder-open')?.tier).toBe(1);
      expect(byId.get('case-lift')?.tier).toBe(3);
      expect(byId.get('committee-stamp')?.tier).toBe(2);
      expect(byId.get('startup-reveal')?.space).toBe('claim');
      expect(byId.get('control-tap')?.tier).toBe(3);
      expect(byId.get('gap-open')?.tier).toBe(3);
      expect(byId.get('strip-takeoff')?.tier).toBe(4);
      expect(byId.get('intake-slide-away')?.tier).toBe(4);

      const api = soundEngine as unknown as Record<string, unknown>;
      expect(api.playSealReport).toBeUndefined();
      expect(api.playSoundEnabledChime).toBeUndefined();
      expect(api.playGlassTap).toBeUndefined();
      expect(api.playLeafRustle).toBeUndefined();
    } finally {
      spy.mockRestore();
    }
  });
});

describe('Step 6 scheduling, latency compensation, and cancellation', () => {
  it('compensates scheduled start by outputLatency capped at 30 ms, and cancels pending voices and ducks', () => {
    const cancelled: number[] = [];
    const targetCalls: Array<[number, number, number]> = [];
    const stopped: number[] = [];
    const started: number[] = [];

    const makeParam = () => ({
      value: 1,
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
      setValueCurveAtTime: vi.fn(),
      cancelScheduledValues: vi.fn((t: number) => cancelled.push(t)),
      setTargetAtTime: vi.fn((v: number, t: number, tc: number) => targetCalls.push([v, t, tc])),
    });
    const makeNode = () => ({
      connect: vi.fn(function (this: unknown) {
        return this;
      }),
      disconnect: vi.fn(),
      gain: makeParam(),
      frequency: makeParam(),
      Q: makeParam(),
      pan: makeParam(),
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      playbackRate: makeParam(),
      type: 'lowpass',
      buffer: null as unknown,
      onended: null as null | (() => void),
      start: vi.fn((t: number) => started.push(t)),
      stop: vi.fn((t: number) => stopped.push(t)),
    });

    const fakeCtx = {
      state: 'running',
      currentTime: 10.0,
      sampleRate: 48000,
      outputLatency: 0.05, // 50 ms raw -> must be clamped to 30 ms compensation
      destination: makeNode(),
      resume: vi.fn(() => Promise.resolve()),
      createGain: () => makeNode(),
      createDynamicsCompressor: () => makeNode(),
      createBiquadFilter: () => makeNode(),
      createBufferSource: () => makeNode(),
      createOscillator: () => makeNode(),
      createStereoPanner: () => makeNode(),
      createBuffer: (_ch: number, len: number) => ({
        duration: len / 48000,
        getChannelData: () => new Float32Array(len),
      }),
    };

    // Inject mock context cleanly on the singleton for scheduling verification
    const eng = soundEngine as unknown as {
      ctx: unknown;
      graph: unknown;
      enabled: boolean;
      createBus: (c: unknown, d: unknown) => unknown;
    };
    const prevCtx = eng.ctx;
    const prevGraph = eng.graph;
    const prevEnabled = eng.enabled;
    const timingLog: Array<{
      cueId: string;
      scheduledCtxTime: number;
      outputLatency: number;
      latencyComp: number;
    }> = [];
    (window as unknown as { __soundTiming?: typeof timingLog }).__soundTiming = timingLog;

    try {
      eng.enabled = true;
      eng.graph = null;
      eng.ctx = null;

      vi.stubGlobal(
        'AudioContext',
        class {
          state = 'running';
          currentTime = 10.0;
          sampleRate = 48000;
          outputLatency = 0.05;
          destination = fakeCtx.destination;
          resume = fakeCtx.resume;
          createGain = fakeCtx.createGain;
          createDynamicsCompressor = fakeCtx.createDynamicsCompressor;
          createBiquadFilter = fakeCtx.createBiquadFilter;
          createBufferSource = fakeCtx.createBufferSource;
          createOscillator = fakeCtx.createOscillator;
          createStereoPanner = fakeCtx.createStereoPanner;
          createBuffer = fakeCtx.createBuffer;
        }
      );

      // Warm up AudioContext + AudioGraph (room impulse) before measuring schedule latency math
      void soundEngine.wake();

      // Schedule 169 ms ahead -> with 50 ms outputLatency clamped to 30 ms, starts at 10 + 0.139 = 10.139 s
      const handle = soundEngine.schedule(169, () => soundEngine.playScoreStamp(), {
        label: 'test:stamp',
      });
      expect(timingLog).toHaveLength(1);
      expect(timingLog[0].cueId).toBe('score-stamp');
      expect(timingLog[0].outputLatency).toBeCloseTo(0.05, 5);
      expect(timingLog[0].latencyComp).toBeCloseTo(0.03, 5);
      expect(timingLog[0].scheduledCtxTime).toBeCloseTo(10.139, 2);
      expect(handle.hasStarted()).toBe(false);
      expect(started.length).toBeGreaterThan(0);

      // Cancelling before startTime disconnects & stops all pending sources and cancels the scheduled duck
      const stoppedBefore = stopped.length;
      const cancelledBefore = cancelled.length;
      handle.cancel();
      expect(stopped.length).toBeGreaterThan(stoppedBefore);
      expect(cancelled.length).toBeGreaterThan(cancelledBefore);

      // When browser does not expose outputLatency, compensation is 0
      (eng.ctx as { outputLatency?: number }).outputLatency = undefined;
      const h2 = soundEngine.schedule(198, () => soundEngine.playProofStripLand(), {
        label: 'test:strip',
      });
      expect(timingLog).toHaveLength(2);
      expect(timingLog[1].outputLatency).toBe(0);
      expect(timingLog[1].latencyComp).toBe(0);
      expect(timingLog[1].scheduledCtxTime).toBeCloseTo(10.198, 2);
      (eng.ctx as { currentTime: number }).currentTime = 10.2;
      expect(h2.hasStarted()).toBe(true);
      h2.cancel();

      // Muting must retire a pending sound even if the player unmutes before contact.
      soundEngine.schedule(400, () => soundEngine.playDayTear());
      const stops = stopped.length;
      soundEngine.setEnabled(false);
      expect(stopped.length).toBeGreaterThan(stops);
      expect(soundEngine.getGraphStats()?.activeVoices).toBe(0);
      const silent = vi.fn();
      soundEngine.schedule(0, silent);
      soundEngine.setEnabled(true);
      expect(silent).not.toHaveBeenCalled();
      expect(soundEngine.getGraphStats()?.activeVoices).toBe(0);
    } finally {
      delete (window as unknown as { __soundTiming?: unknown }).__soundTiming;
      eng.ctx = prevCtx;
      eng.graph = prevGraph;
      eng.enabled = prevEnabled;
      vi.unstubAllGlobals();
    }
  });
});

describe('Room atmosphere (weather bed, no ticking clock)', () => {
  it('starts room air/rain/radiator without scheduling any 1 Hz clock ticks and stops cleanly', () => {
    vi.useFakeTimers();
    const stopCalls: number[] = [];
    const levels: number[] = [];
    const makeParam = () => ({
      value: 0,
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
      cancelScheduledValues: vi.fn(),
      setTargetAtTime: vi.fn((level: number) => levels.push(level)),
    });
    const makeNode = () => ({
      connect: vi.fn(function (this: unknown) {
        return this;
      }),
      disconnect: vi.fn(),
      gain: makeParam(),
      frequency: makeParam(),
      Q: makeParam(),
      pan: makeParam(),
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      playbackRate: makeParam(),
      type: 'lowpass',
      buffer: null as unknown,
      loop: false,
      onended: null as null | (() => void),
      start: vi.fn(),
      stop: vi.fn((t: number) => stopCalls.push(t)),
    });
    const mockCtx = {
      state: 'running',
      currentTime: 5,
      sampleRate: 48000,
      destination: makeNode(),
      createGain: () => makeNode(),
      createDynamicsCompressor: () => makeNode(),
      createBiquadFilter: () => makeNode(),
      createBufferSource: () => makeNode(),
      createOscillator: () => makeNode(),
      createStereoPanner: () => makeNode(),
      createBuffer: (_ch: number, len: number) => ({
        duration: len / 48000,
        numberOfChannels: _ch,
        length: len,
        sampleRate: 48000,
        getChannelData: () => new Float32Array(len),
      }),
    } as unknown as AudioContext;

    const origFetch = globalThis.fetch;
    globalThis.fetch = vi.fn(() => Promise.reject(new Error('offline'))) as unknown as typeof fetch;
    try {
      const bus = soundEngine.createBus(mockCtx, mockCtx.destination);
      soundEngine.resetGraphStats(bus);
      soundEngine.setLight('evening');
      soundEngine.setUrgency(1);
      const stop = soundEngine.startRoomOn(mockCtx, bus);

      // Advance 5 seconds: previously this triggered ~10 clock-tick voices; now zero clock voices fire.
      vi.advanceTimersByTime(5000);
      expect(soundEngine.getGraphStats(bus)?.totalStarted).toBe(0);

      // Light & urgency updates adjust the live room cleanly without throwing.
      soundEngine.setLight('morning');
      soundEngine.setUrgency(0);

      // Over a long quiet session, rare room events (radiator, distant chair) fire cleanly.
      vi.advanceTimersByTime(360_000);
      expect(soundEngine.getGraphStats(bus)?.totalStarted).toBeGreaterThanOrEqual(2);

      // Direct distant-chair and outside-window previews all run through the room voice pool cleanly.
      const beforePreview = soundEngine.getGraphStats(bus)?.totalStarted ?? 0;
      soundEngine.at(mockCtx, bus, 10, () => {
        soundEngine.playDistantChair('noon');
        soundEngine.playPassingCar(true, 1, 'evening');
        soundEngine.playPassingCar(false, -1, 'noon');
        soundEngine.playPassingBicycle(1, 'morning');
        soundEngine.playDistantBus(1, 'morning');
        soundEngine.playWindowPigeon(true, 'morning');
        soundEngine.playSashCreak('evening');
      });
      expect(soundEngine.getGraphStats(bus)?.totalStarted).toBe(beforePreview + 7);

      // How deep the rain sounds gives its mood away: 0.85 is quiet, and 0.72 is drips.
      const isDry = () => levels.some((level) => level === 0.85 || level === 0.72);
      vi.advanceTimersByTime(3_600_000);
      expect(isDry()).toBe(true);
      soundEngine.setWet(true);
      levels.length = 0;
      vi.advanceTimersByTime(3_600_000);
      expect(levels.length).toBeGreaterThan(0);
      expect(isDry()).toBe(false);

      stop();
      expect(stopCalls.length).toBeGreaterThanOrEqual(5);

      // After stopping the room, no further rare ambient timers fire.
      const afterStop = soundEngine.getGraphStats(bus)?.totalStarted ?? 0;
      vi.advanceTimersByTime(360_000);
      expect(soundEngine.getGraphStats(bus)?.totalStarted).toBe(afterStop);
    } finally {
      soundEngine.setWet(false);
      globalThis.fetch = origFetch;
      vi.useRealTimers();
    }
  });
});

describe('Interview voice synthesis (Brushed Paper & Wood)', () => {
  it('derives distinct deterministic profiles per person and synthesizes finite, peak-safe audio', async () => {
    const { deriveVoiceProfile, synthesizeVoicePhrase } = await import('../../src/engine/audio/voiceSynth');

    const garethA = deriveVoiceProfile('person-01', 'Gareth Vance', {
      skin: 2,
      hair: 'side',
      tone: 'grey',
      top: 'suit',
      colour: 'navy',
      lines: true,
    });
    const garethB = deriveVoiceProfile('person-01', 'Gareth Vance', {
      skin: 2,
      hair: 'side',
      tone: 'grey',
      top: 'suit',
      colour: 'navy',
      lines: true,
    });
    const nadia = deriveVoiceProfile('person-02', 'Nadia Osei', {
      skin: 5,
      hair: 'bun',
      tone: 'black',
      top: 'blazer',
      colour: 'violet',
      specs: 'square',
    });

    expect(garethA).toEqual(garethB);
    expect(garethA.f0Hz).not.toBe(nadia.f0Hz);

    const samples = synthesizeVoicePhrase(48000, {
      profile: garethA,
      style: 'brushed-wood',
      text: 'Our platform was built specifically for regulated UK mutuals—ask away.',
      seed: 4201,
    });

    expect(samples.length).toBeGreaterThan(48000 * 0.4);
    expect(samples.length).toBeLessThan(48000 * 1.6);

    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      expect(Number.isFinite(samples[i])).toBe(true);
      const a = Math.abs(samples[i]);
      if (a > peak) peak = a;
    }
    expect(peak).toBeGreaterThan(0.05);
    expect(peak).toBeLessThanOrEqual(0.89); // safely below -1 dBFS
  });

  it('clearly separates male and female registers, age bands, and personas without cross-gender drift', async () => {
    const { deriveVoiceProfile, deriveCaseVoiceProfiles, synthesizeVoicePhrase } = await import(
      '../../src/engine/audio/voiceSynth'
    );

    const youngWoman = deriveVoiceProfile(
      'p-yw',
      'Juno Pockthorpe',
      { skin: 2, hair: 'waves', tone: 'black', top: 'overalls', colour: 'blue', extra: 'neckerchief' },
      { role: 'Field Engineer', bio: 'Twenty-seven. Names every camera.' }
    );
    const elderWoman = deriveVoiceProfile(
      'p-ew',
      'Winifred Tranmoor',
      { skin: 1, hair: 'curls', tone: 'white', top: 'cardigan', colour: 'grey', lines: true },
      { role: 'Volunteer Reader', bio: 'Eighty-four. Read four books a week at the loom.' }
    );
    const elderMan = deriveVoiceProfile(
      'p-em',
      'Barnaby Ellercott',
      { skin: 2, hair: 'fringe', tone: 'white', top: 'waistcoat', colour: 'brown', beard: 'full', lines: true },
      { role: 'Chief Editor', bio: 'Seventy-four. Has read the dictionary from A to V.' }
    );
    const youngMan = deriveVoiceProfile(
      'p-ym',
      'Joss Penderell',
      { skin: 1, hair: 'short', tone: 'auburn', top: 'shirt', colour: 'blue' },
      { role: 'Engineer', bio: 'Twenty-six. Learned to read from his great-aunt’s slips.' }
    );

    expect(youngWoman.gender).toBe('female');
    expect(elderWoman.gender).toBe('female');
    expect(elderMan.gender).toBe('male');
    expect(youngMan.gender).toBe('male');

    expect(youngWoman.ageBand).toBe('young');
    expect(elderWoman.ageBand).toBe('elder');
    expect(elderMan.ageBand).toBe('elder');
    expect(youngMan.ageBand).toBe('young');

    // Clear perceptual pitch & vocal-tract separation between genders
    expect(elderWoman.f0Hz - youngMan.f0Hz).toBeGreaterThanOrEqual(40);
    expect(elderWoman.tractScale).toBeGreaterThan(youngMan.tractScale + 0.14);

    // Clear age differentiation within the same gender (older/elder = slower, rougher, breathier)
    expect(elderWoman.pace).toBeLessThan(youngWoman.pace - 0.15);
    expect(elderWoman.roughness).toBeGreaterThan(youngWoman.roughness * 3);
    expect(elderWoman.breathiness).toBeGreaterThan(youngWoman.breathiness);
    expect(elderMan.pace).toBeLessThan(youngMan.pace - 0.15);
    expect(elderMan.roughness).toBeGreaterThan(youngMan.roughness * 3);

    // Tenure phrase "Twenty years..." must not be misread as age 20
    const shanthi = deriveVoiceProfile(
      'p-sh',
      'Shanthi Orpenwood',
      { skin: 5, hair: 'bob', tone: 'black', top: 'blazer', colour: 'navy', lines: true },
      { role: 'Standards and Compliance Lead', bio: 'Twenty years a magistrates’ clerk before television.' }
    );
    expect(shanthi.ageBand).toBe('older');

    // 5 men + 2 women in one case must NEVER push any man into female pitch space
    const bigCast = deriveCaseVoiceProfiles([
      { id: 'm1', name: 'Lionel Wharrambe', look: { skin: 1, hair: 'crop', tone: 'white', top: 'jumper', colour: 'grey', beard: 'full', lines: true }, role: 'Cabbage Grower', bio: 'Eighty-four.' },
      { id: 'm2', name: 'Wynford Scruttle', look: { skin: 2, hair: 'fringe', tone: 'grey', top: 'waistcoat', colour: 'brown', beard: 'moustache', lines: true }, role: 'Chief Weighman', bio: 'Seventy-two.' },
      { id: 'm3', name: 'Hesketh Blaydock', look: { skin: 2, hair: 'bald', tone: 'white', top: 'overalls', colour: 'blue', beard: 'stubble', lines: true }, role: 'Marrow Grower', bio: 'Seventy-one.' },
      { id: 'm4', name: 'Bharat Solanki-Finch', look: { skin: 4, hair: 'side', tone: 'grey', top: 'blazer', colour: 'navy', beard: 'moustache', lines: true }, role: 'Chief Judge', bio: 'Fifty-eight.' },
      { id: 'm5', name: 'Ansel Brocklewood', look: { skin: 1, hair: 'side', tone: 'blond', top: 'jumper', colour: 'green', beard: 'full' }, role: 'Founder', bio: 'Thirty-nine.' },
      { id: 'f1', name: 'Dot Mellingwood', look: { skin: 2, hair: 'curls', tone: 'white', top: 'cardigan', colour: 'pink', extra: 'flower', lines: true }, role: 'Marrow Grower', bio: 'Sixty-eight.' },
      { id: 'f2', name: 'Juno Pockthorpe', look: { skin: 3, hair: 'waves', tone: 'black', top: 'overalls', colour: 'blue', extra: 'neckerchief' }, role: 'Field Engineer', bio: 'Twenty-seven.' },
    ]);
    const maleMax = Math.max(...['m1', 'm2', 'm3', 'm4', 'm5'].map((id) => bigCast.get(id)!.f0Hz));
    const femMin = Math.min(...['f1', 'f2'].map((id) => bigCast.get(id)!.f0Hz));
    expect(maleMax).toBeLessThanOrEqual(142);
    expect(femMin).toBeGreaterThanOrEqual(184);

    // Synthesized female audio must have a clearly higher spectral centroid (ZCR proxy) than male audio
    const zcr = (buf: Float32Array) => {
      let crossings = 0;
      for (let i = 1; i < buf.length; i++) {
        if ((buf[i - 1] >= 0 && buf[i] < 0) || (buf[i - 1] < 0 && buf[i] >= 0)) crossings++;
      }
      return crossings / buf.length;
    };
    const maleBuf = synthesizeVoicePhrase(48000, { profile: elderMan, text: 'We sign off on that quarterly.', seed: 99 });
    const femaleBuf = synthesizeVoicePhrase(48000, { profile: youngWoman, text: 'We sign off on that quarterly.', seed: 99 });
    expect(zcr(femaleBuf)).toBeGreaterThan(zcr(maleBuf) * 1.4);
  });

  it('separates interviewees in the same case by at least 18 Hz even with identical looks', async () => {
    const { deriveCaseVoiceProfiles } = await import('../../src/engine/audio/voiceSynth');
    const look = { skin: 2, hair: 'short', tone: 'brown', top: 'suit', colour: 'navy' } as const;
    const cast = deriveCaseVoiceProfiles([
      { id: 'p1', name: 'Alex One', look },
      { id: 'p2', name: 'Alex Two', look },
      { id: 'p3', name: 'Alex Three', look },
      { id: 'p4', name: 'Alex Four', look },
    ]);
    const pitches = [...cast.values()].map((p) => p.f0Hz).sort((a, b) => a - b);
    for (let i = 1; i < pitches.length; i++) {
      expect(pitches[i] - pitches[i - 1]).toBeGreaterThanOrEqual(17.9);
    }
  });

  it('routes playInterviewVoice through playCue on Tier 3 with room space and respects toggle', async () => {
    const { soundEngine, deriveVoiceProfile } = await import('../../src/engine/audio');
    const spy = vi.spyOn(soundEngine, 'playCue').mockImplementation(() => {});
    try {
      const profile = deriveVoiceProfile('person-01', 'Gareth Vance');
      soundEngine.setInterviewVoices(false);
      soundEngine.playInterviewVoice({ profile, style: 'brushed-wood', text: 'Ask away.' });
      expect(spy).toHaveBeenCalledTimes(0);

      soundEngine.setInterviewVoices(true);
      soundEngine.playInterviewVoice({ profile, style: 'brushed-wood', text: 'Ask away.' });
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy.mock.calls[0][0]).toBe('interview-voice');
      expect(spy.mock.calls[0][1]).toEqual({ tier: 3, space: 'room' });
    } finally {
      soundEngine.setInterviewVoices(true);
      spy.mockRestore();
    }
  });
});

describe('New section cues (Archive, Desk Objects, Canteen Cup, Tea Break, Last Friday, Curio, Remediation)', () => {
  it('routes every new section cue through playCue with the expected tier, room space, and Tier 1 ducking', () => {
    const spy = vi.spyOn(soundEngine, 'playCue').mockImplementation(() => {});
    try {
      soundEngine.playArchiveDoorOpen(false);
      soundEngine.playArchiveDive(false);
      soundEngine.playSignRattle();
      soundEngine.playSignSwingDown();
      soundEngine.playArchiveKeyTurn(false);
      soundEngine.playTinPull();
      soundEngine.playOutCardDrop();
      soundEngine.playPenSignature('short');
      soundEngine.playPenSignature('long');
      soundEngine.playArchiveArrive();
      soundEngine.playArchiveStamp();
      soundEngine.playNoteFlip();
      for (const art of ['box', 'barometer', 'jar', 'card', 'ship', 'glove'] as const) {
        soundEngine.playDeskObjectPickup(art);
        soundEngine.playDeskObjectPutDown(art);
        soundEngine.playDeskObjectPutDown(art, 'table');
      }
      soundEngine.playGlassEyePlace(true);
      soundEngine.playGlassEyePlace(false);
      soundEngine.playLampSwitch(true);
      soundEngine.playLampSwitch(false);
      soundEngine.playWaltzStep(1);
      soundEngine.playWaltzStep(2);
      soundEngine.playMugLift();
      soundEngine.playMugSetOnFile();
      soundEngine.playMugReturn();
      soundEngine.playTeaBreakSip();
      soundEngine.playTeaBreakReply();
      soundEngine.playBackRoomReply();
      soundEngine.playFolderHandover();
      soundEngine.playCubbyPlace();
      soundEngine.playCubbyStir();
      soundEngine.playCubbyTidy();
      soundEngine.playReviewFiled();
      soundEngine.playOwnStampStrike();
      soundEngine.playStampUnwrap();
      soundEngine.playThickEnvelopeOpen(false);
      soundEngine.playBookOpen();
      soundEngine.playBookClose();
      soundEngine.playBookStrikeThrough();
      soundEngine.playDoorKnock();

      const byId = new Map(spy.mock.calls.map(([id, opts]) => [id, opts]));
      expect(byId.get('archive-door-open')).toMatchObject({ tier: 1, space: 'room', duck: true });
      expect(byId.get('archive-dive')).toMatchObject({ tier: 1, space: 'room', duck: true });
      expect(byId.get('archive-sign-swing')?.tier).toBe(2);
      expect(byId.get('archive-key-turn')?.tier).toBe(2);
      expect(byId.get('archive-tin-pull')?.tier).toBe(2);
      expect(byId.get('archive-out-card')?.tier).toBe(2);
      expect(byId.get('pen-signature-long')?.tier).toBe(2);
      expect(byId.get('friday-folder-handover')?.tier).toBe(2);
      expect(byId.get('review-filed')?.tier).toBe(2);
      expect(byId.get('archive-sign-rattle')?.tier).toBe(3);
      expect(byId.get('pen-signature-short')?.tier).toBe(3);
      expect(byId.get('archive-stamp')?.tier).toBe(3);
      expect(byId.get('archive-note-flip')?.tier).toBe(3);
      expect(byId.get('desk-object-pickup-box')?.tier).toBe(3);
      expect(byId.get('desk-object-putdown-jar')?.tier).toBe(3);
      expect(byId.get('desk-object-putdown-ship')?.tier).toBe(3);
      expect(byId.get('desk-object-table-jar')?.tier).toBe(3);
      expect(byId.get('desk-eye-in')?.tier).toBe(3);
      expect(byId.get('desk-lamp-on')?.tier).toBe(3);
      expect(byId.get('desk-waltz-downbeat')?.tier).toBe(3);
      expect(byId.get('mug-lift')?.tier).toBe(3);
      expect(byId.get('mug-set-file')?.tier).toBe(3);
      expect(byId.get('mug-return')?.tier).toBe(3);
      expect(byId.get('tea-break-cup')?.tier).toBe(3);
      expect(byId.get('tea-break-reply')?.tier).toBe(3);
      expect(byId.get('friday-backroom-reply')?.tier).toBe(3);
      expect(byId.get('curio-cubby-place')?.tier).toBe(3);
      expect(byId.get('curio-cubby-stir')?.tier).toBe(3);
      expect(byId.get('curio-cubby-tidy')?.tier).toBe(3);
      expect(byId.get('own-stamp-strike')).toMatchObject({ tier: 2, space: 'room' });
      expect(byId.get('thick-envelope-open')).toMatchObject({ tier: 2, space: 'room' });
      expect(byId.get('door-knock')).toMatchObject({ tier: 2, space: 'room' });
      expect(byId.get('stamp-unwrap')).toMatchObject({ tier: 3, space: 'room' });
      expect(byId.get('book-open')).toMatchObject({ tier: 3, space: 'room' });
      expect(byId.get('book-close')).toMatchObject({ tier: 3, space: 'room' });
      expect(byId.get('book-strikethrough')).toMatchObject({ tier: 3, space: 'room' });
    } finally {
      spy.mockRestore();
    }
  });

  it('debounces rapid live playBarometerTick calls at 45 ms on Tier 4', () => {
    const spy = vi.spyOn(soundEngine, 'playCue').mockImplementation(() => {});
    let now = 1000;
    const perfSpy = vi.spyOn(performance, 'now').mockImplementation(() => now);
    try {
      soundEngine.playBarometerTick();
      now += 20;
      soundEngine.playBarometerTick(); // debounced
      now += 30;
      soundEngine.playBarometerTick(); // >= 45 ms elapsed -> fires
      expect(spy).toHaveBeenCalledTimes(2);
      expect(spy.mock.calls[0][0]).toBe('desk-barometer-tick');
      expect(spy.mock.calls[0][1]).toEqual({ tier: 4, space: 'room' });
    } finally {
      perfSpy.mockRestore();
      spy.mockRestore();
    }
  });
});

describe('Outside-the-window ambience & shared world pulse', () => {
  it('synthesizes finite, non-silent, glass-muffled buffers with >= 3 variants for every outside sound', async () => {
    const {
      bicyclePassSpec,
      distantBusSpec,
      passingCarSpec,
      sashCreakSpec,
      woodPigeonSpec,
    } = await import('../../src/engine/audio/outsideCues');
    const sr = 48000;
    const rng = seededRandom(777);
    const specs = [
      passingCarSpec(true),
      passingCarSpec(false),
      bicyclePassSpec(),
      distantBusSpec(),
      woodPigeonSpec(false),
      woodPigeonSpec(true),
      sashCreakSpec(),
    ];

    for (const spec of specs) {
      expect(spec.variants).toBeGreaterThanOrEqual(3);
      const samples = spec.build(sr, 0, rng);
      expect(samples.length).toBeGreaterThan(sr * 0.5);
      let peak = 0;
      for (let i = 0; i < samples.length; i++) {
        expect(Number.isFinite(samples[i])).toBe(true);
        const a = Math.abs(samples[i]);
        if (a > peak) peak = a;
      }
      expect(peak).toBeGreaterThan(0.5);
      expect(peak).toBeLessThanOrEqual(1);
    }
  });

  it('gates outside events by light, weather, cooldowns, and no direct repeats', async () => {
    const { nextWorldPulseWaitMs, pickWorldPulseEvent } = await import('../../src/engine/audio/outsideCues');

    // Evening only permits chair or passing car (no daytime bus, bicycle, or pigeon).
    const eveningSeen = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const picked = pickWorldPulseEvent(
        { light: 'evening', mood: 'steady', nowMs: 500_000, lastKind: null, lastPlayedAt: {} },
        () => i / 40
      );
      if (picked) eveningSeen.add(picked);
    }
    expect([...eveningSeen].sort()).toEqual(['car', 'chair']);

    // Wet weather excludes dry-morning bicycle; heavy rain also excludes the window-ledge pigeon.
    const rainSeen = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const picked = pickWorldPulseEvent(
        { light: 'morning', mood: 'downpour', nowMs: 500_000, lastKind: null, lastPlayedAt: {} },
        () => i / 40
      );
      if (picked) rainSeen.add(picked);
    }
    expect(rainSeen.has('bicycle')).toBe(false);
    expect(rainSeen.has('pigeon')).toBe(false);

    // Dry morning includes all five world-pulse events and avoids repeating lastKind directly.
    const dryMorningSeen = new Set<string>();
    for (let i = 0; i < 50; i++) {
      const picked = pickWorldPulseEvent(
        { light: 'morning', mood: 'quiet', nowMs: 500_000, lastKind: 'pigeon', lastPlayedAt: {} },
        () => i / 50
      );
      expect(picked).not.toBe('pigeon');
      if (picked) dryMorningSeen.add(picked);
    }
    expect([...dryMorningSeen].sort()).toEqual(['bicycle', 'bus', 'car', 'chair']);

    // Per-kind cooldown skips a recently played cue even when it is otherwise eligible.
    const afterCooldown = pickWorldPulseEvent(
      {
        light: 'evening',
        mood: 'quiet',
        nowMs: 100_000,
        lastKind: null,
        lastPlayedAt: { car: 50_000, chair: 50_000 },
      },
      () => 0.5
    );
    expect(afterCooldown).toBeNull();

    // Evenings and higher urgency space events further apart.
    expect(nextWorldPulseWaitMs('evening', 0, () => 0.5)).toBeGreaterThan(
      nextWorldPulseWaitMs('morning', 0, () => 0.5)
    );
    expect(nextWorldPulseWaitMs('morning', 0.8, () => 0.5)).toBeGreaterThan(
      nextWorldPulseWaitMs('morning', 0, () => 0.5)
    );
  });

  it('broadcasts outside events via papermint:outside and keeps offline renders silent on the event bus', async () => {
    const { emitOutsideEvent, onOutsideEvent } = await import('../../src/engine/audio/outsideCues');
    const seen: string[] = [];
    const off = onOutsideEvent((evt) => seen.push(`${evt.kind}:${evt.dir}:${evt.audible}`));
    try {
      emitOutsideEvent({ kind: 'car', dir: 1, durationMs: 3400, wet: true, light: 'evening', audible: true });
      emitOutsideEvent({ kind: 'pigeon', dir: -1, durationMs: 950, light: 'morning', audible: false });
      expect(seen).toEqual(['car:1:true', 'pigeon:-1:false']);
    } finally {
      off();
    }
  });
});

describe('Office acoustics settings (channel balance, outside sounds, and softer peaks)', () => {
  it('scales desk, ambience, voice, and soft-peak tier gains independently on AudioGraph', async () => {
    const { AudioGraph } = await import('../../src/engine/audio/graph');
    const { dbToGain, TIER_DB } = await import('../../src/engine/audio/variation');

    const makeParam = () => {
      const p = {
        value: 1,
        setValueAtTime: vi.fn((v: number) => {
          p.value = v;
        }),
        setTargetAtTime: vi.fn((v: number) => {
          p.value = v;
        }),
        cancelScheduledValues: vi.fn(),
      };
      return p;
    };
    const makeNode = () => ({
      connect: vi.fn(function (this: unknown) {
        return this;
      }),
      disconnect: vi.fn(),
      gain: makeParam(),
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      frequency: makeParam(),
      Q: makeParam(),
      type: 'highpass',
    });
    const mockCtx = {
      currentTime: 0,
      destination: makeNode(),
      createGain: () => makeNode(),
      createDynamicsCompressor: () => makeNode(),
      createBiquadFilter: () => makeNode(),
    } as unknown as BaseAudioContext;

    const graph = new AudioGraph(mockCtx, mockCtx.destination, {
      volume: 1,
      desk: 1,
      ambience: 0.5,
      voice: 0.5,
      softerPeaks: false,
    });

    // Ambience and voice use quadratic scaling independently from master & desk.
    expect(graph.roomInput.gain.value).toBeCloseTo(0.25, 6);
    const tier1 = graph.inputFor(1, 'dry') as GainNode;
    const tier2 = graph.inputFor(2, 'dry') as GainNode;
    const tier3 = graph.inputFor(3, 'dry') as GainNode;
    expect(tier1.gain.value).toBeCloseTo(dbToGain(TIER_DB[1]), 6);
    expect(tier2.gain.value).toBeCloseTo(dbToGain(TIER_DB[2]), 6);
    expect(tier3.gain.value).toBeCloseTo(dbToGain(TIER_DB[3]), 6);

    // Softer loud sounds trims Tier 1 (-6 dB) and Tier 2 (-2 dB), leaving Tier 3 untouched.
    graph.setSofterPeaks(true);
    expect(tier1.gain.value).toBeCloseTo(dbToGain(TIER_DB[1] - 6), 6);
    expect(tier2.gain.value).toBeCloseTo(dbToGain(TIER_DB[2] - 2), 6);
    expect(tier3.gain.value).toBeCloseTo(dbToGain(TIER_DB[3]), 6);

    graph.setSofterPeaks(false);
    expect(tier1.gain.value).toBeCloseTo(dbToGain(TIER_DB[1]), 6);

    // Channel setters update cleanly without disturbing other buses.
    graph.setAmbienceVolume(0.8);
    expect(graph.roomInput.gain.value).toBeCloseTo(0.64, 6);
    graph.setDeskVolume(0);
    expect(graph.roomInput.gain.value).toBeCloseTo(0.64, 6);
  });

  it('honours inside-only mode even when the window is wet, and gates voice checks on voice volume', () => {
    vi.useFakeTimers();
    const rainGainValues: number[] = [];
    const makeParam = () => {
      const p = {
        value: 0,
        setValueAtTime: vi.fn((v: number) => {
          p.value = v;
        }),
        linearRampToValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
        cancelScheduledValues: vi.fn(),
        setTargetAtTime: vi.fn((v: number) => {
          p.value = v;
        }),
      };
      return p;
    };
    const gains: Array<ReturnType<typeof makeNode>> = [];
    const makeNode = () => ({
      connect: vi.fn(function (this: unknown) {
        return this;
      }),
      disconnect: vi.fn(),
      gain: makeParam(),
      frequency: makeParam(),
      Q: makeParam(),
      pan: makeParam(),
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      playbackRate: makeParam(),
      type: 'lowpass',
      buffer: null as unknown,
      loop: false,
      onended: null as null | (() => void),
      start: vi.fn(),
      stop: vi.fn(),
    });
    const mockCtx = {
      state: 'running',
      currentTime: 2,
      sampleRate: 48000,
      destination: makeNode(),
      createGain: () => {
        const n = makeNode();
        gains.push(n);
        return n;
      },
      createDynamicsCompressor: () => makeNode(),
      createBiquadFilter: () => makeNode(),
      createBufferSource: () => makeNode(),
      createOscillator: () => makeNode(),
      createStereoPanner: () => makeNode(),
      createBuffer: (_ch: number, len: number) => ({
        duration: len / 48000,
        numberOfChannels: _ch,
        length: len,
        sampleRate: 48000,
        getChannelData: () => new Float32Array(len),
      }),
    } as unknown as AudioContext;

    const origFetch = globalThis.fetch;
    globalThis.fetch = vi.fn(() => Promise.reject(new Error('offline'))) as unknown as typeof fetch;
    const outsideEvents: string[] = [];
    const onOutside = (e: Event) => outsideEvents.push((e as CustomEvent<{ kind: string }>).detail.kind);
    window.addEventListener('papermint:outside', onOutside);
    const playSpy = vi.spyOn(soundEngine, 'playCue');

    try {
      const bus = soundEngine.createBus(mockCtx, mockCtx.destination);
      soundEngine.setWet(true);
      soundEngine.setOutsideSounds('inside');
      const stop = soundEngine.startRoomOn(mockCtx, bus);

      // The last rainGain node created in startRoom stays at 0 when inside-only, even with setWet(true).
      vi.advanceTimersByTime(300_000);
      for (const g of gains) {
        if (g.gain.setTargetAtTime.mock.calls.some(([v]) => v === 0)) {
          rainGainValues.push(g.gain.value);
        }
      }
      expect(rainGainValues).toContain(0);
      // No outside-the-window street/pigeon/gust events should have been emitted in inside-only mode.
      expect(outsideEvents.filter((k) => k !== 'cloud')).toEqual([]);

      stop();

      // Voice level at 0% suppresses playVoiceCheck; restoring > 0% plays the preview murmur.
      playSpy.mockClear();
      soundEngine.setInterviewVoices(true);
      soundEngine.setVoiceVolume(0);
      soundEngine.playVoiceCheck();
      expect(playSpy).not.toHaveBeenCalled();

      soundEngine.setVoiceVolume(0.75);
      vi.advanceTimersByTime(500);
      soundEngine.playVoiceCheck();
      expect(playSpy).toHaveBeenCalledWith('interview-voice', { tier: 3, space: 'room' }, expect.any(Function));
    } finally {
      window.removeEventListener('papermint:outside', onOutside);
      playSpy.mockRestore();
      soundEngine.setOutsideSounds('all');
      soundEngine.setWet(false);
      soundEngine.setVoiceVolume(1);
      globalThis.fetch = origFetch;
      vi.useRealTimers();
    }
  });
});

describe('Desk pencil, case hand, proof underlining, and evidence drawer cues', () => {
  it('routes every new tactile cue to its expected tier and room space, with debounce on rapid sweeps and brass rattle', () => {
    vi.useFakeTimers();
    const playSpy = vi.spyOn(soundEngine, 'playCue').mockImplementation(() => {});
    try {
      vi.advanceTimersByTime(500);
      soundEngine.playPencilRoll(0);
      soundEngine.playPencilRoll(0); // debounced (< 40 ms)
      vi.advanceTimersByTime(50);
      soundEngine.playPencilRoll(8);

      soundEngine.playPencilLift(2);
      soundEngine.playPencilSettle(4);

      soundEngine.playHandRiffle(-0.4);
      soundEngine.playHandRiffle(0.4); // debounced (< 50 ms)
      vi.advanceTimersByTime(60);
      soundEngine.playHandRiffle(0.4);

      soundEngine.playHandGather(false);
      soundEngine.playUnderlineStart();
      soundEngine.playUnderlineStroke(1);
      soundEngine.playUnderlineStroke(2);
      soundEngine.playUnderlineStroke(3);
      soundEngine.playEraserRub();
      soundEngine.playDrawerAsk(true);
      soundEngine.playDrawerAsk(false);
      soundEngine.playDrawerTurnOut();

      soundEngine.playSignRattle();
      soundEngine.playSignRattle(); // debounced (< 120 ms)
      vi.advanceTimersByTime(130);
      soundEngine.playSignRattle();

      const calls = playSpy.mock.calls.map(([id, opts]) => [id, opts.tier, opts.space]);
      expect(calls).toEqual([
        ['pencil-roll', 4, 'room'],
        ['pencil-roll', 4, 'room'],
        ['pencil-lift', 4, 'room'],
        ['pencil-settle', 3, 'room'],
        ['hand-riffle', 4, 'room'],
        ['hand-riffle', 4, 'room'],
        ['hand-gather', 3, 'room'],
        ['underline-start', 3, 'room'],
        ['underline-stroke-1', 3, 'room'],
        ['underline-stroke-2', 3, 'room'],
        ['underline-stroke-3', 3, 'room'],
        ['eraser-rub', 3, 'room'],
        ['drawer-ask-match', 3, 'room'],
        ['drawer-ask-empty', 3, 'room'],
        ['drawer-turnout', 3, 'room'],
        ['archive-sign-rattle', 3, 'room'],
        ['archive-sign-rattle', 3, 'room'],
      ]);
    } finally {
      playSpy.mockRestore();
      vi.useRealTimers();
    }
  });

  it('builds finite, non-silent buffers and raises cedar pencil pitch as the pencil shortens', () => {
    const rates: number[] = [];
    const makeParam = () => ({
      value: 1,
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
      setTargetAtTime: vi.fn(),
      cancelScheduledValues: vi.fn(),
    });
    const buffers: Float32Array[] = [];
    const makeNode = () => ({
      connect: vi.fn(function (this: unknown) {
        return this;
      }),
      disconnect: vi.fn(),
      gain: makeParam(),
      frequency: makeParam(),
      Q: makeParam(),
      pan: makeParam(),
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      playbackRate: {
        ...makeParam(),
        setValueAtTime: vi.fn((v: number) => rates.push(v)),
      },
      type: 'lowpass',
      buffer: null as unknown,
      onended: null as null | (() => void),
      start: vi.fn(),
      stop: vi.fn(),
    });
    const mockCtx = {
      currentTime: 0,
      sampleRate: 48000,
      destination: makeNode(),
      createGain: () => makeNode(),
      createDynamicsCompressor: () => makeNode(),
      createBiquadFilter: () => makeNode(),
      createBufferSource: () => makeNode(),
      createStereoPanner: () => makeNode(),
      createBuffer: (_ch: number, len: number) => {
        const data = new Float32Array(len);
        buffers.push(data);
        return {
          duration: len / 48000,
          numberOfChannels: _ch,
          length: len,
          sampleRate: 48000,
          getChannelData: () => data,
        };
      },
    } as unknown as BaseAudioContext;

    const bus = soundEngine.createBus(mockCtx, mockCtx.destination);
    soundEngine.at(mockCtx, bus, 0, () => {
      soundEngine.playPencilRoll(0);
    });
    const freshRate = rates[0];
    rates.length = 0;
    soundEngine.at(mockCtx, bus, 0.2, () => {
      soundEngine.playPencilRoll(8);
    });
    const stubRate = rates[0];
    expect(stubRate).toBeGreaterThan(freshRate * 1.15);

    soundEngine.at(mockCtx, bus, 0.5, () => {
      soundEngine.playPencilLift(3);
      soundEngine.playPencilSettle(6);
      soundEngine.playHandRiffle(-0.3);
      soundEngine.playHandGather(false);
      soundEngine.playHandGather(true);
      soundEngine.playUnderlineStart();
      soundEngine.playUnderlineStroke(1);
      soundEngine.playUnderlineStroke(2);
      soundEngine.playUnderlineStroke(3);
      soundEngine.playEraserRub();
      soundEngine.playDrawerAsk(true);
      soundEngine.playDrawerAsk(false);
      soundEngine.playDrawerTurnOut();
    });

    expect(buffers.length).toBeGreaterThan(10);
    for (const buf of buffers) {
      let peak = 0;
      for (let i = 0; i < buf.length; i++) {
        expect(Number.isFinite(buf[i])).toBe(true);
        const a = Math.abs(buf[i]);
        if (a > peak) peak = a;
      }
      expect(peak).toBeGreaterThan(0.05);
      expect(peak).toBeLessThanOrEqual(1);
    }
  });
});
