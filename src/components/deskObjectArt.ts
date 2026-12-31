/** The drawings of the things on the desk, as SVG text. Each keeps the marks of the person who owned it. */
import { LENT_AT } from '../engine/deskObject';

const FEET = 3.28084;

const DEFS = `<defs>
<radialGradient id="do-shell" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="#ece6d6"/><stop offset="1" stop-color="#a9a18d"/></radialGradient>
<linearGradient id="do-wood" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#b98146"/><stop offset=".5" stop-color="#98622f"/><stop offset="1" stop-color="#6d4219"/></linearGradient>
<linearGradient id="do-brass" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fbeab0"/><stop offset=".35" stop-color="#cda24a"/><stop offset=".7" stop-color="#8f6420"/><stop offset="1" stop-color="#d9b764"/></linearGradient>
<radialGradient id="do-dark" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="#3a3f52"/><stop offset=".4" stop-color="#12141f"/><stop offset="1" stop-color="#05060b"/></radialGradient>
<radialGradient id="do-silver" cx=".36" cy=".3" r=".9"><stop offset="0" stop-color="#fbfaf4"/><stop offset=".7" stop-color="#ddd8c8"/><stop offset="1" stop-color="#aaa28c"/></radialGradient>
<linearGradient id="do-marmalade" x1="0" x2="1"><stop offset="0" stop-color="#8f3d06"/><stop offset=".22" stop-color="#e98a16"/><stop offset=".55" stop-color="#d06f0b"/><stop offset="1" stop-color="#6e2b04"/></linearGradient>
<filter id="do-grain"><feTurbulence type="fractalNoise" baseFrequency=".012 .22" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .18 0 0 0 0 .08 0 0 0 0 .02 0 0 0 1.5 -.62"/><feComposite in2="SourceGraphic" operator="in"/></filter>
</defs>`;

const svg = (viewBox: string, art: string) =>
  `<svg viewBox="${viewBox}" aria-hidden="true">${DEFS}${art}</svg>`;

// ---------- The box ----------

