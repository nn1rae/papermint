import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { furry, grainsFor } from './kit';

const disc = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;

const bird = 'M118 14C140 13 156 27 158 46C160 62 170 70 186 76C218 84 246 100 266 126C258 144 238 160 212 170C188 182 158 184 138 174C112 162 102 140 104 114C106 98 104 86 98 74C90 62 88 46 92 34C98 20 106 14 118 14z';
const wing = 'M146 98C162 80 196 80 228 94C254 106 278 126 298 150C280 150 266 152 252 156C226 168 192 170 170 156C150 144 140 120 146 98z';
const tips = 'M232 122C256 126 280 136 306 154C284 156 264 160 246 164C236 154 230 138 232 122z';
const tail = 'M228 146C250 148 272 156 290 170C280 176 268 180 256 180C242 176 230 170 220 164z';
const beakTop = 'M95 40C80 36 60 39 49 50C44 56 45 62 49 66C53 59 62 56.6 73 57L97 58C101 52 100 45 95 40z';
const beakLow = 'M96 58.6L66 60C60 63 66 68 76 68.6C86 69 94 66.6 99 63z';

/** From the bill, back over the head and down the breast */
const down: Run = (x, y) => Math.atan2(y - 20, x - 40) * 92 + 1.6 * Math.sin(x / 9 + y / 14);
const feathers: Run = (x, y) => y * 0.94 - x * 0.42 + 2 * Math.sin(x / 13 + y / 30);
const quills: Run = (x, y) => y * 1.02 - x * 0.46;

const foot = (x: number) => [
  cut(`M${x - 3.4} 170L${x - 2.6} 196H${x + 3.4}L${x + 4} 170z`), flat(`M${x - 1.6} 172L${x - 1} 195H${x + 1.8}L${x + 2.2} 172z`, 214, 'class="skin"'),
  cut(`M${x} 191C${x - 10} 194 ${x - 19} 198 ${x - 25} 205C${x - 14} 204 ${x - 9} 207 ${x - 4} 207C${x + 1} 204 ${x + 8} 206 ${x + 14} 206C${x + 12} 199 ${x + 6} 194 ${x} 191z`),
  flat(`M${x} 193.4C${x - 8} 196 ${x - 15} 199 ${x - 20} 203.4C${x - 12} 202.6 ${x - 8} 205 ${x - 4} 205C${x + 1} 202 ${x + 6} 204 ${x + 11} 204C${x + 9} 199 ${x + 5} 196 ${x} 193.4z`, 222, 'class="skin"'),
  cutLine(`M${x - 1} 195L${x - 5} 204M${x + 1} 196L${x + 5} 203`, 1),
].join('');

