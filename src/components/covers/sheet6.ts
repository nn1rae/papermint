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

/** A tiled 1930s lido plant-room dosing cabinet with a peeling outer badge, brass dial gauge and copper pipes. */
const tileGrid = [36, 72, 108, 144, 180, 216, 252]
  .map((x) => `M${x} 0V226`)
  .join('') + [36, 72, 108, 144, 180].map((y) => `M0 ${y}H296`).join('');
const cabinetBox = 'M68 38H206V196H68z';
const dialTicks = [210, 240, 270, 300, 330]
  .map((deg) => {
    const a = (deg * Math.PI) / 180;
    return `M${(248 + Math.cos(a) * 14).toFixed(1)} ${(98 + Math.sin(a) * 14).toFixed(1)}L${(248 + Math.cos(a) * 20).toFixed(1)} ${(98 + Math.sin(a) * 20).toFixed(1)}`;
  })
  .join('');

const plantRoomCabinet = [
  SOFT,
  ground(192),
  glow(128, 86, 156, 120, 0.56),
  dim(264, 198, 118, 108, 0.52),
  // 1930s tiled plant-room wall behind the cabinet
  flat('M0 0H296V226H0z', 224, 'class="stone"'),
  wash('soft5', [['M0 164H296V226H0z', 0.42], ['M220 0H296V226H220z', 0.34]], [['M16 14H170V84H16z', 0.45]]),
  cutLine(tileGrid, 0.95),
  // Vertical copper dosing pipes on left and right
  cut('M26 0H42V226H26zM240 122H256V226H240z'),
  flat('M28 0H40V226H28zM242 122H254V226H242z', 176, 'class="metal"'),
  wash('soft2', [['M35 0H40V226H35z', 0.55], ['M249 122H254V226H249z', 0.55]], [['M29 0H32V226H29z', 0.75]]),
  // Horizontal conduit linking cabinet to brass dial gauge
  cut('M204 92H236V104H204zM40 132H70V144H40z'),
  flat('M205 94H235V102H205zM41 134H69V142H41z', 164, 'class="metal"'),
  // Brass circular pressure & temperature dial on the right
  cut('M248 68a30 30 0 1 0 0 60a30 30 0 1 0 0 -60z'),
  flat('M248 70a28 28 0 1 0 0 56a28 28 0 1 0 0 -56z', 184, 'class="metal"'),
  cut('M248 76a22 22 0 1 0 0 44a22 22 0 1 0 0 -44z'),
  flat('M248 77.5a20.5 20.5 0 1 0 0 41a20.5 20.5 0 1 0 0 -41z', 246, 'class="paper"'),
  cutLine(dialTicks, 1.5),
  cutLine('M248 98L261 86', 2.2),
  cut('M248 94.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0 -7z'),
  // Main enamelled plant-room dosing cabinet
  cut('M64 34H210V200H64z'),
  `<clipPath id="cabinet-clip"><path d="${cabinetBox}"/></clipPath>`,
  '<g clip-path="url(#cabinet-clip)">',
  flat(cabinetBox, 198, 'class="metal"'),
  wash('soft5', [['M162 38H206V196H162z', 0.56], ['M68 168H206V196H68z', 0.44]], [['M72 42H122V148H72z', 0.65]]),
  // Recessed meter readout window
  cut('M84 54H190V92H84z'),
  flat('M86 56H188V90H86z', 58, 'class="stone"'),
  bare('M94 64H152M94 74H132', 0.8),
  numerals(137, 81, 16, '34.5', 238),
  // Riveted steel plate underneath a peeling top sticker
  cut('M88 112H186V148H88z'),
  flat('M90 114H184V146H90z', 148, 'class="metal"'),
  numerals(137, 136, 13, 'AV-4B', 32),
  // Peeling corner sticker sitting over the left half of the plate
  cut('M88 112H154L134 148H88z'),
  flat('M89.5 113.5H151.5L133 146.5H89.5z', 244, 'class="paper"'),
  cut('M154 112L174 128L134 148z'),
  flat('M153 114L170 128L136 145z', 208, 'class="paper"'),
  // Indicator lamps and rotary isolator dial at the bottom
  cut('M94 166a7 7 0 1 0 0 14a7 7 0 1 0 0 -14zM120 166a7 7 0 1 0 0 14a7 7 0 1 0 0 -14z'),
  flat('M94 167.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0 -11z', 238, 'class="paper"'),
  flat('M120 167.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0 -11z', 142, 'class="metal"'),
  cut('M166 160a13 13 0 1 0 0 26a13 13 0 1 0 0 -26z'),
  flat('M166 162a11 11 0 1 0 0 22a11 11 0 1 0 0 -22z', 112, 'class="metal"'),
  bare('M159 167L173 179', 0.8),
  '</g>',
  cutLine(cabinetBox, 2.2),
  // Cabinet hinges on left edge
  cut('M60 58H69V76H60zM60 156H69V174H60z'),
].join('');