const NOTE = (x: number, y: number, turn: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M0 0h78l-1 50-6 5L1 54z" fill="#e8d67d"/><path d="M71 55l0-6 6 1z" fill="#b9a650"/><g font-family="Courier Prime,monospace" fill="#2b2f55"><text x="9" y="22" font-size="11.5" font-weight="700">PUT AWAY.</text><text x="9" y="40" font-size="12">T. S.</text></g></g>`;

// The last screw is a cross-head, because one of the four got lost.
const BOX = `<rect x="8" y="8" width="404" height="300" rx="7" fill="url(#do-wood)"/><rect x="8" y="8" width="404" height="300" rx="7" filter="url(#do-grain)" opacity=".75"/>
<path d="M8 15q0-7 7-7h390q7 0 7 7" stroke="#e2b57a" stroke-width="2" fill="none"/>
<path d="M30 8v14M52 8v14M368 8v14M390 8v14M30 308v-14M52 308v-14M368 308v-14M390 308v-14" stroke="#4d2c0e" stroke-width="1.6"/>
<g fill="url(#do-brass)" stroke="#5a3d0e" stroke-width=".8"><circle cx="26" cy="36" r="6"/><circle cx="394" cy="36" r="6"/><circle cx="26" cy="284" r="6"/></g><path d="M22 34l8 4M391 32l6 8M22 288l8-8" stroke="#5a3d0e" stroke-width="1.6"/>
<circle cx="394" cy="284" r="6" fill="#8d939b" stroke="#444"/><path d="M394 279v10M389 284h10" stroke="#3a3f46" stroke-width="1.6"/>
<circle cx="210" cy="152" r="121" fill="url(#do-brass)" stroke="#5a3d0e"/><circle cx="210" cy="152" r="106" fill="#2b1a08"/><circle cx="210" cy="152" r="102" fill="url(#do-dark)"/>
<g transform="translate(38 262)" font-family="Newsreader,serif" font-size="17" fill="#3b2008"><text font-weight="600">J. Gimlett</text><path d="M0 6q36 5 76-2" stroke="#3b2008" fill="none"/></g>`;

const BOX_ON_DESK = svg(
  '0 0 420 330',
  `${BOX}<path d="M142 104q26-36 66-38" stroke="#aeb7d6" stroke-width="7" stroke-linecap="round" fill="none" opacity=".35"/>
<path d="M352 4q9 6 8 24v262q0 16-8 22" stroke="#d9467c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M349 8q8 6 7 22v258" stroke="#ff9dc0" stroke-width="2" fill="none"/><circle cx="359" cy="150" r="9" fill="#ffe08a" stroke="#9c6b10"/>${NOTE(20, 46, -7)}`
);
export const BOX_IN_HAND = svg('0 0 420 316', BOX + NOTE(306, 20, 6));

const eye = (iris: string, ring: string, fleck: boolean) =>
  svg(
    '-50 -40 100 80',
    `<path d="M-46 3C-44-24-20-36 4-35 30-34 47-18 46 3 45 24 24 36-2 35-28 34-47 24-46 3z" fill="url(#do-shell)" stroke="#8f8a7c" stroke-width=".8"/><path d="M-40 8q8-4 14-2M38 12q-8-6-13-4M-34-12q8 2 12 6" stroke="#b9584f" stroke-width=".7" fill="none" opacity=".6"/><circle r="17" fill="${iris}" stroke="${ring}" stroke-width="3"/>${Array.from(
      { length: 30 },
      (_, i) => {
        const [x, y] = [Math.cos(i * 0.2094), Math.sin(i * 0.2094)];
        const inner = 9 + ((i * 7) % 5);
        return `<path d="M${x * inner} ${y * inner}L${x * 15.5} ${y * 15.5}" stroke="${i % 3 ? ring : '#e6ead2'}" stroke-width=".7" opacity=".55"/>`;
      }
    ).join('')}${fleck ? '<path d="M-8.5 9.5l3.4 1-.6 3.6-3.6-.6z" fill="#7a4a1c"/>' : ''}<circle r="7.4" fill="#0b0d16"/><path d="M-9-10q5-6 12-5" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".9"/>`
  );
export const EYES = [
  { label: 'March', stress: 0.012, art: eye('#7d9bb8', '#33506e', false) },
  { label: 'ANNEALED', stress: 1, art: eye('#93a68c', '#4c6152', true) },
];

/**
 * What crossed polarisers show. Strain in the glass turns the light, by an amount that depends on
 * its colour, so strained glass has coloured bands and calm glass stays dark.
 */
export function drawGlass(canvas: HTMLCanvasElement, stress: number | null) {
  const c = canvas.getContext('2d');
  if (!c) return;
  const n = canvas.width;
  const image = c.createImageData(n, n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const [X, Y] = [(x / n - 0.5) * 2, (y / n - 0.5) * 2];
      if (Math.hypot(X, Y) >= 1) continue;
      let rgb = [6, 6, 11];
      if (stress !== null) {
        const [ex, ey] = [X / 0.74, (Y - 0.02 * X) / 0.58];
        const r = Math.abs(ex) ** 2.3 + Math.abs(ey) ** 2.3;
        const rim = Math.exp(-(((r - 1) / 0.035) ** 2)) * 16;
        rgb = rgb.map((v) => v + rim);
        if (r < 1) {
          const t = Math.atan2(ey, ex);
          const q = Math.sqrt(r);
          const delay =
            stress *
            (120 + 880 * q ** 2.1 + 190 * Math.sin(3 * t + 1) * q + 120 * Math.cos(5 * t) * q * q) *
            (1 - 0.35 * Math.exp(-(((q - 0.42) / 0.07) ** 2)));
          const turn = 0.1 + 0.9 * Math.sin(2 * (t - 0.35) + 0.5 * q) ** 2;
          const light = [630, 540, 450].map((wave) => Math.sin((Math.PI * delay) / wave) ** 2 * turn);
          const grey = (light[0] + light[1] + light[2]) / 3;
          const edge = Math.min(1, (1 - r) * 7);
          rgb = rgb.map((v, i) => v + (light[i] * 0.78 + grey * 0.22) * 225 * edge);
        }
      }
      image.data.set([...rgb, 255], (y * n + x) * 4);
    }
  }
  c.putImageData(image, 0, 0);
}

// ---------- The barometer ----------

