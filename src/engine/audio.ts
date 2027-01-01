/// <reference types="vite/client" />
import rainUrl from '../assets/sounds/rain-on-window.m4a';
import thunder1Url from '../assets/sounds/thunder-1.m4a';
import thunder2Url from '../assets/sounds/thunder-2.m4a';
import thunder3Url from '../assets/sounds/thunder-3.m4a';
import thunder4Url from '../assets/sounds/thunder-4.m4a';
import thunder5Url from '../assets/sounds/thunder-5.m4a';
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
import {
  bicyclePassSpec,
  distantBusSpec,
  emitOutsideEvent,
  isWetMood,
  nextWorldPulseWaitMs,
  passingCarSpec,
  pickWorldPulseEvent,
  sashCreakSpec,
  woodPigeonSpec,
  type WorldPulseKind,
} from './audio/outsideCues';
import { dbToGain, VariantPicker, type Tier } from './audio/variation';
import {
  buildVoiceBuffer,
  deriveCaseVoiceProfiles,
  deriveVoiceProfile,
  type VoiceAgeBand,
  type VoiceGender,
  type VoiceIdentityHints,
  type VoicePersona,
  type VoiceProfile,
  type VoiceStyle,
  type VoiceUtteranceOptions,
} from './audio/voiceSynth';
import {
  playArchiveArrive as playSecArchiveArrive,
  playArchiveDive as playSecArchiveDive,
  playArchiveDoorOpen as playSecArchiveDoorOpen,
  playArchiveKeyTurn as playSecArchiveKeyTurn,
  playArchiveStamp as playSecArchiveStamp,
  playBackRoomReply as playSecBackRoomReply,
  playBarometerTick as playSecBarometerTick,
  playBookClose as playSecBookClose,
  playBookOpen as playSecBookOpen,
  playBookStrikeThrough as playSecBookStrikeThrough,
  playCubbyPlace as playSecCubbyPlace,
  playCubbyStir as playSecCubbyStir,
  playCubbyTidy as playSecCubbyTidy,
  playDeskObjectPickup as playSecDeskObjectPickup,
  playDeskObjectPutDown as playSecDeskObjectPutDown,
  playDoorKnock as playSecDoorKnock,
  playDrawerAsk as playSecDrawerAsk,
  playDrawerTurnOut as playSecDrawerTurnOut,
  playEraserRub as playSecEraserRub,
  playFolderHandover as playSecFolderHandover,
  playGlassEyePlace as playSecGlassEyePlace,
  playHandGather as playSecHandGather,
  playHandRiffle as playSecHandRiffle,
  playLampSwitch as playSecLampSwitch,
  playMugLift as playSecMugLift,
  playMugReturn as playSecMugReturn,
  playMugSetOnFile as playSecMugSetOnFile,
  playNoteFlip as playSecNoteFlip,
  playOutCardDrop as playSecOutCardDrop,
  playOwnStampStrike as playSecOwnStampStrike,
  playPenSignature as playSecPenSignature,
  playPencilLift as playSecPencilLift,
  playPencilRoll as playSecPencilRoll,
  playPencilSettle as playSecPencilSettle,
  playReviewFiled as playSecReviewFiled,
  playSignRattle as playSecSignRattle,
  playSignSwingDown as playSecSignSwingDown,
  playStampUnwrap as playSecStampUnwrap,
  playTeaBreakReply as playSecTeaBreakReply,
  playTeaBreakSip as playSecTeaBreakSip,
  playThickEnvelopeOpen as playSecThickEnvelopeOpen,
  playTinPull as playSecTinPull,
  playUnderlineStart as playSecUnderlineStart,
  playUnderlineStroke as playSecUnderlineStroke,
  playWaltzStep as playSecWaltzStep,
  type DeskObjectArt,
  type DeskObjectSurface,
} from './audio/sectionCues';
import { VoiceHandle, type VoiceStats } from './audio/voices';
export {
  deriveCaseVoiceProfiles,
  deriveVoiceProfile,
  type DeskObjectArt,
  type DeskObjectSurface,
  type VoiceAgeBand,
  type VoiceGender,
  type VoiceIdentityHints,
  type VoicePersona,
  type VoiceProfile,
  type VoiceStyle,
  type VoiceUtteranceOptions,
};

/** What a file feels like in the hand. */
export type Paper = 'sheet' | 'card' | 'thin' | 'stack';
export type RoomLight = 'morning' | 'noon' | 'evening';
export type OutsideSounds = 'all' | 'no-thunder' | 'inside';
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

export interface ScheduledCue {
  cancel: () => void;
  /** The audio clock may have passed contact before a skip reaches the UI. */
  hasStarted: () => boolean;
}

export interface ScheduledTimingRecord {
  cueId: string;
  label?: string;
  delayMs: number;
  ctxNow: number;
  scheduledCtxTime: number;
  outputLatency: number;
  latencyComp: number;
  scheduledAtPerfMs: number;
  heardPerfMs: number;
  contactPerfMs?: number;
}

const MAX_LATENCY_COMP_S = 0.03;

type WeatherMood = 'quiet' | 'drips' | 'drizzle' | 'steady' | 'gusts' | 'downpour';

const ROOM_LIGHT_CFG: Record<
  RoomLight,
  {
    airHz: number;
    airGain: number;
    radGain: number;
    rainLpScale: number;
    rainGainScale: number;
    thunderLp: number;
    lampGain: number;
  }
> = {
  morning: {
    airHz: 210,
    airGain: 0.032,
    radGain: 0.013,
    rainLpScale: 1.15,
    rainGainScale: 0.85,
    thunderLp: 2100,
    lampGain: 0,
  },
  noon: {
    airHz: 162,
    airGain: 0.027,
    radGain: 0.005,
    rainLpScale: 1.0,
    rainGainScale: 0.78,
    thunderLp: 1850,
    lampGain: 0,
  },
  evening: {
    airHz: 118,
    airGain: 0.03,
    radGain: 0.017,
    rainLpScale: 0.82,
    rainGainScale: 1.05,
    thunderLp: 1450,
    lampGain: 0.0038,
  },
};

/** 6 calm, distinct rain moods so long reading sessions stay fresh without static-noise fatigue. */
const WEATHER_CFG: Record<
  WeatherMood,
  { gain: number; lpHz: number; bodyMix: number; panRange: number }
> = {
  quiet: { gain: 0.0035, lpHz: 880, bodyMix: 0.85, panRange: 0.06 },
  drips: { gain: 0.009, lpHz: 1200, bodyMix: 0.72, panRange: 0.12 },
  drizzle: { gain: 0.021, lpHz: 2150, bodyMix: 0.38, panRange: 0.16 },
  steady: { gain: 0.038, lpHz: 1650, bodyMix: 0.6, panRange: 0.2 },
  gusts: { gain: 0.044, lpHz: 1780, bodyMix: 0.65, panRange: 0.38 },
  downpour: { gain: 0.068, lpHz: 1260, bodyMix: 0.88, panRange: 0.24 },
};

interface ThunderClip {
  id: string;
  url: string;
  normDb: number;
  tier: 'distant' | 'close';
}

const THUNDER_CLIPS: readonly ThunderClip[] = [
  { id: 'thunder-1', url: thunder1Url, normDb: -11.3, tier: 'distant' },
  { id: 'thunder-2', url: thunder2Url, normDb: -11.2, tier: 'distant' },
  { id: 'thunder-3', url: thunder3Url, normDb: -22.5, tier: 'distant' },
  { id: 'thunder-4', url: thunder4Url, normDb: -13.7, tier: 'close' },
  { id: 'thunder-5', url: thunder5Url, normDb: -5.3, tier: 'close' },
];

function makeSeamlessRainBuffer(ctx: BaseAudioContext, raw: AudioBuffer): AudioBuffer {
  const sr = raw.sampleRate;
  const trim = Math.round(0.09 * sr);
  const fade = Math.round(1.6 * sr);
  const usable = raw.length - trim * 2;
  if (usable <= fade + sr * 0.5) return raw;
  const loopLen = usable - fade;
  const out = ctx.createBuffer(raw.numberOfChannels, loopLen, sr);
  for (let ch = 0; ch < raw.numberOfChannels; ch++) {
    const src = raw.getChannelData(ch);
    const dst = out.getChannelData(ch);
    for (let i = 0; i < loopLen; i++) {
      if (i < fade) {
        const p = i / fade;
        dst[i] =
          src[trim + i] * Math.sin(p * Math.PI * 0.5) +
          src[trim + loopLen + i] * Math.cos(p * Math.PI * 0.5);
      } else {
        dst[i] = src[trim + i];
      }
    }
  }
  return out;
}

function swapStereoBuffer(ctx: BaseAudioContext, srcBuf: AudioBuffer): AudioBuffer {
  if (srcBuf.numberOfChannels < 2) return srcBuf;
  const out = ctx.createBuffer(2, srcBuf.length, srcBuf.sampleRate);
  out.getChannelData(0).set(srcBuf.getChannelData(1));
  out.getChannelData(1).set(srcBuf.getChannelData(0));
  return out;
}

/** It stays wet while the window shows rain. */
const atLeastDrizzle = (mood: WeatherMood): WeatherMood =>
  mood === 'quiet' || mood === 'drips' ? 'drizzle' : mood;