const plantRoomGrains = grainsFor({
  metal: [(x, y) => y + 0.008 * (x - 137) ** 2, (x) => (x - 137) * 0.9],
  stone: [(_, y) => y * 0.96, (x) => x * 0.96],
  paper: [(_, y) => y * 0.88],
});

/** A reusable talking-newspaper postal pouch with a reversible address card, wicker basket and USB stick. */
const pouchBody = 'M36 52H192V182H36z';
const basketBody = 'M208 112H286L278 192H216z';
const basketWeave = [126, 140, 154, 168, 182]
  .map((y) => `M212 ${y}H282`)
  .join('') + [226, 242, 258, 272].map((x) => `M${x} 114L${x + (x < 248 ? 4 : -4)} 190`).join('');
const barcodeLines = [54, 60, 64, 70, 74, 78, 84, 90, 94, 100, 106, 110, 116]
  .map((x, i) => `M${x} 146V168` + (i % 2 === 0 ? `M${x + 1.4} 146V168` : ''))
  .join('');

const talkingPouch = [
  SOFT,
  ground(204),
  glow(114, 76, 160, 118, 0.58),
  dim(268, 194, 118, 96, 0.54),
  // Wooden church-hall packing table surface
  flat('M0 156H296V226H0z', 166, 'class="wood"'),
  wash('soft5', [['M0 184H296V226H0z', 0.48], ['M34 180H194V198H34z', 0.65], ['M212 186H282V202H212z', 0.62]]),
  cutLine('M0 156H296M0 184H296', 1.6),
  // Wicker sorting basket on the right holding jumbled pouches
  cut('M216 92L234 62L270 76L258 114z'),
  flat('M218 93L235 65L267 77L256 112z', 218, 'class="cloth"'),
  cut('M240 112L254 70L282 82L272 114z'),
  flat('M242 111L255 73L279 83L270 112z', 184, 'class="cloth"'),
  cutLine(basketBody, 3.2),
  `<clipPath id="basket-clip"><path d="${basketBody}"/></clipPath>`,
  '<g clip-path="url(#basket-clip)">',
  flat('M204 108H290V196H204z', 186, 'class="wood"'),
  wash('soft5', [['M254 112H286V192H254z', 0.58]], [['M214 112H236V192H214z', 0.5]]),
  cutLine(basketWeave, 1.3),
  '</g>',
  cut('M204 106H290V116H204z'),
  flat('M206 108H288V114H206z', 208, 'class="wood"'),
  // Main reusable postal pouch laid flat on the left
  cut('M33 49H195V185H33z'),
  `<clipPath id="pouch-clip"><path d="${pouchBody}"/></clipPath>`,
  '<g clip-path="url(#pouch-clip)">',
  flat(pouchBody, 224, 'class="cloth"'),
  wash('soft5', [['M154 52H192V182H154z', 0.42], ['M36 164H192V182H36z', 0.35]], [['M40 56H126V96H40z', 0.62]]),
  // Folded Velcro top flap
  cut('M36 52H192L178 86H50z'),
  flat('M38 54H190L177 84H51z', 198, 'class="cloth"'),
  cutLine('M56 76H172', 1.4),
  // Clear address-slip window with reversible white cardboard card partly pulled out
  cut('M50 96H178V138H50z'),
  flat('M52 98H176V136H52z', 248, 'class="paper"'),
  cutLine('M62 110H148M62 118H132M62 126H110', 1.5),
  // Printed outer pouch barcode & tag number
  cut('M48 144H126V172H48z'),
  flat('M50 146H124V170H50z', 248, 'class="paper"'),
  cutLine(barcodeLines, 1.4),
  numerals(158, 165, 13, 'W-114', 28),
  '</g>',
  cutLine(pouchBody, 2.4),
  // Small USB audio memory stick resting in front of the pouch
  '<g transform="translate(154 196) rotate(-8)">',
  cut('M-28 -8H16V8H-28zM16 -5H30V5H16z'),
  flat('M-26 -6H14V6H-26z', 98, 'class="metal"'),
  flat('M16 -3.5H28.5V3.5H16z', 228, 'class="metal"'),
  bare('M-20 -2H6', 0.7),
  '</g>',
  // Reversible spare address card peeking out the top of the pouch
  '<g transform="translate(114 36) rotate(-4)">',
  cut('M-46 -16H46V16H-46z'),
  flat('M-44 -14H44V14H-44z', 248, 'class="paper"'),
  cutLine('M-34 -5H24M-34 3H12', 1.4),
  '</g>',
].join('');