export const MAX_METRES = 1520;
const FULL_TURN = 300;
const START = -150;
/** The dial turns 300 degrees for 5,000 feet, and starts at the lower left. */
export const metresAt = (degrees: number) =>
  Math.max(0, Math.min(MAX_METRES, (((degrees - START) / FULL_TURN) * 5000) / FEET));
/** The nearest 20 feet, which is as well as anybody can read it. */
export const feetAt = (metres: number) => Math.round((metres * FEET) / 20) * 20;

const at = (feet: number, r: number) => {
  const a = ((START + (feet / 5000) * FULL_TURN) * Math.PI) / 180;
  return [210 + Math.sin(a) * r, 210 - Math.cos(a) * r].map((v) => +v.toFixed(1));
};
const tick = (feet: number, from: number, to: number, width: number, colour: string) =>
  `<path d="M${at(feet, from)}L${at(feet, to)}" stroke="${colour}" stroke-width="${width}"/>`;
const steps = (max: number, step: number) => Array.from({ length: max / step + 1 }, (_, i) => i * step);

const DIAL_FACE =
  steps(5000, 100).map((f) => tick(f, 158, f % 500 ? 150 : 143, f % 500 ? 1 : 2, '#1b2040')).join('') +
  steps(5000, 1000).map((f) => {
    const [x, y] = at(f, 122);
    return `<text x="${x}" y="${y + 5.5}" text-anchor="middle" font-weight="600" font-size="17" fill="#1b2040">${f.toLocaleString('en-GB')}</text>`;
  }).join('');
// He ruled the paper ring by hand, so no two of his lines are the same length.
const PAPER_RING =
  steps(1500, 50).map((m) => {
    const slip = (((m * 7) % 11) - 5) / 10;
    return tick(m * FEET, 84 + slip, (m % 100 ? 80 : 77) + slip, 1.1, '#5b5f6e');
  }).join('') +
  steps(1500, 300).map((m) => {
    const [x, y] = at(m * FEET, 65);
    return `<text x="${x}" y="${y + 4}" text-anchor="middle" font-style="italic" font-size="13" fill="#4b4f60" transform="rotate(${((m * 13) % 9) - 4} ${x} ${y})">${m}</text>`;
  }).join('');

const dial = (metres: number, marks: number[]) => {
  const feet = metres * FEET;
  const pencil = marks.map((m, i) => {
    const [x, y] = at(m * FEET, 90);
    return `<path d="M${x - 3} ${y - 2 - (i % 2)}l6 ${4 + (i % 3)}M${x + 3} ${y - 3}l-6 ${5 + (i % 2)}" stroke="#3d4150" stroke-width="1.5" stroke-linecap="round"/>`;
  }).join('');
  return `<circle cx="210" cy="210" r="196" fill="url(#do-brass)" stroke="#5a3d0e"/><circle cx="210" cy="210" r="184" fill="none" stroke="#6b4a14" stroke-width="1.4"/><path d="M52 122a180 180 0 0 1 60-62" stroke="#fff6cf" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/><path d="M341 337l16 9M352 322l9 12M92 350l9-7" stroke="#6b4a14" stroke-width="1.4"/>
<circle cx="210" cy="210" r="168" fill="#33230b"/><circle cx="210" cy="210" r="164" fill="url(#do-silver)"/>
<g font-family="Newsreader,serif">${DIAL_FACE}<text x="210" y="352" text-anchor="middle" font-size="15" letter-spacing="3" fill="#1b2040">FEET</text>
<path fill-rule="evenodd" d="M210 114a96 96 0 1 1-.1 0zM209 160a50 50 0 1 0 2 0z" fill="#e3d3a2" stroke="#a48f58" stroke-width=".9"/>${PAPER_RING}${pencil}
<text x="210" y="291" text-anchor="middle" font-style="italic" font-size="11.5" fill="#4b4f60">metres, 1974</text></g>
<g stroke="#1c2a5c" stroke-linecap="round"><path d="M${at(feet, -34)}L${at(feet, 48)}" stroke-width="3.4"/><path d="M${at(feet, 48)}L${at(feet, 146)}" stroke-width="1.3"/></g><circle cx="210" cy="210" r="9" fill="url(#do-brass)" stroke="#5a3d0e"/>
<path d="M112 128q34-46 92-48-52 18-78 66z" fill="#fff" opacity=".28"/>`;
};
export const dialInHand = (metres: number, marks: number[]) => svg('8 8 404 404', dial(metres, marks));