function nextWeatherMood(cur: WeatherMood, light: RoomLight): WeatherMood {
  const r = Math.random();
  if (light === 'morning') {
    if (cur === 'quiet') return r < 0.35 ? 'quiet' : r < 0.85 ? 'drizzle' : 'steady';
    if (cur === 'drips') return r < 0.68 ? 'quiet' : 'drizzle';
    if (cur === 'drizzle') return r < 0.45 ? 'quiet' : r < 0.85 ? 'steady' : 'drips';
    if (cur === 'steady') return r < 0.45 ? 'drizzle' : r < 0.82 ? 'drips' : 'gusts';
    return r < 0.65 ? 'drips' : 'drizzle';
  }
  if (light === 'evening') {
    if (cur === 'quiet') return r < 0.2 ? 'quiet' : r < 0.68 ? 'drizzle' : 'steady';
    if (cur === 'drips') return r < 0.52 ? 'quiet' : 'drizzle';
    if (cur === 'drizzle') return r < 0.2 ? 'quiet' : r < 0.65 ? 'steady' : 'gusts';
    if (cur === 'steady') return r < 0.18 ? 'drizzle' : r < 0.52 ? 'gusts' : r < 0.86 ? 'downpour' : 'drips';
    if (cur === 'gusts') return r < 0.46 ? 'downpour' : r < 0.78 ? 'steady' : 'drips';
    return r < 0.58 ? 'drips' : 'steady';
  }
  // noon: calm overcast middle ground
  if (cur === 'quiet') return r < 0.3 ? 'quiet' : r < 0.82 ? 'drizzle' : 'steady';
  if (cur === 'drips') return r < 0.62 ? 'quiet' : 'drizzle';
  if (cur === 'drizzle') return r < 0.34 ? 'quiet' : r < 0.78 ? 'steady' : 'gusts';
  if (cur === 'steady') return r < 0.32 ? 'drizzle' : r < 0.66 ? 'gusts' : r < 0.86 ? 'downpour' : 'drips';
  if (cur === 'gusts') return r < 0.32 ? 'downpour' : r < 0.72 ? 'steady' : 'drips';
  return r < 0.6 ? 'drips' : 'steady';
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

/**
 * Precomputed warm, desk-coupled dry pen-on-heavy-paper stroke buffer (ticks, circles, fast notes).
 * Combines woody desk-under-paper body (300-1000 Hz) with coarse, dry paper-tooth nib grit
 * (1.2-2.9 kHz, rolled off above 3.3 kHz so it is never sharp, sandy, or metallic-rattling).
 */
function penStrokeSpec(
  key: string,
  durS: number,
  shape: 'tick' | 'circle' | 'word',
  gritHz: number
): LayerBufferSpec {
  return {
    key: `pen-desk:${key}`,
    variants: 4,
    build: (sr, _v, rng) => {
      const len = Math.max(64, Math.round(durS * sr));
      const body = new Float32Array(len);
      const grit = new Float32Array(len);
      const twoPi = Math.PI * 2;

      // Hand speed & downward pressure onto the wood desk (0..1)
      const profile = (u: number): [speed: number, press: number, lift: number] => {
        if (shape === 'tick') {
          // Two-beat 'kr-KRRK' checkmark: firm short downstroke -> brief pivot -> brisker brighter upstroke
          if (u < 0.34) {
            const p = u / 0.34;
            const e = Math.sin(Math.pow(p, 0.55) * Math.PI);
            return [0.5 + 0.55 * e, 0.95 * e, 0];
          }
          if (u < 0.44) return [0.06, 0.1, 0];
          const p = (u - 0.44) / 0.56;
          const e = Math.sin(Math.pow(p, 0.58) * Math.PI);
          return [0.65 + 0.85 * e, 1.0 * e, 1];
        }
        if (shape === 'circle') {
          // Continuous oval loop: two warm gritty arcs around the box, lifting cleanly at the end
          const env = Math.min(1, u / 0.08) * Math.min(1, (1 - u) / 0.14);
          const arc = 0.5 + 0.5 * Math.sin(twoPi * 1.85 * u - 0.45);
          return [(0.52 + 0.62 * arc) * env, (0.7 + 0.35 * (1 - arc)) * env, u > 0.5 ? 0.7 : 0.2];
        }
        // 'word': quick shorthand stroke with firm start and clean release
        const e = Math.sin(Math.pow(u, 0.62) * Math.PI);
        return [0.55 + 0.75 * e, 0.85 * e, u];
      };

      // 1. Warm desk-coupled scrape body (gives real hand-and-paper weight on a solid wood desk)
      let rough = 0.75;
      let lp = 0;
      const aRough = 1 - Math.exp((-twoPi * 85) / sr);
      const aLp = 1 - Math.exp((-twoPi * 1200) / sr);
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const [spd, press] = profile(u);
        const w = rng() * 2 - 1;
        rough += aRough * (0.45 + 1.1 * rng() - rough);
        lp += aLp * (w - lp);
        body[i] = lp * rough * press * (0.55 + 0.45 * spd);
      }

      // 2. Coarse, organic dry paper-tooth nib scrapes (95-175/s uneven damped bursts — tactile grit, no sine pings)
      let t = 0.002;
      const baseRate = shape === 'tick' ? 145 : shape === 'circle' ? 135 : 150;
      while (t < durS - 0.004) {
        const u = t / durS;
        const [spd, press, lift] = profile(u);
        const rate = Math.max(30, baseRate * (0.45 + 0.9 * spd));
        t += Math.max(0.0018, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= durS - 0.004) break;
        if (press < 0.12) continue;
        const gMs = 1.4 + rng() * 2.1;
        const gLen = Math.max(8, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.28 + 0.72 * Math.pow(rng(), 1.5)) * press * (0.6 + 0.5 * spd) * (0.88 + 0.28 * lift);
        const tau = (gMs / 1000) * 0.42;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          const env = Math.exp(-(i / sr) / tau);
          grit[idx + i] += (rng() * 2 - 1) * amp * env;
        }
      }

      // Subtle dry pen-tip touch onto paper/desk at downstroke & pivot
      const addDeskTouch = (atS: number, amp: number) => {
        const start = Math.floor(atS * sr);
        const nLen = Math.round(0.005 * sr);
        for (let i = 0; i < nLen && start + i < len; i++) {
          const e = Math.exp(-(i / sr) / 0.0016);
          body[start + i] += (rng() * 2 - 1) * amp * 0.65 * e;
          grit[start + i] += (rng() * 2 - 1) * amp * 0.55 * e;
        }
      };
      addDeskTouch(0, 0.85);
      if (shape === 'tick') addDeskTouch(durS * 0.44, 0.72);

      // Shape Body into warm woody-paper desk resonance (320-1150 Hz)
      filterBiquad(body, sr, 'bandpass', 680, 0.85);
      filterBiquad(body, sr, 'highpass', 260, Math.SQRT1_2);

      // Shape Grit into dry, crisp mid-high nib bite (1.2-3.9 kHz, subtle crisp edge without shrillness)
      filterBiquad(grit, sr, 'bandpass', gritHz, 1.0);
      filterBiquad(grit, sr, 'highpass', 1150, Math.SQRT1_2);
      filterBiquad(grit, sr, 'lowpass', 4700, 0.72);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        out[i] = body[i] * 0.46 + grit[i] * 0.96;
      }
      filterBiquad(out, sr, 'lowpass', 4600, 0.72);
      filterBiquad(out, sr, 'highpass', 240, Math.SQRT1_2);
      fadeEnd(out, sr, 7);
      return normalizePeak(out, 0.92);
    },
  };
}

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
      filterBiquad(out, sr, 'highpass', 360, Math.SQRT1_2);
      filterBiquad(out, sr, 'lowpass', Math.min(5200, freqHz * 1.8), 0.72);
      fadeEnd(out, sr, 4);
      return normalizePeak(out, 0.88);
    },
  };
}

/**
 * Precomputed accelerating stiff cotton-paper rush for the stamp flying past the viewer
 * as the camera glides through its cut-out hole (CaseOpening PAST_STAMP curve).
 * Uses rising-speed paper-edge grains + warm card air turbulence, peaking right at the pass-through.
 */
