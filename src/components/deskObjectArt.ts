/** The drawings of the things on the desk, as SVG text. Each keeps the marks of the person who owned it. */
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

const BAROMETER_ON_DESK = svg(
  '0 0 440 480',
  `<path d="M40 268q-26 150 178 200 206-44 186-200z" fill="#5a2f1b"/><path d="M58 300q0 110 160 150 160-38 166-150" fill="none" stroke="#c79a62" stroke-width="2" stroke-dasharray="8 6"/><path d="M196 34q-12-30 24-32 36 2 24 32" fill="none" stroke="url(#do-brass)" stroke-width="10"/><g transform="translate(10 24)">${dial(1000, [])}</g><path d="M150 455l12-5 3 9-9 4z" fill="#d8b274"/>`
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

export const ON_DESK = {
  box: { art: BOX_ON_DESK, looks: 'A wooden box with a round window of dark glass' },
  barometer: { art: BAROMETER_ON_DESK, looks: 'A brass pocket barometer in a leather case' },
  jar: { art: svg('0 0 380 470', jar(46)), looks: 'A jar of marmalade with a cloth lid' },
};
