import type { Look } from '../types';
import { fadeEnd, filterBiquad, normalizePeak } from './materials';

export type VoiceStyle = 'brushed-wood';
export type VoiceGender = 'male' | 'female' | 'neutral';
export type VoiceAgeBand = 'young' | 'middle' | 'older' | 'elder';
export type VoicePersona =
  | 'authoritative'
  | 'technical'
  | 'earthy'
  | 'expressive'
  | 'quiet'
  | 'neutral';

export interface VoiceIdentityHints {
  role?: string;
  bio?: string;
  organisation?: string;
}

export interface VoiceProfile {
  /** Inferred vocal register used for acoustic tuning and within-case separation. */
  gender: VoiceGender;
  /** Inferred age band (young 20s–30s, middle 40s–50s, older 60s, elder 70s+). */
  ageBand: VoiceAgeBand;
  /** Inferred speaking persona from role, bio, and attire. */
  persona: VoicePersona;
  /** Base pitch register in Hz (male ~84–142 Hz, neutral ~148–174 Hz, female ~184–252 Hz). */
  f0Hz: number;
  /** Cavity / formant scale (<1 deeper/larger male tract, >1 lighter/smaller female tract). */
  tractScale: number;
  /** Breath / air blend (0.06–0.30). */
  breathiness: number;
  /** Organic vocal-fold gravel / jitter & subtle age tremor (0.002–0.025). */
  roughness: number;
  /** Speaking cadence speed multiplier (0.78 elder/measured – 1.22 young/brisk). */
  pace: number;
  /** Intonation step span (0.055 dry/deadpan – 0.165 expressive). */
  contourSpan: number;
  /** Harmonic chest weight / warmth (0.0 light/airy – 1.0 deep/chesty). */
  warmth: number;
  /** Consonant tap crispness (0.55 soft/gentle – 1.25 brisk/crisp). */
  articulation: number;
}

export interface VoiceUtteranceOptions {
  profile: VoiceProfile;
  style?: VoiceStyle;
  /** Visible text used only for fair-play phrasing length & `?` inflection. */
  text?: string;
  /** Override syllable count (otherwise 4–8 short beats from visible text length). */
  syllables?: number;
  /** Deterministic seed for variation. */
  seed?: number;
}

const TWO_PI = Math.PI * 2;

const REGISTER_BOUNDS: Record<VoiceGender, { min: number; max: number }> = {
  male: { min: 84, max: 142 },
  neutral: { min: 148, max: 174 },
  female: { min: 184, max: 252 },
};

const FEMALE_FIRST_NAMES = new Set([
  // Case cast
  'adaeze', 'adelaide', 'anneke', 'araminta', 'bea', 'bernice', 'bettany', 'bettina',
  'blessing', 'bronagh', 'cicely', 'claire', 'clementine', 'constance', 'devika', 'dilys',
  'dorothea', 'dot', 'effie', 'elowen', 'enid', 'euphemia', 'folasade', 'georgina',
  'hannah', 'hedda', 'hilary', 'imogen', 'iolanthe', 'ishbel', 'isla', 'ismay',
  'josie', 'juno', 'kezia', 'lavinia', 'lettice', 'lorna', 'marigold', 'marsali',
  'maureen', 'milena', 'morag', 'nadia', 'nerys', 'ngozi', 'nkechi', 'noreen',
  'osla', 'peggy', 'perpetua', 'philippa', 'philomena', 'pru', 'rosalia', 'saffron',
  'samira', 'saoirse', 'senga', 'shabnam', 'shanthi', 'sunniva', 'tamar', 'tamsin',
  'tansy', 'temperance', 'verity', 'wilma', 'winifred', 'winnie', 'yusra',
  // Common names for custom/future cases
  'alice', 'amelia', 'anna', 'anne', 'beatrice', 'catherine', 'charlotte', 'chloe',
  'clara', 'diana', 'eleanor', 'elena', 'elizabeth', 'emily', 'emma', 'eva',
  'fiona', 'florence', 'grace', 'harriet', 'helen', 'isabel', 'jane', 'jennifer',
  'jessica', 'julia', 'kate', 'katherine', 'laura', 'lily', 'louise', 'lucy',
  'margaret', 'maria', 'martha', 'mary', 'maya', 'megan', 'molly', 'naomi',
  'natalie', 'nicola', 'nina', 'olivia', 'patricia', 'paula', 'priya', 'rachel',
  'rebecca', 'rose', 'ruth', 'sarah', 'sophia', 'sophie', 'susan', 'victoria', 'zoe',
]);