function stampPassSpec(): LayerBufferSpec {
  return {
    key: 'office:stamp-pass-v1',
    variants: 4,
    build: (sr, _v, rng) => {
      const dur = 0.44;
      const len = Math.round(dur * sr);
      const grains = new Float32Array(len);
      const air = new Float32Array(len);

      // Speed envelope follows 1/(1-camera): gentle build, steep rush into u=0.88, quick cut behind lens
      const speedAt = (u: number): number => {
        if (u < 0.88) return 0.1 + 0.9 * Math.pow(u / 0.88, 2.35);
        return Math.max(0, 1 - (u - 0.88) / 0.12);
      };

      let t = 0.004;
      while (t < dur - 0.008) {
        const u = t / dur;
        const spd = speedAt(u);
        const rate = 55 + 135 * spd;
        t += Math.max(0.0014, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= dur - 0.008) break;
        const gMs = 1.4 + (1 - 0.35 * spd) * 1.8 + rng() * 0.8;
        const gLen = Math.max(6, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const amp = (0.18 + 0.82 * Math.pow(rng(), 1.8)) * (0.2 + 0.95 * spd);
        const tau = (gMs / 1000) * 0.4;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          grains[idx + i] += (rng() * 2 - 1) * amp * Math.exp(-(i / sr) / tau);
        }
      }

      // Warm moving-card air body (low-passed turbulence, stays organic and paper-like)
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const spd = speedAt(u);
        const fc = 260 + 1050 * spd;
        const a = 1 - Math.exp((-Math.PI * 2 * fc) / sr);
        lp += a * (rng() * 2 - 1 - lp);
        // Subtle card-edge pressure flutter right as the frame sweeps past (u=0.80..0.93)
        const edge = u > 0.78 && u < 0.94 ? Math.sin(((u - 0.78) / 0.16) * Math.PI) : 0;
        air[i] = lp * (0.25 + 0.85 * spd) + lp * edge * 0.55;
      }

      filterBiquad(grains, sr, 'bandpass', 1950, 0.85);
      filterBiquad(grains, sr, 'highpass', 340, Math.SQRT1_2);
      filterBiquad(air, sr, 'bandpass', 620, 0.72);
      filterBiquad(air, sr, 'highpass', 140, Math.SQRT1_2);

      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        out[i] = grains[i] * 0.72 + air[i] * 0.58;
      }
      fadeEnd(out, sr, 12);
      return normalizePeak(out, 0.9);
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

/**
 * Precomputed muffled wooden office chair shifted across floorboards in an adjoining room.
 * Combines uneven stick-slip hardwood-leg scrape on oak boards, light floorboard coupling,
 * staggered leg settles, wall-absorption lowpass (~1.25 kHz), and next-room reflections.
 */
function distantChairSpec(): LayerBufferSpec {
  return {
    key: 'room:distant-chair-v2',
    variants: 4,
    build: (sr, v, rng) => {
      const twoStep = v % 2 === 1;
      const dur = twoStep ? 0.84 : 0.76;
      const len = Math.round(dur * sr);
      const scrape = new Float32Array(len);
      const floor = new Float32Array(len);
      const twoPi = Math.PI * 2;

      // Movement speed envelope: one push-back or a brief two-step chair scoot
      const speedAt = (t: number): number => {
        if (twoStep) {
          if (t >= 0.02 && t < 0.21) {
            const u = (t - 0.02) / 0.19;
            return 0.74 * Math.sin(Math.pow(u, 0.75) * Math.PI);
          }
          if (t >= 0.29 && t < 0.61) {
            const u = (t - 0.29) / 0.32;
            return Math.sin(Math.pow(u, 0.7) * Math.PI);
          }
          return 0;
        }
        if (t >= 0.02 && t < 0.51) {
          const u = (t - 0.02) / 0.49;
          return Math.sin(Math.pow(u, 0.66) * Math.PI) * (0.76 + 0.24 * Math.sin(u * Math.PI * 2.5));
        }
        return 0;
      };

      // 1. Hardwood chair-leg stick-slip drag across floorboards (irregular chatter + damped wood body)
      const baseWood = 235 + rng() * 55;
      let t = 0.022;
      while (t < dur - 0.15) {
        const spd = speedAt(t);
        if (spd < 0.05) {
          t += 0.01;
          continue;
        }
        // Stick-slip repetition speeds up with hand push and catches unevenly on board seams
        const rate = 44 + 78 * spd;
        t += Math.max(0.0038, -Math.log(Math.max(1e-4, 1 - rng())) / rate);
        if (t >= dur - 0.15) break;
        const s = speedAt(t);
        if (s < 0.05) continue;
        const gMs = 4.0 + rng() * 6.5;
        const gLen = Math.max(16, Math.round((gMs / 1000) * sr));
        const idx = Math.floor(t * sr);
        const catchBoost = rng() < 0.16 ? 1.65 : 1;
        const amp = (0.22 + 0.78 * Math.pow(rng(), 1.45)) * (0.35 + 0.85 * s) * catchBoost;
        const tau = (gMs / 1000) * 0.45;
        // Subtle downward timber pitch drift as speed eases
        const f1 = baseWood * (0.9 + 0.16 * s) * (0.9 + rng() * 0.2);
        const f2 = f1 * (1.72 + rng() * 0.18);
        const f3 = f1 * (2.68 + rng() * 0.24);
        const w1 = (twoPi * f1) / sr;
        const w2 = (twoPi * f2) / sr;
        const w3 = (twoPi * f3) / sr;
        const p1 = rng() * twoPi;
        const p2 = rng() * twoPi;
        for (let i = 0; i < gLen && idx + i < len; i++) {
          const env = Math.exp(-(i / sr) / tau);
          const wood = Math.sin(w1 * i + p1) * 0.4 + Math.sin(w2 * i + p2) * 0.36 + Math.sin(w3 * i) * 0.22;
          scrape[idx + i] += (wood * 0.48 + (rng() * 2 - 1) * 0.68) * amp * env;
        }
      }

      // 2. Floorboard drag vibration & muffled wooden leg settles
      let rough = 0.6;
      let lp = 0;
      const aRough = 1 - Math.exp((-twoPi * 22) / sr);
      const aLp = 1 - Math.exp((-twoPi * 260) / sr);
      for (let i = 0; i < len; i++) {
        const s = speedAt(i / sr);
        if (s <= 0) continue;
        rough += aRough * (0.25 + 1.25 * rng() - rough);
        lp += aLp * (rng() * 2 - 1 - lp);
        floor[i] = lp * rough * s;
      }

      const addLegSettle = (atS: number, amp: number, f0: number) => {
        const start = Math.floor(atS * sr);
        const nLen = Math.round(0.052 * sr);
        let ph = 0;
        const wWood = (twoPi * (f0 * 2.45)) / sr;
        for (let i = 0; i < nLen && start + i < len; i++) {
          const lt = i / sr;
          const att = Math.min(1, lt / 0.002);
          ph += (twoPi * f0 * Math.pow(0.56, Math.min(1, lt / 0.016))) / sr;
          const body = Math.sin(ph) * Math.exp(-lt / 0.015);
          const tap = (Math.sin(wWood * i) * 0.5 + (rng() * 2 - 1) * 0.45) * Math.exp(-lt / 0.0055);
          floor[start + i] += (body * 0.62 + tap * 0.55) * amp * att;
        }
      };
      addLegSettle(0.015, 0.28, 128 + rng() * 14);
      const endT = twoStep ? 0.615 : 0.515;
      addLegSettle(endT, 0.42, 118 + rng() * 16);
      addLegSettle(endT + 0.03 + rng() * 0.018, 0.3, 138 + rng() * 16);

      // Shape and balance scrape vs floorboard independently so the wooden scrape stays clear through the wall
      filterBiquad(scrape, sr, 'bandpass', 540, 0.72);
      filterBiquad(scrape, sr, 'highpass', 180, Math.SQRT1_2);
      normalizePeak(scrape, 0.9);

      filterBiquad(floor, sr, 'lowpass', 360, 0.72);
      filterBiquad(floor, sr, 'highpass', 72, Math.SQRT1_2);
      normalizePeak(floor, 0.46);

      const dry = new Float32Array(len);
      for (let i = 0; i < len; i++) dry[i] = scrape[i] * 0.88 + floor[i] * 0.62;
      // Through-wall / closed-door attenuation above ~1.25 kHz
      filterBiquad(dry, sr, 'lowpass', 1250, 0.72);

      // Bake adjoining-room & hallway early reflections so it sits clearly behind a wall
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = dry[i];
      const taps: readonly [delayS: number, gain: number][] = [
        [0.018, 0.28],
        [0.034, 0.21],
        [0.054, 0.14],
        [0.078, 0.09],
        [0.106, 0.05],
      ];
      for (const [dS, g] of taps) {
        const shift = Math.round((dS + (rng() - 0.5) * 0.004) * sr);
        for (let i = 0; i + shift < len; i++) out[i + shift] += dry[i] * g;
      }
      filterBiquad(out, sr, 'lowpass', 1320, 0.72);
      fadeEnd(out, sr, 24);
      return normalizePeak(out, 0.9);
    },
  };
}

const graphsByBus = new WeakMap<AudioNode, AudioGraph>();

/**
 * Procedural Web Audio engine for PaperMint.
 * Routes all cues through 4 tier buses, parallel stereo room send, Tier 1 ducking,
 * safety limiter, precomputed non-repeating buffers, 16-voice / 3-per-cue voice pool,
 * and quadratic volume scaling. Rain and distant thunder are the only recordings.
 */
class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private graph: AudioGraph | null = null;
  private readonly picker = new VariantPicker();
  private readonly bank = new BufferBank(this.picker);
  private enabled = false;
  private muteVersion = 0;
  private volume = 1;
  private deskVolume = 1;
  private ambienceVolume = 1;
  private voiceVolume = 1;
  private outsideSounds: OutsideSounds = 'all';
  private softerPeaks = false;
  private lastHoverAt = -Infinity;
  private unlockBound = false;
  private lastScribbleAt = -Infinity;
  private lastVolumeCheckAt = -Infinity;
  private lastVoiceCheckAt = -Infinity;
  private lastBarometerTickAt = -Infinity;
  private lastPencilRollAt = -Infinity;
  private lastHandRiffleAt = -Infinity;
  private lastSignRattleAt = -Infinity;
  private ambience = false;
  private urgency = 0;
  private light: RoomLight = 'noon';
  private wet = false;
  private thunderHoldUntil = 0;
  private roomControls: {
    apply: (tc?: number) => void;
    onLightChange: (light: RoomLight) => void;
    onWet: () => void;
    onOutsideChange: (mode: OutsideSounds) => void;
  } | null = null;
  private stopRoom: (() => void) | null = null;
  private readonly rainCache = new WeakMap<BaseAudioContext, Promise<AudioBuffer>>();
  private readonly thunderCache = new WeakMap<BaseAudioContext, Map<string, Promise<AudioBuffer>>>();
  private target: { ctx: BaseAudioContext; graph: AudioGraph; time: number } | null = null;
  private activeInterviewVoice: VoiceHandle | null = null;
  private interviewVoiceUntil = 0;
  private interviewVoicesEnabled = true;
  private voiceSeedSeq = 1;
  private pending: {
    ctx: BaseAudioContext;
    graph: AudioGraph;
    time: number;
    voices: VoiceHandle[];
    ducks: Array<() => void>;
    delayMs: number;
    ctxNow: number;
    rawLatency: number;
    comp: number;
    perfNow: number;
    contactPerfMs?: number;
    label?: string;
  } | null = null;

  public at(ctx: BaseAudioContext, out: AudioNode, time: number, fn: () => void): void {
    const prev = this.target;
    this.target = { ctx, graph: this.resolveGraph(ctx, out), time };
    try {
      fn();
    } finally {
      this.target = prev;
    }
  }

  private graphLevels() {
    return {
      volume: this.volume,
      desk: this.deskVolume,
      ambience: this.ambienceVolume,
      voice: this.voiceVolume,
      softerPeaks: this.softerPeaks,
    };
  }

  public createBus(ctx: BaseAudioContext, dest: AudioNode = ctx.destination): GainNode {
    const g = new AudioGraph(ctx, dest, this.graphLevels());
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
      const { stop } = this.startRoomAir(graph.ctx, graph.roomInput, now, light, urgency);
      stop(now + duration);
    });
  }

  public isRoomRunning(): boolean {
    return this.stopRoom !== null;
  }

  public playDistantChair(light: RoomLight = this.light): void {
    this.withGraph((graph, now) => {
      this.scheduleDistantChair(graph, graph.roomInput, now, light);
    });
  }

  public playPassingCar(
    wet = this.wet,
    dir: -1 | 1 = Math.random() < 0.5 ? -1 : 1,
    light: RoomLight = this.light
  ): void {
    this.withGraph((graph, now) => {
      this.schedulePassingCar(graph, graph.roomInput, now, wet, dir, light);
    });
  }

  public playPassingBicycle(
    dir: -1 | 1 = Math.random() < 0.5 ? -1 : 1,
    light: RoomLight = this.light
  ): void {
    this.withGraph((graph, now) => {
      this.schedulePassingBicycle(graph, graph.roomInput, now, dir, light);
    });
  }

  public playDistantBus(
    dir: -1 | 1 = Math.random() < 0.5 ? -1 : 1,
    light: RoomLight = this.light
  ): void {
    this.withGraph((graph, now) => {
      this.scheduleDistantBus(graph, graph.roomInput, now, dir, light);
    });
  }

  public playWindowPigeon(withFlutter = false, light: RoomLight = this.light): void {
    this.withGraph((graph, now) => {
      this.scheduleWindowPigeon(graph, graph.roomInput, now, withFlutter, light);
    });
  }

  public playSashCreak(light: RoomLight = this.light): void {
    this.withGraph((graph, now) => {
      this.scheduleSashCreak(graph, graph.roomInput, now, light);
    });
  }

  private isInterviewSpeaking(): boolean {
    return typeof performance !== 'undefined' && performance.now() < this.interviewVoiceUntil;
  }

  private scheduleDistantChair(
    graph: AudioGraph,
    dest: AudioNode,
    at: number,
    light: RoomLight = this.light
  ): void {
    const lvl = light === 'evening' ? 0.033 : light === 'morning' ? 0.043 : 0.048;
    const pan = (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.28);
    this.scheduleRoomVoice(graph, dest, 'room-chair', at, 0.95, (r) => {
      r.l(distantChairSpec(), lvl, 0, 0.65, 1.4, 0.96 + Math.random() * 0.08, pan);
    });
  }

  private schedulePassingCar(
    graph: AudioGraph,
    dest: AudioNode,
    at: number,
    wet: boolean,
    dir: -1 | 1,
    light: RoomLight = this.light
  ): void {
    const dur = wet ? 3.7 : 3.4;
    const lvl = wet
      ? light === 'evening'
        ? 0.056
        : 0.05
      : light === 'evening'
        ? 0.044
        : 0.048;
    this.scheduleRoomVoice(graph, dest, 'room-car', at, dur + 0.15, (r) => {
      const panned = r.pan(-0.68 * dir, 0.68 * dir, dur - 0.1);
      r.l(passingCarSpec(wet), lvl, 0, 0.45, 1.2, 0.97 + Math.random() * 0.06, undefined, panned);
    });
    if (!this.target) {
      emitOutsideEvent({
        kind: 'car',
        dir,
        durationMs: Math.round((dur - 0.15) * 1000),
        wet,
        light,
        audible: true,
      });
    }
  }

  private schedulePassingBicycle(
    graph: AudioGraph,
    dest: AudioNode,
    at: number,
    dir: -1 | 1,
    light: RoomLight = this.light
  ): void {
    const lvl = light === 'morning' ? 0.042 : 0.038;
    this.scheduleRoomVoice(graph, dest, 'room-bicycle', at, 2.75, (r) => {
      const panned = r.pan(-0.65 * dir, 0.65 * dir, 2.5);
      r.l(bicyclePassSpec(), lvl, 0, 0.5, 1.2, 0.97 + Math.random() * 0.06, undefined, panned);
    });
    if (!this.target) {
      emitOutsideEvent({ kind: 'bicycle', dir, durationMs: 2500, light, audible: true });
    }
  }

  private scheduleDistantBus(
    graph: AudioGraph,
    dest: AudioNode,
    at: number,
    dir: -1 | 1,
    light: RoomLight = this.light
  ): void {
    const lvl = light === 'morning' ? 0.054 : 0.05;
    this.scheduleRoomVoice(graph, dest, 'room-bus', at, 4.6, (r) => {
      const panned = r.pan(-0.44 * dir, 0.54 * dir, 4.3);
      r.l(distantBusSpec(), lvl, 0, 0.35, 1.2, 0.97 + Math.random() * 0.06, undefined, panned);
    });
    if (!this.target) {
      emitOutsideEvent({ kind: 'bus', dir, durationMs: 4300, light, audible: true });
    }
  }

  private scheduleWindowPigeon(
    graph: AudioGraph,
    dest: AudioNode,
    at: number,
    withFlutter: boolean,
    light: RoomLight = this.light
  ): void {
    const lvl = light === 'morning' ? 0.035 : 0.03;
    const pan = 0.34 + Math.random() * 0.16;
    const dur = withFlutter ? 3.0 : 2.4;
    this.scheduleRoomVoice(graph, dest, 'room-pigeon', at, dur, (r) => {
      r.l(woodPigeonSpec(withFlutter), lvl, 0, 0.45, 1.2, 0.97 + Math.random() * 0.06, pan);
    });
    if (!this.target && withFlutter) {
      emitOutsideEvent({
        kind: 'pigeon',
        dir: Math.random() < 0.5 ? -1 : 1,
        durationMs: 950,
        light,
        audible: true,
      });
    }
  }

  private scheduleSashCreak(
    graph: AudioGraph,
    dest: AudioNode,
    at: number,
    light: RoomLight = this.light
  ): void {
    const lvl = light === 'evening' ? 0.045 : 0.04;
    const pan = 0.2 + Math.random() * 0.16;
    this.scheduleRoomVoice(graph, dest, 'room-sash', at, 1.05, (r) => {
      r.l(sashCreakSpec(), lvl, 0, 0.55, 1.4, 0.96 + Math.random() * 0.08, pan);
    });
    if (!this.target) {
      emitOutsideEvent({ kind: 'gust', dir: 1, durationMs: 2200, wet: true, light, audible: true });
    }
  }

  public setLight(light: RoomLight): void {
    this.light = light;
    this.roomControls?.onLightChange(light);
  }

  /** The desk shows rain on the window, so the room must not fall quiet. */
  public setWet(wet: boolean): void {
    this.wet = wet;
    if (wet) this.roomControls?.onWet();
  }

  public setEnabled(enabled: boolean): void {
    if (this.enabled === enabled) return;
    this.enabled = enabled;
    if (enabled) {
      this.bindGestureUnlock();
      this.graph?.setVolume(this.volume);
    } else {
      this.muteVersion++;
      this.graph?.silence();
      this.activeInterviewVoice = null;
      this.interviewVoiceUntil = 0;
    }
    this.updateRoom();
  }

  public setAmbience(on: boolean): void {
    this.ambience = on;
    this.updateRoom();
  }

  public setDeskVolume(volume: number): void {
    this.deskVolume = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 1));
    this.graph?.setDeskVolume(this.deskVolume);
  }

  public setAmbienceVolume(volume: number): void {
    this.ambienceVolume = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 1));
    this.graph?.setAmbienceVolume(this.ambienceVolume);
    this.updateRoom();
  }

  public setVoiceVolume(volume: number): void {
    this.voiceVolume = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 1));
    this.graph?.setVoiceVolume(this.voiceVolume);
    if (this.voiceVolume <= 0) this.stopInterviewVoice();
  }

  public setOutsideSounds(mode: OutsideSounds): void {
    if (this.outsideSounds === mode) return;
    this.outsideSounds = mode;
    this.roomControls?.onOutsideChange(mode);
  }

  public setSofterPeaks(enabled: boolean): void {
    this.softerPeaks = enabled;
    this.graph?.setSofterPeaks(enabled);
  }

  public setUrgency(urgency: number): void {
    this.urgency = urgency;
    this.roomControls?.apply(0.8);
  }

  private updateRoom(): void {
    const wanted =
      this.enabled &&
      this.ambience &&
      this.ambienceVolume > 0 &&
      this.ctx?.state === 'running' &&
      !document.hidden;
    if (wanted && !this.stopRoom) {
      this.stopRoom = this.startRoom(this.ctx!, this.graph!);
    } else if (!wanted && this.stopRoom) {
      this.stopRoom();
      this.stopRoom = null;
    }
  }

  /** Dual coprime-rate noise loops for seamless air + cast-iron radiator + optional evening lamp warmth. */
  private startRoomAir(
    ctx: BaseAudioContext,
    out: AudioNode,
    startTime: number,
    light: RoomLight = this.light,
    urgency = this.urgency
  ): {
    airFilter: BiquadFilterNode;
    airGain: GainNode;
    radGain: GainNode;
    lampGain: GainNode | null;
    stop: (at: number, onStopped?: () => void) => void;
  } {
    const buf = getWhiteNoise(ctx);
    const cfg = ROOM_LIGHT_CFG[light];
    const u = Math.max(0, Math.min(1, urgency));

    const airA = ctx.createBufferSource();
    airA.buffer = buf;
    airA.loop = true;
    const airB = ctx.createBufferSource();
    airB.buffer = buf;
    airB.loop = true;
    airB.playbackRate.value = 0.731;

    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'lowpass';
    airFilter.frequency.value = cfg.airHz * (1 - 0.2 * u);
    const airGain = ctx.createGain();
    airGain.gain.value = cfg.airGain * (1 - 0.14 * u);

    airA.connect(airFilter);
    airB.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(out);

    const radSrc = ctx.createBufferSource();
    radSrc.buffer = buf;
    radSrc.loop = true;
    radSrc.playbackRate.value = 0.587;
    const radFilter = ctx.createBiquadFilter();
    radFilter.type = 'bandpass';
    radFilter.frequency.value = 112;
    radFilter.Q.value = 2.3;
    const radGain = ctx.createGain();
    radGain.gain.value = cfg.radGain;

    radSrc.connect(radFilter);
    radFilter.connect(radGain);
    radGain.connect(out);

    const nodes: AudioNode[] = [airA, airB, airFilter, airGain, radSrc, radFilter, radGain];
    const sources: AudioScheduledSourceNode[] = [airA, airB, radSrc];
    const dur = buf.duration || 5;
    airA.start(startTime, (Math.random() * dur) % dur);
    airB.start(startTime, (2.37 + Math.random() * dur) % dur);
    radSrc.start(startTime, (1.13 + Math.random() * dur) % dur);

    // Subtle warm 100/200 Hz brass desk-lamp filament glow (evening only, silent in daylight).
    let lampGain: GainNode | null = null;
    if (typeof ctx.createOscillator === 'function') {
      const lamp1 = ctx.createOscillator();
      lamp1.type = 'sine';
      lamp1.frequency.value = 100;
      const lamp2 = ctx.createOscillator();
      lamp2.type = 'sine';
      lamp2.frequency.value = 200;
      const lamp2G = ctx.createGain();
      lamp2G.gain.value = 0.16;
      const lampLP = ctx.createBiquadFilter();
      lampLP.type = 'lowpass';
      lampLP.frequency.value = 180;
      lampGain = ctx.createGain();
      lampGain.gain.value = cfg.lampGain;

      lamp1.connect(lampLP);
      lamp2.connect(lamp2G);
      lamp2G.connect(lampLP);
      lampLP.connect(lampGain);
      lampGain.connect(out);
      lamp1.start(startTime);
      lamp2.start(startTime);
      nodes.push(lamp1, lamp2, lamp2G, lampLP, lampGain);
      sources.push(lamp1, lamp2);
    }

    return {
      airFilter,
      airGain,
      radGain,
      lampGain,
      stop: (at: number, onStopped?: () => void) => {
        let cleaned = false;
        const cleanup = () => {
          if (cleaned) return;
          cleaned = true;
          airA.onended = null;
          for (const n of nodes) {
            try {
              n.disconnect();
            } catch {
              /* ignore */
            }
          }
          onStopped?.();
        };
        airA.onended = cleanup;
        let stoppedOk = false;
        for (const s of sources) {
          try {
            s.stop(at);
            if (s === airA) stoppedOk = true;
          } catch {
            /* ignore */
          }
        }
        if (!stoppedOk) cleanup();
      },
    };
  }

  private scheduleRoomVoice(
    graph: AudioGraph,
    dest: AudioNode,
    id: string,
    at: number,
    dur: number,
    fn: (r: RecipeContext) => void
  ): void {
    const v = new VoiceHandle(graph.ctx, dest, graph.pool, at);
    const pruneNow = this.target ? at : graph.ctx.currentTime;
    const mv = graph.pool.admit(id, 4, pruneNow, at + dur, (t, f) => v.fadeOut(t, f));
    if (!mv) return v.release();
    v.bind(mv);
    fn(new RecipeContext(v, this.bank));
    v.done();
  }

  private getSeamlessRain(ctx: AudioContext): Promise<AudioBuffer> {
    let p = this.rainCache.get(ctx);
    if (!p) {
      p = fetch(rainUrl)
        .then((r) => {
          if (!r.ok) throw new Error('rain fetch failed');
          return r.arrayBuffer();
        })
        .then((d) => ctx.decodeAudioData(d))
        .then((raw) => makeSeamlessRainBuffer(ctx, raw))
        .catch((err) => {
          this.rainCache.delete(ctx);
          throw err;
        });
      this.rainCache.set(ctx, p);
    }
    return p;
  }

  private getThunderBuffer(ctx: AudioContext, clip: ThunderClip): Promise<AudioBuffer> {
    let map = this.thunderCache.get(ctx);
    if (!map) {
      map = new Map();
      this.thunderCache.set(ctx, map);
    }
    let p = map.get(clip.id);
    if (!p) {
      p = fetch(clip.url)
        .then((r) => {
          if (!r.ok) throw new Error('thunder fetch failed');
          return r.arrayBuffer();
        })
        .then((d) => ctx.decodeAudioData(d))
        .catch((err) => {
          map!.delete(clip.id);
          throw err;
        });
      map.set(clip.id, p);
    }
    return p;
  }

  /** Soft, muffled raindrop hitting the outer window ledge during post-shower taper. */
  private playWindowDrip(ctx: AudioContext, dest: AudioNode, scale = 1): void {
    if (typeof ctx.createOscillator !== 'function') return;
    const t = ctx.currentTime + 0.01;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const f0 = 360 + Math.random() * 260;
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * (1.42 + Math.random() * 0.25), t + 0.022);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 850 + Math.random() * 400;

    const g = ctx.createGain();
    const lvl = (0.008 + Math.random() * 0.012) * scale;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(lvl, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);

    osc.connect(lp).connect(g);
    let pan: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      pan = ctx.createStereoPanner();
      pan.pan.value = (Math.random() * 2 - 1) * 0.65;
      g.connect(pan).connect(dest);
    } else {
      g.connect(dest);
    }
    osc.onended = () => {
      osc.onended = null;
      for (const n of [osc, lp, g, pan]) {
        try {
          n?.disconnect();
        } catch {
          /* ignore */
        }
      }
    };
    osc.start(t);
    osc.stop(t + 0.06);
  }

  private startRoom(ctx: AudioContext, graph: AudioGraph): () => void {
    let alive = true;
    const room = ctx.createGain();
    room.gain.setValueAtTime(0, ctx.currentTime);
    room.gain.linearRampToValueAtTime(1, ctx.currentTime + 2.8);
    room.connect(graph.roomInput);

    const { airFilter, airGain, radGain, lampGain, stop: stopAir } = this.startRoomAir(
      ctx,
      room,
      ctx.currentTime
    );

    // Dual-layer seamless rain with anti-fatigue presence pocket (-3.5 dB @ 2.6 kHz) & glass LP.
    const rainFineGain = ctx.createGain();
    const rainDeepGain = ctx.createGain();
    const rainHP = ctx.createBiquadFilter();
    rainHP.type = 'highpass';
    rainHP.frequency.value = 190;
    rainHP.Q.value = Math.SQRT1_2;

    const rainDip = ctx.createBiquadFilter();
    rainDip.type = 'peaking';
    rainDip.frequency.value = 2600;
    rainDip.Q.value = 0.9;
    rainDip.gain.value = -3.5;

    const rainLP = ctx.createBiquadFilter();
    rainLP.type = 'lowpass';

    const rainPan = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0;

    rainFineGain.connect(rainHP);
    rainDeepGain.connect(rainHP);
    rainHP.connect(rainDip);
    rainDip.connect(rainLP);
    if (rainPan) {
      rainLP.connect(rainPan);
      rainPan.connect(rainGain);
    } else {
      rainLP.connect(rainGain);
    }
    rainGain.connect(room);

    const rainNodes: AudioNode[] = [
      rainFineGain,
      rainDeepGain,
      rainHP,
      rainDip,
      rainLP,
      rainGain,
      ...(rainPan ? [rainPan] : []),
    ];
    let rainSources: AudioBufferSourceNode[] = [];
    const activeThunder: Array<{ stop: () => void }> = [];

    let mood: WeatherMood =
      this.light === 'evening'
        ? Math.random() < 0.5
          ? 'drizzle'
          : 'steady'
        : Math.random() < 0.55
          ? 'drizzle'
          : 'quiet';
    if (this.wet) mood = atLeastDrizzle(mood);
    let airDrift = 1;
    let rainTone = 1;
    let breezePan = 0;
    let gustBoost = 0;
    let thunderBoost = 0;
    let lastThunderAt = performance.now() - 45000;

    const smooth = (param: AudioParam, val: number, tc: number) => {
      const now = ctx.currentTime;
      if (typeof param.setTargetAtTime === 'function') param.setTargetAtTime(val, now, tc);
      else param.value = val;
    };

    const apply = (tc = 0.8) => {
      if (!alive) return;
      const cfg = ROOM_LIGHT_CFG[this.light];
      const w = WEATHER_CFG[mood];
      const u = Math.max(0, Math.min(1, this.urgency));

      smooth(airFilter.frequency, cfg.airHz * airDrift * (1 - 0.2 * u), tc);
      smooth(airGain.gain, cfg.airGain * (1 - 0.14 * u), tc);
      smooth(radGain.gain, cfg.radGain, tc);
      if (lampGain) smooth(lampGain.gain, cfg.lampGain, tc);

      const rainLvl =
        this.outsideSounds === 'inside'
          ? 0
          : w.gain * cfg.rainGainScale * (1 + 0.42 * gustBoost) * (1 + 0.26 * thunderBoost) * (1 - 0.16 * u);
      const rainCutoff = Math.max(
        680,
        Math.min(3500, w.lpHz * cfg.rainLpScale * rainTone * (1 + 0.25 * gustBoost) * (1 - 0.14 * u))
      );
      smooth(rainFineGain.gain, 1.15 - w.bodyMix * 0.55, tc);
      smooth(rainDeepGain.gain, w.bodyMix, tc);
      smooth(rainLP.frequency, rainCutoff, tc);
      smooth(rainGain.gain, rainLvl, tc);
      if (rainPan) smooth(rainPan.pan, breezePan, Math.max(1.2, tc));
    };

    let thunderDelayTimer = 0;
    let thunderSwellTimer = 0;

    const controls = {
      apply,
      onLightChange: (nextLight: RoomLight) => {
        if (!alive) return;
        // Sunrise/debrief morning gently tapers an active storm into after-rain drips.
        if (nextLight === 'morning' && (mood === 'downpour' || mood === 'gusts')) {
          mood = 'drips';
          gustBoost = 0;
        }
        apply(1.6);
      },
      onWet: () => {
        if (!alive) return;
        mood = atLeastDrizzle(mood);
        apply(1.6);
      },
      onOutsideChange: (mode: OutsideSounds) => {
        if (!alive) return;
        if (mode !== 'all') {
          window.clearTimeout(thunderDelayTimer);
          window.clearTimeout(thunderSwellTimer);
          thunderBoost = 0;
          for (const th of [...activeThunder]) th.stop();
        }
        apply(0.8);
      },
    };
    this.roomControls = controls;
    apply(0.08);

    // Lazily load & start the dual-layer coprime seamless rain bed.
    void this.getSeamlessRain(ctx)
      .then((rainBuf) => {
        if (!alive) return;
        const swapped = swapStereoBuffer(ctx, rainBuf);
        const t = ctx.currentTime;
        const d = rainBuf.duration || 8;
        const o1 = Math.random() * d;
        const o2 = (o1 + d * 0.47) % d;

        const rA = ctx.createBufferSource();
        rA.buffer = rainBuf;
        rA.loop = true;
        rA.playbackRate.value = 1;

        const rB = ctx.createBufferSource();
        rB.buffer = swapped;
        rB.loop = true;
        rB.playbackRate.value = 0.831;

        rA.connect(rainFineGain);
        rB.connect(rainDeepGain);
        rA.start(t, o1);
        rB.start(t, o2);
        rainSources = [rA, rB];
        apply(2.2);
      })
      .catch(() => {
        /* offline/mock fetch unavailable; room air and radiator continue cleanly */
      });

    // Gentle non-periodic air, tone, and wind-gust drift.
    let driftTimer = 0;
    let lastSashAt = performance.now() - 50_000;
    let lastCloudAt = performance.now() - 120_000;
    const scheduleDrift = () => {
      const isGusty = mood === 'gusts';
      const waitMs = isGusty ? 4200 + Math.random() * 5200 : 8500 + Math.random() * 9500;
      driftTimer = window.setTimeout(() => {
        if (!alive) return;
        airDrift = 0.9 + Math.random() * 0.2;
        rainTone = 0.86 + Math.random() * 0.28;
        breezePan = (Math.random() * 2 - 1) * WEATHER_CFG[mood].panRange;
        gustBoost = mood === 'gusts' ? (Math.random() < 0.55 ? 0.5 + Math.random() * 0.5 : 0) : 0;
        apply(mood === 'gusts' ? 2.0 : 3.4);
        const nowMs = performance.now();
        if (
          this.outsideSounds !== 'inside' &&
          mood === 'gusts' &&
          gustBoost > 0.55 &&
          nowMs - lastSashAt >= 65_000 &&
          nowMs >= this.thunderHoldUntil &&
          !this.isInterviewSpeaking()
        ) {
          lastSashAt = nowMs;
          this.scheduleSashCreak(graph, room, ctx.currentTime + 0.12, this.light);
        } else if (
          this.light !== 'evening' &&
          !isWetMood(mood) &&
          nowMs - lastCloudAt >= 150_000 &&
          Math.random() < 0.28
        ) {
          lastCloudAt = nowMs;
          emitOutsideEvent({
            kind: 'cloud',
            dir: Math.random() < 0.5 ? -1 : 1,
            durationMs: 6500,
            light: this.light,
            audible: false,
          });
        }
        scheduleDrift();
      }, waitMs);
    };
    scheduleDrift();

    // Sparse, muffled window-ledge drips during post-shower taper.
    let dripTimer = 0;
    let doubleDripTimer = 0;
    const scheduleDrip = () => {
      dripTimer = window.setTimeout(() => {
        if (!alive) return;
        if (mood === 'drips' && this.outsideSounds !== 'inside') {
          this.playWindowDrip(ctx, room, 1);
          if (Math.random() < 0.28) {
            doubleDripTimer = window.setTimeout(() => {
              if (alive && mood === 'drips' && this.outsideSounds !== 'inside') {
                this.playWindowDrip(ctx, room, 0.72);
              }
            }, 150 + Math.random() * 240);
          }
        }
        scheduleDrip();
      }, 800 + Math.random() * 2400);
    };
    scheduleDrip();

    // Loudness-matched, window-filtered real thunder with smart cooldown & post-strike rain swell.
    const playThunder = (allowClose: boolean) => {
      if (this.outsideSounds !== 'all') return;
      const nowMs = performance.now();
      const cooldownMs = 75000 + Math.random() * 75000;
      if (!alive || nowMs - lastThunderAt < cooldownMs || nowMs < this.thunderHoldUntil) return;
      const permitClose = allowClose && !this.softerPeaks;
      const pool = permitClose
        ? THUNDER_CLIPS
        : THUNDER_CLIPS.filter((c) => c.tier === 'distant');
      const idx = this.picker.pick(`room-thunder:${permitClose ? 'all' : 'dist'}`, pool.length);
      const clip = pool[idx];
      lastThunderAt = nowMs;

      void this.getThunderBuffer(ctx, clip)
        .then((buf) => {
          if (!alive || this.outsideSounds !== 'all' || performance.now() < this.thunderHoldUntil) return;
          const playBuf = Math.random() < 0.5 ? swapStereoBuffer(ctx, buf) : buf;
          const src = ctx.createBufferSource();
          src.buffer = playBuf;
          src.playbackRate.value = 0.95 + Math.random() * 0.1;

          const hp = ctx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.value = 34;
          hp.Q.value = Math.SQRT1_2;

          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.value = ROOM_LIGHT_CFG[this.light].thunderLp;
          lp.Q.value = 0.65;

          const normGain = Math.min(3.5, Math.max(0.25, dbToGain(-14 - clip.normDb)));
          const softScale = this.softerPeaks ? dbToGain(-5) : 1;
          const g = ctx.createGain();
          const t = ctx.currentTime + 0.02;
          g.gain.setValueAtTime(0.165 * normGain * softScale, t);

          src.connect(hp).connect(lp).connect(g).connect(room);

          // Gentle rain swell as thunder rolls past, then eases back.
          thunderBoost = 1;
          apply(3.2);
          window.clearTimeout(thunderSwellTimer);
          thunderSwellTimer = window.setTimeout(() => {
            if (!alive) return;
            thunderBoost = 0;
            apply(6.0);
          }, 13000);

          let done = false;
          const cleanup = () => {
            if (done) return;
            done = true;
            src.onended = null;
            const i = activeThunder.indexOf(handle);
            if (i >= 0) activeThunder.splice(i, 1);
            for (const n of [src, hp, lp, g]) {
              try {
                n.disconnect();
              } catch {
                /* ignore */
              }
            }
          };
          const handle = {
            stop: () => {
              try {
                const ct = ctx.currentTime;
                g.gain.cancelScheduledValues(ct);
                g.gain.setTargetAtTime(0, ct, 0.12);
                src.stop(ct + 0.6);
              } catch {
                cleanup();
              }
            },
          };
          activeThunder.push(handle);
          src.onended = cleanup;
          src.start(t);
        })
        .catch(() => {
          /* ignore offline fetch error */
        });
    };

    // Slow reading-friendly storm arc (45-105 s per mood, 6-8 s transitions).
    let weatherTimer = 0;
    const scheduleWeather = () => {
      const waitMs = 45000 + Math.random() * 60000;
      weatherTimer = window.setTimeout(() => {
        if (!alive) return;
        mood = nextWeatherMood(mood, this.light);
        if (this.wet) mood = atLeastDrizzle(mood);
        gustBoost = 0;
        rainTone = 0.86 + Math.random() * 0.28;
        apply(6.5);

        const thunderChance =
          mood === 'downpour'
            ? this.light === 'evening'
              ? 0.58
              : 0.36
            : mood === 'gusts'
              ? 0.36
              : mood === 'steady'
                ? 0.2
                : 0;
        if (thunderChance > 0 && Math.random() < thunderChance) {
          const allowClose = mood === 'downpour';
          window.clearTimeout(thunderDelayTimer);
          thunderDelayTimer = window.setTimeout(() => {
            if (alive) playThunder(allowClose);
          }, 6000 + Math.random() * 14000);
        }
        scheduleWeather();
      }, waitMs);
    };
    scheduleWeather();

    // Rare distant cast-iron radiator thermal settles on unpredictable intervals.
    let radTimer = 0;
    const scheduleRadiator = () => {
      const baseWait = this.light === 'noon' ? 75000 : 45000;
      const waitMs = baseWait + Math.random() * 65000;
      radTimer = window.setTimeout(() => {
        if (!alive) return;
        const at = ctx.currentTime + 0.05;
        const lvl = this.light === 'evening' ? 0.032 : this.light === 'morning' ? 0.026 : 0.018;
        const doubleTick = Math.random() < 0.35;
        this.scheduleRoomVoice(graph, room, 'room-radiator', at, 0.55, (r) => {
          r.l(mb(465, 0.22, 0.42), lvl, 0, 0.6, 1.5);
          if (doubleTick) r.l(mb(510, 0.18, 0.35), lvl * 0.72, 0.14 + Math.random() * 0.12, 0.6, 1.5);
        });
        scheduleRadiator();
      }, waitMs);
    };
    scheduleRadiator();

    // Single shared world-pulse scheduler: keeps the room 95% still while alternating
    // adjoining-room chair shifts and closed-window street/ledge life by light and weather.
    let worldPulseTimer = 0;
    let lastPulseKind: WorldPulseKind | null = null;
    const lastPulseAt: Partial<Record<WorldPulseKind, number>> = {};
    const scheduleWorldPulse = () => {
      const waitMs = nextWorldPulseWaitMs(this.light, this.urgency);
      worldPulseTimer = window.setTimeout(() => {
        if (!alive) return;
        const nowMs = performance.now();
        if (
          nowMs >= this.thunderHoldUntil &&
          !this.isInterviewSpeaking() &&
          this.urgency < 0.85
        ) {
          const picked =
            this.outsideSounds === 'inside'
              ? lastPulseAt.chair === undefined || nowMs - lastPulseAt.chair >= 150_000
                ? 'chair'
                : null
              : pickWorldPulseEvent({
                  light: this.light,
                  mood,
                  nowMs,
                  lastKind: lastPulseKind,
                  lastPlayedAt: lastPulseAt,
                });
          if (picked) {
            lastPulseKind = picked;
            lastPulseAt[picked] = nowMs;
            const at = ctx.currentTime + 0.05;
            const dir: -1 | 1 = Math.random() < 0.5 ? -1 : 1;
            if (picked === 'chair') {
              this.scheduleDistantChair(graph, room, at, this.light);
            } else if (picked === 'car') {
              this.schedulePassingCar(graph, room, at, isWetMood(mood), dir, this.light);
            } else if (picked === 'bicycle') {
              this.schedulePassingBicycle(graph, room, at, dir, this.light);
            } else if (picked === 'bus') {
              this.scheduleDistantBus(graph, room, at, dir, this.light);
            } else if (picked === 'pigeon') {
              this.scheduleWindowPigeon(graph, room, at, Math.random() < 0.45, this.light);
            }
          }
        }
        scheduleWorldPulse();
      }, waitMs);
    };
    scheduleWorldPulse();

    return () => {
      alive = false;
      window.clearTimeout(driftTimer);
      window.clearTimeout(dripTimer);
      window.clearTimeout(doubleDripTimer);
      window.clearTimeout(weatherTimer);
      window.clearTimeout(thunderDelayTimer);
      window.clearTimeout(thunderSwellTimer);
      window.clearTimeout(radTimer);
      window.clearTimeout(worldPulseTimer);
      for (const th of [...activeThunder]) th.stop();
      if (this.roomControls === controls) this.roomControls = null;
      const now = ctx.currentTime;
      room.gain.cancelScheduledValues(now);
      room.gain.setTargetAtTime(0, now, 0.15);
      for (const rs of rainSources) {
        try {
          rs.stop(now + 1);
        } catch {
          /* ignore */
        }
      }
      stopAir(now + 1, () => {
        for (const n of [...rainSources, ...rainNodes, room]) {
          try {
            n.disconnect();
          } catch {
            // already disconnected
          }
        }
        rainSources = [];
      });
    };
  }

  public setVolume(volume: number): void {
    this.volume = volume;
    if (this.enabled) this.graph?.setVolume(volume);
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
    // Starting the audio takes up to 0.2s, which would hold up the first click.
    window.addEventListener('pointermove', () => this.getOrCreateGraph(), { passive: true, once: true });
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
      g = new AudioGraph(ctx, out, this.graphLevels());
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
      const graph = new AudioGraph(ctx, ctx.destination, this.graphLevels());
      graphsByBus.set(graph.master, graph);
      this.ctx = ctx;
      this.graph = graph;
      ctx.onstatechange = () => this.updateRoom();
    }
    return { ctx: this.ctx, graph: this.graph! };
  }

  private getRawOutputLatency(ctx: BaseAudioContext): number {
    const raw = (ctx as AudioContext).outputLatency;
    return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? raw : 0;
  }

  /**
   * Schedules cue(s) directly on the Web Audio clock `delayMs` from now,
   * starting earlier by `outputLatency` (capped at 30 ms, 0 if unavailable).
   * Returns a handle whose `.cancel()` aborts pending sounds and ducking cleanly.
   */
  public schedule(
    delayMs: number,
    fn: () => void,
    opts?: { label?: string; contactPerfMs?: number }
  ): ScheduledCue {
    const callPerfMs = typeof performance !== 'undefined' ? performance.now() : 0;
    const voices: VoiceHandle[] = [];
    const ducks: Array<() => void> = [];
    let cancelled = false;
    const cancel = () => {
      if (cancelled) return;
      cancelled = true;
      for (const d of ducks) d();
      ducks.length = 0;
      const now = this.ctx?.currentTime ?? 0;
      for (const v of voices) v.cancel(now);
      voices.length = 0;
    };

    this.withGraph((graph) => {
      if (cancelled) return;
      const perfNow = typeof performance !== 'undefined' ? performance.now() : callPerfMs;
      const elapsedS = Math.max(0, (perfNow - callPerfMs) / 1000);
      const rawLatency = this.getRawOutputLatency(graph.ctx);
      const comp = Math.min(MAX_LATENCY_COMP_S, rawLatency);
      const reqS = Math.max(0, delayMs / 1000);
      const ctxNow = graph.ctx.currentTime;
      const startAt =
        delayMs > 0
          ? ctxNow + Math.max(0.002, reqS - comp - elapsedS)
          : ctxNow + 0.004;
      const prev = this.pending;
      this.pending = {
        ctx: graph.ctx,
        graph,
        time: startAt,
        voices,
        ducks,
        delayMs,
        ctxNow,
        rawLatency,
        comp,
        perfNow,
        contactPerfMs: opts?.contactPerfMs,
        label: opts?.label,
      };
      try {
        fn();
      } finally {
        this.pending = prev;
      }
    });

    return { cancel, hasStarted: () => voices.some((v) => v.ctx.currentTime >= v.startTime) };
  }

  /** Schedules a landing sound against a WAAPI Animation once its startTime is live. */
  public scheduleOnAnimation(
    anim: Animation | undefined,
    contactMs: number,
    fn: () => void,
    label?: string
  ): ScheduledCue {
    if (!anim) return this.schedule(contactMs, fn, { label });
    const version = this.muteVersion;
    let cancelled = false;
    let inner: ScheduledCue | null = null;
    const trigger = () => {
      if (cancelled || version !== this.muteVersion) return;
      const now = performance.now();
      const started = typeof anim.startTime === 'number' ? anim.startTime : now;
      const elapsed = Math.max(0, now - started);
      // Aim ~4 ms after exact contact so audio-clock jitter never lands before the contact frame.
      const waitMs = contactMs > 0 ? Math.max(0, contactMs - elapsed + 4) : 0;
      inner = this.schedule(waitMs, fn, { label, contactPerfMs: started + contactMs });
    };
    if (anim.startTime !== null) trigger();
    else if (anim.ready) void anim.ready.then(trigger, () => {});
    else trigger();
    return {
      hasStarted: () => inner?.hasStarted() ?? false,
      cancel: () => {
        cancelled = true;
        inner?.cancel();
      },
    };
  }

  /** Schedules a landing sound from a CSS onAnimationStart event using its live CSSAnimation clock. */
  public scheduleFromAnimationEvent(
    e: { target?: EventTarget | null; currentTarget: EventTarget; animationName: string },
    contactMs: number,
    fn: () => void,
    label?: string
  ): ScheduledCue {
    const el = (e.target ?? e.currentTarget) as Element | null;
    const anim = el
      ?.getAnimations?.()
      .find((a) => (a as CSSAnimation).animationName === e.animationName);
    if (anim && typeof anim.startTime === 'number') {
      const timing = anim.effect?.getComputedTiming?.();
      const delay = typeof timing?.delay === 'number' && Number.isFinite(timing.delay) ? timing.delay : 0;
      const activeStart = anim.startTime + delay;
      const elapsed = Math.max(0, performance.now() - activeStart);
      const waitMs = contactMs > 0 ? Math.max(0, contactMs - elapsed + 4) : 0;
      return this.schedule(waitMs, fn, { label, contactPerfMs: activeStart + contactMs });
    }
    return this.schedule(contactMs, fn, { label });
  }

  private withGraph(fn: (graph: AudioGraph, now: number) => void): void {
    if (this.pending) return fn(this.pending.graph, this.pending.time);
    if (this.target) return fn(this.target.graph, this.target.time);
    if (this.ctx?.state !== 'running' && navigator.userActivation?.hasBeenActive === false) return;
    const s = this.getOrCreateGraph();
    if (!s) return;
    const { ctx, graph } = s;
    if (ctx.state === 'running') {
      fn(graph, ctx.currentTime + 0.004);
    } else {
      const version = this.muteVersion;
      void ctx
        .resume()
        .then(() => {
          if (this.enabled && version === this.muteVersion && ctx.state === 'running') {
            fn(graph, ctx.currentTime + 0.012);
          }
        })
        .catch(() => {});
    }
  }

  public playCue(cueId: string, opts: CueOptions, recipe: (r: RecipeContext) => void): void {
    this.withGraph((graph, now) => {
      const isVoice = cueId === 'interview-voice';
      const dest = isVoice ? graph.voiceInput : graph.inputFor(opts.tier, opts.space ?? 'room');
      const v = new VoiceHandle(graph.ctx, dest, graph.pool, now);
      const pruneNow = this.target ? now : graph.ctx.currentTime;
      const mv = graph.pool.admit(cueId, opts.tier, pruneNow, now + 0.5, (t, f) => v.fadeOut(t, f));
      if (!mv) return v.release();
      v.bind(mv);
      if (this.pending) {
        this.pending.voices.push(v);
        const log = (window as unknown as { __soundTiming?: ScheduledTimingRecord[] }).__soundTiming;
        if (log) {
          const { ctxNow, rawLatency, comp, perfNow, delayMs, contactPerfMs, label } = this.pending;
          log.push({
            cueId,
            label,
            delayMs,
            ctxNow,
            scheduledCtxTime: now,
            outputLatency: rawLatency,
            latencyComp: comp,
            scheduledAtPerfMs: perfNow,
            heardPerfMs: perfNow + (now - ctxNow) * 1000 + rawLatency * 1000,
            contactPerfMs,
          });
        }
      }
      const deskAudible = isVoice || Boolean(this.target) || this.deskVolume > 0;
      if ((opts.duck ?? opts.tier === 1) && deskAudible) {
        const hold = opts.duckHold ?? 0.12;
        const cancelDuck = graph.duck(now + (opts.duckAt ?? 0), hold);
        if (this.pending) this.pending.ducks.push(cancelDuck);
        if (typeof performance !== 'undefined') {
          this.thunderHoldUntil = Math.max(this.thunderHoldUntil, performance.now() + hold * 1000 + 4000);
        }
      }
      recipe(new RecipeContext(v, this.bank, (sp) => graph.inputFor(opts.tier, sp)));
      v.done();
    });
  }

  private cue(id: string, tier: Tier, fn: (r: RecipeContext) => void, space: SpaceMode = 'room'): void {
    this.playCue(id, { tier, space }, fn);
  }

  // --- Eight approved core cues (Step 4) ---

  public playClaimVoided(reducedMotion = false): void {
    playCoreClaimVoided(this, reducedMotion);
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
        r.l(rc(f, true), i === 0 ? 1.4 : 1.62, at, 0.25, 0.6, 0.96);
        if (i === 0) r.l(wc(0.9, 1920), 1.14, at, 0.25, 0.6);
      });
      r.l(wetInkSmackSpec(), 0.94, 0.009, 0.25, 0.7, 1.06);
      r.l(proofBody('score-stamp', 148, 64, 16, 0.082, 1.06, 405, 0.54, 0.78, 1320), 1.86, 0, 0.22, 0.6);
      r.l(M.rubber.tail({ duration: 0.044 }), 0.32, 0.009, 0.25, 0.8);
    });
  }

  public playCaseLift(): void {
    this.cue('case-lift', 3, (r) => {
      // Crisp cotton-stamp lift off the case sheet (0 ms) + soft card flex as it tilts toward the lamp
      r.l(pc('card', 0.84), 1.48, 0, 0.35, 0.9, 0.94);
      r.l(cardFlexSpec(), 0.78, 0.008, 0.35, 0.9, 0.92);
      r.l(pb('card', 0.19, 'fast-start', 1950, 74), 1.12, 0.004, 0.35, 0.9, 1, undefined, undefined, ['bandpass', 1150, 2350, 0.8]);
      // Brief iridescent foil sheen as case-opening-light runs over the stamp (160 ms)
      const cb = r.bus('claim');
      const sheenPan = r.pan(-0.48, 0.48, 0.36, 0.16);
      r.l(foilGlideSpec(), 0.38, 0.16, 0.35, 0.9, 0.75, undefined, cb);
      r.l(M.foil.tail({ duration: 0.3, freqHz: 5600 }), 0.24, 0.17, 0.35, 0.9, 1, undefined, sheenPan);
    });
  }

  public playFolderOpen(): void {
    this.playCue('folder-open', { tier: 1, space: 'room', duck: true, duckHold: 0.95 }, (r) => {
      // 1. Approaching & diving through the stamp's cut-out gap (80..680 ms): hollow paper cavity breath
      r.noise({ at: 0.08, duration: 0.58, freq: 245, endFreq: 345, q: 2.5, gain: 0.44, attack: 0.18 });
      r.noise({ at: 0.12, duration: 0.54, freq: 385, endFreq: 500, q: 2.8, gain: 0.25, attack: 0.18 });

      // 2. Giant engraved cotton stamp rushing past both sides of the monitor (280..715 ms, crests at 675-700 ms)
      r.l(stampPassSpec(), 0.78, 0.28, 0.25, 0.7, 0.98, -0.84, undefined, ['bandpass', 620, 2050, 0.75]);
      r.l(stampPassSpec(), 0.76, 0.295, 0.25, 0.7, 1.03, 0.84, undefined, ['bandpass', 700, 2250, 0.75]);

      // 3. Die-cut stamp edges glide past left & right as camera clears the hole (~675-695 ms) onto the desk
      r.l(pc('card', 0.8), 0.56, 0.672, 0.28, 0.8, 0.88, -0.82);
      r.l(pc('card', 0.76), 0.52, 0.688, 0.28, 0.8, 0.94, 0.82);
      r.l(cardFlexSpec(), 0.48, 0.678, 0.25, 0.8, 0.84);
      r.l(proofBody('case-arrive', 124, 64, 18, 0.095, 0.78, 280, 0.3, 0.34, 880), 0.46, 0.692, 0.22, 0.7);

      // 4. Three starting case files slide out onto the brief (case-file-out: 720, 790, 860 ms)
      const slides: ReadonlyArray<[number, Paper, number, number, number]> = [
        [0.72, 'sheet', 1, 0.1, 0.15],
        [0.79, 'stack', 0.88, 0.22, 0.17],
        [0.86, 'thin', 1.12, 0.34, 0.16],
      ];
      for (const [at, s, rt, pan, dur] of slides) {
        r.l(pc(s, 0.74), 0.72, at, 0.35, 0.9, rt, pan);
        r.l(pb(s, dur), 0.86, at + 0.004, 0.35, 0.9, rt, pan);
      }
      r.l(pt('sheet', 0.15), 0.34, 0.94, 0.35, 0.9, 1, 0.22);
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
      r.landing([0, 0.0085], [0.82, 0.9], (at, f, i) => r.l(rc(f), i === 0 ? 1.05 : 1.2, at, 0.3, 0.8, 1.02));
      r.l(proofBody('committee-stamp', 140, 66, 14, 0.072, 1, 385, 0.5, 0.84, 1420), 1.4, 0, 0.28, 0.8);
      r.l(ft(0.045), 0.22, 0.01, 0.3, 0.8);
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
      r.l(pb('card', 0.06, 'fast-end', 1900), 0.58, 0, 0.35, 0.9);
      r.landing([0.028, 0.04], [0.92, 0.82], (at, f, i) => r.l(pc('card', f), i === 0 ? 1.1 : 0.86, at, 0.3, 0.8, i === 0 ? 0.88 : 0.78));
      r.l(proofBody('folder-shut', 136, 68, 14, 0.065, 0.68, 310, 0.44, 0.95, 1180), 1.12, 0.028, 0.3, 0.8);
      r.l(pt('card', 0.068), 0.35, 0.036, 0.3, 0.9);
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
      r.l(mc(0.78, 3200), 1.04, 0, 0.75, 1.4);
      r.l(pc('card', 0.82), 1.06, 0.0055, 0.75, 1.4, 1.15);
      r.l(cardFlexSpec(), 0.54, 0.005, 0.7, 1.4, 1.38);
    });
  }

  public playIntakeStamp(): void {
    this.cue('intake-stamp', 2, (r) => {
      r.landing([0, 0.0065], [0.72, 0.78], (at, f, i) => r.l(rc(f), i === 0 ? 0.52 : 0.59, at, 0.85, 1.6, 1.14));
      r.l(proofBody('intake-stamp', 146, 78, 11, 0.048, 0.82, 450, 0.45, 0.85, 1580, 5), 0.66, 0, 0.8, 1.6);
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
        r.l(i === 0 ? rc(f) : pc('card', f), i === 0 ? 1.28 : 0.96, at, 0.35, 0.9, 0.82);
      });
      r.l(proofBody('finding-rejected', 124, 68, 14, 0.064, 0.88, 290, 0.36, 0.68, 940), 1.52, 0, 0.3, 0.9);
      r.l(ft(0.052), 0.34, 0.012, 0.35, 0.9);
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
      r.landing([0, 0.01], [0.85, 0.78], (at, f, i) => r.l(i === 0 ? pc('card', f) : rc(f), i === 0 ? 1.3 : 1.12, at, 0.3, 0.8));
      r.l(proofBody('startup-land', 142, 72, 14, 0.068, 0.78, 390, 0.44, 0.85, 1460), 1.4, 0, 0.28, 0.8);
      r.l(pt('card', 0.065), 0.38, 0.012, 0.3, 0.8);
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
    const lens = [0.078, 0.056, 0.098, 0.068];
    let at = baseAt + 0.008;
    for (let i = 0; i < Math.min(count, lens.length); i++) {
      const dur = lens[i];
      const hz = 2450 + (i % 2) * 340;
      r.l(
        penStrokeSpec(`note-${i}`, dur, 'word', hz),
        gain * (0.39 + (i % 2) * 0.07),
        at,
        0.45,
        1,
        0.95 + i * 0.04,
        undefined,
        undefined,
        ['lowpass', 4300, 3700, 0.7]
      );
      at += dur + 0.024;
    }
    r.l(pc('sheet', 0.48), gain * 0.24, at + 0.012, 0.4, 0.9, 0.92);
  }

  public playNewStatement(): void {
    this.playCue('new-statement', { tier: 2, space: 'room', duck: true, duckHold: 0.65 }, (r) => {
      r.noise({ at: 0, duration: 0.34, freq: 285, endFreq: 240, q: 3.4, gain: 0.52, attack: 0.045 });
      r.noise({ at: 0.015, duration: 0.3, freq: 415, endFreq: 350, q: 3.8, gain: 0.28, attack: 0.05 });
      r.l(ft(0.11), 0.32, 0.01, 0.3, 0.9);
      this.schedulePenStrokes(r, 0.8, 1.25, 4);
    });
  }

  public playSlotAdvance(): void {
    this.cue('slot-advance', 2, (r) => {
      r.l(mc(0.82, 3450), 1.16, 0, 0.35, 0.9);
      r.l(wc(0.72, 1800), 0.9, 0.002, 0.35, 0.9);
      r.l(wb(295, 0.058, 0.68), 0.96, 0.002, 0.35, 0.9);
      r.l(mc(0.76, 2350), 1.02, 0.026, 0.35, 0.9);
      r.l(mb(1140, 0.048, 0.52), 0.52, 0.026, 0.35, 0.9);
    });
  }

  public playScoreEscalationTick(_step = 0): void {
    void _step;
    this.cue('score-tick', 2, (r) => {
      r.l(mc(0.82, 3000), 1.78, 0, 0.28, 0.9);
      r.l(mc(0.68, 1850), 1.4, 0.013, 0.28, 0.9);
      r.l(wc(0.6, 1350), 1.02, 0.014, 0.28, 0.9);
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
      r.landing([0, 0.011], [0.82, 0.74], (at, f, i) => r.l(pc('sheet', f), i === 0 ? 0.92 : 0.72, at, 0.45, 1, i === 0 ? 0.98 : 0.86));
      r.l(pb('sheet', 0.088), 0.95, 0.002, 0.45, 1, 1, undefined, undefined, ['lowpass', 3600, 1750, 0.7]);
      r.l(pt('sheet', 0.058), 0.3, 0.012, 0.45, 1);
    });
  }

  // --- Tier 3 Touch ---

  public playControlTap(): void {
    this.cue('control-tap', 3, (r) => {
      r.l(pc('card', 0.64), 1.52, 0, 0.45, 1);
      r.l(wc(0.56, 1700), 1.26, 0.002, 0.45, 1);
      r.l(wb(340, 0.042, 0.55), 0.82, 0.001, 0.45, 1);
    });
  }

  public playVolumeCheck(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastVolumeCheckAt < 75) return;
      this.lastVolumeCheckAt = nowMs;
    }
    this.cue('volume-check', 3, (r) => {
      r.l(wc(0.7, 1850), 1.65, 0, 0.3, 0.8);
      r.l(wb(320, 0.055, 0.62), 1.56, 0, 0.3, 0.8);
    });
  }

  public playPageTurn(): void {
    this.cue('page-turn', 3, (r) => {
      r.l(pc('sheet', 0.72), 1.28, 0, 0.5, 1.1);
      r.l(pb('sheet', 0.095), 1.15, 0.002, 0.5, 1.1);
    });
  }

  public playIntakeClick(): void {
    this.cue('intake-click', 3, (r) => {
      r.l(mc(0.58, 2650), 1.66, 0, 0.85, 1.6);
      r.l(pc('thin', 0.45), 1.08, 0.005, 0.85, 1.6);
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

  /** Three knocks on the hollow panelled oak office door, from the other side of the room. */
  public playDoorKnock(): void {
    playSecDoorKnock(this);
  }

  public playVisitorSelect(): void {
    this.cue('visitor-select', 3, (r) => {
      r.l(pc('card', 0.72), 1.7, 0, 0.45, 1);
      r.l(cardFlexSpec(), 0.95, 0.004, 0.45, 1, 1.25);
    });
  }

  public playPencil(weight: number, shape: 'tick' | 'circle' = 'tick'): void {
    const n = Math.max(1, Math.min(3, Math.round(weight)));
    this.cue(`pencil-${shape === 'circle' ? 'circle-' : ''}${n}`, 3, (r) => {
      if (shape === 'circle') {
        const dur = n === 1 ? 0.195 : n === 2 ? 0.215 : 0.235;
        const hz = n === 1 ? 2650 : n === 2 ? 2500 : 2380;
        const g = n === 1 ? 0.68 : n === 2 ? 0.5 : 0.54;
        // Warm, desk-coupled oval pen circle looping smoothly around the risk cell
        r.l(
          penStrokeSpec(`circle-${n}`, dur, 'circle', hz),
          g,
          0,
          0.4,
          0.95,
          1,
          undefined,
          undefined,
          ['lowpass', 4300, 3500, 0.72]
        );
        r.l(
          penStrokeSpec(`circle-close-${n}`, 0.092, 'word', hz + 300),
          g * 0.76,
          dur * 0.54,
          0.4,
          0.95,
          1.05
        );
        if (n === 3) {
          r.l(penStrokeSpec('circle-tail', 0.072, 'word', 2750), 0.36, dur * 0.84, 0.4, 0.95, 1.04);
        }
        return;
      }
      // Warm, gritty two-beat desk-coupled pen tick ('kr-KRRK'): downstroke -> pivot -> brisk upstroke
      const dur = n === 1 ? 0.155 : n === 2 ? 0.168 : 0.175;
      const g = n === 1 ? 0.68 : n === 2 ? 0.64 : 0.62;
      r.l(
        penStrokeSpec(`tick-${n}`, dur, 'tick', 2600),
        g,
        0,
        0.4,
        0.95,
        n === 1 ? 1.02 : n === 2 ? 0.97 : 0.94
      );
      if (n >= 2) {
        r.l(penStrokeSpec('tick-dash', 0.068, 'word', 2800), 0.44, dur + 0.014, 0.4, 0.95, 1.04);
      }
      if (n === 3) {
        r.l(penStrokeSpec('tick-dot', 0.052, 'word', 2950), 0.38, dur + 0.09, 0.4, 0.95, 1.06);
      }
    });
  }

  public playNoteTaking(): void {
    this.cue('note-taking', 3, (r) => this.schedulePenStrokes(r, 0, 1.35, 4));
  }

  public setInterviewVoices(enabled: boolean): void {
    this.interviewVoicesEnabled = enabled;
    if (!enabled) this.stopInterviewVoice();
  }

  public stopInterviewVoice(): void {
    const prev = this.activeInterviewVoice;
    this.activeInterviewVoice = null;
    this.interviewVoiceUntil = 0;
    if (prev) prev.fadeOut(prev.ctx.currentTime, 0.028);
  }

  /**
   * Plays a quiet, procedural non-lexical invented-voice murmur for an interviewee.
   * Stops any previous interview voice cleanly so two people never talk over each other.
   */
  public playInterviewVoice(opts: VoiceUtteranceOptions & { gain?: number }): void {
    if (!this.target && (!this.interviewVoicesEnabled || this.voiceVolume <= 0)) return;
    if (!this.target) this.stopInterviewVoice();
    const seed = opts.seed ?? ((Date.now() & 0xffff) ^ (this.voiceSeedSeq++ * 2654435761));
    this.playCue('interview-voice', { tier: 3, space: 'room' }, (r) => {
      if (typeof r.ctx.createBuffer !== 'function' || typeof r.ctx.createBufferSource !== 'function') return;
      const buf = buildVoiceBuffer(r.ctx, { ...opts, seed });
      const src = r.ctx.createBufferSource();
      src.buffer = buf;
      const g = r.voice.track(r.ctx.createGain());
      g.gain.setValueAtTime(opts.gain ?? 0.92, r.now);
      src.connect(g);
      g.connect(r.voice.out);
      const stopAt = r.now + buf.duration + 0.01;
      r.voice.trackSource(src, r.now, stopAt);
      src.start(r.now);
      src.stop(stopAt);
      if (!this.target) {
        this.activeInterviewVoice = r.voice;
        if (typeof performance !== 'undefined') {
          this.interviewVoiceUntil = performance.now() + buf.duration * 1000 + 800;
        }
      }
    });
  }

  /** Brief neutral murmur so the player can judge interview voice level in Settings. */
  public playVoiceCheck(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastVoiceCheckAt < 320) return;
      this.lastVoiceCheckAt = nowMs;
    }
    this.playInterviewVoice({
      profile: deriveVoiceProfile('settings-preview', 'Colleague'),
      style: 'brushed-wood',
      text: 'Just checking the line.',
      seed: 101,
    });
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
        r.l(wc(0.72, 1800), 1.44, 0, 0.4, 1);
        r.l(wb(255, 0.068, 0.68), 1.44, 0, 0.4, 1);
      } else if (section === 'board') {
        r.l(rc(0.72), 1.45, 0, 0.4, 1, 1.08);
        r.l(fb(0.052, 0.65), 1.28, 0, 0.4, 1);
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
      r.landing([0, 0.008], [0.76, 0.72], (at, f, i) => r.l(i === 0 ? pc('card', f) : rc(f), i === 0 ? 1.08 : 0.94, at, 0.45, 1, 0.96));
      r.l(fb(0.046, 0.62), 0.98, 0.002, 0.4, 1);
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
      r.l(pc(sel ? 'sheet' : 'card', sel ? 0.72 : 0.56), sel ? 1.88 : 1.32, 0, 0.45, 1, sel ? 1.08 : 0.86);
      r.l(rc(sel ? 0.58 : 0.48), sel ? 1.56 : 1.1, 0.004, 0.45, 1, sel ? 1.15 : 0.88);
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
      r.l(pc('thin', 0.56), 1.62, 0, 0.45, 1, 0.95);
      r.l(pb('thin', 0.068, 'fast-start', 2400), 1.42, 0.003, 0.45, 1, 1, undefined, undefined, ['bandpass', 2700, 1350, 1.1]);
    });
  }

  public playLogoFoil(): void {
    this.cue('logo-foil', 3, (r) => {
      const cb = r.bus('claim');
      r.l(pc('thin', 0.58), 1.45, 0, 0.45, 1);
      r.l(M.foil.contact({ force: 0.62, freqHz: 5600 }), 1.22, 0.003, 0.4, 1, 1, 0.25, cb);
      r.l(M.foil.body({ baseHz: 3250, decay: 0.34, force: 0.52 }), 0.64, 0.004, 0.35, 1, 1, -0.35, cb);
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
      r.l(wc(0.4, 1750), 1.16, 0, 0.55, 1.1);
      r.l(fc(0.35), 0.9, 0.004, 0.5, 1.1);
    });
  }

  public playSouvenir(sound: SouvenirSound): void {
    this.cue(`souvenir-${sound}`, 3, (r) => {
      if (sound === 'bell') {
        r.l(mc(0.65, 3800), 0.75, 0, 0.3, 0.9);
        r.l(mb(1480, 0.52, 0.55), 0.62, 0, 0.25, 0.9);
      } else if (sound === 'coin') {
        r.landing([0, 0.048], [0.75, 0.52], (at, f, i) => {
          r.l(mc(f, 4800), i === 0 ? 0.92 : 0.6, at, 0.4, 1);
          r.l(mb(2150, 0.24, f), i === 0 ? 0.6 : 0.36, at, 0.35, 1);
        });
      } else if (sound === 'drip') {
        r.l(M.glass.contact({ force: 0.58, freqHz: 2650 }), 1.05, 0, 0.45, 1);
        r.l(M.cork.body({ baseHz: 540, decay: 0.075, force: 0.58 }), 1.2, 0.002, 0.45, 1);
      } else if (sound === 'metal') {
        r.l(mc(0.72, 3250), 1.15, 0, 0.4, 1);
        r.l(mb(840, 0.22, 0.62), 0.92, 0, 0.35, 1);
      } else if (sound === 'soft') {
        r.l(fc(0.62), 1.0, 0, 0.45, 1);
        r.l(fb(0.065, 0.62), 1.0, 0, 0.4, 1);
      } else if (sound === 'spark') {
        r.l(mc(0.85, 5200), 1.35, 0, 0.5, 1.1);
        r.l(pb('thin', 0.072, 'fast-start', 4600, 150), 1.25, 0.003, 0.5, 1.1);
      } else if (sound === 'squeak') {
        r.landing([0, 0.026], [0.68, 0.55], (at, f, i) => {
          r.l(wc(f, 2300), 0.8, at, 0.45, 1);
          r.l(M.cork.body({ baseHz: i === 0 ? 740 : 880, decay: 0.052, force: f }), 0.86, at, 0.45, 1);
        });
      } else if (sound === 'tick') {
        r.l(mc(0.68, 3900), 1.9, 0, 0.45, 1);
        r.l(wc(0.5, 1850), 1.28, 0.01, 0.45, 1);
      } else if (sound === 'whoosh') {
        r.l(pb('thin', 0.145, 'swell', 2150, 110), 1.4, 0, 0.45, 1, 1, undefined, undefined, ['bandpass', 1450, 2950, 0.85]);
      } else {
        r.l(wc(0.72, 1750), 1.15, 0, 0.45, 1);
        r.l(wb(315, 0.075, 0.68), 1.1, 0, 0.4, 1);
      }
    });
  }

  public playKnock(force: number): void {
    const f = Math.max(0.15, Math.min(1, force));
    this.cue('knock', 3, (r) => {
      const lvl = 0.48 + f * 0.96;
      r.l(wc(f, 1450 + f * 950), lvl * 1.15, 0, 0.55, 1.1);
      r.l(wb(280, 0.062, f), lvl * 1.1, 0, 0.5, 1.1);
      if (f > 0.45) r.l(mc(f, 2900), (f - 0.35) * 0.85, 0.001, 0.5, 1.1);
    });
  }

  // --- Tier 4 Whisper ---

  public playHoverPaper(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverAt < 120) return;
      this.lastHoverAt = nowMs;
    }
    this.cue('hover-paper', 4, (r) => r.l(whisperSpec('hover', 0.044, 115, 2300, 1.1), 1.6, 0, 0.9, 1.8));
  }

  public playScribble(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastScribbleAt < 110) return;
      this.lastScribbleAt = nowMs;
    }
    this.cue('scribble', 4, (r) => r.l(whisperSpec('scribble', 0.042, 138, 3250, 1.35), 1.56, 0, 0.95, 1.8));
  }

  public playStripTakeoff(): void {
    this.cue('strip-takeoff', 4, (r) => {
      r.l(whisperSpec('takeoff', 0.046, 105, 2550, 1), 1.38, 0, 0.75, 1.5);
      r.l(pc('thin', 0.35), 1.12, 0, 0.75, 1.5);
    });
  }

  public playIntakeSlideAway(): void {
    this.cue('intake-slide-away', 4, (r) => {
      const p = r.pan(0, 0.45, 0.14, 0);
      r.l(whisperSpec('intake-slide', 0.135, 95, 2050, 0.95), 1.28, 0, 0.85, 1.7, 1, undefined, p);
    });
  }

  // --- New Section Cues (Archive, Desk Objects, Cup, Tea Break, Last Friday, Curio Cabinet, Remediation) ---

  public playSignRattle(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs >= this.lastSignRattleAt && nowMs - this.lastSignRattleAt < 120) return;
      this.lastSignRattleAt = nowMs;
    }
    playSecSignRattle(this);
  }
  public playSignSwingDown(): void {
    playSecSignSwingDown(this);
  }
  public playArchiveKeyTurn(reducedMotion = false): void {
    playSecArchiveKeyTurn(this, reducedMotion);
  }
  public playArchiveDoorOpen(reducedMotion = false): void {
    playSecArchiveDoorOpen(this, reducedMotion);
  }
  public playTinPull(): void {
    playSecTinPull(this);
  }
  public playOutCardDrop(): void {
    playSecOutCardDrop(this);
  }
  public playPenSignature(style: 'short' | 'long' = 'short'): void {
    playSecPenSignature(this, style);
  }
  public playArchiveDive(isOut = false): void {
    playSecArchiveDive(this, isOut);
  }
  public playArchiveArrive(): void {
    playSecArchiveArrive(this);
  }
  public playArchiveStamp(): void {
    playSecArchiveStamp(this);
  }
  public playNoteFlip(): void {
    playSecNoteFlip(this);
  }
  public playDeskObjectPickup(art: DeskObjectArt): void {
    playSecDeskObjectPickup(this, art);
  }
  public playDeskObjectPutDown(art: DeskObjectArt, surface: DeskObjectSurface = 'cloth'): void {
    playSecDeskObjectPutDown(this, art, surface);
  }
  public playGlassEyePlace(placing: boolean): void {
    playSecGlassEyePlace(this, placing);
  }
  public playLampSwitch(on: boolean): void {
    playSecLampSwitch(this, on);
  }
  public playBarometerTick(): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs - this.lastBarometerTickAt < 45) return;
      this.lastBarometerTickAt = nowMs;
    }
    playSecBarometerTick(this);
  }
  public playWaltzStep(stepNumber: number): void {
    playSecWaltzStep(this, stepNumber);
  }
  public playMugLift(): void {
    playSecMugLift(this);
  }
  public playMugSetOnFile(): void {
    playSecMugSetOnFile(this);
  }
  public playMugReturn(): void {
    playSecMugReturn(this);
  }
  public playTeaBreakSip(): void {
    playSecTeaBreakSip(this);
  }
  public playTeaBreakReply(): void {
    playSecTeaBreakReply(this);
  }
  public playBackRoomReply(): void {
    playSecBackRoomReply(this);
  }
  public playFolderHandover(): void {
    playSecFolderHandover(this);
  }
  public playCubbyPlace(): void {
    playSecCubbyPlace(this);
  }
  public playCubbyStir(): void {
    playSecCubbyStir(this);
  }
  public playCubbyTidy(): void {
    playSecCubbyTidy(this);
  }
  public playReviewFiled(): void {
    playSecReviewFiled(this);
  }
  public playOwnStampStrike(): void {
    playSecOwnStampStrike(this);
  }
  public playStampUnwrap(): void {
    playSecStampUnwrap(this);
  }
  public playThickEnvelopeOpen(reducedMotion = false): void {
    playSecThickEnvelopeOpen(this, reducedMotion);
  }
  public playBookOpen(): void {
    playSecBookOpen(this);
  }
  public playBookClose(): void {
    playSecBookClose(this);
  }
  public playBookStrikeThrough(): void {
    playSecBookStrikeThrough(this);
  }
  public playPencilRoll(sharpened = 0): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs >= this.lastPencilRollAt && nowMs - this.lastPencilRollAt < 40) return;
      this.lastPencilRollAt = nowMs;
    }
    playSecPencilRoll(this, sharpened);
  }
  public playPencilLift(sharpened = 0): void {
    playSecPencilLift(this, sharpened);
  }
  public playPencilSettle(sharpened = 0): void {
    playSecPencilSettle(this, sharpened);
  }
  public playHandRiffle(pan = 0): void {
    if (!this.target) {
      const nowMs = performance.now();
      if (nowMs >= this.lastHandRiffleAt && nowMs - this.lastHandRiffleAt < 50) return;
      this.lastHandRiffleAt = nowMs;
    }
    playSecHandRiffle(this, pan);
  }
  public playHandGather(reducedMotion = false): void {
    playSecHandGather(this, reducedMotion);
  }
  public playUnderlineStart(): void {
    playSecUnderlineStart(this);
  }
  public playUnderlineStroke(weight = 2): void {
    playSecUnderlineStroke(this, weight);
  }
  public playEraserRub(): void {
    playSecEraserRub(this);
  }
  public playDrawerAsk(hasMatches: boolean): void {
    playSecDrawerAsk(this, hasMatches);
  }
  public playDrawerTurnOut(): void {
    playSecDrawerTurnOut(this);
  }
}

export const soundEngine = new ProceduralSoundEngine();

// In development, a live update would swap in a new engine that is switched off, so reload instead.
import.meta.hot?.accept(() => window.location.reload());