/** In its case. The hand stands where somebody last put it. */
const barometerOnDesk = (metres: number) => svg(
  '0 0 440 480',
  `<path d="M40 268q-26 150 178 200 206-44 186-200z" fill="#5a2f1b"/><path d="M58 300q0 110 160 150 160-38 166-150" fill="none" stroke="#c79a62" stroke-width="2" stroke-dasharray="8 6"/><path d="M196 34q-12-30 24-32 36 2 24 32" fill="none" stroke="url(#do-brass)" stroke-width="10"/><g transform="translate(10 24)">${dial(metres, [])}</g><path d="M150 455l12-5 3 9-9 4z" fill="#d8b274"/>`
);

// ---------- The jar ----------

/** The dots of each letter in braille, numbered down the left and then down the right. */
const DOTS: Record<string, string> = {
  a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', k: '13', l: '123',
  n: '1345', o: '135', r: '1235', t: '2345', y: '13456',
};
export const LABEL = ['for lady', 'black', 'rectangle'];

const bumps = (degrees: number) => {
  const gap = 8.4;
  const [dx, dy] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  return LABEL.flatMap((line, row) =>
    [...line].flatMap((letter, i) =>
      [...(DOTS[letter] ?? '')].map((dot) => {
        const d = +dot - 1;
        const x = 70 + i * gap * 2.75 + (d > 2 ? gap : 0);
        const y = 224 + row * gap * 4.7 + (d % 3) * gap;
        const r = gap * 0.34;
        return `<circle cx="${x + dx * r * 0.8}" cy="${y + dy * r * 0.8}" r="${r}" fill="#6f6241" opacity=".62"/><circle cx="${x - dx * r * 0.35}" cy="${y - dy * r * 0.35}" r="${r}" fill="#fffef6"/><circle cx="${x}" cy="${y}" r="${r * 0.86}" fill="#f0e8d2"/>`;
      })
    )
  ).join('');
};

const FRILL = Array.from({ length: 10 }, (_, i) => `q15 ${i % 2 ? 17 : 12} 30 ${(i % 3) - 1}`).join('');
const jar = (degrees: number) => `<path d="M40 92q-16 14-16 42v290q0 34 34 34h264q34 0 34-34V134q0-28-16-42z" fill="url(#do-marmalade)"/><g stroke="#ffc55c" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"><path d="M60 128q18 10 34-3M280 120q20 12 14 26M56 420q24-16 40 0M190 436q30-14 52 4M300 410q12-20 22-8M130 124q14 12 40 4"/></g>
<path d="M38 140v276" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".38"/><path d="M52 40h276v52H52z" fill="#efe7d2"/><path d="M44 34q146-26 292 0l-6 40q-140-20-280 0z" fill="#f6f0df"/><path d="M52 74L42 110${FRILL}L328 74q-138-20-276 0z" fill="#e9dfc6" stroke="#b9ab86"/>
<path d="M50 78q140-22 280 0" stroke="#7e3e17" stroke-width="8" fill="none"/><path d="M50 78q140-22 280 0" stroke="#eea36c" stroke-width="6" stroke-dasharray="2 2.4" fill="none"/><path d="M296 72q30-26 40-6 4 16-26 10M318 78q22 10 20 30" stroke="#c9793f" stroke-width="5" fill="none"/><path d="M338 108l3 28" stroke="#c8ccd4" stroke-width="2.4"/>
<path d="M40 196l300-6 3 190-300 6z" fill="#f0e8d2" stroke="#b9ab86"/>${bumps(degrees)}`;
export const jarInHand = (degrees: number) => svg('10 10 360 455', jar(degrees));

// ---------- The card ----------

