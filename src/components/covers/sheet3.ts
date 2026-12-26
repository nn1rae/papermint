import { dim, flat, glow, ground, letters, numerals, rosette, shaded, stroke, type Cover } from '../artKit';

const oval = (x: number, y: number, rx: number, ry: number) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
/** The same shapes on both sides of a face */
const mirror = (shapes: string) => `${shapes}<g transform="translate(300 0) scale(-1 1)">${shapes}</g>`;

/** An alderman in oils, with whiskers and a chain of office. */
const whisker = 'M114 86C105 91 97 101 95 111L91 113C88 122 87 131 89 138L86 141C89 151 97 158 105 159L108 156C120 158 130 148 131 133C137 128 144 126 150.5 122V113C142 109 134 113 130 119C124 116 119 104 118 86z';
const skull = 'M112 78C108 42 126 26 150 26C174 26 192 42 188 78C190 102 187 124 178 138C170 149 160 152.5 150 152.5C140 152.5 130 149 122 138C113 124 110 102 112 78z';
const alderman = [
  '<defs><pattern id="paper" width="46" height="58" patternUnits="userSpaceOnUse">',
  flat('M23 4C34 14 34 24 23 34C12 24 12 14 23 4zM0 33C11 43 11 53 0 63zM46 33C35 43 35 53 46 63zM0 5C8 -2 6 -6 0 -10zM46 5C38 -2 40 -6 46 -10z', 100),
  stroke('M23 36v14M23 46q-8-1-10-9M23 46q8-1 10-9', 100, 2.4), '</pattern></defs>',
  ground(74), '<path d="M-400-60H1000V400H-400z" fill="url(#paper)"/>', dim(166, 126, 140, 130, 0.9),
  flat(oval(150, 113, 101, 112), 16), shaded(oval(150, 113, 97, 108), 214, 'ball', 0.9), flat(oval(150, 113, 81, 96), 12),
  stroke(oval(150, 113, 89, 102), 30, 7.4, 'stroke-dasharray="0.1 9.286"'), stroke(oval(150, 113, 89, 102), 255, 5, 'stroke-dasharray="0.1 9.286"'),
  `<clipPath id="oval"><path d="${oval(150, 113, 78, 93)}"/></clipPath><g clip-path="url(#oval)">`,
  ground(46), glow(128, 80, 88, 96, 0.6),
  shaded('M40 262C44 184 84 160 122 148H178C216 160 256 184 260 262z', 128, 'side', 0.9),
  flat('M118 144C92 156 76 180 72 262H228C224 180 208 156 182 144L150 210z', 26),
  mirror(Array.from({ length: 24 }, (_, i) => stroke(`M${130 - (i % 6) * 9 - (i > 11 ? 4 : 0)} ${163 + Math.floor(i / 6) * 11 + (i % 6) * 2}q-5 3-6 9`, 150, 1.8, 'opacity="0.55"')).join('')),
  flat('M122 142L150 164L178 142L182 158L163 169L167 192H133L137 169L118 158z', 248), stroke('M150 166v20M143 171l-3 16M157 171l3 16M138 173q12 7 24 0', 40, 1.6, 'opacity="0.6"'),
  Array.from({ length: 17 }, (_, i) => { const u = i / 16, x = 90 + 120 * u, y = 151 + 128 * u * (1 - u), a = 50 * (1 - 2 * u); return `<g transform="translate(${x} ${y}) rotate(${a})">${i % 2 ? stroke('M-4 0h8', 0, 6.4) + stroke('M-4 0h8', 235, 3) : stroke(oval(0, 0, 6, 4.4), 0, 6) + stroke(oval(0, 0, 6, 4.4), 240, 2.8)}</g>`; }).join(''),
  mirror(shaded('M114 74C105 66 100 72 102 84C104 95 109 100 115 98z', 212, 'side', 0.5) + stroke('M110 77q-5 1-3 11', 30, 1.8, 'opacity="0.6"')),
  flat(skull, 222), `<clipPath id="head"><path d="${skull}"/></clipPath><g clip-path="url(#head)">`,
  '<path d="M108 20h84v130h-84z" fill="url(#side)"/>', glow(138, 46, 28, 15, 0.7),
  dim(133, 78, 18, 11, 0.7), dim(167, 78, 18, 11, 0.8), glow(126, 98, 13, 9, 0.5),
  flat('M152 76C155 92 159 104 163 111C161 118 153 119 148 117C154 113 154 98 149.5 76z', 0, 'opacity="0.42"'), flat('M147 78L143.5 108L149 114L150 80z', 255, 'opacity="0.55"'),
  dim(150, 136, 9, 3, 0.8), glow(148, 144, 10, 6, 0.7), dim(170, 148, 12, 8, 0.6), mirror(flat('M108 88C106 60 112 40 128 26C120 42 120 58 121 76L117 90z', 244) + stroke('M112 78C110 60 114 46 122 36M117 82C115 66 116 56 120 46', 60, 1.5, 'opacity="0.55"')), '</g>',
  stroke('M132 56q18-6 36 0M136 48q14-5 28 0M146 70l-1-6M154 70l1-6', 0, 1.5, 'opacity="0.35"'),
  flat('M119 74Q129 64 146 73L144.5 77.5Q131 70.5 121.5 78zM155 71Q168 60 182 69L180.5 73.5Q168 66 156 75.5z', 16),
  flat('M122.5 83Q132 74 143 83Q133 89.5 122.5 83zM157 83Q168 74 177.5 83Q167 89.5 157 83z', 252),
  '<circle cx="137.6" cy="82" r="4.7"/><circle cx="172" cy="82" r="4.7"/><circle cx="136" cy="80.3" r="1.7" fill="#fff"/><circle cx="170.4" cy="80.3" r="1.7" fill="#fff"/>',
  stroke('M121.5 83.6Q132 73 144 83.4M156 83.4Q168 73 178.5 83.6', 0, 2.8), stroke('M125 87Q133 91.5 142 87M158 87Q167 91.5 176 87', 0, 1.5, 'opacity="0.6"'),
  stroke('M123 91Q133 99 143 92M157 92Q167 99 177 91', 0, 1.6, 'opacity="0.4"'), stroke('M141.5 112q3-4 7-1M161 112q-3-4-6-1', 0, 2, 'opacity="0.7"'),
  mirror(shaded(whisker, 240, 'side', 0.4) + stroke(whisker, 40, 1.5, 'opacity="0.6"') + stroke('M112 97C103 107 97 122 96 142M117 102C109 114 104 130 106 151M121 113C116 125 113 138 116 153M127 123C123 133 122 141 123 149M146 116C139 116 133 121 127 130M149 120C142 121 136 125 131 132', 60, 1.7, 'opacity="0.55"')),
  stroke('M137 130Q150 125 163 130', 0, 2.8), stroke('M144 136.5Q150 138.5 156 136.5', 0, 1.7, 'opacity="0.6"'), dim(204, 128, 17, 40, 0.75), dim(174, 138, 9, 22, 0.4),
  flat(oval(150, 193, 14, 14), 0), shaded(oval(150, 193, 12.2, 12.2), 236, 'ball', 0.7),
  flat('M150 182.5L152.6 188.5L158 185L156.5 191L162 193L156.5 195L158 201L152.6 197.5L150 203.5L147.4 197.5L142 201L143.5 195L138 193L143.5 191L142 185L147.4 188.5z', 10), flat(oval(150, 193, 2.6, 2.6), 255),
  '</g>',
].join('');

