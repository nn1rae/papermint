import { dim, flat, glow, ground, letters, numerals, shaded, stroke, type Cover } from '../artKit';

const each = <T>(list: readonly T[], draw: (item: T, i: number) => string) => list.map(draw).join('');
const count = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A titan arum, still shut, in an iron urn under the ribs of a glasshouse. */
const fold = (u: number) => [150 + 13 * u, 161 - 3 * u * u, 150 + 62 * u, 154, 150 + 56 * u, 104, 150 + 33 * u, 80 - 6 * u - 17 * u * u];
const folds = [-1, -0.88, -0.68, -0.42, -0.14, 0.14, 0.42, 0.68, 0.88, 1];
const leaf = (x: number, y: number, size: number, turns: number[]) =>
  each(turns, (turn) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${flat('M0 0C-17-24-13-66 3-92C17-64 15-24 0 0z', 6)}${stroke('M0-6Q-3-46 2-80', 170, 1.7)}</g>`);
const spike = 'M133 90C130 52 138 18 150 2C162 18 171 52 168 90z';
const arum = [
  ground(100), glow(232, 66, 150, 130, 0.95), dim(58, 110, 130, 130, 0.8),
  // The arches go back to one point, behind the bud.
  each([0.36, 0.56, 0.86, 1.3, 1.95, 3], (s) => stroke(`M${150 - 106 * s} ${128 + 62 * s}V${128 - 26 * s}A${106 * s} ${106 * s} 0 0 1 ${150 + 106 * s} ${128 - 26 * s}V${128 + 62 * s}`, 12, 1.4 + 1.9 * s)),
  each([0, 30, 60, 90, 120, 150, 180], (a) => { const x = Math.cos((a * Math.PI) / 180) * 106, y = -26 - Math.sin((a * Math.PI) / 180) * 106; return stroke(`M${150 + x * 0.36} ${128 + y * 0.36}L${150 + x * 5} ${128 + y * 5}`, 12, 1.8); }),
  flat('M150 128L-380 438H680z', 168), dim(172, 214, 130, 30, 0.8), flat('M150 128L-380 438V330zM150 128L680 438V330z', 26),
  flat('M86 164C94 152 108 150 122 144Q150 134 178 144C192 150 206 152 214 164z', 12),
  // The spike stands in one great leaf, dark inside, that is still wrapped around it.
  flat('M117 69C116 58 122 58 126 55C130 47 136 50 140 46C150 42 162 40 166 46C172 43 177 49 179 50C184 52 184 58 183 60L172 96H128z', 8), stroke('M118 66Q117 58 125 56Q129 48 137 49M165 47Q171 43 176 49Q183 50 183 58', 190, 2.2),
  `<clipPath id="spike"><path d="${spike}"/></clipPath>`, shaded(spike, 224, 'side', 1), stroke('M143 60C140 46 145 30 149 14M152 60C153 44 152 36 151 26M161 64C162 50 160 34 155 22', 40, 1.9, 'opacity="0.6"'),
  '<g clip-path="url(#spike)">', dim(151, 84, 46, 34, 1), dim(151, 84, 40, 24, 1), stroke('M124 74Q150 82 178 70', 0, 13, 'opacity="0.6"'), '</g>',
  each(folds.slice(1), (u, i) => {
    const a = fold(folds[i]), b = fold(u);
    return shaded(`M${a[0]} ${a[1]}C${a.slice(2).join(' ')}Q${(a[6] + b[6]) / 2 - 1} ${(a[7] + b[7]) / 2 - 9 + 5 * u * u} ${b[6]} ${b[7]}C${b[4]} ${b[5]} ${b[2]} ${b[3]} ${b[0]} ${b[1]}z`, [176, 214, 240, 240, 216, 186, 150, 112, 80][i], 'side', 1);
  }),
  dim(150, 164, 60, 20, 1),
  // The urn, on its stone
  shaded('M104 218H196V400H104z', 214, 'side', 0.9), stroke('M104 400V218H196V400', 10, 2.2),
  stroke('M98 174C70 162 60 190 78 198C90 202 96 190 87 187M202 174C230 162 240 190 222 198C210 202 204 190 213 187', 10, 5),
  shaded('M94 170H206C206 190 184 198 166 206H134C116 198 94 190 94 170z', 90, 'side', 1),
  each([-0.8, -0.5, -0.17, 0.17, 0.5, 0.8], (u) => stroke(`M${150 + 58 * u} 172Q${150 + 52 * u} 192 ${150 + 18 * u} 204`, 6, 2.4)),
  shaded('M134 204h32l3 5C174 212 182 212 184 218H116C118 212 126 212 131 209z', 90, 'side', 1),
  flat('M82 162a68 8 0 0 1 136 0v6a68 8 0 0 1-136 0z', 10), stroke('M83 164a67 8 0 0 0 134 0', 200, 4.4),
  leaf(6, 240, 1, [-34, 34, 4, -14, 20]), leaf(296, 242, 1.05, [36, -36, -6, 14, -21]),
].join('');

/** An old telephone on a rock, with its cable in the sea and one island far away. */
const dial = (x: number, y: number, r: number) =>
  `<g transform="translate(${x} ${y}) scale(${r / 34} ${r / 36})">${shaded('M-34 0a34 34 0 1 0 68 0a34 34 0 1 0-68 0z', 236, 'side', 1)}<circle r="30" fill="#161616"/>${each(count(10), (i) => `<circle cx="21.5" r="5" fill="#f6f6f6" transform="rotate(${-30 - i * 30})"/>`)}${shaded('M-11.5 0a11.5 11.5 0 1 0 23 0a11.5 11.5 0 1 0-23 0z', 236, 'side', 0.5)}${stroke('M34 22L20 12', 236, 4.5)}</g>`;
const cable = 'M200 162C222 158 235 166 241 180C246 192 252 200 268 202';
const phone = [
  ground(206), shaded('M-400-60H1000V128H-400z', 226, 'down', 1), glow(130, 92, 190, 80, 1),
  stroke('M-30 26q46-10 92 2M224 44q50-9 130 2M-40 60q34-6 64 0', 60, 3.6, 'opacity="0.35"'),
  shaded('M-400 128H1000V400H-400z', 140, 'down', 0.6), `<clipPath id="sea"><path d="M-400 128H1000V400H-400z"/></clipPath><g clip-path="url(#sea)">${glow(128, 142, 150, 40, 1)}</g>`,
  shaded('M226 129C234 125 240 123 246 118C252 113 262 113 268 117C274 120 280 125 292 129z', 50, 'side', 1), flat('M253 115v-7l4-4l4 4v7z', 14),
  stroke('M222 136h80M-20 139h74M236 145h110M-30 151h52M228 157h48M262 168h90M-30 166h34M272 184h70M-30 184h14M286 206h40', 244, 2.2, 'opacity="0.85"'),
  // The rock
  flat('M-70 240L-34 208L-6 184L30 170H214L234 180L242 198L254 212L258 240L276 400H-70z', 22),
  flat('M-6 184L36 166H214L234 180L206 186L172 184L124 193L78 187L34 192z', 190), flat('M-6 184L34 192L24 212L-8 222L-34 208z', 128), flat('M34 192L78 187L88 210L60 240H4L24 212z', 92), flat('M78 187L124 193L112 226L100 240H60L88 210z', 62), flat('M172 184L206 186L212 206L190 240H156z', 76),
  stroke('M124 193L132 214L122 240M172 184L160 206L168 226M206 186L222 204L218 224M34 192L24 212', 6, 2.4),
  stroke('M-60 214q18 6 30-1M262 224q16 5 48 0', 250, 3),
  // The telephone
  dim(134, 170, 100, 11, 1),
  shaded('M90 82C90 76 96 72 104 72H152C160 72 166 76 166 82C168 112 186 136 202 150C208 156 210 162 210 170H46C46 162 48 156 54 150C70 136 88 112 90 82z', 54, 'side', 1),
  stroke('M97 84C95 112 79 136 60 152', 255, 3, 'opacity="0.75"'), stroke('M160 84C162 110 176 134 194 150', 255, 2, 'opacity="0.4"'), stroke('M50 161H206', 200, 1.8, 'opacity="0.7"'), stroke('M104 78H150', 255, 2.2, 'opacity="0.55"'),
  dial(128, 120, 33),
  shaded('M46 82C44 58 58 43 82 42C112 39 144 39 174 42C198 43 212 58 210 82H170C171 72 166 62 154 61C138 59 118 59 102 61C90 62 85 72 86 82z', 46, 'side', 1),
  shaded('M43 81h46v6q-2 5-8 5h-30q-6 0-8-5zM167 81h46v6q-2 5-8 5h-30q-6 0-8-5z', 88, 'side', 1), stroke('M44 81h44M168 81h44', 6, 2),
  stroke('M64 53C80 46 176 46 192 53', 255, 3, 'opacity="0.85"'), stroke('M53 74C53 66 56 60 60 57', 255, 2.6, 'opacity="0.7"'),
  each(['M94 78C84 72 84 56 93 49Q101 49 99 55C95 63 98 71 107 75z', 'M162 78C172 72 172 56 163 49Q155 49 157 55C161 63 158 71 149 75z'], (horn) => shaded(horn, 84, 'side', 1) + stroke(horn, 4, 1.6)),
  // The cable
  stroke(cable, 6, 8.6), stroke(cable, 226, 5), stroke(cable, 6, 5, 'stroke-dasharray="1.8 3.4" style="stroke-linecap:butt"'),
  stroke('M250 204a18 5 0 0 0 36 0a18 5 0 0 0-14-4.8M243 208a26 8 0 0 0 50 1', 250, 2.4),
].join('');

/** A prize marrow, shown like the crown jewels: a velvet cushion, a rosette, and a rope to keep people back. */
const marrow = 'M46 82C44 56 62 38 96 32C146 24 206 23 240 34C266 43 278 66 274 90C269 116 246 128 208 131C158 136 110 136 82 129C56 122 48 106 46 82z';
const run = (v: number) => [[46, 80], [50, 80 + v * 34], [70, 80 + v * 49], [106, 80 + v * 51], [144, 79 + v * 54], [184, 77 + v * 55], [218, 77 + v * 53], [252, 78 + v * 48], [270, 80 + v * 34], [275, 82]].map((at) => at.join(' '));
const stripe = (from: number, to: number) => { const [a, b] = [run(Math.sin(from / 57.3)), run(Math.sin(to / 57.3)).reverse()]; return `M${a[0]}C${a.slice(1).join(' ')}C${b.slice(1).join(' ')}z`; };
const post = (x: number) => shaded(`M${x - 5} 164h10V400h-10z`, 190, 'side', 1) + shaded(`M${x - 8} 158h16v8h-16z`, 170, 'side', 1) + shaded(`M${x - 9} 149a9 9 0 1 0 18 0a9 9 0 1 0-18 0z`, 214, 'ball', 1);
const tassel = (x: number, y: number, turn: number) => `<g transform="translate(${x} ${y}) rotate(${turn})">${shaded('M-3 4L-8 27Q0 31 8 27L3 4z', 226, 'side', 1)}${stroke('M-3 12v13M2 12v14', 20, 1.6)}${shaded('M-6 2a6 6 0 1 0 12 0a6 6 0 1 0-12 0z', 240, 'ball', 1)}</g>`;
const cushion = 'M44 146C84 126 220 126 260 146C253 162 253 176 258 192C216 207 88 207 46 192C51 176 51 162 44 146z';
const prize = [
  ground(26), flat('M-120-60H36L262 206H40z', 255, 'opacity="0.17"'), glow(152, 176, 160, 60, 0.35),
  shaded('M66 200H238L246 214V400H58V214z', 78, 'side', 1), stroke('M58 215H246', 6, 2),
  tassel(44, 146, 40), tassel(260, 146, -40), tassel(46, 192, 22), tassel(258, 192, -22),
  shaded(cushion, 132, 'side', 1), stroke(cushion, 240, 2.6),
  glow(132, 176, 56, 22, 0.45), dim(158, 132, 124, 26, 1), stroke('M52 151Q82 154 104 170M54 188Q82 178 108 183M252 151Q222 155 200 170M250 188Q224 179 198 183', 10, 3.4, 'opacity="0.85"'), stroke('M58 146Q88 149 112 165M56 183Q84 172 108 177M194 164Q216 150 240 147', 255, 2.6, 'opacity="0.6"'),
  // The marrow
  stroke('M36 46C28 24 46 10 58 17C68 24 58 37 50 31C45 25 52 19 58 24', 236, 3),
  shaded('M70 52C54 56 40 52 27 42L11 62C18 82 34 94 48 98L64 112z', 176, 'side', 1), stroke('M30 50C40 60 50 64 64 66M20 60C28 74 40 82 56 86', 14, 2.6), `<g transform="translate(18.6 52) rotate(-51) scale(1 0.62)">${flat('M13.4 0Q12 8 4.2 12.6Q-5 13-10.8 7.8Q-13 0-10.8-7.8Q-5-13 4.2-12.6Q12-8 13.4 0z', 218)}${each([0, 72, 144, 216, 288], (turn) => stroke('M2.4 0H6.4', 70, 2.6, `transform="rotate(${turn})"`))}</g>`,
  `<clipPath id="rind"><path d="${marrow}"/></clipPath>`, flat(marrow, 250), '<g clip-path="url(#rind)">',
  each([[-90, -70], [-55, -43], [-28, -16], [-1, 11], [27, 39], [54, 68]], ([from, to]) => flat(stripe(from, to), 44)),
  each([-70, -55, -43, -28, -16, -1, 11, 27, 39, 54], (at, i) => stroke(stripe(at, at), i % 2 ? 44 : 250, 3.6, `stroke-dasharray="${['9 8 3 5 14 11 5 7', '4 9 12 6 2 13 7 10', '13 7 5 12 3 9'][i % 3]}" stroke-dashoffset="${i * 17}"`)),
  each([-49, -22, 5, 33], (at, i) => stroke(stripe(at, at), 226, 2.6, `stroke-dasharray="0.1 ${21 + i * 5} 4 13 0.1 9 2 31" stroke-dashoffset="${i * 23}"`)),
  `<path d="${marrow}" fill="url(#ball)" opacity="0.85"/>`, '</g>',
  // The rosette
  shaded('M206 172L196 206L208 200L216 209L219 174zM221 174L232 207L238 198L250 199L232 170z', 226, 'side', 1),
  '<g transform="translate(219 164) scale(0.86)">', each(count(16), (i) => `<g transform="rotate(${i * 22.5})">${shaded('M0 0L-5.4-22Q0-27 5.4-22z', i % 2 ? 252 : 190, 'side', 0.9)}</g>`), each(count(16), (i) => stroke('M0-14V-21', 20, 1.8, `transform="rotate(${i * 22.5 + 11.25})"`)), '<circle r="13" fill="#101010"/>', shaded('M-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0z', 246, 'ball', 0.5), '</g>',
  // The rope
  each([-280, 0, 280], (x) => { const d = `M${10 + x} 172Q${150 + x} 262 ${290 + x} 172`; return stroke(d, 4, 12) + stroke(d, 190, 8) + `<g transform="translate(0 -1.6)">${stroke(d, 255, 2.4)}</g>`; }), each([-270, 10, 290, 570], post),
].join('');

/** The badger, in the cap and collar of a station master, sits for an official portrait. */
const mirror = (part: string) => part + `<g transform="translate(300 0) scale(-1 1)">${part}</g>`;
const face = 'M96 74C84 84 77 102 79 118L71 124L82 128L76 137L88 138L85 148L100 148C112 154 118 168 130 174Q150 184 170 174C182 168 188 154 200 148L215 148L212 138L224 137L218 128L229 124L221 118C223 102 216 84 204 74Q150 54 96 74z';
const badger = [
  ground(74), glow(146, 34, 170, 112, 0.85),
  // Coat, collar and tie
  shaded('M-60 400V290C-40 214 40 196 100 176L150 220L200 176C260 196 340 214 360 290V400z', 60, 'side', 1),
  flat('M114 162L150 212L186 162z', 16), shaded('M138 194h24l10 30v170h-44V224z', 150, 'side', 1), stroke('M150 203L166 217V400M150 203L134 217V400', 8, 2.4),
  mirror(stroke('M98 184L74 192L96 214L84 222L124 300', 8, 2.4) + shaded('M96 219a5 5 0 1 0 10 0a5 5 0 1 0-10 0z', 246, 'ball', 0.7)),
  mirror(flat('M112 162L150 203L135 219L98 181z', 250) + stroke('M112 162L150 203L135 219L98 181', 20, 2)),
  // Ears and face
  mirror(shaded('M98 86C82 92 68 84 68 70C68 56 84 50 98 60z', 20, 'side', 0.6) + stroke('M71 78C67 66 74 57 86 56', 245, 5)),
  shaded(face, 250, 'side', 0.7), `<clipPath id="fur"><path d="${face}"/></clipPath><g clip-path="url(#fur)">`,
  dim(150, 66, 90, 22, 1), dim(130, 154, 8, 18, 0.4), dim(171, 150, 9, 22, 0.8), dim(150, 184, 44, 11, 1),
  mirror(flat('M96 70C87 84 90 104 102 117C112 127 121 138 127 150C134 144 139 131 140 116C141 100 138 88 131 78C124 66 106 62 96 70z', 14)),
  mirror(stroke('M103 78q-4 12 0 22M111 74q-3 8-2 14M129 118q2 9-1 17M120 118q4 6 5 12', 130, 1.7, 'opacity="0.6"') + stroke('M88 112l-9 8M92 122l-9 9M98 132l-8 9M108 140l-7 9M118 148l-5 8M128 160l-6 5M147 78l-2 14M148 100l-1 16', 50, 1.8, 'opacity="0.55"')), '</g>',
  // Eyes
  each([118, 182], (x) => flat(`M${x - 12} 103Q${x - 1} 93.5 ${x + 12} 102Q${x + 1} 111.5 ${x - 12} 103z`, 252) + `<circle cx="${x + 1.6}" cy="101.6" r="5.6" fill="#000"/><circle cx="${x - 0.4}" cy="99.6" r="1.8" fill="#fff"/>` + stroke(`M${x - 13} 102.6Q${x - 1} 92 ${x + 13} 101.6`, 0, 3) + stroke(`M${x - 13} 96Q${x - 1} 86 ${x + 13} 95M${x - 9} 111Q${x + 1} 116.5 ${x + 10} 110`, 150, 1.9, 'opacity="0.8"')),
  // Nose and mouth
  shaded('M133 147C133 137 142 134 150 134C158 134 167 137 167 147C167 155 159 161 150 162C141 161 133 155 133 147z', 18, 'ball', 0.6), flat('M139 142Q143 137 151 139Q145 143 141 146z', 240),
  stroke('M150 162V168M150 168C144 174 136 173 130 177M150 168C156 174 164 173 170 177', 6, 2.8),
  // The cap
  shaded('M96 60C92 66 90 72 94 80Q150 60 206 80C210 72 208 66 204 60Q150 44 96 60z', 14, 'side', 0.7), stroke('M112 63Q146 54 176 58', 235, 2.6, 'opacity="0.8"'), stroke('M95 79Q150 59 205 79', 230, 1.8),
  shaded('M92 40Q150 26 208 40L205 61Q150 45 95 61z', 34, 'side', 1), stroke('M93 43Q150 29 207 43M95 58Q150 42 205 58', 225, 2),
  shaded('M92 40C70 34 78 14 104 8C132 1 168 1 196 8C222 14 230 34 208 40Q150 26 92 40z', 62, 'side', 1), stroke('M88 24C106 8 140 6 164 7', 200, 2, 'opacity="0.55"'),
  '<g transform="translate(150 43)">', shaded('M-11 0a11 11 0 1 0 22 0a11 11 0 1 0-22 0z', 240, 'ball', 0.6), '<circle r="7" fill="#101010"/>', stroke('M-6 0H6M0-6V6M-4.2-4.2L4.2 4.2M-4.2 4.2L4.2-4.2', 235, 1.6), '</g>',
].join('');

/** A garden gnome, photographed for the police: height lines on the wall and a number in his hands. */
const hat = 'M92 84C108 66 114 36 139 13C149 4 163 7 162 18C166 42 190 64 208 84C170 72 130 72 92 84z';
const coat = 'M-14 400V276C-8 214 40 178 100 160H200C260 178 308 214 314 276V400z';
const whiskers = 'M100 102C92 130 90 160 106 184C118 200 136 208 150 216C164 208 182 200 194 184C210 160 208 130 200 102C197 120 189 130 178 135H122C111 130 103 120 100 102z';
const gnome = [
  ground(232), glow(110, 60, 190, 130, 0.6),
  each([24, 52, 80, 108, 136, 164, 192, 220, 248], (y, i) => stroke(`M-400 ${y}H1000`, 30, i % 2 ? 1.6 : 3)),
  each([['40', 24], ['30', 80], ['20', 136]] as const, ([mark, y]) => numerals(28, y - 8, 19, mark, 20) + numerals(276, y - 8, 19, mark, 20)),
  // The flash throws his shadow on the wall.
  `<g transform="translate(17 7)" opacity="0.5">${flat(hat, 0)}${flat(whiskers, 0)}${flat(coat, 0)}${flat('M94 84C92 120 96 150 110 170H190C204 150 210 120 208 84z', 0)}</g>`,
  shaded(coat, 78, 'side', 1),
  // His face
  each([[98, 206], [202, 140]], ([x, tone]) => shaded(`M${x - 9} 106a9 13 0 1 0 18 0a9 13 0 1 0-18 0z`, tone, 'ball', 0.6)),
  shaded('M101 80C99 108 106 130 122 142H178C194 130 201 108 199 80z', 208, 'side', 0.9), dim(150, 82, 62, 15, 1), dim(126, 101, 18, 9, 0.5), dim(174, 101, 18, 9, 0.6), glow(119, 118, 13, 9, 0.8), glow(178, 118, 12, 8, 0.45),
  shaded(whiskers, 240, 'side', 0.7), stroke('M106 136C103 158 110 178 124 194M118 144C116 164 122 184 136 202M134 150C133 172 138 192 146 208M166 150C167 172 162 192 154 208M182 144C184 164 178 184 164 202M194 136C197 158 190 178 176 194', 40, 1.8, 'opacity="0.55"'),
  dim(150, 174, 58, 14, 0.7),
  each([126, 174], (x) => flat(`M${x - 12.5} 102Q${x} 92 ${x + 12.5} 101.4Q${x} 110.6 ${x - 12.5} 102z`, 252) + `<circle cx="${x - 0.6}" cy="101" r="5.7" fill="#000"/><circle cx="${x - 2.6}" cy="99" r="1.8" fill="#fff"/>` + stroke(`M${x - 13.5} 102Q${x} 90.4 ${x + 13.5} 101.2`, 0, 3.2) + stroke(`M${x - 9} 111Q${x} 115 ${x + 9} 110.4`, 0, 1.7, 'opacity="0.5"')),
  each(['M106 90C114 80 132 81 144 95C132 93 120 93 111 98C106 97 103 94 106 90z', 'M194 90C186 80 168 81 156 95C168 93 180 93 189 98C194 97 197 94 194 90z'], (brow) => shaded(brow, 248, 'side', 0.4) + stroke(brow, 10, 1.6)),
  shaded('M133 113a17 14.5 0 1 0 34 0a17 14.5 0 1 0-34 0z', 222, 'ball', 1), stroke('M134 117Q138 128 150 128Q162 128 166 117', 0, 2, 'opacity="0.7"'),
  stroke('M137 146Q150 139 163 146', 0, 3.2),
  each(['M150 126C138 118 118 124 104 142C122 147 140 144 150 133C160 144 178 147 196 142C182 124 162 118 150 126z'], (tash) => shaded(tash, 252, 'side', 0.5) + stroke(tash, 10, 1.7)), stroke('M142 129Q128 130 116 139M158 129Q172 130 184 139', 30, 1.6, 'opacity="0.55"'),
  // His hat, with an old chip in the brim
  shaded(hat, 58, 'side', 1), stroke('M117 60C122 46 131 30 145 18', 255, 3.4, 'opacity="0.75"'), stroke('M150 34Q162 42 170 38M142 52Q162 62 184 57', 6, 2.6),
  shaded('M88 86C90 80 94 79 98 78C132 67 168 67 202 78C206 79 210 80 212 86C213 93 208 96 203 93C168 81 132 81 97 93C92 96 87 93 88 86z', 84, 'side', 1), flat('M191 80l8-3 14 6 1 11-12 3-4-7-6-2z', 252), stroke('M199 77l-8 3 1 8 6 2 4 7', 0, 1.8), stroke('M192 79l-7-8 3-8-7-7 1-7', 215, 1.8),
  // The board
  shaded('M70 170H230V215H70z', 20, 'side', 0.4), stroke('M75 175H225V210H75z', 230, 1.7), letters(97, 206, 42, '6830', 252, 'letter-spacing="2"'),
  mirror(
    shaded('M-6 262C-2 228 18 194 40 172L60 176L62 216C50 224 42 240 40 262z', 100, 'side', 1) + stroke('M-6 262C-2 228 18 194 40 172M62 216C50 224 42 240 40 262', 8, 2.4) +
    each([[172, 22], [182, 27], [192, 26], [202, 20]], ([y, long]) => shaded(`M54 ${y}h${long}a5 5 0 0 1 0 10h${-long}z`, 226, 'down', 0.45) + stroke(`M54 ${y}h${long}a5 5 0 0 1 0 10h${-long}`, 0, 1.7)) +
    shaded('M44 164L60 170V216L47 221Q42 192 44 164z', 244, 'side', 0.6) + stroke('M44 164L60 170V216L47 221Q42 192 44 164z', 0, 1.9)
  ),
].join('');

/** An oak card index with one drawer out. The drawer comes forward from one point above the frame. */
const forward = (x: number, y: number, k: number) => `${(150 + (x - 150) * k).toFixed(1)} ${(-30 + (y + 30) * k).toFixed(1)}`;
const drawer = (x: number, y: number, k: number, label = '') => {
  const at = `translate(${150 + (x - 150) * k} ${-30 + (y + 30) * k}) scale(${k})`, line = 2 / k;
  return `<g transform="${at}">${shaded('M-43 0H43V50H-43z', 112, 'side', 0.8)}${stroke('M-40 12q30-4 44 0t36-2M-40 24q20 3 34 0M8 22q16 4 32 0M-40 38q30-4 50 0t30 0M-40 45q40 3 80-1', 20, 1.5 / k, 'opacity="0.5"')}${stroke('M-37 44V6H37', 210, line, 'opacity="0.55"')}${stroke('M-37 44H37V6', 6, line)}${stroke('M-43 0H43V50H-43z', 4, line * 1.3)}${shaded('M-19 7h38v23h-38z', 200, 'side', 1)}${stroke('M-19 7h38v23h-38z', 4, line)}${flat('M-15 11h30v15h-30z', 252)}${stroke('M-15 26V11H15', 30, line * 0.8)}${label ? numerals(0, 25.2, 18.5, label) : stroke('M-10 16h18M-10 21h11', 60, 1.8)}${shaded('M-14 34H14C14 42 7 45 0 45S-14 42-14 34z', 214, 'side', 1)}${stroke('M-14 34H14C14 42 7 45 0 45S-14 42-14 34z', 4, line)}</g>`;
};
const card = (i: number, up: number, tab?: number) => {
  const k = 1.04 + i * 0.062, top = 62 - up, edge = `M${forward(110, 78, k)}L${forward(110, top, k)}${tab ? `L${forward(tab - 9, top, k)}L${forward(tab - 7, top - 6, k)}L${forward(tab + 7, top - 6, k)}L${forward(tab + 9, top, k)}` : ''}L${forward(190, top, k)}L${forward(190, 78, k)}`;
  return shaded(`${edge}z`, 250, 'side', 0.5) + stroke(edge, 4, 1.8);
};
const cards = [
  // One drawer, over and over. The open drawer hides the first of them.
  ground(40), `<g id="drawer">${drawer(150, 56, 1)}</g>`, each([-3, -2, -1, 0, 1, 2, 3], (column) => each([-3, -2, -1, 0, 1, 2, 3], (row) => `<use href="#drawer" x="${column * 94}" y="${row * 58}"/>`)),
  flat('M-400-60H1000V400H-400z', 0, 'opacity="0.3"'), glow(70, 30, 150, 110, 0.35), dim(270, 200, 130, 130, 0.8),
  // Its shadow falls down and to the right.
  flat('M107 54H193V106H107z', 2), flat('M193 58L247 134V220H102L77 201H223V116z', 0, 'opacity="0.6"'),
  // The cards stand between the two sides of the drawer. One is pulled up.
  flat(`M${forward(106, 60, 1)}L${forward(106, 60, 1.7)}L${forward(194, 60, 1.7)}L${forward(194, 60, 1)}z`, 6),
  card(0, 40), stroke('M118 38h52M118 48h64M118 58h40', 40, 2.2), card(1, 8, 128),
  each([0, 0, 170, 0, 0, 148, 0, 0], (tab, i) => card(i + 2, 0, tab)),
  stroke(`M${forward(107, 60, 1.02)}L${forward(107, 60, 1.64)}`, 176, 4), stroke(`M${forward(193, 60, 1.02)}L${forward(193, 60, 1.64)}`, 84, 4),
  drawer(150, 56, 1.7, 'Z'),
].join('');

/** A giant hand, very careful, lifts the model church out of its village by the spire. */
type Bone = [x: number, y: number, half: number];
const smooth = (p: number[][]) => `M${p[0].join(' ')}` + p.slice(1).map((q, i) => { const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 2] ?? q; return `C${[b[0] + (q[0] - a[0]) / 6, b[1] + (q[1] - a[1]) / 6, q[0] - (c[0] - b[0]) / 6, q[1] - (c[1] - b[1]) / 6, q[0], q[1]].map((v) => v.toFixed(1)).join(' ')}`; }).join('');
/** One side of a finger, from a row of joints with half the width at each */
const edge = (row: Bone[], side: number) => row.map(([x, y, half], i) => { const a = row[Math.max(0, i - 1)], b = row[Math.min(row.length - 1, i + 1)], long = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x + (side * half * (b[1] - a[1])) / long, y - (side * half * (b[0] - a[0])) / long]; });
/** Shadow that grows softly towards a line */
const under = (d: string) => each([24, 18, 13, 8, 4], (width, i) => stroke(d, 0, width, `opacity="${0.1 + i * 0.03}" style="stroke-linecap:butt"`));
const outline = (row: Bone[]) => {
  const [a, b] = row.slice(-2), long = Math.hypot(b[0] - a[0], b[1] - a[1]), out = [(b[0] - a[0]) / long, (b[1] - a[1]) / long];
  return smooth([...edge(row, 1), ...[-0.8, 0, 0.8].map((t) => [b[0] + b[2] * (out[0] * Math.cos(t) - out[1] * Math.sin(t)), b[1] + b[2] * (out[1] * Math.cos(t) + out[0] * Math.sin(t))]), ...edge(row, -1).reverse()]);
};
const finger = (row: Bone[], id: string, tone: number) =>
  `${stroke(outline(row), 6, 4.4)}${flat(outline(row), tone)}<clipPath id="${id}"><path d="${outline(row)}"/></clipPath><g clip-path="url(#${id})">${under(smooth(edge(row, 1)))}</g>`;
const house = (x: number, y: number, w: number, tall = 0.5) =>
  shaded(`M${x} ${y - w * tall}h${w}V${y + 16}h${-w}z`, 240, 'side', 1) + flat(`M${x + w * 0.16} ${y - w * tall + 5}h5v6h-5zM${x + w * 0.62} ${y - w * tall + 5}h5v6h-5z`, 10) +
  shaded(`M${x - 3} ${y - w * tall + 1}L${x + w * 0.2} ${y - w * (tall + 0.42)}H${x + w * 0.8}L${x + w + 3} ${y - w * tall + 1}z`, 44, 'side', 1) + flat(`M${x + w * 0.64} ${y - w * (tall + 0.62)}h5v9h-5z`, 20);
/** The church, hung from the tip of its spire */
const church = [
  stroke('M0-10V2M-4.4-6H4.4', 250, 2.4),
  shaded('M13 60L20 41H60L69 62H13z', 58, 'side', 1), shaded('M13 60H64V88H13z', 236, 'down', 0.6), each([25, 40, 55], (x) => flat(`M${x - 3.4} 82V72Q${x} 64 ${x + 3.4} 72V82z`, 6)),
  shaded('M-14 48H14V88H-14z', 246, 'side', 0.9), flat('M-4.4 68V58Q0 49 4.4 58V68z', 6), stroke('M-14 76H14', 60, 1.6), stroke('M14 48V88', 6, 2),
  shaded('M0 0L15 47H-15z', 128, 'side', 1), flat('M0 0L15 47H3z', 20), stroke('M-16 48H16', 6, 2.4),
  shaded('M-22 88H74L70 95H-18z', 70, 'side', 1), stroke('M-22 88H74', 250, 1.8), stroke('M-8 101h.1M20 104h.1M44 101h.1M58 107h.1M4 109h.1', 10, 3.6),
].join('');
const index: Bone[] = [[200, 60, 18], [176, 58, 14], [152, 55, 12], [131, 56, 12], [121, 68, 10.5], [117, 82, 10], [124, 104, 8.5]];
const thumb: Bone[] = [[240, 70, 24], [214, 86, 19], [194, 98, 15], [176, 106, 13], [162, 110, 13], [148, 109, 11.5], [136, 104, 9]];
const wrist = 'M201 111.3C209 108 216 105.5 224 102.2C234 98 243 95 252.6 90.4C270 82 284 70 293 55', web = 'M174.5 71.9C183 74 190 76.5 190 80C190 83 184 87 178 90.2';
const palm = `${wrist}L256-2C237 6 218 11 200 18.4L190 31L184 44${web.replace('M', 'L')}L196 100z`;
const lift = [
  ground(92), glow(120, 150, 230, 90, 0.75), glow(150, 60, 120, 90, 0.3),
  // The village, with an empty plot
  flat('M-400 188Q150 178 1000 188V400H-400z', 74), shaded('M104 226L128 194H212L236 226z', 206, 'down', 0.4), flat('M136 200H200L206 212H130z', 24), dim(168, 206, 54, 12, 0.6),
  each([[-44, 200, 24], [8, 199, 22], [38, 201, 24], [72, 199, 22], [226, 199, 22], [252, 201, 25], [286, 199, 22], [320, 200, 24]] as const, ([x, y, w]) => house(x, y, w)),
  each([[-60, 226, 38], [-12, 228, 40], [38, 226, 40], [228, 227, 40], [278, 226, 38], [326, 228, 40]] as const, ([x, y, w]) => house(x, y, w)),
  // The hand comes in from the top right.
  '<g transform="translate(24 2) scale(0.92)">',
  finger([[200, 30, 11], [182, 22, 9.5], [164, 15, 9.5], [152, 12, 8.2], [140, 12, 8.2], [124, 17, 6.8]], 'little', 200),
  finger([[192, 40, 13], [168, 30, 11], [143, 27, 11], [127, 32, 9.5], [114, 42, 9], [102, 60, 7.5]], 'ring', 212),
  finger([[186, 50, 14], [160, 41, 11.5], [134, 39, 11.5], [120, 49, 10], [111, 63, 9.5], [106, 87, 8]], 'middle', 222),
  finger(index, 'index', 236),
  shaded('M107 84C105 92 107 100 113 105L118 100C114 95 113 90 113 84z', 250, 'side', 0.3), stroke('M107 84C105 92 107 100 113 105M113 84C113 90 114 95 118 100', 6, 1.7),
  stroke('M122 47Q127 43 133 43M119 52Q124 47 130 46M110 72Q113 68 118 68', 20, 1.6, 'opacity="0.6"'),
  `<g transform="translate(134 88) rotate(7) scale(1.08)">${church}</g>`,
  // The palm joins them, and then the wrist.
  stroke(`M200 18.4C218 11 237 6 256-2${wrist}${web}${outline(thumb)}`, 6, 4.4, 'style="stroke-linecap:butt"'), flat(outline(thumb), 236), flat(palm, 236),
  `<clipPath id="palm"><path d="${palm}"/><path d="${outline(index)}"/><path d="${outline(thumb)}"/></clipPath><g clip-path="url(#palm)">${under(smooth(edge(thumb, 1).slice(2).reverse()) + wrist.slice(wrist.indexOf('C')))}${under('M174.5 71.9C183 74 190 76.5 190 80C190 84 183 84 172 78')}`, dim(262, 74, 46, 18, 0.4), glow(222, 24, 44, 14, 0.6), '</g>',
  stroke('M184 23.4Q192 25 196 33M179 33.4Q188 35 192 43M174 43.6Q184 44 189 53', 6, 2.2),
  stroke('M206 34Q226 28 246 18M202 47Q226 42 250 32M200 60Q226 58 254 46M222 86Q242 76 262 62', 0, 3, 'opacity="0.17"'), stroke('M168 99Q173 103 173 109M164 100Q168 104 168 110', 20, 1.6, 'opacity="0.55"'),
  shaded('M136 108C139 103 149 104 156 110C155 117 147 119 139 116C135 114 134 111 136 108z', 252, 'side', 0.25), stroke('M136 108C139 103 149 104 156 110C155 117 147 119 139 116', 6, 1.7),
  shaded('M250-14L298 72L322 60L274-28z', 250, 'side', 0.6), stroke('M250-14L298 72L322 60L274-28z', 6, 2.4), shaded('M280 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0z', 30, 'ball', 1), shaded('M268-34L328 70L760-180L700-300z', 40, 'side', 0.6),
  '</g>',
].join('');

export const COVERS: Record<string, Cover> = {
  'haverthwick-bellglass-2027': { art: arum, piece: [94, 88, 112, 44, -4] },
  'ropewalk-headword-2027': { art: cards, piece: [86, 124, 128, 46, -3], turn: 18 },
  'long-patience-leadsman-2028': { art: phone, piece: [80, 98, 98, 48, 3], turn: 0 },
  'tithewright-rowkeeper-2028': { art: prize, piece: [92, 54, 130, 48, -3], turn: -20 },
  'kindlewick-2027': { art: badger, piece: [91, 84, 118, 36, -3], turn: 18 },
  'fettlemere-2027': { art: lift, piece: [92, 70, 110, 48, -4], turn: -20 },
  'tetherby-2027': { art: gnome, piece: [92, 84, 116, 34, 3] },
};