/** A waltz, as he wrote it down: where each foot goes, and his order for it. */
export const STEPS = [
  { x: 128, y: 138, left: true, order: 'Left. Advance.' },
  { x: 292, y: 134, left: false, order: 'Right. To the flank.' },
  { x: 244, y: 136, left: true, order: 'Left. Close up.' },
  { x: 292, y: 244, left: false, order: 'Right. Retire in good order.' },
  { x: 134, y: 246, left: true, order: 'Left. ¾ in. short. Allow for it.' },
  { x: 180, y: 246, left: false, order: 'Right. Halt. She will not halt. Carry on.' },
];
const SOLE = 'M-3-37C8-38 14-27 13-13 12-3 9 3 9 10H-8C-9 2-14-4-14-15-14-27-11-36-3-37z';
const HEEL = 'M-8 15H9C10 25 8 33 1 33-6 33-9 25-8 15z';
const foot = ({ x, y, left }: { x: number; y: number; left: boolean }, look: string) =>
  `<g transform="translate(${x} ${y}) rotate(${left ? -5 : 4}) scale(${left ? 1 : -1} 1)" ${look} stroke-linejoin="round"><path d="${SOLE}"/><path d="${HEEL}"/></g>`;
const PENCIL = '#4a4d5a';

// The menu shows through from the other side, and the pin is the laundry's own, from before the tags.
const danceCard = (step: number) => `<path d="M14 16l391-6 5 306-394 5z" fill="#efe5cb"/><path d="M14 16l391-6 1 60-392 6z" fill="#fff" opacity=".22"/>
<g transform="matrix(-1 0 0 1 420 0)" font-family="Newsreader,serif" font-size="17" fill="#8d7c56" opacity=".2" text-anchor="middle"><text x="210" y="112" letter-spacing="3">BROWN SOUP</text><text x="210" y="162" letter-spacing="3">BOILED BEEF</text><text x="210" y="212" letter-spacing="3">CABBAGE</text><text x="210" y="262" letter-spacing="3">SHAPE</text></g>
<path d="M210 13l3 305M15 168l393-4" stroke="#b7a67d" stroke-width="1.6"/><path d="M212 13l3 305M15 170l393-4" stroke="#fffaf0" stroke-width="1.4"/>
<g font-family="Newsreader,serif" font-style="italic" fill="${PENCIL}"><text x="36" y="58" font-size="25" transform="rotate(-1.5 36 58)">Waltz. Not a word to her.</text><path d="M99 66q82-5 186-3" stroke="${PENCIL}" stroke-width="1.3" fill="none"/><text x="172" y="307" font-size="20" transform="rotate(-1 172 307)">To be ready by 16 June.</text></g>
<g fill="none" stroke="${PENCIL}" stroke-width="1.1" stroke-dasharray="4 4" opacity=".7"><path d="M128 200v-20M156 128q34-16 66 0M292 178v18M262 262q-52 16-54 4"/></g>
${foot({ x: 92, y: 246, left: true }, `fill="none" stroke="${PENCIL}" stroke-width="1.2" opacity=".55"`)}<path d="M78 222l28 44M76 238l32 12M106 214l-26 62" stroke="${PENCIL}" stroke-width="1.5"/>
${STEPS.map((s, i) =>
  foot(s, i + 1 === step ? 'fill="#2b2f6b" stroke="#2b2f6b" stroke-width="1.4"' : `fill="#d9cfb4" fill-opacity=".45" stroke="${PENCIL}" stroke-width="1.6"`) +
  `<text x="${s.x}" y="${s.y - 8}" text-anchor="middle" font-family="Newsreader,serif" font-style="italic" font-size="20" fill="${i + 1 === step ? '#fff' : PENCIL}">${i + 1}</text>`
).join('')}
<g transform="translate(352 22) rotate(9)" fill="none"><path d="M-22 10L34 3q9-2 8-9t-11-5L-20 2" stroke="#6c737d" stroke-width="3.2" stroke-linecap="round"/><path d="M-22 9L34 2" stroke="#eef1f4" stroke-width="1"/><path d="M-26 0q-7 3-4 10 3 5 10 2" stroke="#8d949e" stroke-width="5"/><circle cx="8" cy="29" r="20" fill="url(#do-brass)" stroke="#5a3d0e"/><circle cx="8" cy="14.5" r="3" fill="#33230b"/><text x="8" y="38" text-anchor="middle" font-family="Courier Prime,monospace" font-weight="700" font-size="15" fill="#3b2608">117</text></g>`;
export const cardInHand = (step: number) => svg('6 0 414 328', danceCard(step));

// ---------- The ship ----------

