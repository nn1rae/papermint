import { dim, flat, glow, ground, shaded, stroke, type Cover } from '../artKit';
import { portraitArt } from '../portraitArt';

/** Three bedsheet ghosts in a line-up. The third one wears boots. */
const ghostSheet = 'M0 0C15 0 24 12 25 28C26 40 29 48 37 56C42 86 43 124 45 154C40 158 36 152 31 154C25 157 21 160 15 157C10 153 6 153 0 157C-5 161 -11 160 -16 156C-21 152 -26 153 -31 157C-36 160 -41 157 -45 153C-43 124 -42 86 -37 56C-29 48 -26 40 -25 28C-24 12 -15 0 0 0z';
const ghost = (place: string, eyes: string) =>
  `<g transform="${place}">${flat('M-43 150H43L40 157Q0 162 -40 157z', 6)}${shaded(ghostSheet, 242, 'side', 0.85)}${flat('M-31 62C-35 92 -38 126 -37 157L-28 156C-29 126 -29 92 -31 62zM-14 50C-17 82 -19 124 -18 156L-8 160C-9 126 -11 84 -14 50zM9 52C9 84 8 126 5 155L16 157C17 124 14 84 9 52zM25 44C29 82 31 122 29 155L40 155C41 120 36 78 25 44z', 0, 'opacity="0.46"')}${stroke('M-23 66C-25 100 -25 130 -24 150M-2 62C-3 96 -3 130 -3 152M21 66C23 100 24 130 23 150', 255, 4, 'opacity="0.8"')}${dim(-32, 52, 12, 10, 0.5)}${dim(8, 48, 30, 13, 0.75)}${eyes}</g>`;
const ghostHoles = flat('M-15.5 26a5 6.6 0 1 0 10 0a5 6.6 0 1 0-10 0zM5.5 26a5 6.6 0 1 0 10 0a5 6.6 0 1 0-10 0z', 4);
const ghostStare = flat('M-20 27a8 8 0 1 0 16 0a8 8 0 1 0-16 0zM4 27a8 8 0 1 0 16 0a8 8 0 1 0-16 0z', 4) + flat('M-18.8 25.8Q-12 21.6 -5.2 25.8Q-12 34.6 -18.8 25.8zM5.2 25.8Q12 21.6 18.8 25.8Q12 34.6 5.2 25.8z', 252) + '<circle cx="-13.4" cy="26.8" r="3.1"/><circle cx="10.6" cy="26.8" r="3.1"/>';
/** A work boot from the front, with the toe out to the left */
const workBoot = flat('M-10 -44H10C10 -30 12 -14 13 -4H-33C-35 -14 -28 -19 -20 -20C-14 -22 -11 -28 -10 -36z', 34) + flat('M-36 -5H14V4H4V1H-3V4H-32C-35 3 -36 0 -36 -5z', 4) + stroke('M-31 -11C-29 -15 -25 -17 -21 -17M-9 -22L5 -24M-9 -29L6 -31', 240, 2.4) + stroke('M-19 -19C-14 -15 -13 -9 -15 -5M-34 -5.4H13', 170, 1.7);
const ghosts = [
  ground(46), glow(140, 20, 250, 150, 0.8),
  stroke([-46, -16, 14, 44, 74, 104, 134, 164].map((y) => `M-400 ${y}H1000`).join(''), 6, 2.8), stroke(Array.from({ length: 30 }, (_, i) => `M2 ${14 + i * 6}h8M100 ${14 + i * 6}h7M192 ${14 + i * 6}h7M290 ${14 + i * 6}h8`).join(''), 6, 1.8),
  flat('M-400 172H1000V400H-400z', 212), flat('M-400 166H1000V175H-400z', 6), dim(150, 174, 460, 30, 0.8),
  dim(60, 215, 42, 7, 1), dim(152, 215, 42, 7, 1), dim(252, 217, 54, 7, 1), flat('M206 170H284V184H206z', 6),
  ghost('translate(54 44)', ghostHoles), ghost('translate(146 44)', ghostHoles),
  '<g transform="translate(231 213) scale(0.94)">', workBoot, '</g><g transform="translate(259 213) scale(-0.94 0.94)">', workBoot, '</g>',
  ghost('translate(244 14) scale(1.08 1.06)', ghostStare),
].join('');

/** A very old tortoise sits for an official portrait, and looks down on you. */
const shellPlate = (corners: string, x: number, y: number) =>
  [1, 0.74, 0.48].map((k) => `<path d="${corners}" transform="translate(${x * (1 - k)} ${y * (1 - k)}) scale(${k})" fill="none" stroke="${k === 1 ? '#0a0a0a' : '#dcdcdc'}" stroke-width="${(k === 1 ? 3.6 : 2) / k}" stroke-linejoin="round" ${k === 1 ? '' : 'opacity="0.5"'}/>`).join('');