/** A llama sits for an official portrait. It is not impressed. */
const lock = (x: number, y: number, turn: number, wide: number, long: number, tone: number) => {
  const d = 'M0-6C-9 0-12 12-7 22C-5 28 0 31 3 36C7 29 13 10 0-6z';
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${wide} ${long})">${shaded(d, tone, 'side', 0.7)}${stroke(`${d}M-1 4Q-4 16 1 27`, 30, 1.6, 'opacity="0.4"')}</g>`;
};
const llama = [
  ground(40), Array.from({ length: 34 }, (_, i) => dim(-398 + i * 42 + ((i * 17) % 13), 120, 17, 420, 1) + glow(-376 + i * 42 + ((i * 17) % 13), 120, 11, 420, 0.24)).join(''), glow(150, 80, 116, 116, 0.6),
  flat('M106 84C98 130 82 180 58 262L20 400H280L242 262C218 180 202 130 194 84z', 150),
  [5, 4, 3, 2, 1, 0].map((row) => Array.from({ length: 7 + row }, (_, i) => { const x = 150 + (i - (6 + row) / 2) * 15.5; return lock(x, 80 + row * 38 + ((i * 37) % 11), (150 - x) / 7 + ((i * 29) % 9) - 4, 1.15, 1.9, 218 - (x - 100) * 0.7); }).join('')).join(''),
  mirror(shaded('M108 76C92 60 89 38 97 20C101 11 109 5 117 3C121 14 125 28 127 42L134 64z', 214, 'side', 0.6) + shaded('M114 14C102 27 100 46 111 66C121 56 121 34 114 14z', 96, 'down', 0.6)), dim(192, 40, 16, 44, 0.55),
  shaded('M112 80C108 98 114 114 120 128C124 140 125 150 126 162C130 184 170 184 174 162C175 150 176 140 180 128C186 114 192 98 188 80C182 56 118 56 112 80z', 228, 'side', 0.9),
  dim(124, 82, 17, 10, 0.6), dim(176, 82, 17, 10, 0.7), dim(124, 126, 9, 26, 0.4), dim(178, 126, 11, 28, 0.6), glow(146, 116, 12, 30, 0.7),
  shaded('M124 156C122 144 134 138 150 138C166 138 178 144 176 156C178 171 166 180 150 180C134 180 122 171 124 156z', 240, 'ball', 0.5),
  mirror(flat('M108 93L136 91.5Q135 103 122 105Q111 104 108 93z', 250)),
  '<circle cx="123" cy="95.5" r="7.8"/><circle cx="177" cy="95.5" r="7.8"/><circle cx="120" cy="95.6" r="1.8" fill="#fff"/><circle cx="174" cy="95.6" r="1.8" fill="#fff"/>',
  mirror(flat('M105 91Q120 76 138 88L137.5 92L107 93.5z', 176) + flat('M139 91.5Q130 88 109 89.5L100 96Q108 97 114 95.5Q128 93.5 139 91.5z', 0) + stroke('M111 102Q122 110 134 101', 0, 1.5, 'opacity="0.55"')),
  mirror(flat('M131 151C131 144 137 141 143 145C141 147 138 148 136 153C134 154 132 153 131 151z', 0)),
  stroke('M150 153V165M130 168Q140 164.5 150 166Q160 164.5 170 168', 0, 2.8), stroke('M130 168l-3 3M170 168l3 3M141 174q9 3 18 0', 0, 1.7, 'opacity="0.6"'),
  [-0.9, 0.9, -0.5, 0.6, 0.1].map((t, i) => lock(150 + 16 * t, 56, 180 + t * 74, 0.95, 0.72 + (i % 3) * 0.1, 222)).join(''),
  [-1, 1, -0.72, 0.76, -0.44, 0.5, 0.24, -0.16].map((t, i) => lock(150 + 25 * t, 49 + 5 * t * t, -t * 58, 0.95, [0.95, 0.85, 0.98, 1.05, 0.9, 0.86, 1.08, 0.94][i], 238)).join(''),
].join('');