/** What lies under the glass, from the cork to the other end. The height is where the arrow keys take it. */
export const ABOARD = [
  { x: 6, y: 38, sees: 'The cork, sealed with red wax' },
  { x: 29, y: 63, sees: 'A lifebelt in the water, with nobody in it' },
  { x: 37, y: 46, sees: 'Three lifebelts on the rail, and one empty hook' },
  { x: 46, y: 45, sees: 'A man in a white cap at a ticket window. A brown and white dog sits beside him' },
  { x: 60, y: 47, sees: 'Four cars on the deck, cut from old ferry tickets' },
  { x: 72, y: 54, sees: 'The name on the bow: Thrawl' },
  { x: 84, y: 65, sees: 'The sea, which is painted putty, with a thumbprint in it' },
];

const belt = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff8ea" stroke-width="${r * 0.7}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c9332b" stroke-width="${r * 0.7}" stroke-dasharray="${r * 0.6} ${r * 0.971}"/>`;
const car = (x: number, colour: string, word: string) =>
  `<g transform="translate(${x} 166)"><path d="M0 0v-5.5l4-1 3-5h9l4 5 4 1V0z" fill="${colour}" stroke="#5b4a2c" stroke-width=".35"/><path d="M8-10.3h3.5v3.6H6zM12.5-10.3H15.5l2.8 3.6h-5.8z" fill="#33415c"/><text x="12" y="-1.7" text-anchor="middle" font-family="Courier Prime,monospace" font-weight="700" font-size="4" fill="#4a2f16">${word}</text><circle cx="5.5" cy=".3" r="2.3" fill="#1d1d22"/><circle cx="18.5" cy=".3" r="2.3" fill="#1d1d22"/></g>`;