/** A crease in old skin: wide where it starts, and gone where it ends */
const skinCrease = ([x, y, x2, y2, sag, wide]: number[]) => `M${x} ${y}Q${(x + x2) / 2} ${(y + y2) / 2 + sag} ${x2} ${y2}Q${(x + x2) / 2} ${(y + y2) / 2 + sag + wide} ${x} ${y + wide}z`;
const tortoiseHead = 'M203 98C202 114 194 124 180 127C158 126 128 130 105 128C92 124 86 114 85 94C78 88 71 78 74 64C77 50 90 45 102 46C120 38 146 34 166 41C188 48 202 72 203 98z';
const tortoiseNeck = 'M97 116C104 124 102 130 99 136Q95 147 102 157Q97 169 102 179Q95 191 98 202Q90 214 92 226L80 400H250L221 214Q222 202 214 191Q217 180 210 169Q213 158 206 147Q209 136 204 126V108z';
const neckFolds = [[97, 134, 166, 148, 12, 5], [205, 126, 146, 157, 10, 5], [100, 156, 160, 168, 8, 5], [208, 146, 142, 177, 7, 5], [100, 178, 164, 187, 4, 5], [212, 168, 146, 196, 4, 5], [96, 201, 162, 206, 0, 5], [216, 190, 140, 215, 0, 5], [90, 222, 160, 224, -3, 5]].map(skinCrease).join('');
const tortoise = [
  ground(40), glow(70, 50, 150, 130, 0.5),
  shaded('M-8 262C4 170 70 66 206 64C330 66 420 150 420 262V400H-8z', 96, 'side', 0.8),
  shellPlate('M241 148L257 97L325 107L391 171L362 223L263 200z', 312, 156), shellPlate('M105 152L118 103L77 116L27 179L15 222L75 200z', 66, 162), shellPlate('M241 148L257 97L227 66L160 66L110 104L105 152z', 190, 108),
  flat('M-20 262C20 206 70 180 150 178C240 180 290 206 330 262V400H-20z', 14), stroke('M-60 400Q-52 300 -20 254C20 202 70 174 150 172C240 174 290 202 330 254Q362 300 370 400', 134, 15), stroke('M-69 400Q-60 296 -26 249C20 194 70 166 150 164C240 166 290 194 336 249Q370 296 379 400', 10, 2.6), flat('M18 208L26 230L36 222zM56 184L64 206L74 201zM246 182L238 205L228 201zM290 208L282 230L272 222z', 12),
  `<clipPath id="neck"><path d="${tortoiseNeck}"/></clipPath><clipPath id="face"><path d="${tortoiseHead}"/></clipPath>`,
  shaded(tortoiseNeck, 180, 'side', 1), '<g clip-path="url(#neck)">',
  flat(neckFolds, 255, 'opacity="0.4" transform="translate(0 6)"'), flat(neckFolds, 22), dim(158, 128, 64, 20, 1), '</g>',
  flat(tortoiseHead, 206), '<g clip-path="url(#face)">',
  dim(212, 92, 34, 60, 1), dim(146, 124, 74, 26, 1), dim(151, 80, 12, 22, 0.9), dim(91, 82, 8, 16, 0.7),
  glow(112, 60, 26, 16, 0.9), glow(136, 48, 38, 12, 0.7), glow(174, 57, 16, 7, 0.8), glow(177, 93, 14, 6, 0.6), '</g>',
  stroke('M92 91C95 80 103 75 113 75C127 75 139 80 148 91', 40, 2, 'opacity="0.55"'), stroke('M106 47L112 55L128 56L142 48L160 50M112 55L104 60M128 56L136 66L148 62M160 50L148 62', 70, 1.8, 'opacity="0.45"'),
  flat('M157 71C164 65 178 64 187 69C181 80 164 82 157 71z', 252), '<circle cx="169" cy="72" r="6"/><circle cx="167" cy="70.4" r="1.7" fill="#fff"/>', stroke('M153 72C162 64 178 61 191 70', 0, 4),
  stroke('M151 65C158 51 183 47 196 65M158 82C167 89 181 88 190 79M164 91C173 96 185 94 193 86M193 74l6 3', 24, 2, 'opacity="0.75"'),
  flat('M75 72C79 67 86 66 90 70C87 79 79 80 75 72z', 252), '<circle cx="82" cy="72" r="4.8"/><circle cx="80.6" cy="70.6" r="1.4" fill="#fff"/>', stroke('M73 72C78 65 87 63 92 70', 0, 3.8), stroke('M76 60C81 54 91 54 95 62M77 82q7 3 13-3', 24, 2, 'opacity="0.75"'),
  flat('M101 65a3 2.6 0 1 0 6 0a3 2.6 0 1 0-6 0zM118 64a3 2.6 0 1 0 6 0a3 2.6 0 1 0-6 0z', 0),
  stroke('M87 99C96 93 112 97 122 94C134 91 146 91 156 97C168 103 184 103 195 114', 0, 3.6),
].join('');

/** One great firework over a village on a hill, and once more in the water. */
const [fireX, fireY] = [138, 80];
const tidy = (...v: number[]) => v.map((k) => k.toFixed(1)).join(' ');
/** Sparks fly out from the middle, get brighter, and begin to fall. */
const sparks = (count: number, first: number, from: number, to: number, wide: number, drop: number) =>
  flat(
    Array.from({ length: count }, (_, i) => {
      const turn = ((i + first) / count) * Math.PI * 2;
      const [c, s, long, fall] = [Math.cos(turn), Math.sin(turn), 1 - ((i * 7) % 5) * 0.035, drop / to ** 2];
      const [begin, reach] = [from * long, to * long];
      const at = (r: number, down: number, side: number) => tidy(fireX + r * c - side * s, fireY + r * s + down + side * c);
      const [start, bend, tip] = [fall * begin ** 2, fall * begin * reach, fall * reach ** 2];
      const half = (begin + reach) / 2;
      return `M${at(begin, start, 0)}Q${at(half, bend, wide * 0.3)} ${at(reach, tip, wide / 2)}A${wide / 2} ${wide / 2} 0 0 0 ${at(reach, tip, -wide / 2)}Q${at(half, bend, -wide * 0.3)} ${at(begin, start, 0)}z`;
    }).join(''),
    255
  );
