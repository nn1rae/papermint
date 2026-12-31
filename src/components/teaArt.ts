import type { Grain } from '../engine/engrave';
import { NOOR, SELWYN, WILBUR, type Colleague } from '../engine/career';
import { bare, cut, cutLine, dim, flat, ground, KINDS, nib, oval, shaded, wash, type Kind } from './artKit';
import { grainsOf, portraitArt, portraitGround, SOFT } from './portraitArt';

/**
 * What you see when somebody asks you to tea, in the order of INVITATIONS. Nobody wrote the invitation, so it has no
 * paper: it is a picture of the moment. Somebody who has gone out is not in it.
 */
interface TeaPicture {
  /** `lit` is for light lines on the dark room. Without it, the picture is printed in ink on a sheet. */
  art: (lit: boolean) => string;
  viewBox: string;
  grains: readonly (Grain | null)[];
  /** A person fades out all round, and a thing only at the edge of the picture. */
  isPerson?: true;
}

const count = <T>(n: number, each: (i: number) => T) => Array.from({ length: n }, (_, i) => each(i));
const kind = (name: Kind, shapes: string) => `<g class="${name}">${shapes}</g>`;
const placed = (x: number, y: number, size: number, shapes: string, turn = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${shapes}</g>`;
/** The other way round */
const turned = (shapes: string) => `<g transform="scale(-1 1)">${shapes}</g>`;

const wood = (d: string, tone: number) => kind('wood', shaded(d, tone, 'side', 0.6)) + cutLine(d, 1);
const paper = (d: string, tone = 246) => kind('paper', flat(d, tone)) + cutLine(d, 1.2);

const RIM = 'M-26-20H26C26 4 20 22 12 26H-12C-20 22-26 4-26-20z';
const HANDLE = 'M24-10C42-14 44 14 19 14';
/** A cup from the canteen, with one dark band */
const CUP =
  cutLine(HANDLE, 7) + `<path d="${HANDLE}" fill="none" stroke="#f00" stroke-width="3.8"/>` +
  kind('stone', flat(RIM, 250)) +
  wash('soft2', [['M10-18H26C26 4 20 22 12 26H4C12 16 14 0 10-18z', 0.6]]) +
  cutLine(RIM, 1.4) + cut('M-25.4-9H25.4L24.4-2.6H-24.4z') + bare('M-24.6-6.6H24.6L24.4-5.4H-24.4z') +
  bare(oval(0, -20, 26, 6)) + cutLine(oval(0, -20, 26, 6), 1.3) + cut(oval(0, -19.2, 22, 3.9)) + bare(nib(-14, -18.6, -2, -16.6, 12, -18.4, 0.9));
const STEAM = bare(nib(-7, -31, -17, -46, -6, -62, 2.2) + nib(5, -31, 15, -48, 4, -68, 2.4));

/** Four fingers from the left, round something, with a sleeve or without */
const fingers = (tone: number) =>
  kind('skin', flat('M-42 12C-38 0-30-7-21-9L-15 24C-22 30-30 33-36 34z', tone) + count(4, (i) => {
    const [y, end] = [-8 + i * 8.6, 8 - i * 1.6];
    return flat(`M-24 ${y}C-14 ${y - 5} 0 ${y - 4} ${end} ${y - 1}C${end + 4} ${y + 1} ${end + 3} ${y + 6.4} ${end - 2} ${y + 7}C-4 ${y + 7}-16 ${y + 8}-24 ${y + 9}z`, tone + 14);
  }).join('')) +
  count(4, (i) => cut(nib(-24, 0.6 + i * 8.6, -8, -2 + i * 8.6, 7 - i * 1.6, -0.6 + i * 8.6, 1.5)) +
    bare(nib(4 - i * 1.6, -7.8 + i * 8.6, 9 - i * 1.6, -6.2 + i * 8.6, 7 - i * 1.6, -3 + i * 8.6, 1), 0.8)).join('') +
  cutLine('M-24-8C-14-13 0-12 8-9C12-7 11-1.6 6-1', 0.8);
const SLEEVE = kind('cloth', flat('M-66 64C-64 36-52 20-36 10L-19 34C-28 46-34 62-34 86H-66z', 90)) + cutLine('M-36 10L-19 34', 1);

const sits = ({ look }: Colleague, over: string, glance?: readonly [number, boolean]) => () => portraitGround(look) + portraitArt(look, { glance, over });
const room = (lit: boolean) => SOFT + ground(lit ? 6 : 255);

/** On the floor, under whatever stands there */
const shadow = (lit: boolean, x: number, y: number, rx: number) => (lit ? '' : dim(x, y, rx, 9, 0.7));

const FEET = wood('M34 226H47L43 290H35z', 170) + wood('M173 226H186L185 290H177z', 130);
const SEAT = wood('M62 180L30 214H190L158 180z', 238) + wood('M30 214H190V226H30z', 150);
const slats = (d: readonly string[]) => d.map((slat) => wood(slat, 215)).join('');
const KITCHEN_CHAIR =
  wood('M48 44C50 34 60 34 62 44L68 184H54z', 200) + wood('M158 44C160 34 170 34 172 44L166 184H152z', 150) +
  slats(['M58 54H162V76H58z', 'M60 98H160V114H60z']) + FEET + SEAT;
/** Wilbur's own. It is also the chair at your desk on the days when he lends it. */
const HIS_CHAIR =
  slats(count(5, (i) => `M${76 + i * 15} 66h6l${(i - 2) * -0.6} 116h-6z`)) +
  wood('M42 58C48 88 54 140 58 184H68C64 140 58 90 54 56z', 200) + wood('M178 58C172 88 166 140 162 184H152C156 140 162 90 166 56z', 150) +
  wood('M36 50C60 30 160 30 184 50L180 74C156 58 64 58 40 74z', 232) + bare(nib(60, 48, 110, 36, 160, 48, 1.6)) + FEET + SEAT;

const BAG = 'M74 112C70 130 62 168 66 202C90 209 130 209 154 202C158 168 150 130 146 112C130 118 90 118 74 112z';
const RAIL = (from: number, to: number, y: number) => cutLine(`M${from} ${y}H${to}`, 7) + `<path d="M${from} ${y}H${to}" stroke="#f00" stroke-width="5" stroke-linecap="round"/>`;
const SEED: readonly (readonly [number, number])[] = [[168, 206], [176, 210], [56, 210], [48, 206], [182, 205], [162, 211]];
const letters = (x: number, y: number, size: number, text: string) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${size}" fill="#00f">${text}</text>`;
const BAG_OF_SEED =
  kind('paper', shaded(BAG, 246, 'side', 0.6) + flat('M74 112C80 98 140 98 146 112C130 119 90 119 74 112z', 150)) +
  cutLine(`${BAG}M74 112C80 98 140 98 146 112`, 1.4) +
  wash('soft2', [[nib(84, 122, 92, 150, 78, 194, 4), 0.35], [nib(140, 122, 130, 160, 145, 194, 5), 0.4]]) +
  bare('M80 138H140V180H80z') + cutLine('M80 138H140V180H80z', 1.2) + letters(110, 155, 12.5, 'FOR THE') + letters(110, 172, 14, 'PLANT') +
  cut(count(24, (i) => oval(86 + ((i * 37) % 50), 107 + ((i * 13) % 5), 2.2, 1.5)).join('') + SEED.map(([x, y]) => oval(x, y, 2.4, 1.6)).join(''));

const NEAR_END = 'M64 38C78 28 108 28 120 38C126 76 124 136 118 200H82C88 144 82 92 64 76z';
const FAR_END = 'M112 38C126 28 146 32 152 44C156 88 152 128 154 166H126C130 120 124 80 112 58z';
const stripes = (left: number, right: number, from: number) => cut(count(4, (i) => `M${left} ${from + i * 10}H${right}v4.6H${left}z`).join(''));
const SCARF =
  kind('cloth', flat(FAR_END, 150)) + cutLine(FAR_END, 1.3) + stripes(127, 153.6, 122) +
  kind('cloth', flat(NEAR_END, 240)) + wash('soft2', [[nib(110, 42, 121, 110, 112, 196, 7), 0.5], [nib(82, 48, 98, 110, 90, 190, 4), 0.3]]) +
  cutLine(NEAR_END, 1.4) + stripes(85, 119, 154) +
  bare(count(9, (i) => nib(84 + i * 4.1, 200, 84 + i * 4.1, 207, 83 + i * 4.3, 214, 1.8)).join('') + count(7, (i) => nib(128 + i * 4, 166, 128 + i * 4, 172, 127 + i * 4.2, 178, 1.6)).join('')) +
  cutLine(count(9, (i) => `M${86 + i * 4} 200v13`).join('') + count(6, (i) => `M${130 + i * 4} 166v11`).join(''), 0.7);

const STAIRS = count(5, (i) => {
  const [x, y] = [-60 + i * 62, 316 - i * 48];
  return wood(`M${x} ${y}H400V${y + 9}H${x}z`, 236) + kind('stone', flat(`M${x + 6} ${y + 9}H400V${y + 48}H${x + 6}z`, 70)) + cutLine(`M${x + 6} ${y + 9}V${y + 48}`, 1);
}).reverse().join('');

const BIRD = 'M64 168C86 164 112 176 126 194L166 212 162 221 122 212C104 220 80 220 60 210z';
/** Only its tail is in the picture. She will not say what is outside. */
const WINDOW = (lit: boolean) => [
  wood('M34 26H206V46H34z', 190), wood('M34 46H48V226H34z', 210), wood('M192 46H206V226H192z', 150),
  kind('ground', flat('M48 46H192V226H48z', lit ? 240 : 226)),
  wood('M115 46H125V226H115z', 220), wood('M48 128H192V138H48z', 220),
  // The bird
  cut('M92 210h2.6v16h-2.6zM87 224.4h12v2.2h-12z'),
  kind('hair', flat(BIRD, lit ? 70 : 110)), wash('soft2', [[nib(70, 212, 96, 216, 118, 208, 7), 0.5]], [[nib(78, 176, 100, 180, 118, 194, 5), 0.5]]),
  cutLine(`${BIRD}M74 186C94 184 116 192 134 206M80 194C98 194 116 200 132 208M126 197L160 214M122 203L157 217.6`, 1.3),
  cut('M116 192C122 193 130 198 137 205L133 208C127 202 121 198 114 196z'),
  // The curtain that hides the rest of it
  kind('cloth', flat('M26 34H84C80 90 88 150 78 232H22C28 160 22 90 26 34z', 200)),
  wash('soft2', [[nib(44, 40, 50, 130, 40, 230, 6), 0.55], [nib(68, 40, 62, 130, 66, 230, 6), 0.55]]),
  cutLine('M84 34C80 90 88 150 78 232M26 34C22 90 28 160 22 232M40 40C46 120 36 180 38 230M60 40C54 120 62 180 58 230', 1.1),
  RAIL(12, 222, 33),
  wood('M10 226H226V242H10z', 240),
  cut(count(17, (i) => oval(104 + ((i * 41) % 96), 222 + ((i * 7) % 6) * 0.7, 2.6, 1.7)).join('')),
].join('');

const PENCIL = cutLine('M0 0H70', 9.4) + `<path d="M1 0H69" fill="none" stroke="#f00" stroke-width="7"/>` +
  cutLine('M2-1.2H68M2 1.4H68', 0.7) + bare('M70-3.6L84 0 70 3.6z') + cutLine('M70-3.6L84 0 70 3.6z', 1) + cut('M79-1.4L85 0 79 1.4z') + cut('M-6-4.4H2V4.4H-6z') + bare('M-4.6-3H-1V3H-4.6z');
const DOOR = (lit: boolean) => [
  kind('stone', flat('M40 10H176V190H40z', lit ? 236 : 130)), wood('M28-2H188V12H28zM28 12H42V192H28zM174 12H188V192H174z', 180),
  wood('M42 12L112 28V212L42 192z', 120), cutLine('M54 34L100 44V104L54 98zM54 116L100 124V190L54 176z', 1.5), bare(oval(104, 122, 3.4, 3.4)),
  // The boards
  kind('wood', flat('M-60 192H42L112 212 174 192H300V300H-60z', lit ? 44 : 214)), cutLine('M-60 192H42M174 192H300M10 192L-40 300M60 197L38 300M112 212V300M160 197L184 300M206 192L256 300', 1),
  ...([[126, 204, 24], [92, 232, -12], [142, 244, 8], [34, 262, 16], [120, 276, -6]] as const).map(([x, y, turn]) => placed(x, y, 0.92, PENCIL, turn)),
].join('');

const CHIPS: readonly (readonly [number, number, number])[] = [[-44, -10, 20], [-36, 2, -14], [-20, -14, 40], [-30, 12, 6], [-14, 6, -36], [-46, 8, 60], [-8, -8, 12], [-24, -2, 80]];
const EGG = 'M12-6C14-18 34-20 44-12C56-8 58 6 46 11C36 20 20 16 14 10C4 6 6-2 12-6z';
const PLATE =
  bare(oval(0, 4, 78, 32)) + cutLine(oval(0, 4, 78, 32), 1.4) + kind('stone', flat(oval(0, 0, 78, 31), 246)) + cutLine(oval(0, 0, 78, 31) + oval(0, 0, 60, 22), 1.1) +
  CHIPS.map(([x, y, turn]) => placed(x, y, 1, kind('wood', flat('M-15-4H15V4H-15z', 190)) + cutLine('M-15-4H15V4H-15z', 1.3) + bare('M-13-2.6H13V-0.6H-13z'), turn)).join('') +
  bare(EGG) + cutLine(EGG, 1.2) + kind('metal', shaded(oval(31, -2, 11, 8), 130, 'ball', 0.8)) + bare(nib(24, -5, 28, -9, 34, -8, 1.8));
const BOTTLE = 'M-13 60V6C-13-6-6-8-6-20V-30H6V-20C6-8 13-6 13 6V60z';
const VINEGAR = kind('metal', shaded(BOTTLE, 190, 'side', 0.8)) + cutLine(BOTTLE, 1.3) + bare('M-7-39H7V-29H-7z') + cutLine('M-7-39H7V-29H-7zM-3-38V-30M3-38V-30', 1.1) + bare('M-12 14H12V42H-12z') + cutLine('M-12 14H12V42H-12zM-8 22H8M-8 28H8M-8 34H4', 1.1);
const TINES = 'M-1.8 4L-2.6 54H2.6L1.8 4C2.4 1 6-1 6.4-7V-25H4.2V-9H1.1V-25H-1.1V-9H-4.2V-25H-6.4V-7C-6-1-2.4 1-1.8 4z';
const FORK = bare(TINES) + cutLine(TINES, 1);

/** Out of the rim of the one that somebody likes */
const CHIP = (lit: boolean) => {
  const notch = 'M-19-24.6L-15.6-15.4-11.6-17.4-8-25.800z';
  return lit ? cut(notch) : `<path d="${notch}" fill="#f00"/>` + cutLine('M-19-24L-15.6-15.4-11.6-17.4-8-25', 1.3);
};
const TOWEL = 'M150 34H214C210 80 218 120 212 164H152C158 120 148 80 150 34z';
const SINK = (lit: boolean) => [
  RAIL(8, 226, 33),
  kind('cloth', flat(TOWEL, 236)), wash('soft2', [[nib(168, 40, 174, 100, 166, 162, 5), 0.4], [nib(196, 40, 190, 100, 200, 162, 5), 0.4]]), cutLine(TOWEL, 1.3),
  cut('M155 134H215L214.6 139H155.400zM154.6 144H214L213.6 147H154.400z'),
  ...count(2, (i) => placed(48 + i * 62, 132, 0.98, CUP)), ...count(3, (i) => placed(40 + i * 66, 212, 1.1, CUP + (i === 1 ? CHIP(lit) : ''))),
  wood('M-6 240H230V252H-6z', 230), cutLine(count(13, (i) => `M${6 + i * 18} 252V262`).join(''), 2),
].join('');

const RAIN = (lit: boolean) => {
  const drops = count(58, (i) => {
    const [x, y, long] = [-30 + ((i * 67) % 250), 4 + ((i * 101) % 262), 15 + ((i * 7) % 13)];
    // It falls behind his head.
    return Math.abs(x - 100) < 44 && y > 22 && y < 158 ? '' : nib(x, y, x - 1.5, y + long / 2, x - 4, y + long, lit ? 1.5 : 1.3);
  }).join('');
  return (lit ? bare : cut)(drops) + bare(nib(46, 184, 58, 177, 72, 172, 1.8) + nib(148, 176, 164, 182, 178, 190, 1.8));
};

const scrawl = (x: number, y: number, loops: number) => `M${x} ${y}q3-9 5.6-1${'t5.6 0'.repeat(loops)}`;
const NOTEBOOK = [
  paper('M112 78C84 62 40 62 12 74L-4 220C32 206 78 208 110 226z', 252), paper('M112 78C140 62 184 62 212 74L228 220C192 206 146 208 110 226z', 236),
  wash('soft2', [[nib(105, 80, 101, 150, 102, 222, 9), 0.4], [nib(119, 80, 123, 150, 120, 222, 9), 0.5]]),
  cutLine('M-4 220L-6 230C32 216 78 218 110 236C146 218 192 216 230 230L228 220', 1.3),
  cutLine([[24, 92, 11], [22, 112, 8], [20, 132, 11], [18, 152, 5], [16, 180, 10], [130, 94, 10], [130, 114, 12], [132, 134, 6]].map(([x, y, n]) => scrawl(x, y, n)).join(''), 1.7),
  // Three sources, joined up, and one that he has gone round twice
  cutLine(`${oval(150, 176, 10, 7)}${oval(196, 164, 10, 7)}${oval(188, 194, 11, 8)}${oval(188.6, 193, 13.4, 9.6)}M160 174L186 166M158 181L177 190`, 1.6),
  placed(66, 252, 1.15, PENCIL, -9),
].join('');

const KITCHEN_DOOR =
  wood('M132-20H260V310H132z', 176) + wash('soft2', [[nib(128, -10, 126, 150, 128, 300, 7), 0.7]]) + cut('M131-20H133.4V310H131z') +
  cutLine('M152 30H200V136H152zM152 158H200V290H152z', 1.6) + bare('M154 32H198V34H154zM154 160H198V162H154z') +
  placed(146, 176, 1.12, fingers(196));

const FACE = [98, 56, 47] as const;
const CLOCK = (lit: boolean) => {
  const [x, y, r] = FACE;
  const spoke = (turn: number, from: number, to: number, w: number) => {
    const a = (turn * Math.PI) / 180;
    return cutLine(`M${x + Math.sin(a) * from} ${y - Math.cos(a) * from}L${x + Math.sin(a) * to} ${y - Math.cos(a) * to}`, w);
  };
  return kind('wood', shaded(oval(x, y, r + 9, r + 9), lit ? 190 : 120, 'ball', 0.7)) + cutLine(oval(x, y, r + 9, r + 9), 1.4) + bare(oval(x, y, r, r)) + cutLine(oval(x, y, r, r), 1.6) +
    count(12, (i) => spoke(i * 30, r - 9, r - 3, i % 3 ? 1.6 : 3.4)).join('') + spoke(167, -6, 25, 3.8) + spoke(204, -8, 37, 2.4) + cut(oval(x, y, 3.6, 3.6));
};
const UNDER_THE_CLOCK = [22, 98, 0.72] as const;

/** Down the grain, over the cloth, and round the china */
const THINGS: Partial<Record<Kind, Grain>> = {
  wood: [(x, y) => y * 0.86 + x * 0.3 + 1.2 * Math.sin(x / 17), (x, y) => x * 0.9 - y * 0.24],
  cloth: [(x, y) => y * 0.92 + 2.4 * Math.sin(x / 13), (x, y) => x + 2 * Math.sin(y / 23)],
  stone: [(x, y) => y + 0.004 * (x - 100) ** 2, (x, y) => x * 0.94 + y * 0.2],
};
const things = KINDS.map((name) => THINGS[name] ?? null);
/** People and things in one picture */
const both = (grains: readonly (Grain | null)[]) => KINDS.map((_, i) => grains[i] ?? things[i]);
const onFloor = '-34 18 288 288';

export const TEA_PICTURES: readonly TeaPicture[] = [
  {
    art: sits(WILBUR, placed(50, 216, 1.3, turned(CUP) + STEAM) + placed(162, 220, 1.3, CUP + STEAM) + placed(44, 218, 1.15, SLEEVE + fingers(136)) + `<g transform="translate(168 222) scale(-1.15 1.15)">${SLEEVE}${fingers(136)}</g>`, [2, false]),
    viewBox: '-22 22 252 262', grains: both(grainsOf(WILBUR.look)), isPerson: true,
  },
  { art: (lit) => room(lit) + shadow(lit, 110, 288, 100) + KITCHEN_CHAIR + BAG_OF_SEED, viewBox: onFloor, grains: things },
  { art: (lit) => room(lit) + shadow(lit, 110, 288, 100) + HIS_CHAIR + SCARF, viewBox: onFloor, grains: things },
  {
    art: (lit) => room(lit) + STAIRS + placed(48, 6, 0.74, HIS_CHAIR + placed(82, 176, 0.86, CUP + STEAM) + placed(140, 182, 0.86, CUP + STEAM)),
    viewBox: '-34 -6 288 288', grains: things,
  },
  { art: (lit) => room(lit) + WINDOW(lit), viewBox: '-26 -6 288 288', grains: things },
  { art: (lit) => room(lit) + DOOR(lit), viewBox: '-34 10 288 288', grains: things },
  {
    art: (lit) => room(lit) + placed(196, 78, 1.1, VINEGAR) + placed(88, 108, 1.14, PLATE) + placed(120, 206, 1.24, PLATE) + placed(8, 196, 1.2, FORK, -12) + placed(-10, 116, 1, FORK, -10),
    viewBox: '-34 8 288 288', grains: things,
  },
  { art: (lit) => room(lit) + SINK(lit), viewBox: '-32 2 288 288', grains: things },
  { art: (lit) => sits(SELWYN, RAIN(lit), [0.4, true])(), viewBox: '-22 14 246 256', grains: both(grainsOf(SELWYN.look)), isPerson: true },
  { art: (lit) => room(lit) + NOTEBOOK, viewBox: '-32 10 288 288', grains: things },
  { art: sits(NOOR, KITCHEN_DOOR, [-2.5, false]), viewBox: '-22 14 246 256', grains: both(grainsOf(NOOR.look)), isPerson: true },
  {
    art: (lit) => portraitGround(SELWYN.look) + CLOCK(lit) + placed(...UNDER_THE_CLOCK, portraitArt(SELWYN.look, { glance: [0.4, true] })),
    viewBox: '-28 -4 256 266', grains: both(grainsOf(SELWYN.look, false, UNDER_THE_CLOCK)), isPerson: true,
  },
];