const talkingPouchGrains = grainsFor({
  cloth: [(x, y) => (x + y) * 0.76, (x, y) => (x - y) * 0.76],
  wood: [(_, y) => y * 0.9, (x, y) => x + 2.2 * Math.sin(y / 12)],
  metal: [(x, y) => y + 0.01 * (x - 154) ** 2],
  paper: [(_, y) => y * 0.92],
});

/** A blood-bike courier pannier box on a rain-streaked depot bench beside a twin-antenna 4G failover router. */
const pannierBody = 'M30 62H168V186H30z';
const routerBody = 'M190 132H272V186H190z';
const rainStreaks = [24, 52, 80, 114, 148, 186, 224, 260]
  .map((x, i) => `M${x} ${8 + (i % 3) * 14}L${x - 14} ${52 + (i % 3) * 16}`)
  .join('');

const depotRelay = [
  SOFT,
  ground(64),
  glow(142, 92, 160, 118, 0.48),
  dim(268, 198, 116, 98, 0.56),
  // Night depot window with rain streaks behind
  flat('M16 14H280V146H16z', 54, 'class="stone"'),
  wash('soft5', [['M16 96H280V146H16z', 0.45]], [['M42 22H184V90H42z', 0.35]]),
  bare(rainStreaks, 0.45),
  cutLine('M16 14H280V146H16zM148 14V146', 2.4),
  // Wooden Mill Lane depot bench
  cut('M-16 148H312V228H-16z'),
  flat('M-16 150H312V228H-16z', 158, 'class="wood"'),
  wash('soft5', [['M-16 184H312V228H-16z', 0.52], ['M28 182H172V200H28z', 0.65], ['M188 182H276V198H188z', 0.62]]),
  cutLine('M-16 184H312M-16 208H312', 1.4),
  // Twin stubby 4G failover router antennae rising on the right
  cutLine('M206 132V74M256 132V74', 5.2),
  bare('M206 132V74M256 132V74', 0.72),
  cut('M201 70a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM251 70a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z'),
  // Standby 4G failover router box
  cut('M187 129H275V189H187z'),
  `<clipPath id="router-clip"><path d="${routerBody}"/></clipPath>`,
  '<g clip-path="url(#router-clip)">',
  flat(routerBody, 174, 'class="metal"'),
  wash('soft5', [['M242 132H272V186H242z', 0.54]], [['M192 134H224V162H192z', 0.65]]),
  cut('M198 144H264V164H198z'),
  flat('M200 146H262V162H200z', 52, 'class="stone"'),
  bare('M208 154a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM222 154a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM236 154a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z', 0.92),
  numerals(231, 179, 10.5, 'SIM-02', 26),
  '</g>',
  cutLine(routerBody, 2.2),
  // Motorcycle medical courier pannier box on the left
  cut('M27 59H171V189H27z'),
  `<clipPath id="pannier-clip"><path d="${pannierBody}"/></clipPath>`,
  '<g clip-path="url(#pannier-clip)">',
  flat(pannierBody, 214, 'class="metal"'),
  wash('soft5', [['M132 62H168V186H132z', 0.56], ['M30 164H168V186H30z', 0.42]], [['M34 66H94V146H34z', 0.68]]),
  // Reflective high-vis chequer band across the lid
  flat('M30 62H168V92H30z', 184, 'class="cloth"'),
  cut('M36 68H54V84H36zM72 68H90V84H72zM108 68H126V84H108zM144 68H162V84H144z'),
  cutLine('M30 92H168', 2.4),
  // Steel clasp latches
  cut('M54 86H68V104H54zM130 86H144V104H130z'),
  flat('M56 88H66V102H56zM132 88H142V102H132z', 238, 'class="metal"'),
  // Stencilled relay plate on the front of the box
  cut('M48 116H150V164H48z'),
  flat('M50 118H148V162H50z', 246, 'class="paper"'),
  numerals(99, 137, 13, '03:18', 24),
  numerals(99, 154, 11, '214', 28),
  '</g>',
  cutLine(pannierBody, 2.4),
  // Carry handle atop the pannier
  cutLine('M74 60V46H124V60', 4.6),
  bare('M74 60V46H124V60', 0.7),
].join('');