const SHIP = `<path d="M92 262h390l18 26H74z" fill="url(#do-wood)"/><path d="M92 262h390l18 26H74z" filter="url(#do-grain)" opacity=".7"/><path d="M128 262q8-30 34-34v34zM446 262q-8-30-34-34v34z" fill="#7a4c20"/><text x="287" y="281" text-anchor="middle" font-family="Newsreader,serif" font-size="13" fill="#2f1a06">H. P. 1987</text>
<path d="M96 112h34q22-2 44-26 26-30 70-30h226q66 0 80 40 10 48 0 98-14 42-80 42H244q-44 0-70-30-22-24-44-26H96z" fill="#a9cdd0" fill-opacity=".34" stroke="#d9f0ee" stroke-width="2.5"/>
<clipPath id="do-bottle"><path d="M96 113h34q22-2 44-26 26-30 70-30h226q66 0 79 40 10 48 0 97-14 42-79 42H244q-44 0-70-30-22-24-44-26H96z"/></clipPath><path clip-path="url(#do-bottle)" d="M152 186q14-7 28 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 16-2q2 14-3 28-14 22-62 22H244q-40 0-64-24-14-14-28-24z" fill="#1f5a6b"/><path d="M166 196q20-7 40 1t44-2 46 2 50-1 48 2 52-3 60 2M190 212q30-6 60 2t70-2 74 2 80-3" stroke="#8fc6c4" stroke-width="2" fill="none" opacity=".75"/>
<g transform="translate(484 206)" fill="none" stroke="#123f4d" stroke-width=".7"><ellipse rx="9" ry="6.5"/><ellipse rx="6.5" ry="4.5"/><ellipse rx="4" ry="2.6"/><path d="M-1.5 0h3"/></g>
<path d="M196 168h252l-15 26q-110 7-222 0z" fill="#1c2233"/><path d="M196 168h252l-1.6 3H197.7z" fill="#fff8ea"/><path d="M208 189q112 7 228 0l-3 5q-110 7-222 0z" fill="#a5352b"/><text x="418" y="182" text-anchor="middle" font-family="Newsreader,serif" font-weight="600" font-size="9" letter-spacing="1" fill="#fff8ea">THRAWL</text>
<path d="M214 168v-30h98v30z" fill="#fff8ea"/><path d="M214 138h98v3h-98z" fill="#cbbf9f"/><path d="M226 138v-19h50v19z" fill="#f4ecd6"/><path d="M230 123h42v6h-42z" fill="#33415c"/><path d="M241 123v6M251 123v6M261 123v6" stroke="#f4ecd6"/><path d="M286 138l3-34h18l3 34z" fill="#d9a441"/><path d="M288.5 110l.6-7h17.8l.6 7z" fill="#1c2233"/>
<path d="M298 101q4-14 18-14 12 2 20-7" stroke="#e9e4d6" stroke-width="6" stroke-linecap="round" fill="none" opacity=".75"/>
<path d="M251 119V78M251 82l-54 86M251 82l182 86" stroke="#6d5a3a" stroke-width=".8"/><path d="M251 79h15l-4 4 4 4h-15z" fill="#a5352b"/>
<g fill="#33415c"><circle cx="222" cy="149" r="2.6"/><circle cx="232" cy="149" r="2.6"/></g>
<path d="M198 160h16M198 164h16M200 157v11M207 157v11" stroke="#fff8ea" stroke-width=".9"/>${belt(222, 160, 2.6)}${belt(231, 160, 2.6)}${belt(240, 160, 2.6)}<path d="M249 156.5v2.3q0 1.6 1.5 1.4" stroke="#6d5a3a" stroke-width=".7" fill="none"/>
<path d="M257 145h17v14h-17z" fill="#ffd98a" stroke="#6d5a3a" stroke-width=".8"/><path d="M255 159h21v1.8h-21z" fill="#8a6334"/><text x="265.5" y="143.6" text-anchor="middle" font-family="Courier Prime,monospace" font-weight="700" font-size="3.6" fill="#1c2233">TICKETS</text>
<path d="M260.5 159q0-5.5 5-5.5t5 5.5z" fill="#1f2a4f"/><path d="M265.5 154v5" stroke="#d9a441" stroke-width=".5" stroke-dasharray=".6 .9"/><circle cx="265.5" cy="151.3" r="2.5" fill="#e8b48e"/><path d="M262.6 150.2q.2-2.6 2.9-2.6t2.9 2.6z" fill="#fff"/><path d="M262.4 150.2h6.3" stroke="#1c2233" stroke-width=".7"/><path d="M264.7 152.5q.9.7 1.7 0" stroke="#7a3f26" stroke-width=".35" fill="none"/>
<g transform="translate(284 168)"><path d="M-4 0q-1.5-6 2-8.5l4.5.5q2 4 1.5 8z" fill="#fff8ea"/><path d="M-3.7-1q-.9-4.5 1.7-7l2 .3q-.7 3.7-1.7 6.7z" fill="#7a4522"/><path d="M-3.6-.6q-3.4.2-3.6-2.4" stroke="#7a4522" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="1.2" cy="-10" r="2.7" fill="#7a4522"/><path d="M.8-12.6q1.5 1.7.9 4.6l2.9-.2q1.2-.7.9-1.7l-2.2-.8q-.6-1.5-2.5-1.9z" fill="#fff8ea"/><path d="M-.6-11.5q-2.3 1.7-1.4 5.2 1.7.7 2.2-.8.5-2.6-.8-4.4z" fill="#5c3116"/><circle cx="5.3" cy="-9.7" r=".6" fill="#1c1410"/><circle cx="2.5" cy="-10.7" r=".45" fill="#1c1410"/></g>
${car(318, '#e59aa0', 'CAR')}${car(345, '#9fc5a4', '£2.40')}${car(372, '#f0d27c', 'RETURN')}${car(399, '#a9bfe0', 'CAR')}
<g transform="translate(188 201) rotate(-14) scale(1 .62)">${belt(0, 0, 5)}</g><path d="M178 205q10 5 21 0" stroke="#8fc6c4" stroke-width="1.3" fill="none"/>
<path d="M54 116q-2-6 6-6h40v60H60q-8 0-6-6z" fill="#b98b57"/><path d="M52 108q22-7 34 2 5 30 0 60-14 9-34 2-7-32 0-64z" fill="#a82a26"/><path d="M58 114q12-4 22 0" stroke="#e8756a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M86 164q7 8 2 18-5-2-7-13z" fill="#a82a26"/>
<path d="M188 84q22-18 60-18h206" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".5"/><path d="M536 104q7 34 1 74" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>`;
export const SHIP_IN_HAND = svg('30 44 540 250', SHIP);

// ---------- The glove ----------