const cottage = (x: number, y: number, wide: number) =>
  `<g transform="translate(${x} ${y})">${flat(`M${-wide / 2} 30V0H${wide / 2}V30zM${wide * 0.18} -4V-15h5V-4z`, 8)}${shaded(`M${-wide / 2 - 2} 1L${-wide / 2 + 3} -9H${wide / 2 - 3}L${wide / 2 + 2} 1z`, 176, 'side', 0.8)}${flat(`M${-wide * 0.32} 4h4v5h-4zM${wide * 0.12} 4h4v5h-4z`, 255)}</g>`;
/** Light on water: x, y and half the length of each glint */
const waterGlints = [[140, 181, 15], [124, 185, 8], [153, 186, 9], [140, 190, 21], [108, 191, 4], [172, 190, 4], [119, 195, 11], [152, 196, 13], [181, 195, 4], [137, 201, 25], [98, 201, 6], [180, 201, 8], [114, 207, 13], [153, 208, 17], [192, 207, 6], [86, 207, 4], [136, 214, 28], [182, 215, 10], [92, 214, 9], [116, 222, 17], [160, 223, 20], [74, 222, 8], [204, 222, 9], [140, 231, 34], [90, 232, 12], [194, 232, 14], [118, 241, 22], [168, 242, 24]];
const firework = [
  ground(12), glow(fireX, 90, 230, 130, 0.5), glow(150, 180, 320, 60, 0.55),
  sparks(34, 0, 14, 104, 2.8, 30), sparks(34, 0.5, 34, 80, 2.3, 17), sparks(17, 0.5, 9, 50, 2.7, 7), sparks(34, 0, 111, 121, 2.8, 40), glow(fireX, fireY, 24, 24, 1), glow(fireX, fireY, 17, 17, 1), glow(fireX, fireY, 10, 10, 1),
  flat('M-400 118C-200 120 -60 124 0 138C34 146 62 160 92 178H-400zM1000 108C500 114 340 122 294 132C250 142 214 160 186 178H1000z', 8), stroke('M-400 118C-200 120 -60 124 0 138C34 146 62 160 92 178M186 178C214 160 250 142 294 132C340 122 500 114 1000 108', 150, 1.9),
  cottage(-14, 128, 22), cottage(16, 138, 20), cottage(42, 150, 20), cottage(68, 163, 19), cottage(212, 162, 21), cottage(292, 132, 24),
  flat('M240 172V114H262V172z', 8), flat('M237 116L251 76V116z', 176), flat('M251 76L265 116H251z', 20), flat('M248.5 122h5v8h-5zM248.5 138h5v8h-5z', 255),
  flat('M-400 176H1000V400H-400z', 10), glow(fireX, 222, 120, 50, 0.5), flat(waterGlints.map(([x, y, half]) => `M${x - half} ${y}Q${x} ${y - 2.6} ${x + half} ${y}Q${x} ${y + 2.6} ${x - half} ${y}z`).join(''), 255),
].join('');

