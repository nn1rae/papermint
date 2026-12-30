import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

const ink = (x: number, y: number, size: number, text: string) => letters(x, y, size, text).replace('rgb(0,0,0)', '#00f');
const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;

const stone = 'M72 190V84C72 74 78 70 88 69C94 40 118 24 150 24C182 24 206 40 212 69C222 70 228 74 228 84V190z';
const face = 'M75 190V85C75 76 80 73 90.600 72C96 43 119 27 150 27C181 27 204 43 209.400 72C220 73 225 76 225 85V190z';
const rim = 'M83 190V88C83 82 86 80 97 79C101 51 122 35 150 35C178 35 199 51 203 79C214 80 217 82 217 88V190';
const turf = 'M-10 186C30 178 58 184 92 181C130 178 176 183 214 180C246 178 280 184 310 180V240H-10z';
const robin = 'M176 25C173 14 178 5 188 2C198 -0.500 206 4 207 11L213 13L207 15.500C207 25 199 31 189 31C184 31 179 30 176 28L160 33L158 29z';

/** Blades of grass, in tufts along the foot of the stone and in front of it */
const tufts = [[14, 192], [34, 207], [66, 189], [88, 194], [118, 212], [150, 190], [186, 208], [206, 189], [288, 205]].map(([x, y]) =>
  nib(x - 5, y, x - 8, y - 7, x - 11, y - 11, 2) + nib(x - 2, y, x - 3, y - 9, x - 5, y - 15, 2.200) + nib(x + 1, y, x + 2, y - 9, x + 3, y - 16, 2.200) + nib(x + 4, y, x + 7, y - 7, x + 11, y - 10, 2)).join('');