/** A sleeping car train stands in deep snow at night, with its lamp and its windows lit. */
const bough = (y: number, tall: number, w: number, hem: number) =>
  `M0 ${y}C${w * 0.25} ${y + tall * 0.5} ${w * 0.6} ${y + tall * 0.8} ${w} ${y + tall}Q${w * 0.75} ${y + tall + hem} ${w * 0.5} ${y + tall - 1}Q${w * 0.25} ${y + tall + hem} 0 ${y + tall}Q${-w * 0.25} ${y + tall + hem} ${-w * 0.5} ${y + tall - 1}Q${-w * 0.75} ${y + tall + hem} ${-w} ${y + tall}C${-w * 0.6} ${y + tall * 0.8} ${-w * 0.25} ${y + tall * 0.5} 0 ${y}z`;
const pine = (x: number, y: number, size: number) =>
  `<g transform="translate(${x} ${y}) scale(${size})">${[[-34, 34, 34], [-56, 36, 27], [-78, 36, 20], [-100, 34, 13]].map(([top, tall, w]) => flat(bough(top, tall, w, 6), 8) + shaded(bough(top, tall * 0.76, w * 0.84, 5), 244, 'side', 1)).join('')}</g>`;
const train = [
  ground(30), glow(200, 104, 230, 90, 0.5),
  '<defs><pattern id="snow" width="150" height="110" patternUnits="userSpaceOnUse">', [[10, 12, 2.6], [44, 34, 2.5], [74, 8, 2.9], [112, 52, 2.5], [24, 62, 3], [62, 78, 2.6], [90, 98, 2.8], [132, 10, 3], [118, 84, 2.5]].map(([x, y, r]) => flat(oval(x, y, r, r), 255)).join(''), '</pattern></defs><path d="M-400-60H1000V140H-400z" fill="url(#snow)"/>',
  [[-330, 1.4], [-250, 1.7], [-180, 1.3], [-120, 1.6], [-64, 1.3], [332, 0.94], [-14, 1.12], [24, 0.84], [282, 0.66], [246, 0.98], [302, 0.8], [360, 1.3], [410, 1.5], [470, 1.2], [540, 1.6], [620, 1.3], [700, 1.7]].map(([x, size]) => pine(x, 136, size)).join(''),
  flat('M-400 128C-200 122-60 132 40 130H280C420 122 700 130 1000 124V400H-400z', 190), '<g transform="translate(20 0)">',
  ['-420-190V420', '-420-90V310', '-420 0V210'].map((edge) => `<path d="M66 44L${edge}L66 60z" fill="#fff" opacity="0.16"/>`).join(''), glow(70, 52, 84, 66, 0.8),
  shaded('M134 54L289 116L134 192z', 66, 'side', 1), flat('M134 118L289 116L134 134z', 205),
  flat('M156 73L172.5 78V108.5L156 107.5zM180.5 80.5L192.5 84V110L180.5 109zM198 86L207 89V111L198 110zM211 90L218 92.5V111.5L211 111zM221.5 93.5L227 95.5V112L221.5 111.5zM230 96L234 97.5V112.5H230zM237 98.5L240 99.5V113H237z', 252),
  stroke('M156 73L172.5 78V108.5L156 107.5zM180.5 80.5L192.5 84V110L180.5 109zM198 86L207 89V111L198 110z', 0, 2.2), stroke('M140 176V64L150 68V170', 170, 1.6, 'opacity="0.6"'),
  shaded('M32 180V65L36.5 48L47.5 35L62 28.5L80 25.5L100 27.5L123.5 36.5L136 54.5V192L100 190L62 186z', 104, 'side', 0.9),
  flat('M32 118Q74 118 136 118V135Q74 136 32 132z', 216), glow(70, 51, 48, 42, 0.8),
  Array.from({ length: 16 }, (_, i) => flat(`M-1.7-15L0${i % 2 ? -38 : -62}L1.7-15z`, 255, `transform="translate(70 54) rotate(${i * 22.5 + 11})" opacity="0.85"`)).join(''),
  flat('M36 75L66 71V89.5L36 91.5zM75 70.5L124 68.5V88.5L75 89.5z', 252), stroke('M36 75L66 71V89.5L36 91.5zM75 70.5L124 68.5V88.5L75 89.5z', 6, 4),
  stroke('M50 73L54 89M98 70L103 88', 0, 1.8),
  flat(oval(70.5, 54, 13, 13.5), 10), flat(oval(70, 54, 9.8, 10.3), 255),
  [[44, 154, 9], [112, 158, 10]].map(([x, y, r]) => flat(oval(x, y, r + 2, r + 3), 8) + flat(oval(x, y, r, r + 1), 186) + stroke(oval(x, y, r - 4, r - 3), 60, 1.8) + stroke(`M${x - r} ${y - r / 2}Q${x} ${y - r * 1.8} ${x + r} ${y - r / 2}`, 255, 4)).join(''),
  flat('M27 66C30 40 52 22 82 19C108 18 132 28 141 50L289 115L264 107L136 57C126 38 108 30 86 29C60 31 40 44 33 67z', 250), stroke('M138 60L262 108', 0, 1.8),
  shaded('M-420 186C-120 176-10 190 30 170C48 158 62 150 78 152C94 154 104 168 124 172C146 180 160 176 178 169C212 155 252 134 291 119C420 122 700 128 1000 124V400H-420z', 236, 'sky', 0.4),
  dim(200, 176, 90, 22, 0.8), dim(40, 178, 70, 9, 0.5),
  shaded('M-420 208C-160 184-20 206 66 190C130 180 190 212 300 198C420 182 700 200 1000 178V400H-420z', 246, 'sky', 0.7), dim(20, 214, 90, 12, 0.6), dim(214, 222, 100, 12, 0.6),
  [5.4, 3.9, 2.8, 2, 1.42, 1].map((far, i) => `<g transform="translate(${289 - 96 / far} ${116 + 98 / far}) scale(${1 / far}) rotate(${[2, -3, 0, 4, -2, 3][i]})">${flat('M-4-38H4V6H-4z', 14) + flat('M-6.5-36C-7-46 6-47 6.5-36z', 255) + flat('M-16 9C-8 1 8-1 18 9z', 238)}</g>`).join(''), '</g>',
].join('');