const depotRelayGrains = grainsFor({
  metal: [(x, y) => y + 0.008 * (x - 99) ** 2, (x) => (x - 99) * 0.9],
  wood: [(_, y) => y * 0.92, (x, y) => x + 2.2 * Math.sin(y / 12)],
  stone: [(_, y) => y * 0.95, (x) => x * 0.95],
  cloth: [(x, y) => (x + y) * 0.8],
  paper: [(_, y) => y * 0.9],
});

/** A credit-union passbook open beside an embossed Class B share certificate and brass boiler dial. */
const passbookLeft = 'M26 78H106V190H26z';
const passbookRight = 'M106 78H186V190H106z';
const boilerTicks = [195, 225, 255, 285, 315, 345]
  .map((deg) => {
    const a = (deg * Math.PI) / 180;
    return `M${(242 + Math.cos(a) * 16).toFixed(1)} ${(80 + Math.sin(a) * 16).toFixed(1)}L${(242 + Math.cos(a) * 23).toFixed(1)} ${(80 + Math.sin(a) * 23).toFixed(1)}`;
  })
  .join('');

const creditPassbook = [
  SOFT,
  ground(198),
  glow(118, 84, 164, 120, 0.58),
  dim(264, 198, 120, 96, 0.54),
  // Counter wood behind and beneath
  flat('M0 152H296V226H0z', 162, 'class="wood"'),
  wash('soft5', [['M0 186H296V226H0z', 0.48], ['M22 186H192V204H22z', 0.65], ['M202 184H280V200H202z', 0.58]]),
  cutLine('M0 152H296M0 186H296', 1.5),
  // Folded embossed Class B share certificate standing behind the passbook
  '<g transform="translate(132 54) rotate(-5)">',
  cut('M-64 -34H64V34H-64z'),
  flat('M-62 -32H62V32H-62z', 242, 'class="paper"'),
  cutLine('M-56 -26H56V26H-56z', 1.2),
  numerals(0, -4, 12, 'CLASS B', 28),
  numerals(0, 14, 11.5, '4,000', 28),
  '</g>',
  // Brass boiler pressure dial standing on the right
  cut('M236 112H248V188H236z'),
  flat('M238 114H246V186H238z', 176, 'class="metal"'),
  cut('M220 182H264V192H220z'),
  flat('M222 184H262V190H222z', 152, 'class="metal"'),
  cut('M242 46a34 34 0 1 0 0 68a34 34 0 1 0 0 -68z'),
  flat('M242 48a32 32 0 1 0 0 64a32 32 0 1 0 0 -64z', 184, 'class="metal"'),
  cut('M242 54a26 26 0 1 0 0 52a26 26 0 1 0 0 -52z'),
  flat('M242 55.5a24.5 24.5 0 1 0 0 49a24.5 24.5 0 1 0 0 -49z', 248, 'class="paper"'),
  cutLine(boilerTicks, 1.5),
  cutLine('M242 80L258 68', 2.4),
  cut('M242 76.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0 -7z'),
  // Open cloth-bound credit-union passbook on the left
  cut('M22 74H190V194H22z'),
  flat('M24 76H188V192H24z', 112, 'class="cloth"'),
  flat(passbookLeft, 244, 'class="paper"'),
  flat(passbookRight, 236, 'class="paper"'),
  wash('soft2', [['M98 78H114V190H98z', 0.42], ['M156 78H186V190H156z', 0.25]]),
  cutLine('M106 76V192', 2.2),
  // Left page: account holder header & ruled lines
  numerals(66, 102, 10.5, '000014', 26),
  cutLine('M34 114H98M34 128H98M34 142H98M34 156H98M34 170H84', 1.2),
  // Right page: £9,999 ledger column and stamp
  numerals(146, 102, 11.5, '9,999', 26),
  cutLine('M114 114H178M114 128H178M114 142H178', 1.2),
  '<g transform="translate(146 164) rotate(-8)">',
  cut('M-26 -11H26V11H-26z'),
  flat('M-24.5 -9.5H24.5V9.5H-24.5z', 248, 'class="paper"'),
  numerals(0, 4, 9.5, 'UAT-14', 28),
  '</g>',
].join('');

