import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

/** Where the fan opens from */
const [CX, CY] = [128, 158];
const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
const onFan = (turn: number, far: number) => [CX + far * Math.sin(turn), CY - far * Math.cos(turn)] as const;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** The rows of the fan: how far out, how many, how wide it opens and the size of an eye */
const ROWS = [[112, 17, 104, 1], [89, 14, 99, 0.86], [67, 11, 94, 0.72], [48, 8, 86, 0.56]] as const;
const eyes = ROWS.flatMap(([far, count, wide, size]) => Array.from({ length: count }, (_, i) => ({ far, size, turn: rad(-wide + (2 * wide * i) / (count - 1)) })));

const edge = Array.from({ length: 105 }, (_, i) => {
  const turn = rad(-112 + (224 * i) / 104);
  const [x, y] = onFan(turn, 123 + 3 * Math.cos((i / 104) * Math.PI * 34));
  return `L${x.toFixed(1)} ${y.toFixed(1)}`;
}).join('');
const fan = `M${CX} ${CY + 22}${edge}z`;

const eye = ({ far, size, turn }: (typeof eyes)[number]) => {
  const [x, y] = onFan(turn, far);
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((turn * 180) / Math.PI).toFixed(1)}) scale(${size})">${[
    cut('M0 -10.4C7.6 -10.4 9 -1 6.6 5C4.6 9.6 1.6 12 0 15C-1.6 12 -4.6 9.6 -6.6 5C-9 -1 -7.6 -10.4 0 -10.400z'),
    bare('M0 -8.800C6 -8.8 7.2 -1 5.2 4C3.6 7.8 1.2 9.8 0 12C-1.2 9.8 -3.6 7.8 -5.2 4C-7.2 -1 -6 -8.8 0 -8.800z'),
    cut('M0 -5.600C4.2 -5.6 4.6 0.4 2.6 3.200C1.6 4.6 0.6 3.2 0 2.200C-0.6 3.2 -1.6 4.6 -2.6 3.200C-4.6 0.4 -4.2 -5.6 0 -5.600z'),
    bare(nib(-1.8, -3, -0.6, -4.4, 1, -4.2, 1.2)),
  ].join('')}</g>`;
};
const quills = Array.from({ length: 33 }, (_, i) => {
  const turn = rad(-106 + (212 * i) / 32);
  const [a, b] = onFan(turn, 24);
  const [c, d] = onFan(turn, 119);
  return `M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}`;
}).join('');

const body = 'M116 100C108 101 105 108 107 116C109 126 106 134 102 144C97 158 100 176 112 185C122 192 138 191 147 183C156 174 157 158 150 146C143 134 131 128 129 115C128 106 124 99 116 100z';
/** The hedge, clipped by somebody with a long memory */
const top = Array.from({ length: 78 }, (_, i) => `L${-10 + i * 4.2} ${(52 + 1.3 * Math.sin(i * 2.3) + 0.9 * Math.sin(i * 5.1)).toFixed(1)}`).join('');

/** He is five foot four like this, and it is June. */
const peacock = () => [
  SOFT, ground(56), glow(110, 0, 170, 60, 0.9),
  // Somebody is on his way, on the other side
  cut('M226 60V31C226 26 262 26 262 31V60z'), flat('M228.4 60V32.400C234 30 254 30 259.6 32.400V60z', 64, 'class="cloth"'), bare('M228.4 45H259.600V49.600H228.400z', 0.9), wash('soft2', [['M250 32H260V60H250z', 0.6]], [['M231 33H237V60H231z', 0.6]]),
  cutLine('M243 30V4', 2.2), cut('M243 3C252 0 260 9 274 5C268 10 268 14 272 20C260 22 252 14 243 18z'), bare('M245 5.400C253 3.4 260 10.4 269 8.400C265.8 12 266 15 268 17.800C260 18.6 252 12.6 245 15z'),
  // The hedge
  cut(`M-10 52${top}V240H-10z`), flat(`M-10 54.4${top.replace(/ (\d+\.\d)/g, (_, y) => ` ${(Number(y) + 2.4).toFixed(1)}`)}V240H-10z`, 118, 'class="beard"'),
  wash('soft5', [['M-10 120H310V210H-10z', 0.35], ['M250 60H310V210H262z', 0.4]], [['M-10 54H310V64H-10z', 0.6]]),
  // The path
  cut('M-10 200H310V240H-10z'), flat('M-10 202H310V240H-10z', 210, 'class="stone"'),
  dim(CX, 208, 84, 9, 1),
  // The fan
  cut(fan), flat(`M${CX} ${CY + 18}${edge}z`, 150, 'class="hair"'),
  wash('soft5', [[`M${CX + 30} ${CY}L236 100L246 190L${CX} ${CY + 24}z`, 0.4], [oval(CX, CY - 8, 40, 40), 0.75]], [['M34 80C54 48 90 34 122 36C90 54 60 80 44 120z', 0.45]]),
  cutLine(quills, 0.8), eyes.map(eye).join(''),
  // His legs
  cutLine('M118 186V205M118 205L108 209M118 205L119 210M118 205L127 208M136 186V205M136 205L126 209M136 205L138 210M136 205L146 208', 2.6),
  // His wings, let down on both sides
  cut('M103 146C88 150 80 166 82 188C94 184 106 184 114 184zM149 146C164 150 172 166 170 188C158 184 148 184 138 184z'),
  flat('M102 149.600C90 153.6 83.4 167 84.4 185C94 181.6 103 181.6 110 182zM150 149.600C162 153.6 168.6 167 167.6 185C158 181.6 150 181.6 142 182z', 190, 'class="wood"'), cutLine('M99 156L87 178M103 160L94 180M106 166L101 181M153 156L165 178M149 160L158 180M146 166L151 181', 1),
  // The rest of him
  cut(body), flat('M116 102.400C110 103 107.4 109 109.4 116C111.4 126 108.6 135 104.6 145C100 158 102.6 174.6 113.6 183C122.6 189.4 137 188.6 145.4 181.200C153.6 173 154.4 158.6 148 147.400C141 135 129 129 126.8 115.400C125.6 107.4 122.6 101.6 116 102.400z', 74, 'class="metal"'),
  wash('soft2', [['M138 140C150 154 152 172 142 182C132 188 122 188 116 184C134 180 144 164 138 140z', 0.6]], [['M111 122C113 134 106 146 105 158C104 166 106 172 110 176C110 160 118 142 117 124z', 0.75]]),
  // His face, and the thing on top
  bare(nib(110, 108, 114, 104, 121, 107, 2.6) + nib(110, 114, 115, 117, 121, 113, 2.8)), cut(oval(115, 110.4, 2.6, 2.6)), bare(oval(114.2, 109.6, 0.9, 0.9)),
  cut('M108.6 108L97 112.600L109 114.600z'), bare('M106.6 110L100.6 112.200L107 113z'),
  [-26, -13, 0, 13, 26].map((lean) => { const [a, b] = [118 + 17 * Math.sin(rad(lean + 6)), 101 - 17 * Math.cos(rad(lean + 6))]; return cutLine(`M118 101L${a.toFixed(1)} ${b.toFixed(1)}`, 1.1) + cut(oval(a, b, 2.9, 2.9)) + bare(oval(a - 0.4, b - 0.4, 1.3, 1.3)); }).join(''),
  // The board
  '<g transform="rotate(3 262 150)">', dim(264, 209, 26, 5, 0.9), cut('M259 176H267V209H259z'), flat('M261 176H265V207H261z', 150, 'class="wood"'),
  cut('M230 128H296V180H230z'), flat('M232.4 130.400H293.600V177.600H232.400z', 250, 'class="paper"'), bare('M232.4 130.400H293.600V177.600H232.400z'), cutLine('M235.4 133.400H290.600V174.600H235.400z', 0.9),
  cut('M241 152H258V157.400H241z'), letters(260, 169, 47, '4').replace('rgb(0,0,0)', '#00f'), '</g>',
].join('');

const leaves: Run = (x, y) => y * 0.8 + 2.4 * Math.sin(x / 5 + y / 9) + 1.8 * Math.sin(x / 3.1 - y / 6);
const peacockGrains = grainsFor({
  hair: [(x, y) => Math.atan2(x - CX, CY - y) * 74, (x, y) => Math.hypot(x - CX, y - CY)],
  beard: [leaves, (x, y) => x * 0.8 + 2.2 * Math.sin(y / 5)],
  metal: [(x, y) => Math.hypot(x - 170, (y - 120) * 0.7) * 1.06, (x, y) => x * 0.5 + y * 0.9], cloth: [(x, y) => x + y * 0.02],
  wood: [(x, y) => x * 0.9 + y * 0.3], paper: [(x, y) => x * 0.8 + y * 0.6], stone: [(x, y) => y * 1.04 + 1.2 * Math.sin(x / 16)],
});

export const COVERS: Record<string, Cover> = {
  'quayle-lastout-2033': { art: peacock, piece: [24, 70, 64, 46, -5], grains: peacockGrains },
};