/** A herring gull, on five weeks of newspapers. It has the page that everybody wants, and it is not going to share. */
const gull = () => [
  SOFT, ground(64), glow(150, 70, 210, 130, 0.42), dim(300, 40, 110, 80, 0.5), dim(0, 226, 130, 70, 0.6), dim(300, 226, 120, 70, 0.7),
  // The sea, and a coach that has come to breathe it
  cut('M-10 148H310V149.8H-10z'), cutLine('M-4 158C6 155 14 161 24 158M88 166C98 163 104 169 114 166M268 194C278 191 286 197 296 194M8 176C18 173 26 179 36 176M262 206C272 203 280 209 292 206', 1.5),
  cut('M226 48C226 43 229 41 233 41H279C285 41 288 45 289 52V66H226z'), bare('M229 45H238V53H229zM241 45H250V53H241zM253 45H262V53H253zM265 45H274V53H265zM277 45H281C284 45 285.4 48 286 53H277z', 0.9), bare('M229 57.4H286V59H229z', 0.7),
  cut(disc(238, 66, 5) + disc(276, 66, 5)), bare(disc(238, 66, 2) + disc(276, 66, 2), 0.8), cut('M206 70.4H310V72.4H206z'), cutLine('M212 72V82M236 72V82M260 72V82M284 72V82', 1.2),
  // The bird
  wash('soft5', [['M100 120C104 170 150 196 214 180L250 190H96z', 0.6]]),
  cut(tail), flat('M230 149C250 151 269 158 284 169.4C276 174 267 177 257 177C244 174 233 169 224 163z', 236, 'class="hair"'), cutLine('M238 158L268 176M246 156L279 172', 1),
  furry('gullBody', 'hair', bird, 238, down, 2.2, wash('soft5', [
    ['M104 122C108 160 138 180 176 180C206 178 236 164 262 134V204H96z', 0.62], ['M150 40C152 66 166 76 190 82L160 96C144 84 140 60 150 40z', 0.4]], [['M112 24C130 20 142 28 146 44C132 40 118 40 104 50C102 38 104 28 112 24z', 0.6]]) +
    wash('soft2', [['M98 72C104 86 106 100 104 118L112 116C114 98 110 84 104 72z', 0.4]])),
  cut(wing), flat('M149 99C164 83 196 83 227 97C250 108 272 125 291 147.4C276 148 264 150 251 153C226 165 193 167 172 154C153 142 144 119 149 99z', 142, 'class="beard"'),
  `<clipPath id="gullWing"><path d="${wing}"/></clipPath><g clip-path="url(#gullWing)">${wash('soft5', [['M156 130C176 160 220 168 262 150V180H150z', 0.6]], [['M156 96C176 84 206 88 232 102C206 98 178 100 156 114z', 0.5]])}</g>`,
  cutLine('M158 118C166 112 174 114 178 122C184 114 194 116 197 124C204 117 213 120 216 128M166 136C173 130 181 132 185 140C191 132 201 134 204 142C211 135 219 138 223 145', 1.4),
  bare(nib(168, 151, 210, 168, 252, 150, 3)),
  cut(tips), bare(nib(240, 130, 262, 134, 284, 144, 1.4) + nib(242, 141, 262, 144, 282, 150, 1.3) + disc(288, 149, 3) + disc(266, 155, 2.6) + disc(272, 140, 2)),
  // The head, which has made up its mind
  cut(beakLow), flat('M95 61L69 62C66 64 70 66.2 77 66.4C85 66.8 91 65 95.6 62.6z', 184, 'class="metal"'), cut(disc(74, 64.2, 1.9)),
  cut(disc(116, 40, 8.6)), bare(disc(116, 40, 6.8)), flat(disc(116, 40, 6), 206, 'class="metal"'), cut(disc(115, 40.4, 3.4)), bare(disc(113.4, 38.4, 1.5)), cut(nib(102, 34, 114, 27, 130, 34, 4.4)), cutLine('M108 50C113 53 121 53 126 48', 1.1),
  // The page
  wash('soft2', [['M20 72L88 66L98 168L32 178z', 0.7]]), cut('M10 66L82 58L93 160L22 171z'), flat('M12.4 67.8L80 60.4L90.4 158.2L24 168.4z', 250, 'class="paper"'),
  '<g transform="translate(17 86) rotate(-7)">', letters(0, 0, 15.4, 'DEATHS').replace('rgb(0,0,0)', '#00f'), cut('M0 4.4H62V6H0zM0 7.4H62V8H0z'), letters(3, 30, 19, 'None.').replace('rgb(0,0,0)', '#00f'),
  cutLine('M2 41H60M2 46.6H60M2 52.2H60M2 57.8H44', 1.2), cut('M2 66H28V80H2z'), bare('M4 68H26V78H4z'), cut('M6 77C8 71 12 70 15 72C16 69 19 69 21 72L22 77z'), cutLine('M33 67H60M33 72.6H60M33 78.2H54', 1.2), '</g>',
  // Over the page, because it means to keep it
  cut(beakTop), flat('M94 43C81 39.6 63 42 52 52C48.6 56 48.4 59 49.6 62C54 56 63 54 74 54.4L95 55.4C98 51 97.4 47 94 43z', 196, 'class="metal"'), cut(nib(66, 47.6, 72, 45, 78, 46, 2)),
  // What it stands on
  dim(170, 208, 100, 14, 0.8), cut('M92 203L254 200L262 212L258 240H88L84 214z'),
  flat('M94 205L252 202L258 211L87 215z', 246, 'class="paper"'), flat('M87 217L258 213L257 221L87 225z', 204, 'class="paper"'), flat('M88 227L257 223L256 240H89z', 180, 'class="paper"'),
  cutLine('M206 201L212 214L210 240M112 203L106 215L108 240', 3.2), '<path d="M206 201L212 214L210 240M112 203L106 215L108 240" fill="none" stroke="#f00" stroke-width="1.3"/>',
  foot(152), foot(186),
  // Somebody's double six
  '<g transform="translate(228 206) rotate(-13)">', cut('M-19 -10H19V9H-19z'), bare('M-17 -8H17V7H-17z'), cut('M-0.8 -8H0.8V7H-0.8z'), cut([-13, -8.6, -4.2, 4.2, 8.6, 13].flatMap((x) => [-4.4, 3.4].map((y) => disc(x, y, 1.6))).join('')), '</g>',
  // A jar, with no message
  dim(276, 222, 30, 10, 0.9),
  cut('M262 190H292L295 198V224H259V198z'), flat('M264 194H290L292.6 199V222H261.4V199z', 156, 'class="stone"'), bare(nib(265, 202, 263.6, 210, 265, 219, 2)), cut('M258 184C264 179 290 179 296 184L298 194C288 191 266 191 256 194z'), flat('M260 185C266 181.4 288 181.4 294 185L295.4 191.4C286 189 268 189 258.6 191.4z', 236, 'class="cloth"'), cutLine('M266 183L264 191M274 182V190M282 182L283 190M290 184L292 191M259 188C270 185 284 185 295 188', 1),
  cut('M267 204H288V216H267z'), bare('M268.4 205.4H286.6V214.6H268.4z'), cut([[272, 208], [272, 212], [276, 208], [280, 210], [280, 212], [284, 208]].map(([x, y]) => disc(x, y, 0.9)).join('')),
].join('');

const gullGrains = grainsFor({
  hair: [down], beard: [feathers], skin: [quills], cloth: [(x) => x * 1.05], stone: [(x) => x * 1.05],
  metal: [(x, y) => Math.hypot(x - 116, y - 40) * 1.08], paper: [(x, y) => y * 0.94 + x * 0.05],
});

export const COVERS: Record<string, Cover> = {
  'tattlesea-evensheet-2030': { art: gull, piece: [150, 84, 104, 46, 3], grains: gullGrains },
};