/** A tuba from the front. It has a band cap, and it is watching you. */
const tubaRing = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
/** A tube of polished metal along a line */
const tubaTube = (line: string, wide: number) => stroke(line, 8, wide) + stroke(line, 104, wide - 5) + stroke(line, 200, wide * 0.42, 'transform="translate(-2 -1)"') + stroke(line, 255, wide * 0.14, 'transform="translate(-3 -2)"');
const tuba = [
  ground(34), glow(150, 14, 210, 84, 1), glow(150, 0, 130, 50, 0.6),
  shaded('M-60 262C-40 190 10 142 92 122H208C290 142 340 190 360 262V420H-60z', 40, 'side', 0.6),
  tubaTube('M60 118C26 120 10 142 10 176V420', 26), tubaTube('M290 420V120', 17), tubaTube('M270 420V112', 17), stroke('M270 100V112M290 108V120', 220, 3), stroke('M264 98H276M284 106H296', 245, 5),
  // The cap covers the rest of the hair.
  '<clipPath id="undercap"><path d="M-60 24H360V420H-60z"/></clipPath><g clip-path="url(#undercap)"><g transform="translate(9 -62) scale(1.41)">', portraitArt({ skin: 1, hair: 'crop', tone: 'black', top: 'uniform', colour: 'navy' }, { glance: -3 }), '</g></g>', dim(150, 48, 66, 14, 1), dim(93, 76, 9, 14, 0.9), dim(207, 76, 9, 14, 1), stroke('M91 66q-5 6-1 14M209 66q5 6 1 14', 40, 1.8, 'opacity="0.7"'),
  shaded('M72 27C74 8 112 2 150 2C188 2 226 8 228 27C227 35 214 38 205 40H95C86 38 73 35 72 27z', 60, 'side', 0.8), flat('M94 30H206L204 46H96z', 14), stroke('M95 30.5H205', 235, 2.2),
  stroke('M150 28C139 28 135 22 138 16C140 12 142 9 138 5M150 28C161 28 165 22 162 16C160 12 158 9 162 5M139 13H161M147 13V27M153 13V27', 250, 2.1),
  flat('M93 44C112 38 188 38 207 44C211 53 204 58 193 56C173 49 127 49 107 56C96 58 89 53 93 44z', 6), stroke('M108 46.5Q144 40.5 176 45', 226, 2.2),
  `<clipPath id="flare"><path d="${tubaRing(150, 180, 118, 93)}"/></clipPath>`, flat(tubaRing(150, 178, 126, 98), 8), shaded(tubaRing(150, 178, 123, 95), 250, 'side', 0.5), flat(tubaRing(150, 180, 118, 91), 20), flat(tubaRing(150, 181, 116, 90), 222), '<g clip-path="url(#flare)">',
  dim(76, 154, 66, 74, 1), glow(236, 170, 40, 84, 1), dim(150, 192, 112, 80, 1), dim(150, 200, 76, 62, 1), dim(150, 200, 56, 52, 1), flat(tubaRing(150, 216, 32, 44), 4),
  flat('M94 214C80 174 104 144 146 138C112 150 92 176 94 214zM200 156C222 176 224 208 206 236C214 206 214 180 200 156z', 255, 'opacity="0.85"'), flat('M216 112C254 136 268 180 246 220C254 180 244 142 216 112z', 255, 'opacity="0.9"'), '</g>',
].join('');

/** A garden fork in a lawn, with the earth cut open. One earthworm down there holds a glass to the metal. */
const wormLine: [x: number, y: number, half: number][] = [[167, 68, 3.4], [167, 75, 8.6], [168, 86, 11.8], [170, 101, 13], [174, 118, 13.6], [185, 136, 14.6], [205, 149, 16.6], [229, 149, 16.6], [250, 142, 14], [269, 147, 13.6], [279, 163, 13.6], [274, 182, 13.6], [256, 194, 13.6], [235, 203, 13.6], [221, 219, 13.6], [220, 241, 13.6], [232, 270, 13.6], [236, 310, 13], [226, 360, 13], [230, 420, 13]];
/** Points along the worm, close together: where it is, half its width, and the way it runs */
const wormSteps = wormLine
  .slice(0, -1)
  .flatMap(([x, y, r], i) => {
    const [a, c, d] = [wormLine[Math.max(0, i - 1)], wormLine[i + 1], wormLine[Math.min(wormLine.length - 1, i + 2)]];
    const mix = (b: number, k: 0 | 1, t: number) => b + 0.5 * ((c[k] - a[k]) * t + (2 * a[k] - 5 * b + 4 * c[k] - d[k]) * t * t + (3 * b - a[k] - 3 * c[k] + d[k]) * t ** 3);
    return [0, 0.25, 0.5, 0.75].map((t) => [mix(x, 0, t), mix(y, 1, t), r + (c[2] - r) * t]);
  })
  .map(([x, y, r], i, all) => {
    const [p, q] = [all[Math.max(0, i - 1)], all[Math.min(all.length - 1, i + 1)]];
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]);
    return { x, y, r, tx: (q[0] - p[0]) / long, ty: (q[1] - p[1]) / long };
  });
type WormStep = (typeof wormSteps)[number];
const wormEdge = ({ x, y, r, tx, ty }: WormStep, k: number) => `${(x - ty * r * k).toFixed(1)} ${(y + tx * r * k).toFixed(1)}`;
const wormSkin = `M${wormSteps.map((p) => wormEdge(p, 1)).join('L')}L${[...wormSteps].reverse().map((p) => wormEdge(p, -1)).join('L')}z`;
const wormMiddle = `M${wormSteps.map((p) => wormEdge(p, 0)).join('L')}`;
const wormRings = wormSteps.map((p, i) => (i > 21 && i < 30 ? '' : `M${wormEdge(p, 1)}Q${(p.x + p.tx * 7).toFixed(1)} ${(p.y + p.ty * 7).toFixed(1)} ${wormEdge(p, -1)}`)).join('');
const soilStone = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y}) rotate(${((x * 13) % 44) - 22}) scale(${r})">${flat('M-1.15 .2C-1.1 -.7 -.3 -1 .3 -.8C1 -.6 1.3 0 1.1 .4C.8 .9 -.9 .9 -1.15 .2z', 6)}${shaded('M-1 .1C-1 -.6 -.3 -.85 .3 -.68C.9 -.5 1.1 0 .95 .3C.7 .7 -.8 .7 -1 .1z', 168, 'side', 1)}</g>`;
const grassBlades = (x0: number, step: number, tall: number) =>
  Array.from({ length: Math.ceil(700 / step) }, (_, i) => {
    const [x, h, lean] = [x0 + i * step, tall * (0.6 + ((i * 7) % 5) * 0.12), ((i * 5) % 7) - 3];
    return `M${x - 2.2} 56Q${x - 1} ${54 - h * 0.6} ${x + lean} ${54 - h}Q${x + 2} ${54 - h * 0.5} ${x + 2.4} 56z`;
  }).join('');