const creditPassbookGrains = grainsFor({
  wood: [(_, y) => y * 0.92, (x, y) => x + 2 * Math.sin(y / 11)],
  metal: [(x, y) => y + 0.008 * (x - 242) ** 2, (x) => (x - 242) * 0.9],
  cloth: [(x, y) => (x + y) * 0.8],
  paper: [(_, y) => y * 0.9],
});

/** A digital telecare alarm hub and neck pendant on a hallway table beside a 1994 brass copper-line jack and red pull-cord. */
const hubShell = 'M36 92H176L186 186H26z';
const jackPlate = 'M208 42H268V116H208z';

const telecareHub = [
  SOFT,
  ground(196),
  glow(112, 84, 160, 120, 0.56),
  dim(266, 196, 122, 98, 0.54),
  // Hallway plaster wall & dado rail behind
  flat('M0 0H296V154H0z', 226, 'class="stone"'),
  wash('soft5', [['M224 0H296V154H224z', 0.32]], [['M20 12H168V92H20z', 0.45]]),
  cutLine('M0 128H296', 2),
  // Oak hallway table surface
  cut('M-16 152H312V228H-16z'),
  flat('M-16 154H312V228H-16z', 162, 'class="wood"'),
  wash('soft5', [['M-16 186H312V228H-16z', 0.48], ['M24 184H190V204H24z', 0.65], ['M204 184H280V200H204z', 0.55]]),
  cutLine('M-16 186H312M-16 208H312', 1.4),
  // 1994 copper PSTN telephone wall socket on the right wall
  cut('M205 39H271V119H205z'),
  flat(jackPlate, 198, 'class="metal"'),
  wash('soft2', [['M246 42H268V116H246z', 0.48]], [['M210 44H232V84H210z', 0.65]]),
  cut('M226 64H250V86H226z'),
  flat('M228 66H248V84H228z', 48, 'class="stone"'),
  numerals(238, 106, 9, 'MBK-01', 26),
  // Coiled copper telephone cord dropping from wall jack to behind the table
  cutLine('M238 86C238 118 224 128 242 146C254 158 248 172 232 184', 3.4),
  // Emergency red pull-cord and triangular tassel hanging down the far left
  cutLine('M22 0V116', 3.4),
  bare('M22 0V116', 0.65),
  cut('M11 116H33L28 144H16z'),
  flat('M13 118H31L26.5 142H17.5z', 102, 'class="cloth"'),
  // Main digital telecare home hub resting on the left of the hall table
  cutLine(hubShell, 3.4),
  `<clipPath id="hub-clip"><path d="${hubShell}"/></clipPath>`,
  '<g clip-path="url(#hub-clip)">',
  flat('M22 88H190V190H22z', 236, 'class="paper"'),
  wash('soft5', [['M144 92H186V186H144z', 0.44], ['M26 164H186V186H26z', 0.36]], [['M38 96H120V136H38z', 0.62]]),
  // Speaker grille lines across top half of hub
  cutLine([104, 111, 118, 125].map((y) => `M48 ${y}H164`).join(''), 1.3),
  // Large recessed circular emergency button in the lower centre
  cut('M106 134a22 22 0 1 0 0 44a22 22 0 1 0 0 -44z'),
  flat('M106 136a20 20 0 1 0 0 40a20 20 0 1 0 0 -40z', 118, 'class="cloth"'),
  bare('M94 146a14 14 0 0 1 20 -6', 0.72),
  numerals(106, 161, 10, '11s', 248),
  // Small side SIM-tray label badge
  cut('M140 144H174V164H140z'),
  flat('M141.5 145.5H172.5V162.5H141.5z', 248, 'class="paper"'),
  numerals(157, 158, 8.5, 'ROAM', 28),
  '</g>',
  // Stubby cellular aerial rising from the back of the hub
  cutLine('M162 92V48', 4.6),
  bare('M162 92V48', 0.7),
  cut('M157 44a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z'),
  // Small circular neck pendant on braided cord resting in front right
  cutLine('M198 178C208 164 234 162 248 176C260 188 242 204 222 196', 2.4),
  cut('M226 166a16 16 0 1 0 0 32a16 16 0 1 0 0 -32z'),
  flat('M226 168a14 14 0 1 0 0 28a14 14 0 1 0 0 -28z', 242, 'class="paper"'),
  cut('M226 174a8 8 0 1 0 0 16a8 8 0 1 0 0 -16z'),
  flat('M226 175.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0 -13z', 112, 'class="cloth"'),
].join('');

