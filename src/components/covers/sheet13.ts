import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, letters, type Cover } from '../artKit';
import { bare, cut, cutLine, nib, SOFT, wash } from '../portraitArt';
import { grainsFor } from './kit';

const disc = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;
const ink = (x: number, y: number, size: number, text: string) => letters(x, y, size, text).replace('rgb(0,0,0)', '#00f');

const body = 'M58 196V74C58 44 70 24 94 19C122 14 170 14 198 19C222 24 234 44 234 74V196z';
const fell = 'M-10 118C20 104 44 88 70 74C96 62 116 50 140 48C170 46 196 64 226 82C254 96 280 104 312 108V170H-10z';

/** Round the front of the bus, the way that the panels were beaten */
const panels: Run = (x, y) => Math.hypot((x - 146) * 0.5, y - 330) * 1.02;
const slope: Run = (x, y) => y * 0.96 + x * 0.24 + 3 * Math.sin(x / 26);

const lamp = (x: number, r: number) => [
  cut(disc(x, 160, r)), bare(disc(x, 160, r - 2)), flat(disc(x, 160, r - 3.4), 226, 'class="metal"'), wash('soft1', [[disc(x + 2, 163, r - 6), 0.45]]),
  bare(nib(x - r + 6, 158, x - r + 8, 152, x - 1, 160 - r + 5, 2.4)), cutLine(`M${x - 4} ${160 - r + 5}V${160 + r - 5}M${x + 4} ${160 - r + 5}V${160 + r - 5}`, 0.9),
].join('');