/** The metal hums, and the earth around it does too */
const soilHum = [20, 38, 56, 74, 92, 110, 128, 146, 164, 182, 200].map((r, i) => stroke(`M${104 - r} 104a${r} ${46 + r * 0.8} 0 1 0 ${r * 2} 0a${r} ${46 + r * 0.8} 0 1 0 ${-r * 2} 0z`, 255, 7, `opacity="${(0.3 - i * 0.022).toFixed(3)}"`)).join('');
const worm = [
  ground(214), glow(200, 10, 240, 70, 1),
  '<clipPath id="earth"><path d="M-400 52H1000V400H-400z"/></clipPath><g clip-path="url(#earth)">',
  flat('M-400 52H1000V400H-400z', 30), flat('M-400 142C-100 134 60 150 150 143C240 136 330 150 1000 140V400H-400z', 66), flat('M-400 206C-100 214 40 202 140 210C230 216 330 204 1000 212V400H-400z', 108), soilHum,
  flat('M108 50H184C191 70 190 92 192 114L166 134C146 134 128 130 108 126z', 4), stroke(wormMiddle, 4, 36), '</g>',
  soilStone(20, 206, 11), soilStone(53, 106, 6), soilStone(136, 176, 12), soilStone(86, 212, 9), soilStone(244, 92, 10), soilStone(286, 112, 7), soilStone(168, 212, 9), soilStone(300, 214, 10), soilStone(-30, 150, 11), soilStone(340, 150, 11),
  shaded('M43 -62h20v60h-20z', 104, 'side', 1), stroke('M49 -62V-6M56 -62V-3', 40, 1.6, 'opacity="0.5"'), shaded('M39 -4h28v26h-28z', 36, 'side', 0.7), shaded('M-6 56C-6 33 13 20 38 20H68C93 20 112 33 112 56H97C96 46 89 39 78 37V56H62V37H44V56H28V37C17 39 10 46 9 56z', 44, 'side', 0.8),
  [2, 36, 70, 104].map((x) => shaded(`M${x - 6.5} 52H${x + 6.5}L${x + 4.6} 158L${x} 188L${x - 4.6} 158z`, 232, 'side', 0.8)).join(''),
  flat('M-400 51H1000V56H-400z', 26), flat(grassBlades(-200, 6.4, 13), 26), flat(grassBlades(-197, 9.2, 19), 26),
  flat('M112 75L157 80C161 88 161 106 157 114L112 119C107.6 109 107.6 85 112 75z', 40), flat('M146 78.8L157 80C161 88 161 106 157 114L146 115.2C150 106 150 88 146 78.8z', 222), flat('M116 80.4L142 83.4C143.4 85 144 87 144.4 89L115 87.6C115 85 115.4 82.6 116 80.4z', 252), flat('M116 112.6L143 109.8L142 111.8L116.6 114.6z', 236), stroke('M112 75L157 80M112 119L157 114', 250, 2), stroke('M112 75C107.6 85 107.6 109 112 119C116.4 109 116.4 85 112 75z', 8, 4.4), stroke('M112 75C107.6 85 107.6 109 112 119C116.4 109 116.4 85 112 75z', 252, 2),
  flat(wormSkin, 184), `<clipPath id="skin"><path d="${wormSkin}"/></clipPath><g clip-path="url(#skin)">`,
  stroke(wormMiddle, 0, 18, 'opacity="0.22" transform="translate(6 9)"'), stroke(wormMiddle, 0, 9, 'opacity="0.34" transform="translate(6 10)"'), stroke(wormSkin, 236, 2.6, 'opacity="0.7" transform="translate(-1.6 -2.2)"'), stroke(wormMiddle, 255, 9, 'opacity="0.55" transform="translate(-3 -5)"'), stroke(wormMiddle, 255, 4, 'opacity="0.8" transform="translate(-4 -6)"'), stroke(wormRings, 10, 1.7, 'opacity="0.6"'), '</g>',
].join('');

/** Boat nineteen of the lantern parade: a dragon of willow and paper, lit from inside, on a black river. */
const dragonHull = 'M34 156C60 165 98 157 126 152C162 147 212 149 246 147C262 145 272 139 281 128C284 154 270 182 244 190H86C60 188 42 174 34 156z';
const dragonNeck = 'M106 84C112 102 102 122 86 137C72 149 54 156 34 157L132 168C150 146 162 114 152 84C146 64 134 52 118 48z';
const dragonTail = 'M240 151C268 147 291 127 289 100C287 80 265 71 253 83C244 94 250 108 262 106C256 100 258 92 266 94C274 98 272 114 262 124C252 134 236 141 218 147z';
const dragonFace = 'M36 20C45 6 44 -12 31 -21C22 -27 9 -27 0 -23C-10 -19 -16 -10 -25 -7C-35 -4 -45 -9 -56 -12C-68 -14 -79 -8 -82 2C-84 11 -81 19 -74 23C-67 20 -59 13 -47 13C-34 13 -26 19 -12 19C0 19 9 17 15 23C20 29 30 29 36 20z';
const dragonJaw = 'M-68 25C-71 31 -69 38 -60 41C-46 44 -20 42 4 40C20 39 30 32 36 18L16 18C6 28 -8 27 -24 25C-40 23 -52 22 -68 25z';
/** Paper on a frame of willow, with a light behind every part of it */
const litPaper = (id: string, shape: string, lights: number[][], ribs: string, thin = 2.2, tone = 112) =>
  `<clipPath id="${id}"><path d="${shape}"/></clipPath>${stroke(shape, 5, 4)}${flat(shape, tone)}<g clip-path="url(#${id})">${lights.map(([x, y, rx, ry]) => glow(x, y, rx * 1.35, ry * 1.35, 1) + glow(x, y, rx * 0.8, ry * 0.8, 0.8)).join('')}${stroke(ribs, 10, thin)}</g>`;