const MALE_FIRST_NAMES = new Set([
  // Case cast
  'alistair', 'ambrose', 'ansel', 'auberon', 'barnaby', 'bharat', 'brynley', 'callum',
  'casimir', 'clem', 'clement', 'cormac', 'crispin', 'cuthbert', 'denzil', 'digby',
  'dod', 'dunstan', 'edgar', 'emeka', 'enoch', 'fabian', 'femi', 'fenwick',
  'fergus', 'fingal', 'gareth', 'gethin', 'gwilym', 'henrik', 'hesketh', 'idris',
  'ikenna', 'ivo', 'jasper', 'jem', 'jolyon', 'joss', 'jude', 'kevin',
  'kwame', 'leopold', 'lionel', 'lorcan', 'lucian', 'lysander', 'malcolm', 'murdo',
  'nikhil', 'norris', 'perry', 'piotr', 'radek', 'rohan', 'rupert', 'tobiah',
  'tolly', 'tomas', 'tomás', 'torquil', 'tunde', 'walter', 'wilf', 'wynford', 'zbigniew',
  // Common names for custom/future cases
  'adam', 'alan', 'albert', 'alexander', 'andrew', 'anthony', 'arthur', 'benjamin',
  'bernard', 'brian', 'charles', 'christopher', 'colin', 'daniel', 'david', 'derek',
  'edward', 'elliot', 'eric', 'francis', 'frederick', 'george', 'graham', 'gregory',
  'harold', 'harry', 'henry', 'hugh', 'ian', 'jack', 'jacob', 'james', 'john',
  'jonathan', 'joseph', 'julian', 'keith', 'kenneth', 'laurence', 'liam', 'luke',
  'marcus', 'mark', 'martin', 'matthew', 'michael', 'nathan', 'neil', 'nicholas',
  'nigel', 'oliver', 'oscar', 'owen', 'patrick', 'paul', 'peter', 'philip',
  'ralph', 'raymond', 'richard', 'robert', 'roger', 'samuel', 'sebastian', 'simon',
  'stephen', 'stuart', 'thomas', 'timothy', 'tobias', 'victor', 'vincent', 'william',
]);

const TENS_WORDS: Record<string, number> = {
  nineteen: 19,
  eighteen: 18,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
};