/** A whisky cask on its rack, seen from the end, with its number and a glass to taste it from. */
const ring = (x: number, y: number, r: number, tone: number, width: number, extra = '') => stroke(oval(x, y, r, r * 1.02), tone, width, extra);
const cask = [
  ground(34), glow(130, 88, 190, 140, 1),
  [-4, -3, -2, 4, 3, 2, -1, 1].map((n) => { const x = 152 + n * 204, end = (x - 34.5) / 0.85, at = (part: number) => x + (end - x) * part; return shaded(oval(x, 110, 98, 100), 84, 'ball', 0.9) + ring(x, 110, 95, 12, 6) + ring(at(0.5), 107, 86, 12, 7) + shaded(oval(end, 104, 77, 79), 104, 'side', 0.9) + ring(end, 104, 70, 12, 3) + stroke([-52, -31, -10, 11, 32, 53].map((board) => { const half = Math.sqrt(68 * 68 - board * board); return `M${end + board} ${104 - half}v${half * 2}`; }).join(''), 14, 1.8); }).join(''),
  shaded(oval(156, 111, 97, 99), 232, 'side', 0.9), `<clipPath id="belly"><path d="${oval(156, 111, 97, 99)}"/></clipPath>`, dim(170, 210, 110, 60, 0.9), stroke(oval(149, 108.5, 89, 91), 10, 34, 'stroke-dasharray="1.8 17.7" clip-path="url(#belly)" style="stroke-linecap:butt"'),
  ring(155, 110.5, 94, 20, 7), stroke('M72 66A94 96 0 0 1 134 18', 235, 2), stroke('M251 128A94 96 0 0 1 220 180', 170, 1.8),
  ring(146, 107, 83.5, 20, 7), stroke('M229.5 116A84 86 0 0 1 206 168', 190, 2),
  flat(oval(138, 104, 78.5, 80.5), 10), shaded(oval(138, 104, 76, 78), 226, 'side', 0.9), stroke(oval(138, 104, 72, 74), 10, 8, 'stroke-dasharray="1.8 14.58" style="stroke-linecap:butt"'),
  flat(oval(138, 104, 68, 70), 8), `<clipPath id="lid"><path d="${oval(138, 104, 66.5, 68.5)}"/></clipPath><g clip-path="url(#lid)">`,
  '<g transform="rotate(-7 138 104)">',
  [0, 1, 2, 3, 4, 5, 6].map((i) => shaded(`M${66 + i * 21} 26h21v164h-21z`, [196, 216, 200, 220, 206, 214, 196][i], 'side', 0.35) + stroke(`M${66 + i * 21} 26v164`, 10, 1.8)).join(''),
  stroke('M74 60q4 30 0 90M96 40q-3 40 2 130M118 142q5 20 1 50M160 144q3 20 0 40M182 50q4 40-1 100', 60, 1.5, 'opacity="0.45"'),
  '</g>', dim(184, 150, 66, 66, 0.9), glow(108, 74, 46, 40, 0.6), stroke(oval(141, 108, 69, 71), 0, 7, 'opacity="0.4"'), '</g>',
  '<g transform="rotate(-4 138 104) translate(89 94.5) scale(0.98 0.85)">', flat('M9 0h8v15H9zM9 18h8v14H9zM1 9L9 0v9zM37 0h8v19h5v6h-5v7h-8v-7H21v-6zM37 10L29 19h8zM63 0C57 1 53 8 53 16S57 31 63 32V26C61 25 60.5 21 60.5 16S61 7 63 6zM67 0C73 1 77 8 77 16S73 31 67 32V26C69 25 69.5 21 69.5 16S69 7 67 6zM80 0h22v7L97 19h-8.5L94 7H80zM87.5 21H96L91.5 32H83z', 6), '</g>',
  flat(oval(140.5, 83, 9.5, 9.5), 4), flat(oval(139, 82, 7.5, 7.5), 90), shaded(oval(135.5, 79.5, 7.5, 7.5), 238, 'side', 0.5), stroke(oval(135.5, 79.5, 7.5, 7.5), 10, 1.8), stroke('M131.5 78.5q4.5-2.5 9 0M132 82q4 1.5 7-1', 60, 1.5, 'opacity="0.7"'),
  shaded('M-400 190H1000V215H-400z', 168, 'down', 0.35), stroke('M-400 190H1000', 245, 2.4), stroke('M-400 215H1000', 0, 3), flat('M-400 216.5H1000V400H-400z', 22), stroke('M-40 198q60-4 120 0t140 1M20 207q70 3 130-1t130 1', 40, 1.6, 'opacity="0.6"'),
  shaded('M68 190V159L119 184V190z', 196, 'side', 0.5), shaded('M208 190V159L157 184V190z', 150, 'side', 0.6), stroke('M68 190V159L119 184V190M208 190V159L157 184V190', 8, 2.2), stroke('M74 169l32 16M74 178l22 9M202 169l-32 16M202 178l-22 9', 30, 1.6, 'opacity="0.6"'),
  dim(252, 194, 28, 5, 1),
  '<g transform="translate(253 194) scale(1.12) translate(-251 -192)">', stroke('M240 138C238 154 230 160 230 172C230 182 238 186 244 186L240 191H262L258 186C264 186 272 182 272 172C272 160 264 154 262 138z', 8, 6), flat('M240 138C238 154 230 160 230 172C230 182 238 186 244 186L240 192H262L258 186C264 186 272 182 272 172C272 160 264 154 262 138z', 44),
  flat('M232 166C229 178 236 185 244 185H258C266 185 273 178 270 166z', 170), stroke('M240 138C238 154 230 160 230 172C230 182 238 186 244 186L240 191H262L258 186C264 186 272 182 272 172C272 160 264 154 262 138z', 255, 2.2), stroke('M240 138q11 4 22 0M232 166q19 5 38 0', 255, 1.8), stroke('M237 164q-3 8 2 15', 255, 3), '</g>',
].join('');