const telecareHubGrains = grainsFor({
  wood: [(_, y) => y * 0.92, (x, y) => x + 2.2 * Math.sin(y / 11)],
  metal: [(x, y) => y + 0.008 * (x - 238) ** 2, (x) => (x - 238) * 0.9],
  stone: [(_, y) => y * 0.96, (x) => x * 0.96],
  cloth: [(x, y) => (x + y) * 0.8],
  paper: [(_, y) => y * 0.9],
});

/** A divided oak mediation table with two latched caucus folders (A and B), a jointly signed settlement slip, green fountain pen and leylandii sprig. */
const folderA = 'M22 86H118V184H22z';
const folderB = 'M178 86H274V184H178z';
const dividerWall = 'M136 22H160V194H136z';

const mediationTable = [
  SOFT,
  ground(196),
  glow(148, 72, 168, 122, 0.56),
  dim(268, 198, 120, 96, 0.54),
  // Corn Hall panelled wall behind the table
  flat('M0 0H296V146H0z', 216, 'class="stone"'),
  cutLine('M24 14H120V132H24zM176 14H272V132H176z', 1.4),
  // Broad oak mediation table surface
  cut('M-16 144H312V228H-16z'),
  flat('M-16 146H312V228H-16z', 160, 'class="wood"'),
  wash('soft5', [['M-16 184H312V228H-16z', 0.48], ['M18 182H122V200H18z', 0.62], ['M174 182H278V200H174z', 0.62]]),
  cutLine('M-16 184H312M-16 208H312', 1.5),
  // Party A latched caucus folder on the left
  cut('M19 83H121V187H19z'),
  flat(folderA, 136, 'class="cloth"'),
  wash('soft5', [['M94 86H118V184H94z', 0.48]], [['M24 90H66V150H24z', 0.45]]),
  cut('M36 102H104V142H36z'),
  flat('M38 104H102V140H38z', 246, 'class="paper"'),
  numerals(70, 127, 15, 'A', 26),
  cut('M58 158H82V172H58z'),
  flat('M60 160H80V170H60z', 196, 'class="metal"'),
  // Party B latched caucus folder on the right
  cut('M175 83H277V187H175z'),
  flat(folderB, 146, 'class="cloth"'),
  wash('soft5', [['M250 86H274V184H250z', 0.48]], [['M180 90H222V150H180z', 0.45]]),
  cut('M192 102H260V142H192z'),
  flat('M194 104H258V140H194z', 246, 'class="paper"'),
  numerals(226, 127, 15, 'B', 26),
  cut('M214 158H238V172H214z'),
  flat('M216 160H236V170H216z', 196, 'class="metal"'),
  // Tall oak party-separation divider wall standing down the centre
  cut('M133 19H163V197H133z'),
  flat(dividerWall, 126, 'class="wood"'),
  wash('soft2', [['M150 22H160V194H150z', 0.56]], [['M138 24H144V190H138z', 0.62]]),
  cutLine('M148 22V194', 1.3),
  // Jointly signed settlement slip pinned cleanly across the top centre slot
  '<g transform="translate(148 56) rotate(-3)">',
  cut('M-46 -22H46V22H-46z'),
  flat('M-44 -20H44V20H-44z', 248, 'class="paper"'),
  cutLine('M-34 -8H34M-34 0H24', 1.4),
  numerals(0, 14, 9.5, '6 FT · #412', 26),
  '</g>',
  // Malcolm’s fountain pen resting diagonally across the foreground table
  '<g transform="translate(148 202) rotate(-5)">',
  cut('M-64 -6H46L64 0L46 6H-64z'),
  flat('M-62 -4.5H44V4.5H-62z', 94, 'class="metal"'),
  flat('M44 -3.5L60 0L44 3.5z', 228, 'class="metal"'),
  bare('M-54 -1.5H32', 0.72),
  '</g>',
].join('');