const boatLantern = (x: number, y: number, r: number) =>
  glow(x, y, r * 2, r * 2, 0.5) + litPaper(`at${x}`, `M${x - r} ${y}a${r} ${r * 0.9} 0 1 0 ${r * 2} 0a${r} ${r * 0.9} 0 1 0 ${-r * 2} 0z`, [[x, y, r, r * 0.9]], [-0.55, -0.2, 0.2, 0.55].map((k) => `M${x - r} ${y + r * k}q${r} ${4 + k * 5} ${r * 2} 0`).join(''), 1.6) + flat(`M${x - 5} ${y - r - 2}h10v4h-10zM${x - 5} ${y + r - 3}h10v4h-10z`, 8);
/** A tongue of the mane: root, tip and how thick it is */
const maneTongue = (x: number, y: number, tx: number, ty: number, w: number) => `M${x} ${y - w}Q${(x + tx) / 2 + 2} ${(y + ty) / 2 - w * 1.5} ${tx} ${ty}Q${(x + tx) / 2} ${(y + ty) / 2 + w * 0.7} ${x} ${y + w}z`;
const dragon = [
  ground(10), glow(146, 92, 220, 120, 0.46),
  flat('M-400 146C-60 148 -20 140 6 142C20 136 40 144 60 146H250C262 140 280 134 296 138C320 134 400 146 1000 144V400H-400z', 6), flat('M-400 153H1000V400H-400z', 12), glow(156, 200, 170, 40, 0.42),
  stroke('M158 98Q210 126 268 84', 200, 1.8),
  litPaper('tail', dragonTail, [[274, 84, 12, 10], [280, 104, 10, 10], [274, 122, 12, 10], [256, 136, 14, 9], [257, 92, 9, 10], [234, 146, 12, 7]], 'M282 83L270 96M290 104L272 108M280 126L264 118M262 141L252 130M242 151L236 138M254 81L260 94'),
  boatLantern(184, 122, 11), boatLantern(213, 124, 11), boatLantern(242, 114, 11),
  flat(maneTongue(149, 108, 171, 118, 6.5) + maneTongue(145, 126, 164, 138, 6), 238),
  litPaper('neck', dragonNeck, [[128, 74, 18, 14], [133, 96, 22, 12], [128, 116, 24, 12], [114, 134, 26, 11], [86, 151, 30, 8]], 'M150 78C132 76 116 82 106 92M156 100C138 98 118 104 108 116M152 122C132 118 110 122 96 134M144 144C118 138 92 142 70 152'),
  litPaper('hull', dragonHull, [52, 73, 95, 117, 136, 202, 219, 242, 263].map((x) => [x, 171, 12, 17]), 'M62 160Q60 175 68 192M84 161Q80 176 86 192M106 156Q104 174 108 192M128 152Q126 172 129 192M209 148Q212 170 209 192M231 148Q235 168 229 192M253 146Q259 164 249 192M269 139Q273 156 263 184'),
  stroke('M34 156C60 165 98 157 126 152C162 147 212 149 246 147C262 145 272 139 281 128', 5, 4.4),
  flat('M139 154H197V187H139z', 5), flat('M142 157H194V184H142z', 255), flat('M150 164.5L157 160H160.5V178H164.5V181.6H151.5V178H155.5V166L151.6 167.8zM178 159.6C184 159.6 187.6 164 187.6 170C187.6 177.4 182.6 182 173.6 182L173 178.4C178 178.4 181.4 176.6 182.2 173C180.8 174.4 179 175 177 175C172 175 168.4 171.8 168.4 167.4C168.4 163 172.4 159.6 178 159.6zM178 163C175.4 163 173.8 164.8 173.8 167.3C173.8 169.8 175.4 171.6 178 171.6C180.6 171.6 182.2 169.8 182.2 167.3C182.2 164.8 180.6 163 178 163z', 0, 'fill-rule="evenodd"'),
  '<g transform="translate(98 58) rotate(-5)">',
  flat('M12 -20C16 -42 44 -54 86 -46C62 -43 44 -32 36 -12zM30 -14C42 -31 66 -36 100 -24C76 -26 56 -18 46 0z', 240), stroke('M17 -31Q26 -31 34 -24M26 -41Q35 -40 41 -32M39 -47Q46 -46 50 -39M41 -22Q49 -20 52 -12M53 -29Q60 -27 62 -20', 20, 2),
  flat(maneTongue(30, 2, 74, -4, 8) + maneTongue(30, 14, 76, 16, 9) + maneTongue(26, 24, 66, 38, 9), 240), stroke(maneTongue(30, 2, 74, -4, 8) + maneTongue(30, 14, 76, 16, 9) + maneTongue(26, 24, 66, 38, 9), 8, 1.8),
  flat('M-60 38C-62 52 -52 60 -57 76C-48 70 -44 62 -43 54C-41 60 -42 66 -45 72C-34 64 -30 52 -30 39z', 240), stroke('M-47 41C-48 48 -46 54 -43 58', 20, 1.8),
  flat('M-76 16C-62 8 -30 14 14 18L20 32C-20 34 -50 32 -70 30z', 2),
  litPaper('jaw', dragonJaw, [[-54, 33, 14, 7], [-28, 34, 14, 7], [-2, 34, 14, 7], [23, 29, 10, 9]], 'M-41 18Q-44 32 -40 46M-15 20Q-18 34 -14 46M12 20Q16 30 12 42'),
  litPaper('upper', dragonFace, [[-69, 5, 12, 13], [-46, 1, 11, 11], [-24, 7, 12, 11], [0, 12, 16, 8], [28, 6, 13, 18], [8, -18, 16, 7]], 'M-57 -13C-52 -4 -52 6 -56 18M-35 -5C-32 4 -33 12 -36 18M21 -8C14 4 12 16 15 26'),
  flat('M-70 20L-64.6 35L-58.4 14.5zM-52 13L-47.6 24.5L-43 13zM-34 14.5L-30 25L-25.6 17zM-16 18L-12.6 26.5L-8.4 18.6z', 255),
  flat('M-76 5C-77 -5 -67 -8 -60 -3C-66 -3 -69 0 -69 5C-70 9 -75 9 -76 5z', 4),
  flat('M-16 1C-10 -7 7 -9 16 -1C8 8 -7 9 -16 1z', 255), '<circle cx="-2" cy="-0.6" r="5"/>', flat('M-5.4 -3.4a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0z', 255), stroke('M-13 5C-5 11 7 10 15 2', 20, 1.7),
  flat('M-26 -5C-18 -16 -4 -22 10 -19C18 -17 25 -18 31 -22C33 -13 26 -7 14 -8C2 -10 -8 -6 -17 3C-20 2 -24 -1 -26 -5z', 246), stroke('M-26 -5C-18 -16 -4 -22 10 -19C18 -17 25 -18 31 -22', 6, 2), flat('M-20 4C-10 -9 4 -12 18 -8C22 -6 24 -4 24 0C12 -7 -4 -6 -16 1z', 0),
  flat('M-68 10C-88 15 -95 33 -85 46C-78 55 -81 66 -91 71C-78 70 -70 58 -77 46C-85 33 -83 21 -68 10z', 250),
  '</g>',
  flat([[76, 194, 14], [110, 193, 10], [146, 194, 18], [188, 193, 12], [220, 194, 14], [246, 193, 7], [62, 199, 8], [98, 200, 16], [134, 199, 9], [166, 200, 20], [206, 200, 13], [240, 200, 10], [82, 206, 14], [122, 207, 13], [154, 206, 12], [190, 207, 17], [226, 206, 9], [66, 213, 7], [104, 214, 17], [146, 214, 15], [178, 213, 9], [212, 214, 15], [246, 213, 6], [86, 221, 12], [126, 222, 18], [166, 221, 14], [202, 222, 12], [234, 221, 10], [110, 231, 20], [156, 231, 16], [196, 231, 20]].map(([x, y, half]) => `M${x - half} ${y}Q${x} ${y - 2.4} ${x + half} ${y}Q${x} ${y + 2.4} ${x - half} ${y}z`).join(''), 250),
].join('');