/** A racing pigeon on a coin, in profile, where the head of a king would be. */
const bird = 'M73 85C74 79 82 74 95 72L107 62C109 50 117 38 131 34C150 28 168 38 174 56C178 70 178 84 184 98C190 114 204 126 222 134C228 138 230 144 226 150C210 172 190 186 166 194C150 200 128 204 112 196C92 186 80 172 82 156C84 140 95 126 104 114C110 106 110 98 102 91C92 94 78 92 73 85z';
const pigeon = [
  ground(120), glow(120, 80, 240, 190, 1), `<g transform="translate(150 113)">${rosette(172, 9, 12, 0.24, 'fill="none" stroke="#fff" stroke-width="2" opacity="0.5"', 200)}</g>`, dim(164, 132, 126, 120, 1),
  flat(oval(150, 113, 109, 109), 10), shaded(oval(150, 113, 106.5, 106.5), 232, 'ball', 0.8), flat(oval(150, 113, 98, 98), 16),
  shaded(oval(150, 113, 96, 96), 52, 'ball', 0.9), glow(110, 84, 74, 74, 0.35),
  stroke(oval(150, 113, 91, 91), 245, 5, 'stroke-dasharray="0.1 9.43"'),
  '<g transform="translate(151 111) scale(0.95) translate(-150 -113)">', flat(bird, 0, 'transform="translate(3 4)"'), flat(bird, 218), `<clipPath id="bird"><path d="${bird}"/></clipPath><g clip-path="url(#bird)">`,
  '<path d="M70 30H232V204H70z" fill="url(#side)" opacity="0.9"/>', dim(152, 112, 44, 24, 0.9), glow(102, 154, 24, 32, 0.9), glow(132, 46, 26, 14, 0.8), dim(164, 78, 20, 18, 0.5),
  '<g transform="rotate(-10 150 110)">', Array.from({ length: 6 }, (_, row) => { const rowOf = (y: number) => `M${90 + (row % 2) * 5.5} ${y + row * 9}${Array.from({ length: 12 }, (_, i) => `q5.5 9 11 ${((i - 5 + (row % 2) / 2) / 2).toFixed(1)}`).join('')}`; return stroke(rowOf(98), 20, 1.8, 'opacity="0.6"') + stroke(rowOf(100.4), 255, 1.6, 'opacity="0.5"'); }).join(''), '</g>',
  shaded('M148 206C134 180 136 156 156 146C180 134 206 134 240 140V210z', 204, 'side', 0.5), stroke('M148 206C134 180 136 156 156 146C180 134 206 134 222 137', 30, 2),
  flat('M184 139C172 156 170 172 176 196L190 190C184 170 188 154 200 138zM210 137C200 150 198 164 202 182L214 172C210 160 214 148 224 138z', 26), stroke('M150 160q10 10 20 6M150 174q10 8 20 4M156 188q8 5 16 1', 30, 1.7, 'opacity="0.6"'), '</g>',
  flat('M73 85C74 79 82 74 95 72L107 74L114 82L102 91C92 94 78 92 73 85z', 180), stroke('M73.5 85.5C86 82 100 85 116 80', 0, 2.2), stroke('M73 85C74 79 82 74 95 72M73 85C78 92 92 94 102 91', 10, 1.5), stroke('M87 78.5l6-1.5', 0, 1.8),
  shaded('M92 75C91 68 98 65 105 63C111 60 115 64 113 70C111 77 100 78 92 75z', 252, 'ball', 0.4), stroke('M92 75C91 68 98 65 105 63C111 60 115 64 113 70C111 77 100 78 92 75z', 10, 1.5), stroke('M98 70q5-2 9 1', 60, 1.5, 'opacity="0.7"'),
  flat(oval(131, 62, 12, 11.5), 252), flat(oval(131, 62, 9.8, 9.8), 0), flat(oval(131, 62, 7.8, 7.8), 165), flat(oval(131, 62, 5, 5), 0), flat(oval(129, 59.6, 1.8, 1.8), 255),
  flat('M117 59Q130 53 145 60L144 52Q130 45 118 53z', 224), stroke('M116.5 59.5Q130 52.5 146 60', 0, 3.8), stroke('M120 70q11 8 23-1', 0, 1.5, 'opacity="0.5"'), '</g>',
].join('');