/** The 14:10 at the new stop, with its door open, in case. */
const bus = () => [
  SOFT, ground(58), glow(60, 40, 170, 90, 0.5), glow(236, 30, 120, 70, 0.35), dim(300, 0, 110, 60, 0.4),
  // The hill, the wall, and a barn with half a roof
  cut(fell), flat('M-10 121C20 107 45 91 71 77C97 65 117 53 140 51C169 49 195 67 225 85C253 99 280 107 312 111V170H-10z', 128, 'class="wood"'), wash('soft5', [['M140 51C169 49 195 67 225 85C253 99 280 107 312 111V170H190z', 0.5]]),
  cut('M6 116L20 101H46L54 116V134H6z'), flat('M8.4 118H52V132H8.4z', 196, 'class="stone"'), flat('M9 115L21 103.4H33L36 115z', 92, 'class="stone"'), cut('M24 121H33V132H24z'),
  cut('M-10 136H310V163H-10z'), flat('M-10 138H310V161H-10z', 158, 'class="stone"'), cutLine('M-10 145.4H310M-10 153.4H310', 1.5),
  cutLine([4, 24, 41, 246, 266, 285].map((x) => `M${x} 138V145M${x + 9} 146V153M${x - 3} 154V161`).join(''), 1.3),
  // The road
  flat('M-10 163H310V240H-10z', 176, 'class="ground"'), wash('soft5', [['M40 196H252V226H40z', 0.75]]), cut('M-10 162.4H310V164.4H-10z'), bare('M20 214L34 206H46L34 214zM262 214L252 206H264L276 214z', 0.8),
  // Wheels, and then the bus itself
  cut('M66 188H98V212C98 215 95 216 92 216H72C69 216 66 215 66 212zM194 188H226V212C226 215 223 216 220 216H200C197 216 194 215 194 212z'), bare('M70 200H94V201.4H70zM70 206H94V207.4H70zM198 200H222V201.4H198zM198 206H222V207.4H198z', 0.55),
  cut(body), flat('M60.6 193.6V74C60.6 46 72 27 95 21.8C122 17 170 17 197 21.8C220 27 231.4 46 231.4 74V193.6z', 214, 'class="metal"'),
  `<clipPath id="busBody"><path d="${body}"/></clipPath><g clip-path="url(#busBody)">${wash('soft5', [['M206 14H250V200H214C220 150 222 70 206 14z', 0.7], ['M50 60H70V200H50z', 0.35], ['M56 178H236V200H56z', 0.5]], [['M72 30H96V120H72z', 0.4]])}</g>`,
  // The dark half of its two colours
  cut('M60.6 126H231.4V143H60.6z'), flat('M60.6 128H231.4V141H60.6z', 74, 'class="cloth"'), bare('M60.6 124.4H231.4V125.4H60.6zM60.6 143.6H231.4V144.6H60.6z'),
  // Where it is going
  cut('M84 26H208C211 26 213 28 213 31V49C213 52 211 54 208 54H84C81 54 79 52 79 49V31C79 28 81 26 84 26z'), bare('M84 29H208C209.4 29 210 29.6 210 31V49C210 50.4 209.4 51 208 51H84C82.6 51 82 50.4 82 49V31C82 29.6 82.6 29 84 29z'),
  ink(93, 46.4, 17.2, 'NOWTHWAITE'),
  // Two panes, an empty seat for everybody, and the driver
  ...[['M70 62H143V120H74C71 120 69 118 69 115z', 'M73 65H140V117H75C73 117 72 116 72 114z'], ['M149 62H222L223 115C223 118 221 120 218 120H149z', 'M152 65H219L220 114C220 116 219 117 217 117H152z']].map(([rim, pane]) => cut(rim) + flat(pane, 96, 'class="ground"')),
  cut([158, 176, 194].map((x) => `M${x} 117V101C${x} 97 ${x + 14} 97 ${x + 14} 101V117z`).join('')), [158, 176, 194].map((x) => flat(`M${x + 1.6} 117V102C${x + 1.6} 98.6 ${x + 12.4} 98.6 ${x + 12.4} 102V117z`, 150, 'class="cloth"')).join(''),
  cut('M84 117C85 105 92 100 98 99V94H114V99C121 100 128 105 129 117z'), flat('M86 117C87 107 93 102 100 101L106 108L112 101C119 102 126 107 127 117z', 66, 'class="cloth"'), bare('M101.4 100.4L106 107L110.6 100.4L108 99H104z'), cut('M105 103H107L108 112L106 115L104 112z'),
  cut('M95 80H117V90C117 97 112 101.6 106 101.6C100 101.6 95 97 95 90z'), flat('M97 81H115V90C115 96 111 99.6 106 99.6C101 99.6 97 96 97 90z', 136, 'class="skin"'), cut(disc(102, 87.6, 1.3) + disc(110, 87.6, 1.3) + 'M100 93C103 90.6 109 90.6 112 93C109 95.6 103 95.6 100 93z'), cutLine('M103 96.8C105 98 107 98 109 96.8', 1),
  cut('M92 80C92 73 98 70 106 70C114 70 120 73 120 80L118 83H94z'), flat('M94.4 78C95 74 99.6 72.4 106 72.4C112.4 72.4 117 74 117.6 78z', 70, 'class="cloth"'), bare(disc(106, 76, 1.7)),
  bare('M124 66H130L112 72H106zM205 66H213L170 117H162z', 0.32), cutLine('M106 118L96 121M186 118L198 121', 1.6), cutLine('M84 111C92 106 120 106 128 111', 2.2),
  // The face of it
  cut('M120 134H172C175 134 176 136 176 138V180C176 183 174 184 172 184H120C118 184 116 183 116 180V138C116 136 117 134 120 134z'), bare('M121 136.4H171C172.6 136.4 173.6 137 173.6 139V179C173.6 181 172.6 181.6 171 181.6H121C119.4 181.6 118.4 181 118.4 179V139C118.4 137 119.4 136.4 121 136.4z'), cut('M121 139H171V179H121z'),
  bare([124, 129.4, 134.8, 140.2, 149, 154.4, 159.8, 165.2].map((x) => `M${x} 141H${x + 2.8}V177H${x}z`).join('')), cut(disc(146, 137, 9)), bare(disc(146, 137, 7.4)), ink(142.2, 141.6, 12, 'S'),
  lamp(90, 15), lamp(202, 15),
  cut('M54 184H238C240 184 241 186 241 188V194C241 196 240 198 238 198H54C52 198 51 196 51 194V188C51 186 52 184 54 184z'), flat('M54 186.4H238V195.4H54z', 236, 'class="metal"'), bare('M56 188H236V189.6H56z'),
  cut('M122 186H170V201H122z'), bare('M124 188H168V199H124z'), ink(127.4, 197.4, 10.4, 'NWT 14'),
  cutLine('M58 80C48 80 46 76 46 70M234 80C244 80 246 76 246 70', 2), cut('M40 56H51V72H40zM241 56H252V72H241z'), bare('M42 58H49V70H42zM243 58H250V70H243z', 0.85),
  // The pole, which was put by the gate because there was a gate
  dim(276, 214, 22, 8, 0.9), cut('M273 44H279V214H273z'), bare('M274.8 46H276.4V212H274.8z', 0.85), cut('M256 38H298V68H256z'), bare('M258.4 40.4H295.6V65.6H258.4z'), ink(263.6, 52.4, 11, 'BUS'), cut('M261 55.4H293V56.8H261z'), ink(262.4, 63.6, 6.6, 'STOP'), cut('M282 58.4H292V59.6H282zM282 61.4H289V62.6H282z'),
  // A lark, that nobody has told the office about
  cut('M268 38C266 31 270 26 276 25C278 21 283 20 286 23L291 24L286.6 26.6C287 32 283 36 278 38L262 41z'), flat('M270 36.4C269 31.4 272 28 277 27C279 23.6 282.6 23 284.6 25C285.4 31 282 34.6 277.6 36.2z', 206, 'class="hair"'), cut(disc(283, 25, 1.1)), cutLine('M278 26L280 20.6M281 23.6L283.6 19.6', 1.3), cutLine('M272 33L280 30M271 36L278 34', 1),
  // And a cake, with a napkin
  dim(26, 214, 26, 7, 0.9), bare('M4 208L26 203L50 208L28 215z'), cutLine('M4 208L26 203L50 208L28 215z', 1.2), cut('M12 192C12 188 42 188 42 192V207C42 212 12 212 12 207z'), flat('M14 196C20 199 34 199 40 196V206.6C36 210 18 210 14 206.6z', 176, 'class="paper"'), bare('M14 192.4C16 189.6 38 189.6 40 192.4C41 197 37 196.6 35.6 200C34 196.6 31 197 29.6 199C28 203 25 201 24.4 198C22 196 20 201 18 200C17 196.6 13.4 197 14 192.4z'), cut(disc(27, 188, 3)), bare(disc(26, 187, 0.9)),
].join('');

const busGrains = grainsFor({
  metal: [panels], cloth: [(x) => x * 1.05], wood: [slope], stone: [(x, y) => y * 1.02 + 1.2 * Math.sin(x / 7)], hair: [slope],
  skin: [(x, y) => Math.hypot(x - 106, y - 60) * 1.05], paper: [(x) => x * 1.05],
});

export const COVERS: Record<string, Cover> = {
  'nowthwaite-everstile-2031': { art: bus, piece: [146, 158, 100, 48, -3], grains: busGrains },
};