// The left one, back upwards, so the thumb is on the right.
const HAND = 'M70 372C66 330 62 296 58 262C52 226 40 176 36 138C33 118 38 108 48 107C59 106 65 116 69 134L84 200C84 160 80 98 82 64C83 45 91 37 101 37C112 37 118 46 119 64L124 190C128 146 130 84 134 48C136 30 144 23 154 24C165 25 171 34 170 52L163 192C172 152 182 104 190 76C195 60 204 54 213 57C223 60 226 70 223 86C216 124 208 176 206 222C214 238 222 238 234 222C246 206 256 192 266 184C277 176 289 179 292 189C295 199 289 207 281 217C262 242 244 274 222 296C212 306 208 318 207 334L206 372z';
const STITCHES = Array.from({ length: 42 }, (_, row) => `M26 ${20 + row * 7.5}${'l4.5 6l4.5 -6'.repeat(30)}`).join('');
const RIB = Array.from({ length: 20 }, (_, i) => `M${70 + i * 7} 330q-1 22 .5 46`).join('');
/** Two people have mended it. The first had the right wool and all the time in the world. */
const FIRST_DARN = `<path d="M141 48h22M141 52h22M141 56h22M141 60h22M141 64h22M141 68h22" stroke="#c39164" stroke-width="2.2"/><path d="M143 46v24M147 46v24M151 46v24M155 46v24M159 46v24M163 46v24" stroke="#8f6340" stroke-width="1.7" stroke-dasharray="2.4 1.9"/>`;
const SECOND_DARN = `<path d="M253 208l22 21M259 200l22 21M266 195l19 16M249 217l18 19M279 195l-24 28M287 203l-25 29M271 193l-21 21M262 232q-5 9 3 12" stroke="#5d6f9d" stroke-width="2.7" stroke-linecap="round"/>`;
export const GLOVE = svg(
  '20 12 284 374',
  `<defs><clipPath id="do-hand"><path d="${HAND}"/></clipPath><linearGradient id="do-wool" x1="0" x2="1" y1="0" y2=".5"><stop offset="0" stop-color="#a5754c"/><stop offset=".5" stop-color="#855836"/><stop offset="1" stop-color="#5b3922"/></linearGradient></defs>
<path d="${HAND}" fill="url(#do-wool)"/><g clip-path="url(#do-hand)" fill="none" stroke-linecap="round"><path d="${STITCHES}" stroke="#4a2c19" stroke-width="1.7" opacity=".75"/><path d="${STITCHES}" stroke="#d2a679" stroke-width=".7" opacity=".55" transform="translate(-1 -2)"/>
<path d="M64 322h150v64H64z" fill="#6d4529"/><path d="${RIB}" stroke="#3b2213" stroke-width="2.6"/><path d="${RIB}" stroke="#bb8a5e" stroke-width=".9" opacity=".7" transform="translate(2.5 0)"/><path d="M64 324q74 9 150 0" stroke="#3b2213" stroke-width="2"/>
<path d="M88 214q4 18 2 36M124 200q3 26 0 50M164 204q-4 24-1 46M208 232q-10 30 6 60" stroke="#3b2213" stroke-width="3" opacity=".5"/><path d="M206 372C207 330 210 310 222 296C244 274 262 242 281 217" stroke="#2c180c" stroke-width="7" opacity=".35"/></g>
<g fill="none" clip-path="url(#do-hand)">${FIRST_DARN}${SECOND_DARN}</g><path d="${HAND}" fill="none" stroke="#2c180c" stroke-width="2.2" stroke-linejoin="round"/>`
);

export const ON_DESK = {
  box: { art: BOX_ON_DESK, looks: 'A wooden box with a round window of dark glass' },
  barometer: { art: barometerOnDesk(LENT_AT), looks: 'A brass pocket barometer in a leather case' },
  jar: { art: svg('0 0 380 470', jar(46)), looks: 'A jar of marmalade with a cloth lid' },
  card: { art: cardInHand(0), looks: 'A folded card with footprints drawn on it' },
  ship: { art: SHIP_IN_HAND, looks: 'A ship in a bottle' },
  glove: { art: GLOVE, looks: 'A brown woollen glove, for a left hand' },
};

/** The object as the player left it. An eye that is still in the box does not show through the dark glass. */
export const drawObject = (art: keyof typeof ON_DESK, left?: number | null) =>
  art === 'barometer' ? barometerOnDesk(left ?? LENT_AT) : ON_DESK[art].art;
