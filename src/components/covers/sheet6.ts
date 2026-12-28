import { dim, flat, glow, ground, numerals, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { grainsFor, mirror } from './kit';

/** A cast-bronze church bell in its oak headstock and wheel, with a striped wool sally hanging beside it. */
const bellBody =
  'M138 56C124 62 114 82 106 118C98 150 86 168 72 180C94 190 198 190 220 180C206 168 194 150 186 118C178 82 168 62 154 56z';
const bellLip =
  'M72 180C94 192 198 192 220 180C220 189 194 198 146 198C98 198 72 189 72 180z';
const bellArch =
  'M34 226V92C34 32 82 8 146 8C210 8 258 32 258 92V226H278V0H14V226z';
const wheelSpokes = [0, 45, 90, 135, 180, 225, 270, 315]
  .map((deg) => {
    const a = (deg * Math.PI) / 180;
    return `M${(146 + Math.cos(a) * 14).toFixed(1)} ${(56 + Math.sin(a) * 14).toFixed(1)}L${(146 + Math.cos(a) * 66).toFixed(1)} ${(56 + Math.sin(a) * 66).toFixed(1)}`;
  })
  .join('');
const sallyStripes = [108, 122, 136, 150, 164]
  .map((y) => `M235 ${y}Q245 ${y + 6} 255 ${y}V${y + 7}Q245 ${y + 13} 235 ${y + 7}z`)
  .join('');

const belfryBell = [
  SOFT,
  ground(58),
  glow(136, 98, 150, 120, 0.42),
  dim(260, 190, 110, 120, 0.55),
  dim(24, 18, 90, 90, 0.5),
  // Stone lancet louvres behind the bell
  flat('M56 34H236V208H56z', 44, 'class="stone"'),
  cutLine([48, 66, 84, 102, 120, 138, 156, 174].map((y) => `M62 ${y}H230`).join(''), 1.2),
  // Oak ringing wheel behind the bell
  cut('M146 -14a70 70 0 1 0 0 140a70 70 0 1 0 0 -140zM146 -4a60 60 0 1 1 0 120a60 60 0 1 1 0 -120z'),
  flat('M146 -12a68 68 0 1 0 0 136a68 68 0 1 0 0 -136zM146 -5a61 61 0 1 1 0 122a61 61 0 1 1 0 -122z', 176, 'class="wood"'),
  cutLine(wheelSpokes, 3.2),
  // Oak headstock beam across the crown
  cut('M74 34H218V60H74z'),
  flat('M76 36H216V58H76z', 164, 'class="wood"'),
  wash('soft2', [['M136 36H216V58H136z', 0.45]], [['M78 38H146V44H78z', 0.55]]),
  cutLine('M92 36V58M122 36V58M170 36V58M200 36V58', 1.4),
  // The bronze bell itself
  cutLine(bellBody, 3.4),
  `<clipPath id="bell-clip"><path d="${bellBody}"/></clipPath>`,
  '<g clip-path="url(#bell-clip)">',
  flat('M64 48H228V198H64z', 182, 'class="metal"'),
  wash(
    'soft5',
    [
      ['M160 54C178 96 192 142 224 186H172C164 140 156 96 146 54z', 0.68],
      ['M70 166C106 178 186 178 222 166V192H70z', 0.52],
    ],
    [
      ['M122 64C112 100 100 138 86 174H108C118 138 126 100 134 64z', 0.85],
      ['M138 66C134 102 130 138 126 172H136C139 138 142 102 145 66z', 0.45],
    ]
  ),
  cutLine('M114 86Q146 92 178 86M104 126Q146 134 188 126M86 164Q146 174 206 164', 1.3),
  numerals(146, 118, 13, '1884', 28),
  '</g>',
  // Underside mouth and swinging iron clapper
  flat(bellLip, 64, 'class="metal"'),
  cutLine(bellLip, 1.8),
  cut('M141 182H151V208C156 211 156 220 146 222C136 220 136 211 141 208z'),
  bare('M143 196a3 4 0 1 0 6 0a3 4 0 1 0 -6 0z', 0.7),
  // Stone belfry arch framing the bell
  flat(bellArch, 136, 'class="stone"'),
  wash('soft5', [['M224 0H284V226H224z', 0.55], ['M14 176H278V226H14z', 0.45]], [['M34 32C64 14 102 8 146 8V22C104 22 72 30 48 54z', 0.5]]),
  cutLine('M34 226V92C34 32 82 8 146 8C210 8 258 32 258 92V226', 2.4),
  // Braided bell rope and striped wool sally on the right
  cutLine('M245 0V226', 6.4),
  flat('M242.5 0H247.5V226H242.5z', 214, 'class="cloth"'),
  cut('M235 96C231 118 231 158 235 180C241 186 249 186 255 180C259 158 259 118 255 96C249 90 241 90 235 96z'),
  `<clipPath id="sally-clip"><path d="M236.5 97C233 118 233 158 236.5 179C241.5 184 248.5 184 253.5 179C257 158 257 118 253.5 97C248.5 92 241.5 92 236.5 97z"/></clipPath>`,
  '<g clip-path="url(#sally-clip)">',
  flat('M230 88H260V190H230z', 238, 'class="cloth"'),
  cut(sallyStripes),
  wash('soft2', [['M246 90H260V188H246z', 0.55]], [['M235 96H241V180H235z', 0.65]]),
  '</g>',
].join('');

const belfryGrains = grainsFor({
  metal: [
    (x, y) => y + 0.008 * (x - 146) ** 2,
    (x, y) => (x - 146) / (0.65 + Math.max(0, y - 50) / 190),
  ],
  wood: [(_, y) => y * 0.9, (x, y) => x + 2.4 * Math.sin(y / 14)],
  stone: [(_, y) => y * 0.95, (x) => x * 0.95],
  cloth: [(x, y) => (x + y) * 0.78],
});

/** A twine-tied parcel of library books on a greenhouse potting bench beside a watering can. */
const canBody = 'M208 118H262L268 188H202z';
const canSpout = 'M206 168L168 122L174 116L210 152z';
const greenhouseFrame =
  'M18 20H282V156H18z';
const paneBars = [62, 106, 150, 194, 238]
  .map((x) => `M${x} 20V156`)
  .join('') + 'M18 68H282M18 114H282';
const bookStack = (y: number, h: number, w: number, x: number, tone: number, spineTone: number) =>
  cut(`M${x - 1.5} ${y - 1.5}H${x + w + 1.5}V${y + h + 1.5}H${x - 1.5}z`) +
  flat(`M${x} ${y}H${x + w}V${y + h}H${x}z`, tone, 'class="cloth"') +
  flat(`M${x + w - 24} ${y + 3}H${x + w - 2}V${y + h - 3}H${x + w - 24}z`, 246, 'class="paper"') +
  flat(`M${x} ${y}H${x + 18}V${y + h}H${x}z`, spineTone, 'class="cloth"') +
  cutLine(`M${x + 18} ${y}V${y + h}M${x + w - 24} ${y + 3}V${y + h - 3}`, 1.2) +
  cutLine([y + 7, y + 12, y + 17].filter((ly) => ly < y + h - 4).map((ly) => `M${x + w - 22} ${ly}H${x + w - 3}`).join(''), 0.7);
const leaf = 'M28 110C40 94 58 88 76 94C64 110 46 116 28 110z';

const greenhouseBooks = [
  SOFT,
  ground(208),
  glow(110, 56, 170, 110, 0.62),
  dim(268, 194, 120, 90, 0.55),
  // Sunlit greenhouse glass panes behind
  flat(greenhouseFrame, 232, 'class="paper"'),
  wash(
    'soft2',
    [['M18 114H282V156H18z', 0.25], ['M220 20H282V156H220z', 0.22]],
    [['M30 26L88 150H54L18 70zM122 26L176 150H148L98 26z', 0.75]]
  ),
  // Potted tomato vine silhouette behind the glass
  flat(leaf + mirror(leaf, 74), 156, 'class="cloth"'),
  cutLine('M54 156C56 122 64 94 74 68M74 94C88 80 102 74 116 78', 1.4),
  // Glazing bars
  cutLine(paneBars, 3.6),
  bare(paneBars, 0.75),
  // Wooden potting bench
  cut('M-20 156H320V236H-20z'),
  flat('M-20 158H320V236H-20z', 166, 'class="wood"'),
  wash('soft5', [['M-20 184H320V236H-20z', 0.45], ['M44 186H184V206H44z', 0.65], ['M196 184H278V202H196z', 0.65]]),
  cutLine('M-20 182H320M-20 206H320', 1.5),
  // Brass wall keysafe / latch mounted on the right upright
  cut('M240 62H268V98H240z'),
  flat('M242 64H266V96H242z', 196, 'class="metal"'),
  cutLine('M248 72H260M248 79H260M248 86H260', 1.5),
  // Tin watering can on the right of the bench
  cutLine(canSpout, 3),
  flat(canSpout, 178, 'class="metal"'),
  cut('M164 110L178 124L170 132L156 118z'),
  flat('M165 112L176 123L170 129L159 118z', 220, 'class="metal"'),
  cutLine('M258 124C284 126 286 172 264 176', 5.2),
  cutLine('M214 118C214 96 256 96 256 118', 4.4),
  cutLine(canBody, 3.2),
  `<clipPath id="can-clip"><path d="${canBody}"/></clipPath>`,
  '<g clip-path="url(#can-clip)">',
  flat('M196 112H274V194H196z', 184, 'class="metal"'),
  wash('soft5', [['M240 116H270V190H240z', 0.65]], [['M214 118H226V188H214z', 0.85]]),
  cutLine('M204 132H266M202 176H268', 1.2),
  '</g>',
  // Stack of three cloth-bound library books tied with twine
  bookStack(156, 26, 128, 38, 126, 86),
  bookStack(130, 26, 122, 42, 190, 144),
  bookStack(106, 24, 114, 46, 152, 108),
  // Twine bow tying the parcel together
  cutLine('M102 105V183M38 144H166', 3.6),
  bare('M102 105V183M38 144H166', 0.85),
  cut(
    nib(102, 105, 84, 88, 72, 101, 2.4) +
      nib(102, 105, 120, 88, 132, 101, 2.4) +
      nib(102, 105, 92, 114, 82, 122, 1.8) +
      nib(102, 105, 112, 114, 124, 120, 1.8)
  ),
  // Paper library parcel tag tucked under the twine
  '<g transform="translate(132 140) rotate(9)">',
  cut('M-20 -12H20V12H-20z'),
  flat('M-18.5 -10.5H18.5V10.5H-18.5z', 248, 'class="paper"'),
  cutLine('M-12 -3H12M-12 3H6', 1.4),
  '</g>',
].join('');

const greenhouseGrains = grainsFor({
  wood: [(_, y) => y * 0.92, (x, y) => x + 2 * Math.sin(y / 10)],
  metal: [(x, y) => y + 0.01 * (x - 234) ** 2, (x) => (x - 234) * 0.9],
  cloth: [(_, y) => y * 0.86, (x) => x * 0.86],
  paper: [(_, y) => y * 0.9],
});

export const COVERS: Record<string, Cover> = {
  'bellstock-pullcord-2028': { art: belfryBell, piece: [92, 64, 114, 44, -2], grains: belfryGrains },
  'cobbletrack-laneslip-2028': { art: greenhouseBooks, piece: [88, 72, 118, 42, 2], grains: greenhouseGrains },
};