/** The windmill at the last hole of a crazy golf course, a ball that waits, and a sign on a string. */
const sail = [
  flat('M-3 16L-24 20V76L-3 78z', 250, 'opacity="0.9"'), stroke('M-24 20V76M-13.5 18V77M-3 28L-24 31M-3 40L-24 42M-3 52L-24 54M-3 64L-24 65M-3 16L-24 20M-3 78L-24 76', 8, 2.2), stroke('M0 0V82', 8, 5),
].join('');
const windmill = [
  ground(224), shaded('M-400-60H1000V170H-400z', 224, 'down', 0.95), glow(140, 96, 130, 90, 0.8),
  [[214, 118, 34, 13], [240, 108, 24, 15], [262, 118, 40, 12], [66, 62, 30, 9], [44, 54, 22, 11], [20, 62, 34, 9], [-120, 90, 60, 16], [-220, 60, 70, 16], [380, 70, 60, 16], [470, 110, 70, 16], [640, 80, 90, 18]].map(([x, y, rx, ry]) => glow(x, y, rx, ry, 1)).join(''), stroke('M186 128q40 6 104 0M-10 72q46 6 96-1', 90, 2, 'opacity="0.4"'),
  shaded('M-34 176L16 120L24 124L34 119L86 176z', 158, 'side', 0.7), stroke('M24 124q-3 14 3 24t-2 20', 235, 3), glow(26, 106, 18, 14, 1), glow(38, 88, 22, 16, 0.9),
  shaded('M-400 170H1000V400H-400z', 146, 'down', 0.3), flat(Array.from({ length: 81 }, (_, i) => `M141 166L${(i - 40) * 150 + 100} 400h75z`).join(''), 255, 'opacity="0.3"'),
  flat('M-400 176C-300 160-200 172-120 164C-60 168-20 160 20 168C60 164 90 170 120 168C170 164 220 170 260 164C320 168 400 160 520 170C700 160 860 172 1000 164V179H-400z', 62),
  flat('M118 184H164L435 400H-153z', 84), flat('M118 182L112 182L-242 400H-171zM164 182L170 182L524 400H453z', 238), stroke('M118 184L-171 402M112 182L-242 400M164 184L453 402M170 182L524 400', 10, 2),
  flat('M108 56L124 54L118 186H92z', 246), shaded('M124 54H156L164 186H118z', 226, 'side', 0.4), flat('M156 54L172 56L190 184L164 186z', 84),
  stroke('M107 68H173M105 80H175M104 92H176M102 104H178M100 116H180M99 128H182M97 140H183M96 152H185M95 164H186M93 176H188', 40, 1.5, 'opacity="0.4"'), stroke('M124 54L118 186M156 54L164 186', 30, 1.8, 'opacity="0.6"'),
  flat('M123 186V156C123 134 159 134 159 156V186z', 252), flat('M127.5 186V157C127.5 140 154.5 140 154.5 157V186z', 6),
  shaded('M100 58C102 36 120 24 140 20C160 24 178 36 180 58C160 64 120 64 100 58z', 60, 'ball', 0.9), stroke('M100 58C120 64 160 64 180 58', 0, 3), flat(oval(140, 18, 4, 5), 30),
  `<g transform="translate(140 80) rotate(38)">${[0, 90, 180, 270].map((turn) => `<g transform="rotate(${turn})">${sail}</g>`).join('')}</g>`, flat(oval(140, 80, 8, 8), 0), flat(oval(138.5, 78.5, 3, 3), 255),
  flat(oval(243, 206, 15, 5), 0), stroke('M243 24V206', 0, 5), stroke('M242.5 26V204', 250, 1.6), flat('M245 26C259 20 273 34 291 27V62C273 69 259 55 245 61z', 20), numerals(267, 54, 27, '18', 255),
  stroke('M62 176V212M220 176V212', 20, 6), stroke('M62 176V210M220 176V210', 230, 2),
  flat('M119.5 187H167.5V223H119.5z', 0, 'transform="translate(2.5 3)"'), shaded('M119.5 187H167.5V223H119.5z', 250, 'side', 0.3), stroke('M119.5 187H167.5V223H119.5z', 10, 1.8), letters(123.5, 203.5, 17, 'BACK', 0), letters(123.5, 219.5, 17, 'SOON', 0),
  stroke('M62 180Q92 190 122.5 190M220 180Q194 190 164.5 190', 10, 2),
  dim(107, 219, 16, 5, 1), flat(oval(103.5, 209.5, 12, 12), 8), shaded(oval(103.5, 209.5, 9.6, 9.6), 255, 'ball', 0.6),
].join('');