/** He is out at the moment. */
const grave = () => [
  SOFT, ground(56), glow(44, 40, 120, 90, 0.9), glow(150, 120, 170, 120, 0.3), dim(300, 0, 110, 80, 0.5),
  // The moon, and a branch across it
  bare(oval(38, 38, 21, 21)), `<g opacity=".5">${bare(oval(38, 38, 26, 26), 0.3)}</g>`, cutLine('M-6 30C14 34 26 30 44 38C54 42 60 40 68 44M22 32C26 24 34 22 38 16M44 38C48 46 56 50 58 56', 2.600),
  // The church, a long way off
  cut('M246 170V120L257 92L268 120V134H300V170z'), flat('M248.600 170V121L257 99L265.400 121V136.600H300V170z', 104, 'class="metal"'), bare('M254.400 126H259.600V134H254.400zM274 146H279V155H274zM287 146H292V155H287z'),
  // The ground that he is under
  cut(turf), flat('M-10 188.600C30 180.600 58 186.600 92 183.600C130 180.600 176 185.600 214 182.600C246 180.600 280 186.600 310 182.600V240H-10z', 138, 'class="hair"'), wash('soft5', [['M70 188H262V204H70z', 0.6]]),
  // The stone
  cut(stone), flat(face, 222, 'class="stone"'),
  `<clipPath id="slab"><path d="${face}"/></clipPath><g clip-path="url(#slab)">${wash('soft5', [['M206 60H236V194H198C208 150 210 100 206 60z', 0.6], ['M70 178H230V194H70z', 0.5], ['M70 86H80V190H70z', 0.2]], [['M92 60C104 40 124 34 142 34C118 44 106 64 104 92H88z', 0.8]])}</g>`,
  cutLine(rim, 1.300), cutLine('M212 142L205 150L209 157L202 166M81 104L88 109L86 115', 1.200),
  // His name
  cut('M107 47H193V54H200V89H100V54H107z'), bare('M109 49H191V56H198V87H102V56H109z'), ink(113, 67, 20.500, 'HAROLD'), ink(109, 85.500, 19, 'GOSLING'),
  // A notice, such as one hangs on a shop door
  dim(155, 146, 56, 26, 0.7), cut(oval(150, 100, 2.800, 2.800)), cutLine('M150 100L106 117M150 100L194 114', 1.500),
  '<g transform="rotate(-2 150 136)">', cut('M96 115H204V160H96z'), flat('M98.600 117.600H201.400V157.400H98.600z', 252, 'class="paper"'), bare('M98.600 117.600H201.400V157.400H98.600z'), cutLine('M102 121H198V154H102z', 1.100),
  ink(133, 134.500, 14, 'BACK'), ink(107.500, 150, 17.600, 'THURSDAY'), '</g>',
  cut(tufts),
  // Something is ringing down there
  dim(60, 212, 40, 9, 0.8), bare([[9, 2.600], [17, 3], [25, 3.400]].map(([r, w]) => `M${60 - r} 212A${r} ${r} 0 0 1 ${60 + r} 212L${60 + r - w} 212A${r - w} ${r - w} 0 0 0 ${60 - r + w} 212z`).join('')),
  cut('M50 217L58 212L64 214L73 211L70 219L60 221z'),
  // The mole has asked for another room
  dim(262, 214, 44, 10, 0.9), cut('M216 218C226 210 232 202 244 200H276C288 203 294 211 304 218C282 226 238 226 216 218z'), flat('M222 217.400C231 211 236 204 246 203H275C285 206 290 212 297 217.400C280 222.600 240 222.600 222 217.400z', 116, 'class="wood"'),
  cut('M236 208C232 190 240 170 258 168C276 168 286 184 284 208C272 213 250 213 236 208z'), flat('M239 206.600C236 191 243 173 258 171C273 171 282.600 186 281 206.600C270 210.600 250 210.600 239 206.600z', 104, 'class="cloth"'),
  // his nose
  cut('M250 184C243 186 234 189 226 188C225 196 236 202 252 199z'), flat('M250 187C243 189 235 191.400 228.800 191C230 196 240 199 250 196.400z', 236, 'class="skin"'), cut(oval(227.600, 190, 3.800, 3.200)), bare(oval(226.800, 189, 1.100, 0.900)), cutLine('M238 196C242 198 246 197.600 249 196', 1),
  // his eye, shut tight
  bare(oval(251, 181, 5.400, 4.200)), cutLine('M246.800 179.400L251.600 181.400L247 183.600', 1.700), cutLine('M245 174.600L252 175.600', 1.800),
  // and a hand over his ear
  cut('M259 178C260 171 268 169 271 172C276 170 280 174 279 178C283 181 282 187 278 188C277 193 268 194 265 190C260 190 257 184 259 178z'), bare('M261.400 179C262 173.600 268 171.800 270.400 174.800C274.600 173 277.600 175.400 276.400 179.200C280 182 279 185.600 275.800 186C275 190.400 269 191 266.400 187.800C262.400 188 260 184 261.400 179z'), cutLine('M265 176.400L269 180M271 175.600L272 180M277 180.400L272.600 182.400M275 186L271 183.600', 1.100),
  cut('M216 216L222 210L228 217zM296 219L301 213L306 220z'),
  // A robin, who does not know anything about it
  cut(robin), flat('M178.600 24.600C176 15 180.600 7 189 4.600C197 2.600 203.600 6 204.600 11.600C205 22 198 28.400 189 28.400C184.600 28.400 181 27 178.600 25.400L163 30.600z', 96, 'class="cloth"'),
  cut('M192 9C200 7 206 11 205.600 15C205 24 199 29.600 191 29.600C186 24 187 14 192 9z'), flat('M193 11C199 9.600 203.600 12 203.400 15.400C203 22.600 198 27.200 192 27.400C188.600 23 189.400 15 193 11z', 236, 'class="skin"'),
  bare(oval(199, 8.400, 2, 2)), cut(oval(199.400, 8.600, 1.200, 1.200)), cut('M206 11.600L213.600 13L206 15z'), cutLine('M188 30V35M194 29.600V36', 1.500),
  // The flowers, in a jam jar
  '<g transform="translate(-4 2)">', cutLine('M108 200C106 188 100 180 98 174M112 200C113 188 113 182 114 172M116 200C119 190 124 186 128 181', 1.800),
  [[97, 170], [114, 167], [130, 178]].map(([x, y]) => [0, 60, 120, 180, 240, 300].map((turn) => `<g transform="rotate(${turn} ${x} ${y})">${cut(oval(x, y - 4.600, 3, 4))}${bare(oval(x, y - 4.600, 1.900, 2.900))}</g>`).join('') + cut(oval(x, y, 2.600, 2.600))).join(''),
  cut('M102 194H122V214C122 217 102 217 102 214z'), flat('M104 198H120V213C120 215 104 215 104 213z', 214, 'class="metal"'), bare('M105.600 199H108V213H105.600z'), cut('M101 192H123V196H101z'), bare('M103 193.400H121V194.600H103z'), '</g>',
].join('');

const lawn: Run = (x, y) => y * 1.02 + 2.200 * Math.sin(x / 15);
const graveGrains = grainsFor({
  stone: [(x, y) => x * 0.72 + y * 0.72], hair: [lawn], paper: [(x, y) => x * 0.8 + y * 0.6], metal: [(x) => x * 1.02],
  wood: [(x, y) => Math.hypot(x - 260, (y - 250) * 1.1), (x, y) => x * 0.6 + y * 0.8], cloth: [(x, y) => Math.hypot(x - 230, y - 150) * 1.05], skin: [(x, y) => x * 0.5 + y * 0.9],
});

export const COVERS: Record<string, Cover> = {
  'dilworth-dropaline-2035': { art: grave, piece: [10, 16, 58, 44, -4], grains: graveGrains },
};