/** A cat of rank: dinner jacket, staff badge, and one paw on a ball of string, as a king has an orb. */
const catHead = 'M108 8C99 24 96 44 96 60L90 74L93 78L86 92L90 97L86 108L92 112L92 122L100 124C108 134 120 138 132 139C148 142 176 141 188 134L198 130L198 124L208 118L206 112L212 104L208 98L212 88L207 82L208 74L204 60C206 42 204 22 198 6C186 13 176 22 170 34C158 31 142 31 130 35C124 23 116 14 108 8z';
const twineBall = (turn: number, from: number, to: number, bow: number) => {
  const rows = Array.from({ length: Math.round((to - from) / 6.4) + 1 }, (_, i) => from + i * 6.4);
  return `<g transform="rotate(${turn})">${flat(`M-40 ${from}Q0 ${from + bow} 40 ${from}V${to}Q0 ${to + bow} -40 ${to}z`, 214)}${stroke(rows.map((y) => `M-40 ${y}Q0 ${y + bow} 40 ${y}`).join(''), 20, 1.9)}</g>`;
};
const cat = [
  ground(34), glow(150, 80, 200, 160, 1), glow(146, 66, 130, 104, 0.7),
  shaded('M106 124C84 146 52 170 38 262L30 400H270L262 262C256 184 222 150 200 124z', 58, 'side', 0.7), stroke('M74 190q8-16 18-26M62 218q8-20 20-32M84 212q4-14 10-22', 190, 1.9, 'opacity="0.4"'),
  shaded('M106 146C102 170 106 206 118 262L130 400H166L178 262C190 206 190 170 186 146z', 240, 'side', 0.6),
  stroke('M98 134C114 158 184 158 206 130', 10, 13), stroke('M97 141C115 166 186 165 208 136', 214, 1.9), stroke('M104 141C124 156 180 155 200 137', 200, 1.9, 'opacity="0.6"'),
  `<clipPath id="cat"><path d="${catHead}"/></clipPath>`, flat(catHead, 62), '<g clip-path="url(#cat)">',
  glow(118, 52, 26, 24, 0.4), glow(104, 108, 14, 18, 0.35), glow(184, 108, 16, 16, 0.3), dim(216, 90, 24, 70, 1), dim(158, 66, 14, 16, 0.6), dim(146, 142, 70, 12, 1),
  flat('M109 18C104 32 102 46 104 57L125 38C120 29 115 23 109 18zM196 17C188 23 181 30 176 38L199 57C201 44 200 30 196 17z', 172), dim(118, 48, 15, 16, 1), dim(186, 48, 15, 16, 1), '</g>',
  stroke('M126 44q4 9 3 18M118 52q5 7 6 14M158 42q-3 9-2 18M168 46q-6 9-6 17M179 54q-7 5-9 11M96 92q5 8 13 11M97 106q6 6 13 7M200 90q-6 8-14 11M201 106q-7 6-15 7', 200, 1.9, 'opacity="0.42"'),
  stroke('M100 108C98 125 112 133 122 134C130 142 150 142 159 134C169 132 180 122 175 108', 10, 5),
  shaded('M143 38C140 56 136 72 131 84C122 94 105 100 101 111C100 124 113 131 121 132C128 140 151 140 158 132C168 130 177 121 173 110C166 99 150 94 143 84C143 70 144 54 143 38z', 246, 'side', 0.5),
  flat('M151 86C154 77 164 72 180 75C179 87 163 95 151 86zM125 86C122 77 114 73 99 76C100 87 113 95 125 86z', 252),
  '<ellipse cx="165" cy="82" rx="5" ry="8.4"/><ellipse cx="112" cy="82.4" rx="4.7" ry="8"/><circle cx="163" cy="79.4" r="1.8" fill="#fff"/><circle cx="110" cy="79.8" r="1.8" fill="#fff"/>',
  stroke('M150 87C153 76 164 71 182 74M126 87C123 76 114 72 97 75', 0, 4.2),
  flat('M128 97C132 94 138 94 142 97C141 103 138 106 135 107C132 106 129 103 128 97z', 16), stroke('M135 107V113C131 118 122 119 115 122M135 113C142 119 152 120 160 124', 12, 2.8),
  stroke('M111 112C92 105 72 104 50 109M110 118C91 117 74 121 58 130M114 124C100 129 88 137 78 148M164 112C184 106 206 106 230 111M165 118C184 118 204 123 222 133M162 124C176 129 190 137 200 149', 252, 1.7),
  '<g transform="translate(144 186) rotate(-4)">', dim(6, 8, 30, 32, 0.9), flat('M-7 -30h14v12h-14z', 20), flat('M-22 -21h44v50h-44z', 10), flat('M-19.4 -18.4h38.8v44.8h-38.8z', 250), flat('M-13 -13h26v23h-26z', 40), flat('M-9 -11L-4 -6H4L9 -11C11 -2 9 4 5 6C11 7 12 10 12 10H-12C-12 10 -11 7 -5 6C-9 4 -11 -2 -9 -11z', 240), stroke('M-12 16h24M-12 22h15', 14, 2.4), '</g>',
  '<clipPath id="twine"><circle r="35"/></clipPath><g transform="translate(228 194)">', dim(2, 8, 46, 40, 1), flat('M-700 34H800V230H-700z', 20), stroke('M-700 35H800', 130, 2.4), '<circle r="36.6"/><g clip-path="url(#twine)">', twineBall(-24, -40, 40, -12), twineBall(48, -14, 12, 10), twineBall(-70, 8, 34, -14), glow(-14, -14, 26, 22, 0.55), dim(20, 20, 40, 34, 1), '</g></g>',
  shaded('M192 176C186 166 194 150 210 148C226 147 236 154 236 164C236 173 228 175 225 170C222 179 213 180 210 174C206 182 195 183 192 176z', 250, 'side', 0.45), stroke('M210 174Q208 169 210 165M225 170Q223 165 224 161', 16, 2.3),
].join('');

export const COVERS: Record<string, Cover> = {
  'dapplemere-beckon-2028': { art: ghosts, piece: [196, 32, 92, 34, 3], turn: 4 },
  'featherfrank-2028': { art: tortoise, piece: [68, 52, 128, 38, -2], turn: 4 },
  'vesperline-skystave-2028': { art: firework, piece: [80, 56, 116, 48, -3], turn: 0 },
  'tuttiwell-standlight-2028': { art: tuba, piece: [90, 48, 120, 37, 2], turn: -20 },
  'tuftally-2028': { art: worm, piece: [104, 67, 94, 52, -3], turn: 4 },
  'osierworks-paperfleet-2028': { art: dragon, piece: [12, 36, 122, 44, -3], turn: 0 },
  'wickersedge-2028': { art: cat, piece: [84, 60, 116, 38, -3], turn: 18 },
};