/** A wheel of cheese on a plank in a cave, under a lamp, with one wedge pulled out. */
const holes = (list: number[][]) => list.map(([x, y, rx, ry]) => flat(oval(x, y, rx, ry), 50) + flat(oval(x + rx * 0.22, y + ry * 0.24, rx * 0.72, ry * 0.7), 176)).join('');
/** A shelf along the wall of the cave: `far` is how deep into the dark, `level` how high */
const shelf = (way: number, level: number) => {
  const at = (out: number, far: number, lift = 0) => `${(140 + (way * out) / far).toFixed(1)} ${(22 + (level * 76 + lift) / far).toFixed(1)}`;
  return flat(`M${at(150, 0.4)}L${at(150, 9)}L${at(240, 9)}L${at(240, 0.4)}z`, 54) + flat(`M${at(150, 0.4)}L${at(150, 9)}L${at(150, 9, 9)}L${at(150, 0.4, 9)}z`, 84) +
    [5.2, 4, 3.1, 2.4, 1.86, 1.42, 1.06, 0.78, 0.56].map((far) => {
      const x = 140 + (way * 196) / far, y = 22 + (level * 76) / far, r = 38 / far, deep = r * (0.12 + level * 0.1), tall = 27 / far, tone = Math.min(112, 12 + 92 / far ** 1.3);
      return shaded(`M${x - r} ${y - tall}V${y}a${r} ${deep} 0 0 0 ${r * 2} 0V${y - tall}z`, tone, 'side', 0.9) + flat(oval(x, y - tall, r, deep), tone * 1.75);
    }).join('');
};
const cheese = [
  ground(14), glow(140, 60, 210, 120, 0.35), [0.3, 1, 1.75].map((level) => shelf(-1, level) + shelf(1, level)).join(''),
  '<path d="M112 30L-60 226H312L140 30z" fill="#fff" opacity="0.14"/>', glow(126, 34, 60, 34, 0.9),
  shaded('M-400 142H1000V215H-400z', 128, 'down', 0.6), flat('M-400 215H1000V400H-400z', 12), stroke('M-400 215H1000', 225, 2.4), stroke('M-400 162H1000M-400 187H1000', 30, 1.6, 'opacity="0.6"'), dim(150, 176, 150, 34, 1),
  dim(122, 78, 104, 30, 1), dim(122, 78, 104, 30, 0.8),
  shaded('M30 98A86 36 0 0 0 152.3 130.6V180.6A86 36 0 0 1 30 148z', 176, 'side', 0.9), shaded('M197 110V160.5Q201 156 202 148V98Q201 105 197 110z', 120, 'side', 0.6),
  dim(70, 158, 16, 9, 0.4), dim(108, 168, 20, 8, 0.4), dim(52, 146, 9, 7, 0.35),
  stroke('M41 130A86 36 0 0 0 150 145M41 136A86 36 0 0 0 150 151M41 148A86 36 0 0 0 150 163', 20, 2.4, 'opacity="0.55" stroke-dasharray="0.1 5.4"'),
  flat('M152.3 153V181Q180 175 197 160z', 10), flat('M116 98L197 110V160.5L152.3 153.5V130.6z', 226),
  shaded('M116 98L197 110A86 36 0 1 0 152.3 130.6z', 214, 'side', 0.4), glow(96, 84, 60, 22, 0.8), stroke('M31 104A86 36 0 0 0 150 131', 255, 1.8, 'opacity="0.8"'), stroke('M30 98A86 36 0 0 1 202 98', 10, 1.6, 'opacity="0.7"'), stroke('M116 98L152.3 130.6V180M116 98L197 110V160', 20, 2),
  holes([[146, 112, 7, 5.5], [170, 122, 5.5, 5], [184, 142, 7, 7], [164, 142, 5, 5]]),
  dim(222, 208, 62, 10, 1), flat('M178 160L222 130Q252 134 262 152z', 232), flat('M178 160L262 152V203L178 211z', 250), holes([[196, 176, 7.5, 8], [222, 168, 6, 6], [244, 182, 8.5, 9], [212, 194, 6.5, 6.5], [234, 198, 4, 4], [252, 162, 4, 4]]),
  stroke('M178 160L222 130Q252 134 262 152zM178 160V211L262 203V152', 16, 2.2),
  stroke('M126-60V14', 0, 3), shaded('M106 32L118 14H134L146 32z', 60, 'side', 1), stroke('M106 32H146', 230, 2), flat('M118 33a8 8 0 0 0 16 0z', 255),
].join('');

export const COVERS: Record<string, Cover> = {
  'tansy-row-limebox-2027': { art: alderman, piece: [98, 64, 104, 36, 3], turn: 4 },
  'whimbrel-eiderdown-2027': { art: train, piece: [48, 40, 106, 52, -2], turn: 0 },
  'kilnavrach-gauger-2027': { art: cask, piece: [80, 71, 114, 52, -4], turn: -14 },
  'weathervane-alight-2027': { art: pigeon, piece: [66, 46, 98, 48, -3], turn: 8 },
  'kevin-thrupling-it-2027': { art: windmill, piece: [70, 111, 140, 50, 3], turn: -6 },
  'latchmoor-gates-2027': { art: llama, piece: [94, 78, 112, 38, -3], turn: 18 },
  'duskwarden-2027': { art: cheese, piece: [166, 155, 108, 52, -5], turn: 12 },
};