const mediationTableGrains = grainsFor({
  wood: [(_, y) => y * 0.92, (x, y) => x + 2 * Math.sin(y / 12)],
  metal: [(x, y) => y + 0.009 * (x - 148) ** 2],
  stone: [(_, y) => y * 0.96, (x) => x * 0.96],
  cloth: [(x, y) => (x + y) * 0.78],
  paper: [(_, y) => y * 0.9],
});

export const COVERS: Record<string, Cover> = {
  'bellstock-pullcord-2028': { art: belfryBell, piece: [92, 64, 114, 44, -2], grains: belfryGrains },
  'cobbletrack-laneslip-2028': { art: greenhouseBooks, piece: [88, 72, 118, 42, 2], grains: greenhouseGrains },
  'cisternwick-weirtally-2028': { art: plantRoomCabinet, piece: [86, 62, 116, 44, -2], grains: plantRoomGrains },
  'brimwick-pouchtally-2028': { art: talkingPouch, piece: [84, 68, 120, 44, 2], grains: talkingPouchGrains },
  'whinshaw-spokeward-2028': { art: depotRelay, piece: [86, 66, 118, 44, -2], grains: depotRelayGrains },
  'oatshaw-cofferwick-2028': { art: creditPassbook, piece: [88, 70, 116, 44, 2], grains: creditPassbookGrains },
  'marrowbeck-cradlebell-2028': { art: telecareHub, piece: [84, 68, 118, 44, -2], grains: telecareHubGrains },
  'woldshire-mootfolio-2028': { art: mediationTable, piece: [88, 66, 116, 44, 2], grains: mediationTableGrains },
};