const ONES_WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function hashStr(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function extractFirstName(name: string): string {
  const cleaned = name.trim().replace(/^(Dr\.?|Miss|Mrs\.?|Ms\.?|Mr\.?)\s+/i, '');
  return (cleaned.split(/[\s,]+/)[0] ?? '').toLowerCase();
}

function inferGender(name: string, look?: Look, hints?: VoiceIdentityHints): VoiceGender {
  // 1. Definitive visual / explicit speaker cues
  if (look?.beard) return 'male';
  const role = hints?.role ?? '';
  const bio = hints?.bio ?? '';
  if (/\bread aloud by Mr\.?\b/i.test(role) || /^Mr\.?\s/i.test(name.trim())) return 'male';
  if (/^(Miss|Mrs\.?|Ms\.?)\s/i.test(name.trim())) return 'female';

  // 2. First-name register lookup (handles curls/crop/afro women and waves/fringe men accurately)
  const first = extractFirstName(name);
  if (FEMALE_FIRST_NAMES.has(first)) return 'female';
  if (MALE_FIRST_NAMES.has(first)) return 'male';

  // 3. Unambiguous role/bio gender markers
  if (/\b(widower|signalman|warehouseman|weighman)\b/i.test(`${role} ${bio}`)) return 'male';
  if (/\b(himself|his own)\b/i.test(bio) && !/\b(herself|she)\b/i.test(bio)) return 'male';
  if (/\b(herself|her own)\b/i.test(bio) && !/\b(himself|he)\b/i.test(bio)) return 'female';

  // 4. Visual cues fallback for custom/unknown names
  const femExtra =
    look?.extra === 'earrings' ||
    look?.extra === 'pearls' ||
    look?.extra === 'flower' ||
    look?.extra === 'pendant';
  if (femExtra) return 'female';

  const femHair =
    look?.hair === 'bob' ||
    look?.hair === 'bun' ||
    look?.hair === 'long' ||
    look?.hair === 'plait' ||
    look?.hair === 'waves';
  if (femHair) return 'female';

  const mascHair =
    look?.hair === 'bald' ||
    look?.hair === 'crop' ||
    look?.hair === 'short' ||
    look?.hair === 'side';
  if (mascHair) return 'male';

  return 'neutral';
}

function parseExplicitAgeYears(bio?: string): number | null {
  if (!bio) return null;
  const trimmed = bio.trim();
  const wordMatch = trimmed.match(
    /^(nineteen|eighteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[-\s](one|two|three|four|five|six|seven|eight|nine))?(?=[.,;\s]|$)(?!\s+years?\b)/i
  );
  if (wordMatch) {
    const tens = TENS_WORDS[wordMatch[1].toLowerCase()] ?? 0;
    const ones = wordMatch[2] ? (ONES_WORDS[wordMatch[2].toLowerCase()] ?? 0) : 0;
    const total = tens + ones;
    if (total >= 18 && total <= 99) return total;
  }
  const numMatch = trimmed.match(/^(?:age\s+)?(\d{2})(?=[.,;\s]|$)(?!\s+years?\b)/i);
  if (numMatch) {
    const n = Number(numMatch[1]);
    if (n >= 18 && n <= 99) return n;
  }
  return null;
}

function inferAgeBand(look?: Look, hints?: VoiceIdentityHints): VoiceAgeBand {
  const role = hints?.role ?? '';
  const bio = hints?.bio ?? '';
  const text = `${role} ${bio}`;

  // 1. Explicit age in bio (e.g. "Seventy-one.", "Twenty-seven.", "Eighty-four.")
  const years = parseExplicitAgeYears(bio);
  if (years !== null) {
    if (years >= 70) return 'elder';
    if (years >= 55) return 'older';
    if (years >= 35) return 'middle';
    return 'young';
  }

  // 2. Explicit life-stage or long-tenure cues in role/bio
  if (/\b(apprentice|junior|graduate|intern)\b/i.test(text)) return 'young';
  if (/\b(retired|widower|widow)\b/i.test(text) || /\b(thirty|forty)[-\s\w]*years\b/i.test(text)) {
    return look?.tone === 'white' ? 'elder' : 'older';
  }
  const tenureMatch = bio.match(/\bfor\s+(\d{2})\s+years\b/i);
  if (tenureMatch && Number(tenureMatch[1]) >= 18) {
    return look?.tone === 'white' ? 'elder' : 'older';
  }
  if (/\bsince\s+(19[789]\d)\b/i.test(bio)) return 'older';

  // 3. Visual portrait cues
  if (look?.lines && look?.tone === 'white') return 'elder';
  if (look?.lines && (look?.tone === 'grey' || look?.hair === 'bald')) return 'older';
  if (look?.lines) return 'older';
  if (look?.tone === 'white') return 'older';
  if (look?.tone === 'grey') return 'middle';
  if (look?.specs === 'half') return 'older';

  // 4. Role seniority fallback when no age or ageing lines are present
  if (/\b(director|vp|chief|head of|principal|counsel|secretary|owner|judge|master|editor)\b/i.test(role)) {
    return 'middle';
  }
  if (/\b(assistant|analyst|technician|support|help desk|teller|engineer|programmer)\b/i.test(role)) {
    return 'young';
  }

  return 'middle';
}

function inferPersona(look?: Look, hints?: VoiceIdentityHints): VoicePersona {
  const role = hints?.role ?? '';
  const bio = hints?.bio ?? '';
  const text = `${role} ${bio}`;

  if (
    /\b(captain|grey lady|host|delight|letter writer|creative director|performer|passenger|warm|buoyant|finishes other people)\b/i.test(
      text
    )
  ) {
    return 'expressive';
  }
  if (
    /\b(engineer|programmer|architect|sre|data|analyst|technician|support|help desk|operator|systems keeper|methodical|short sentences|brisk)\b/i.test(
      text
    )
  ) {
    return 'technical';
  }
  if (
    /\b(director|vp|chief|owner|founder|judge|counsel|secretary|master|registrar|head of|formal|articulate|smooth|magistrates)\b/i.test(
      text
    )
  ) {
    return 'authoritative';
  }
  if (
    /\b(grower|porter|steward|guard|warden|keeper|cleaner|printer|cooper|fitter|jointer|farmer|crew|chef|cook|signalman|warehouseman|weighman|convoyer|clock-setter|blunt)\b/i.test(
      text
    ) ||
    look?.top === 'overalls' ||
    look?.top === 'apron' ||
    look?.top === 'hivis'
  ) {
    return 'earthy';
  }
  if (
    /\b(conservator|etymologist|volunteer|clerk|proofreader|night desk|quiet|calm|badger)\b/i.test(text) ||
    look?.top === 'cardigan'
  ) {
    return 'quiet';
  }
  if (look?.top === 'suit' || look?.top === 'blazer') return 'authoritative';
  return 'neutral';
}

/**
 * Derive a distinct, gender-, age-, and persona-tuned dry voice profile deterministically
 * from visible identity (`id`, `name`, `look`, and optional `role`/`bio`).
 * Never inspects anything hidden or case-secret.
 */
export function deriveVoiceProfile(
  id: string,
  name: string,
  look?: Look,
  hints?: VoiceIdentityHints
): VoiceProfile {
  const rng = mulberry32(hashStr(`${id}|${name}`) ^ 0x51a7c3d9);
  const u = () => rng();

  const gender = inferGender(name, look, hints);
  const ageBand = inferAgeBand(look, hints);
  const persona = inferPersona(look, hints);
  const bounds = REGISTER_BOUNDS[gender];

  // 1. Base F0 by gender + age band (clearly separated male vs female registers)
  let f0Min: number;
  let f0Max: number;
  if (gender === 'male') {
    if (ageBand === 'elder') {
      f0Min = 84;
      f0Max = 112;
    } else if (ageBand === 'older') {
      f0Min = 88;
      f0Max = 120;
    } else if (ageBand === 'young') {
      f0Min = 104;
      f0Max = 138;
    } else {
      f0Min = 94;
      f0Max = 130;
    }
    if (look?.beard === 'full') {
      f0Min = Math.max(bounds.min, f0Min - 4);
      f0Max -= 6;
    }
  } else if (gender === 'female') {
    if (ageBand === 'elder') {
      f0Min = 184;
      f0Max = 212;
    } else if (ageBand === 'older') {
      f0Min = 190;
      f0Max = 222;
    } else if (ageBand === 'young') {
      f0Min = 212;
      f0Max = 250;
    } else {
      f0Min = 198;
      f0Max = 236;
    }
  } else {
    if (ageBand === 'elder' || ageBand === 'older') {
      f0Min = 148;
      f0Max = 164;
    } else {
      f0Min = 154;
      f0Max = 174;
    }
  }

  let f0Hz = f0Min + u() * (f0Max - f0Min);
  if (persona === 'earthy') f0Hz -= gender === 'female' ? 4 : 3;
  if (persona === 'authoritative' && gender === 'male') f0Hz -= 3;
  f0Hz = clamp(f0Hz, bounds.min, bounds.max);

  // 2. Vocal tract length / formant scaling (major perceptual cue for gender & build)
  let tractScale: number;
  if (gender === 'male') {
    const rel = (f0Hz - bounds.min) / (bounds.max - bounds.min);
    tractScale = 0.81 + rel * 0.13 + (u() - 0.5) * 0.05;
  } else if (gender === 'female') {
    const rel = (f0Hz - bounds.min) / (bounds.max - bounds.min);
    tractScale = 1.13 + rel * 0.15 + (u() - 0.5) * 0.05;
  } else {
    const rel = (f0Hz - bounds.min) / (bounds.max - bounds.min);
    tractScale = 0.98 + rel * 0.1 + (u() - 0.5) * 0.04;
  }
  if (look?.face === 'square') tractScale -= 0.028;
  if (look?.face === 'long') tractScale += 0.022;
  if (ageBand === 'elder') tractScale -= 0.015;
  if (ageBand === 'young') tractScale += 0.015;
  tractScale =
    gender === 'male'
      ? clamp(tractScale, 0.78, 0.97)
      : gender === 'female'
        ? clamp(tractScale, 1.11, 1.32)
        : clamp(tractScale, 0.95, 1.11);

  // 3. Age-driven breathiness, roughness (vocal-fold gravel & tremor), pace, and articulation
  const ageBreath =
    ageBand === 'elder' ? 0.19 : ageBand === 'older' ? 0.14 : ageBand === 'middle' ? 0.1 : 0.07;
  const ageRough =
    ageBand === 'elder' ? 0.018 : ageBand === 'older' ? 0.012 : ageBand === 'middle' ? 0.006 : 0.0025;
  const agePace =
    ageBand === 'elder' ? 0.82 : ageBand === 'older' ? 0.9 : ageBand === 'middle' ? 1.0 : 1.1;
  const ageArtic =
    ageBand === 'elder' ? 0.72 : ageBand === 'older' ? 0.86 : ageBand === 'middle' ? 1.0 : 1.12;

  let breathiness = ageBreath + u() * 0.065 + (gender === 'female' ? 0.02 : 0);
  let roughness = ageRough + u() * 0.0045 + (gender === 'male' && ageBand !== 'young' ? 0.002 : 0);
  let pace = agePace + (u() - 0.5) * 0.11;
  let contourSpan = (gender === 'female' ? 0.088 : 0.072) + u() * 0.045;
  let warmth =
    (gender === 'male' ? 0.74 : gender === 'female' ? 0.26 : 0.5) +
    (ageBand === 'elder' ? 0.08 : ageBand === 'older' ? 0.04 : ageBand === 'young' ? -0.05 : 0) +
    (u() - 0.5) * 0.12;
  let articulation = ageArtic + (u() - 0.5) * 0.14;

  // 4. Persona modifiers ("who they are")
  switch (persona) {
    case 'authoritative':
      pace *= 0.94;
      warmth += 0.08;
      contourSpan += 0.012;
      articulation *= 1.04;
      break;
    case 'technical':
      pace *= 1.08;
      contourSpan *= 0.82;
      breathiness *= 0.84;
      articulation *= 1.12;
      break;
    case 'earthy':
      roughness += 0.003;
      warmth += 0.08;
      pace *= 0.97;
      articulation *= 0.96;
      break;
    case 'expressive':
      contourSpan *= 1.28;
      pace *= 1.03;
      articulation *= 1.05;
      break;
    case 'quiet':
      breathiness += 0.045;
      pace *= 0.94;
      contourSpan *= 0.88;
      articulation *= 0.78;
      break;
    case 'neutral':
      break;
  }

  return {
    gender,
    ageBand,
    persona,
    f0Hz: Math.round(f0Hz * 10) / 10,
    tractScale: Math.round(tractScale * 1000) / 1000,
    breathiness: Math.round(clamp(breathiness, 0.06, 0.3) * 1000) / 1000,
    roughness: Math.round(clamp(roughness, 0.002, 0.026) * 10000) / 10000,
    pace: Math.round(clamp(pace, 0.76, 1.24) * 1000) / 1000,
    contourSpan: Math.round(clamp(contourSpan, 0.055, 0.165) * 1000) / 1000,
    warmth: Math.round(clamp(warmth, 0.08, 0.96) * 1000) / 1000,
    articulation: Math.round(clamp(articulation, 0.55, 1.28) * 1000) / 1000,
  };
}

/**
 * Derive voices for every interviewee in a case, separating speakers within their own
 * gender register so castmates never sound like twins and a male speaker is never pushed
 * into female pitch space (or vice versa). Deterministic and spoiler-free.
 */
export function deriveCaseVoiceProfiles(
  people: ReadonlyArray<{
    id: string;
    name: string;
    look?: Look;
    role?: string;
    bio?: string;
    organisation?: string;
  }>
): Map<string, VoiceProfile> {
  const entries = people.map((p) => ({
    id: p.id,
    profile: deriveVoiceProfile(p.id, p.name, p.look, {
      role: p.role,
      bio: p.bio,
      organisation: p.organisation,
    }),
  }));

  for (const gender of ['male', 'neutral', 'female'] as const) {
    const group = entries
      .filter((e) => e.profile.gender === gender)
      .sort((a, b) => a.profile.f0Hz - b.profile.f0Hz);
    if (group.length < 2) continue;

    const { min, max } = REGISTER_BOUNDS[gender];
    const span = max - min;
    const minGap = Math.min(18, span / (group.length - 1));
    const tractBounds =
      gender === 'male' ? [0.78, 0.97] : gender === 'female' ? [1.11, 1.32] : [0.95, 1.11];

    // Forward pass: push overlapping pitches apart within register ceiling
    for (let i = 1; i < group.length; i++) {
      const prev = group[i - 1].profile;
      const cur = group[i].profile;
      if (cur.f0Hz - prev.f0Hz < minGap) {
        const nextF0 = Math.min(max, prev.f0Hz + minGap);
        const delta = nextF0 - cur.f0Hz;
        cur.f0Hz = Math.round(nextF0 * 10) / 10;
        cur.tractScale =
          Math.round(clamp(cur.tractScale + delta * 0.0014, tractBounds[0], tractBounds[1]) * 1000) / 1000;
        cur.pace = Math.round(clamp(cur.pace + (i % 2 === 0 ? 0.045 : -0.045), 0.76, 1.24) * 1000) / 1000;
      }
    }

    // Backward pass: if top speakers bunched at the ceiling, pull earlier speakers gently down
    for (let i = group.length - 2; i >= 0; i--) {
      const cur = group[i].profile;
      const next = group[i + 1].profile;
      if (next.f0Hz - cur.f0Hz < minGap) {
        const prevF0 = Math.max(min, next.f0Hz - minGap);
        const delta = prevF0 - cur.f0Hz;
        cur.f0Hz = Math.round(prevF0 * 10) / 10;
        cur.tractScale =
          Math.round(clamp(cur.tractScale + delta * 0.0014, tractBounds[0], tractBounds[1]) * 1000) / 1000;
      }
    }
  }

  return new Map(entries.map((e) => [e.id, e.profile]));
}

interface BeatPlan {
  startS: number;
  durS: number;
  pitchRel: number;
  color: number;
  stress: number;
  hasClick: boolean;
}

// Brushed Paper & Wood: dry, understated tonal core + paper/air brush on each syllable,
// now acoustically shaped by gender register, vocal-tract formants (F1/F2/F3), age texture, and persona.
const SPEC = {
  beatMs: 62,
  gapMs: 38,
  pauseMs: 64,
  f0DecayFrac: 0.46,
  f0Drop: 0.965,
  f1Base: 325,
  f1Span: 225,
  f1Amp: 0.24,
  f1DecayFrac: 0.36,
  f2Base: 990,
  f2Span: 470,
  f2Amp: 0.125,
  f2DecayS: 0.017,
  f3Base: 2240,
  f3Span: 310,
  f3DecayS: 0.011,
  tapMs: 14,
  tapTauS: 0.0042,
  tapHz: 1180,
  tapQ: 1.35,
  tapAmp: 0.145,
  brushAmp: 0.21,
  targetRms: 0.18,
} as const;

function buildBeatPlan(opts: VoiceUtteranceOptions, rng: () => number): {
  beats: BeatPlan[];
  totalS: number;
} {
  const text = (opts.text ?? '').trim();
  const isQuestion = text.endsWith('?');
  const words = text ? text.split(/\s+/).length : 10;
  const count =
    opts.syllables ?? Math.max(4, Math.min(8, Math.round(4 + Math.min(words, 20) / 5.5 + (rng() - 0.5) * 0.8)));

  const prof = opts.profile;
  const pace = prof.pace;
  const span = prof.contourSpan;
  const isOlder = prof.ageBand === 'older' || prof.ageBand === 'elder';
  const pauseChance = isOlder ? 0.78 : 0.62;
  const pauseAfter = count >= 5 && rng() < pauseChance ? Math.floor(count / 2) - 1 : -1;
  const clickChance = clamp(0.55 + prof.articulation * 0.22, 0.5, 0.9);

  const beats: BeatPlan[] = [];
  let cursor = 0.008;
  let prevColor = 0.5;

  for (let i = 0; i < count; i++) {
    const isFirst = i === 0;
    const isLast = i === count - 1;
    const isAccent = i === 1 || (count >= 6 && i === count - 2);

    const durS = ((SPEC.beatMs * (isAccent ? 1.18 : isLast ? 1.14 : 0.85 + rng() * 0.28)) / 1000) / pace;
    const pos = count > 1 ? i / (count - 1) : 0;

    let pitchRel = 1 + span * (0.42 - 0.86 * pos) + (rng() - 0.5) * 0.032;
    if (isAccent) pitchRel += span * 0.28;
    if (isLast && isQuestion) pitchRel += span * 1.05;
    else if (isLast) pitchRel -= span * 0.28;

    let color = rng();
    if (Math.abs(color - prevColor) < 0.18) color = (color + 0.42) % 1;
    prevColor = color;

    beats.push({
      startS: cursor,
      durS,
      pitchRel,
      color,
      stress: isAccent ? 1.14 : isFirst ? 1.0 : isLast ? 0.86 : 0.78 + rng() * 0.2,
      hasClick: i === 0 || rng() < clickChance,
    });

    const gapScale = isOlder ? 1.08 : 0.98;
    cursor += durS + ((SPEC.gapMs * gapScale * (0.75 + rng() * 0.5)) / 1000) / pace;
    if (i === pauseAfter) {
      const pauseScale = prof.ageBand === 'elder' ? 1.25 : 1.0;
      cursor += ((SPEC.pauseMs * pauseScale * (0.8 + rng() * 0.4)) / 1000) / pace;
    }
  }

  return { beats, totalS: cursor + 0.045 };
}

function addDampedTone(
  out: Float32Array,
  sr: number,
  startIdx: number,
  len: number,
  freqHz: number,
  endFreqHz: number,
  amp: number,
  attS: number,
  decS: number,
  harm2 = 0,
  harm3 = 0,
  roughness = 0,
  rng?: () => number
): void {
  const attN = Math.max(1, Math.round(attS * sr));
  const tau = Math.max(0.004, decS);
  // Subtle organic jitter/shimmer + gentle 5.2 Hz vocal tremor when roughness is elevated (older/elder)
  const hasTexture = roughness > 0.003 && rng !== undefined;
  const tremorDepth = roughness > 0.011 ? (roughness - 0.011) * 1.6 : 0;
  const tremorHz = 5.2;
  const tremorPhase = rng ? rng() * TWO_PI : 0;
  let jitter = 0;
  let shimmer = 0;
  const aSmooth = 1 - Math.exp((-TWO_PI * 42) / sr);

  let ph = 0;
  for (let i = 0; i < len && startIdx + i < out.length; i++) {
    const t = i / sr;
    let f = freqHz + (endFreqHz - freqHz) * Math.min(1, t / Math.max(0.01, len / sr));
    let ampMod = 1;
    if (hasTexture) {
      jitter += aSmooth * ((rng!() * 2 - 1) - jitter);
      shimmer += aSmooth * ((rng!() * 2 - 1) - shimmer);
      const tremor = tremorDepth > 0 ? Math.sin(TWO_PI * tremorHz * t + tremorPhase) * tremorDepth : 0;
      f *= 1 + jitter * roughness * 2.2 + tremor;
      ampMod = 1 + shimmer * roughness * 4.5 + tremor * 1.4;
    }
    ph += (TWO_PI * f) / sr;
    const env = (i < attN ? i / attN : 1) * Math.exp(-t / tau);
    const wave =
      Math.sin(ph) +
      (harm2 ? harm2 * Math.sin(2 * ph + 0.4) : 0) +
      (harm3 ? harm3 * Math.sin(3 * ph + 0.9) : 0);
    out[startIdx + i] += wave * amp * ampMod * env;
  }
}

/**
 * Synthesize a short, dry, brushed-paper-and-wood syllabic phrase into a mono Float32Array.
 */
export function synthesizeVoicePhrase(sr: number, opts: VoiceUtteranceOptions): Float32Array {
  const rng = mulberry32((opts.seed ?? 1337) ^ hashStr(opts.style ?? 'brushed-wood'));
  const prof = opts.profile;
  const { beats, totalS } = buildBeatPlan(opts, rng);
  const len = Math.max(128, Math.round(totalS * sr));
  const out = new Float32Array(len);

  const isMale = prof.gender === 'male';
  const isFemale = prof.gender === 'female';
  const isElder = prof.ageBand === 'elder';

  // Glottal harmonic balance: male voices carry fuller 2nd/3rd chest harmonics;
  // female voices have a cleaner, lighter fundamental with clearer upper formants.
  const harm2 = 0.08 + prof.warmth * 0.2;
  const harm3 = 0.01 + prof.warmth * 0.085;
  const f0Amp = isMale ? 0.62 : isFemale ? 0.5 : 0.56;
  const f1Amp = SPEC.f1Amp * (isFemale ? 1.08 : 0.98);
  const f2Amp = SPEC.f2Amp * (isFemale ? 1.32 : isMale ? 0.85 : 1.05);
  const f3Amp = isFemale ? 0.058 : isMale ? 0.022 : 0.036;
  const attScale = isElder ? 1.45 : prof.ageBand === 'older' ? 1.18 : 0.95;

  for (const b of beats) {
    const startIdx = Math.floor(b.startS * sr);
    const bLen = Math.max(16, Math.round(b.durS * sr));
    const f0 = prof.f0Hz * b.pitchRel;
    const scale = prof.tractScale;

    // 1. Fundamental + glottal harmonics (with age/earthy vocal-fold texture)
    addDampedTone(
      out,
      sr,
      startIdx,
      bLen,
      f0 * 1.028,
      f0 * SPEC.f0Drop,
      f0Amp * b.stress,
      0.0035 * attScale,
      b.durS * SPEC.f0DecayFrac,
      harm2,
      harm3,
      prof.roughness,
      rng
    );

    // 2. First vowel formant (F1 — openness / body)
    const f1 = (SPEC.f1Base + b.color * SPEC.f1Span) * scale;
    addDampedTone(
      out,
      sr,
      startIdx,
      bLen,
      f1,
      f1 * 0.96,
      f1Amp * b.stress,
      0.0025 * attScale,
      b.durS * SPEC.f1DecayFrac,
      0,
      0,
      prof.roughness * 0.6,
      rng
    );

    // 3. Second vowel formant (F2 — primary gender/tract clarity)
    const f2 = (SPEC.f2Base + (1 - b.color) * SPEC.f2Span) * scale;
    addDampedTone(
      out,
      sr,
      startIdx,
      Math.min(bLen, Math.round(SPEC.f2DecayS * 2.5 * sr)),
      f2,
      f2 * 0.94,
      f2Amp * b.stress,
      0.0018 * attScale,
      SPEC.f2DecayS
    );

    // 4. Third formant (F3 — subtle upper-cavity timbre, key to natural female/young brightness)
    const f3 = (SPEC.f3Base + b.color * SPEC.f3Span) * scale;
    if (f3 < sr * 0.42) {
      addDampedTone(
        out,
        sr,
        startIdx,
        Math.min(bLen, Math.round(SPEC.f3DecayS * 2.4 * sr)),
        f3,
        f3 * 0.95,
        f3Amp * b.stress,
        0.0015 * attScale,
        SPEC.f3DecayS
      );
    }

    // 5. Dry consonant tap (scaled by articulation & vocal tract)
    if (b.hasClick) {
      const tapLen = Math.min(bLen, Math.round((SPEC.tapMs / 1000) * sr));
      const tap = new Float32Array(tapLen);
      for (let i = 0; i < tapLen; i++) tap[i] = (rng() * 2 - 1) * Math.exp(-(i / sr) / SPEC.tapTauS);
      filterBiquad(tap, sr, 'bandpass', (SPEC.tapHz + b.color * 540) * scale, SPEC.tapQ);
      const tapGain = SPEC.tapAmp * prof.articulation * b.stress;
      for (let i = 0; i < tapLen && startIdx + i < len; i++) out[startIdx + i] += tap[i] * tapGain;
    }

    // 6. Dry paper/air breath brush (sits higher and lighter for female/young, warmer for male/elder)
    const brLen = Math.min(bLen, Math.round(b.durS * (isElder ? 0.82 : 0.72) * sr));
    const br = new Float32Array(brLen);
    const attN = Math.max(1, Math.round(0.006 * attScale * sr));
    for (let i = 0; i < brLen; i++) {
      const env = (i < attN ? i / attN : 1) * Math.exp(-(i / sr) / (b.durS * 0.36));
      br[i] = (rng() * 2 - 1) * env;
    }
    const brFreq = (isFemale ? 1050 : isMale ? 720 : 880) + b.color * 680;
    filterBiquad(br, sr, 'bandpass', brFreq * scale, 1.45);
    const brGain = SPEC.brushAmp * (0.68 + prof.breathiness * 1.55) * b.stress;
    for (let i = 0; i < brLen && startIdx + i < len; i++) out[startIdx + i] += br[i] * brGain;
  }

  // Register- & age-tuned spectral window:
  // Male keeps deep chest floor (68 Hz) & warm wooden top (~2050 Hz);
  // Female clears chest mud (145 Hz) & opens upper-mid formant clarity (~3150 Hz).
  const hpHz = isMale ? 68 : isFemale ? 145 : 105;
  const ageLpOffset = isElder ? -260 : prof.ageBand === 'older' ? -130 : prof.ageBand === 'young' ? 160 : 0;
  const lpHz = clamp((isMale ? 2050 : isFemale ? 3150 : 2550) + ageLpOffset, 1650, 3500);

  filterBiquad(out, sr, 'highpass', hpHz, Math.SQRT1_2);
  filterBiquad(out, sr, 'lowpass', lpHz, 0.72);

  const fadeInN = Math.min(len >> 2, Math.round(0.006 * sr));
  for (let i = 0; i < fadeInN; i++) out[i] *= i / fadeInN;
  fadeEnd(out, sr, 26);

  let sq = 0;
  for (let i = 0; i < len; i++) sq += out[i] * out[i];
  const rms = Math.sqrt(sq / len);
  if (rms > 1e-6) {
    const g = SPEC.targetRms / rms;
    for (let i = 0; i < len; i++) out[i] *= g;
  }
  let peak = 0;
  for (let i = 0; i < len; i++) {
    const a = Math.abs(out[i]);
    if (a > peak) peak = a;
  }
  if (peak > 0.85) normalizePeak(out, 0.85);

  return out;
}

/** Create a Web Audio AudioBuffer from a synthesized voice phrase. */
export function buildVoiceBuffer(ctx: BaseAudioContext, opts: VoiceUtteranceOptions): AudioBuffer {
  const samples = synthesizeVoicePhrase(ctx.sampleRate, opts);
  const buf = ctx.createBuffer(1, samples.length, ctx.sampleRate);
  buf.getChannelData(0).set(samples);
  return buf;
}
