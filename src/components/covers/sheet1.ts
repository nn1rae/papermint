import type { Run } from '../../engine/engrave';
import { dim, flat, glow, ground, rosette, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, wash } from '../portraitArt';
import { furry, grainsFor, mirror } from './kit';

/** A line through points, closed */
const outline = (points: number[][]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}z`;
const steps = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);
/** Letters cut solid. A picture cannot use the fonts of the page. */
const typed = (x: number, y: number, size: number, text: string, extra = '') =>
  `<text x="${x}" y="${y}" font-family="'Courier New',Courier,monospace" font-weight="700" font-size="${size}" fill="#00f" ${extra}>${text}</text>`;
const roman = (x: number, y: number, size: number, text: string, extra = '') =>
  `<text x="${x}" y="${y}" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="#00f" ${extra}>${text}</text>`;

/** A point on the sausage: `along` from -1 to 1, and `up` from the middle line to the skin */
const onBanger = (along: number, up: number) => {
  const [turn, far] = [along * 0.74, 152 + up];
  return [150 + far * Math.sin(turn), 240 - far * Math.cos(turn)];
};
const plump = (along: number) => 37 * (1 - Math.min(1, Math.abs(along)) ** 4) ** 0.5 * (1 + 0.03 * Math.sin(along * 7 + 1));
/** Once round it, with more points at the round ends */
const banger = outline(steps(140).map((t) => {
  const along = -Math.cos(t * Math.PI * 2);
  return onBanger(along, (t < 0.5 ? 1 : -1) * plump(along));
}));
/** A long mark that follows the skin, thin at both ends */
const streak = (from: number, to: number, up: number, wide: number) =>
  outline([1, -1].flatMap((side) => steps(16).map((t) => {
    const at = side > 0 ? t : 1 - t;
    return onBanger(from + (to - from) * at, up + (side * wide * Math.sin(Math.PI * at) ** 0.6) / 2);
  })));
/** A mark of the grill, right round the sausage */
const grill = (along: number, wide: number) =>
  outline([1, -1].flatMap((side) => steps(16).map((t) => {
    const up = side * (t * 2 - 1);
    return onBanger(along + up * 0.075 - 0.05 * (1 - up * up) + side * wide * (1 - 0.5 * up * up), up * 38);
  })));
const GRILLED = [-0.62, -0.31, 0, 0.31, 0.62];
/** The end of the skin, twisted and tied */
const knot = (side: 1 | -1) =>
  `<g transform="translate(${150 + side * 104} 131) rotate(${side * 43}) scale(${side} 1)">` +
  flat('M-6 -7C0 -3 3 -3 6 -3.4C12 -6 17 -11 22 -12C21 -8 24 -6 23 -2C25 1 22 4 23 8C16 9 11 5 6 3.4C3 3 0 4 -6 8z', 214, 'class="skin"') +
  cutLine('M-6 -7C0 -3 3 -3 6 -3.4C12 -6 17 -11 22 -12C21 -8 24 -6 23 -2C25 1 22 4 23 8C16 9 11 5 6 3.4C3 3 0 4 -6 8', 1.2) +
  cut(nib(8, -1.6, 14, -4, 20, -7, 1) + nib(8, 0, 14, -0.4, 21, -1.4, 1) + nib(8, 1.6, 14, 3, 20, 5, 1)) + cutLine('M3.4 -5V5M6.4 -5V5', 2) + '</g>';

/** One sausage, photographed as evidence: a number card, a tag and a ruler. */
const sausage = () => [
  SOFT, ground(70), glow(130, 90, 190, 130, 0.34), dim(300, 100, 120, 200, 0.6), dim(0, 0, 100, 90, 0.5),
  // The shadow that it lies on
  wash('soft5', [['M58 142C80 166 100 150 118 136C140 124 170 124 190 138C210 154 240 168 264 146C266 172 236 182 214 168C190 152 160 142 130 150C104 168 68 176 58 142z', 0.9]]),
  knot(-1), knot(1),
  `<clipPath id="skin"><path d="${banger}"/></clipPath><g clip-path="url(#skin)">`, flat('M0 40H300V230H0z', 200, 'class="skin"'),
  wash('soft5', [[streak(-1.06, 1.06, -30, 34), 0.86], [streak(-0.7, 1.02, -22, 22), 0.4], [streak(0.6, 1.1, 0, 90), 0.36]], [[streak(-0.86, 0.5, 13, 26), 0.75]]),
  wash('soft1', [[GRILLED.map((along) => grill(along, 0.024)).join(''), 0.86]], [[streak(-0.8, 0.8, -33, 3), 0.4]]), cut(GRILLED.map((along) => grill(along, 0.012)).join('')), '</g>',
  bare(streak(-0.84, -0.12, 20.5, 7) + streak(-0.08, 0.3, 22, 3.4)), cutLine(banger, 1.5),
  // The tag on its string
  cutLine('M42 141C24 148 20 176 40 188', 2.6), '<path d="M42 141C24 148 20 176 40 188" fill="none" stroke="#f00" stroke-width="1"/>',
  '<g transform="rotate(-6 88 194)">', wash('soft2', [['M36 184H124V212H36z', 0.7]]), cut('M42.8 178.8H121.2V207.2H42.8L32.8 198V188z'), bare('M43.4 180H120V206H43.4L34 197.4V188.6z'),
  cut('M38.6 193a3 3 0 1 0 6 0a3 3 0 1 0-6 0z'), typed(49, 198, 15.5, 'EXHIBIT'), '</g>',
  // The number card
  wash('soft2', [['M196 206L236 150L280 206z', 0.8]]), flat('M242 150L268 206H256z', 70, 'class="paper"'), cutLine('M242 150L268 206H256z', 1.2),
  bare('M196 206L206 150H242L256 206z'), cutLine('M196 206L206 150H242L256 206z', 1.4), roman(225.5, 198, 46, '1'),
  // The ruler
  cut('M14 211H286V240H14z'), bare('M15.4 212.4H284.6V240H15.4z'),
  cut(Array.from({ length: 53 }, (_, i) => `M${20 + i * 5} 212h${i % 2 ? 0.7 : 1.1}v${i % 10 ? (i % 2 ? 3.4 : 5) : 8}h-${i % 2 ? 0.7 : 1.1}z`).join('')),
].join('');
const sausageGrains = grainsFor({
  // Rings round the sausage, and lines along it that crowd at the edges
  skin: [
    (x, y) => {
      const up = Math.max(-1, Math.min(1, (Math.hypot(x - 150, y - 240) - 152) / 38));
      return Math.atan2(x - 150, 240 - y) * 150 + 9 * up * up;
    },
    (x, y) => 38 * Math.asin(Math.max(-1, Math.min(1, (Math.hypot(x - 150, y - 240) - 152) / 42))),
  ],
});

/** Where his portrait stands in the picture: left, top and size */
const SEAT = [38, 1, 1.12] as const;
const seated = (run: Run): Run => (x, y, fine) => run((x - SEAT[0]) / SEAT[2], (y - SEAT[1]) / SEAT[2], fine) * SEAT[2];
/** The beard hangs down in waves and draws in at the tip. `lockOf` is one of its lines, drawn thick. */
const drawnIn = (y: number) => 1 - Math.max(0, y - 125) ** 2 * 0.00007;
const wave = (y: number) => 3.6 * Math.sin(y / 8.4);
const beardHair: Run = (x, y) => (x - 105) / drawnIn(y) + wave(y) * Math.tanh((x - 105) / 12);
const lockOf = (hair: number, from: number, to: number, wide: number) =>
  outline([1, -1].flatMap((side) => steps(18).map((t) => {
    const at = side > 0 ? t : 1 - t;
    const y = from + (to - from) * at;
    return [105 + (hair - wave(y) * Math.tanh(hair / 12)) * drawnIn(y) + (side * wide * Math.sin(Math.PI * at ** 0.7)) / 2, y];
  })));
const lipHair: Run = (x, y) => (y - 7 * Math.exp(-(((Math.abs(x - 105.6) - 30) / 14) ** 2))) * 1.2;
const browHair: Run = (x, y) => y * 1.1 - 0.02 * (x - 103) ** 2;
/** Short and thick fur, in tufts */
const fleece: Run = (x, y) => x * 0.95 + 2.2 * Math.sin(y / 3.4 + x / 7) - (x - 102) * (y - 66) * 0.012;
const ball: Run = (x, y) => Math.hypot(x - 170, y - 66) + 1.3 * Math.sin(Math.atan2(y - 66, x - 170) * 9 + Math.hypot(x - 170, y - 66) * 0.6);
/** The folds of the hat run from its tip, over the head, to the brim. */
const felt: Run = (x, y) => Math.hypot(x - 122, (y - 92) * 0.9) + (x - 100) * 0.12;
const santaBeard = 'M63 78C64 100 54 112 50 128C46 144 50 158 57 170C64 182 74 190 84 198C92 204 98 210 106 212C114 208 122 202 130 196C142 186 152 174 155 158C157 142 150 128 144 114C141 104 140 92 137 78C134 90 134 110 124 117C117 120 112 118 106 118C99 118 91 121 82 117C74 112 68 96 63 78z';
const santaLip = 'M105.6 117C112 112 122 114 131 120C138 125 145 125 151 119C151 129 143 135 133 135C122 135 112 131 105.6 125C99 131 89 135 78 135C68 135 60 129 59 119C65 125 72 125 80 120C89 114 99 112 105.6 117z';
const trim = 'M50 70C49 60 56 54 66 54C78 49 92 47 104 47C118 47 130 50 140 54C150 55 155 63 152 72C151 81 142 84 134 81C124 76 114 74 102 74C90 74 78 77 68 82C58 85 51 80 50 70z';
const pompom = 'M156 66C156 57 162 52 170 52C178 52 184 58 184 66C184 74 178 80 170 80C162 80 156 74 156 66z';
const LOCKS = [[-41, 126, 152], [-36, 146, 178], [-29, 136, 166], [-23, 160, 194], [-16, 142, 170], [-10, 168, 203], [-5, 144, 176], [2, 172, 207], [8, 146, 182], [15, 166, 202], [21, 138, 164], [27, 156, 190], [34, 134, 160], [39, 150, 176]];
const eyebrow = 'M98 84C95 79 90 77 85 78C79 79 74 84 73 91C77 88 81 86 86 85.6C91 85 96 88 98 84z';
const farBrow = 'M108 84C110 79 115 77 120 78C126 79 131 84 132 91C128 88 124 86 120 85.6C115 85 110 88 108 84z';
const santaLook = { skin: 1, hair: 'bald', tone: 'white', top: 'jumper', colour: 'red', specs: 'half', lines: true } as const;

/** Father Christmas sits for an official portrait. */
const santa = () => [
  ground(62), glow(136, 90, 190, 150, 0.36), dim(300, 130, 120, 200, 0.7), dim(0, 0, 90, 100, 0.5),
  `<g transform="translate(${SEAT[0]} ${SEAT[1]}) scale(${SEAT[2]})">`,
  portraitArt(santaLook, {
    glance: -2,
    over: [
      flat('M6 256C6 200 34 176 74 164H130C168 174 198 200 200 256z', 112, 'class="cloth"'),
      wash('soft5', [['M60 168C40 190 54 214 104 226C156 214 168 190 150 166z', 0.7], ['M168 180C190 196 200 220 200 256H176C182 226 180 204 160 184z', 0.6]], [['M16 230C18 206 32 190 50 180C42 196 34 214 32 240z', 0.4]]),
      cutLine('M6 256C6 200 34 176 74 164M130 164C168 174 198 200 200 256', 1.4),
      furry('collar', 'metal', 'M66 158C52 164 44 174 44 184C46 200 60 208 74 208C100 214 120 212 136 206C152 202 162 194 162 182C160 172 152 164 140 158C116 170 88 170 66 158z', 236, fleece, 1.4),
      wash('soft5', [['M54 160C52 190 80 214 106 216C132 212 158 186 154 160z', 0.6]]),
      // The beard, the moustache and the lip between them
      furry('beard', 'beard', santaBeard, 250, beardHair, 1.6,
        wash('soft5', [['M140 100C160 130 162 170 118 216H170V100z', 0.42], ['M64 128C80 146 130 146 146 128L140 150H70z', 0.4]]) +
        wash('soft1', [[LOCKS.map(([hair, from, to]) => lockOf(hair + 1.4, from, to + 4, 4)).join(''), 0.34]])),
      cut(LOCKS.map(([hair, from, to], i) => lockOf(hair, from, to, i % 2 ? 0.8 : 0.5)).join('')),
      cut('M95 131C100 134 111 134 116 131C113 138 98 138 95 131z'), wash('soft1', [], [['M99 135.6C103 137 108 137 112 135.6L110 138.6H101z', 0.9]]),
      wash('soft2', [['M60 124C70 140 96 140 105.6 128C116 140 140 140 150 124L146 134C136 142 116 142 105.6 133C96 142 74 142 64 134z', 0.6]]),
      furry('lip', 'moustache', santaLip, 246, lipHair, 1.4, wash('soft2', [['M62 127C76 135 94 132 105.6 122C116 132 134 135 148 127L142 138H68z', 0.42], [nib(105.6, 116, 107, 121, 105.6, 127, 3), 0.6]])),
      cut(nib(103, 121, 94, 117, 82, 124, 0.8) + nib(103, 123, 94, 121, 80, 129, 0.9) + nib(82, 124, 70, 131, 61, 123, 0.8) + nib(108, 121, 117, 117, 129, 124, 0.8) + nib(108, 123, 117, 121, 131, 129, 0.9) + nib(129, 124, 141, 131, 149, 123, 0.8)),
      wash('soft1', [['M75 90C82 86 92 86 97 86L95 89C90 88 82 89 77 92zM131 90C124 86 114 86 109 86L111 89C116 88 124 89 129 92z', 0.7]]),
      furry('brow', 'moustache', eyebrow, 255, browHair, 1.6), furry('brow2', 'moustache', farBrow, 236, browHair, 1.6),
      // The hat, with its tip over to one side
      wash('soft2', [['M62 80C80 74 124 74 140 80L138 90C124 82 80 82 64 90z', 0.6]]),
      flat('M56 64C56 34 78 8 112 8C146 8 168 30 172 60C166 62 160 62 157 60C154 52 150 48 146 47C147 54 147 60 146 66z', 128, 'class="wood"'),
      wash('soft5', [['M120 8C150 10 170 34 172 64H150C152 40 142 20 120 8z', 0.62]], [['M64 50C68 30 84 16 104 13C96 22 84 36 80 52z', 0.55]]),
      wash('soft1', [[nib(146, 48, 140, 34, 120, 24, 4) + nib(132, 48, 122, 34, 104, 28, 3) + nib(157, 58, 156, 40, 138, 20, 3), 0.7]]),
      cutLine('M56 64C56 34 78 8 112 8C146 8 168 30 172 60M157 60C154 52 150 48 146 47C147 54 147 60 146 66', 1.1),
      furry('pompom', 'stone', pompom, 250, ball, 1.2, wash('soft2', [['M176 54C184 62 182 76 164 80H188V54z', 0.5]])),
      furry('trim', 'metal', trim, 252, fleece, 1.6, wash('soft2', [['M52 76C70 72 84 68 102 68C122 68 138 72 152 78V88H50z', 0.4], ['M140 52C148 58 148 72 142 84H158V52z', 0.4]])),
      // A sprig of holly
      '<g transform="translate(74 62) rotate(-14)">',
      cut('M0 0C-3 -5 -6 -4 -8 -7C-11 -5 -13 -7 -16 -5C-15 -2 -18 0 -17 2C-14 3 -14 6 -11 5C-8 7 -5 3 0 0zM1 -1C0 -6 3 -8 2 -11C5 -12 5 -15 8 -16C9 -13 12 -13 12 -10C15 -8 12 -5 13 -3C9 -3 6 1 1 -1z'),
      bare(nib(-2, -0.4, -8, -2, -14, -2, 0.9) + nib(2, -2.4, 6, -7, 8.6, -12, 0.9)),
      ...[[0, 3], [5, 2.4], [2, -1.4]].map(([x, y]) => cut(`M${x - 3.2} ${y}a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0z`) + bare(`M${x - 1.7} ${y - 0.9}a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0z`)), '</g>',
    ].join(''),
  }),
  '</g>',
].join('');
const [, santaSkin, , , , santaCloth] = grainsOf(santaLook, false, SEAT);
const santaGrains = grainsFor({
  skin: santaSkin!, cloth: santaCloth!, beard: [seated(beardHair)], moustache: [seated((x, y, fine) => (y < 100 ? browHair : lipHair)(x, y, fine))],
  metal: [seated(fleece)], stone: [seated(ball)], wood: [seated(felt), seated((x, y) => Math.atan2(x - 122, 96 - y) * 40)],
});

/** From the beak, over the crown and down the back */
const plumes: Run = (x, y) => (y < 126 ? Math.hypot(x - 170, y - 126) : Math.abs(x - 170) / (1 + (y - 126) / 300)) * 0.95;
const plumage = 'M168 60C160 40 140 28 116 29C88 30 68 52 65 82C62 112 56 134 44 160C32 188 26 222 24 262C72 264 124 264 176 262C184 226 184 192 176 164C171 148 168 136 166 122C168 100 164 80 168 60z';
const bill = 'M164 58C184 48 209 58 217 84C222 102 219 122 210 138C208 124 200 113 187 109C176 106 166 103 163 94C160 82 160 68 164 58z';
const lowerBill = 'M164 100C172 107 183 109 193 114C197 124 190 134 178 134C166 133 160 118 164 100z';
const cheek = 'M166 60C154 52 140 57 132 69C124 82 125 104 136 116C146 126 160 128 168 122C161 108 159 80 166 60z';
const wing = 'M42 164C62 150 96 158 114 182C128 204 132 232 130 262H18C22 224 28 190 42 164z';

/** One feather, seen from above. The next row up lies over its root. */
const feather = (x: number, y: number, wide: number, long: number, turn: number, tone: number) => {
  const d = `M${-wide} ${-long}C${-wide} ${-long * 0.2} ${-wide * 0.7} 0 0 0C${wide * 0.7} 0 ${wide} ${-long * 0.2} ${wide} ${-long}z`;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)})">${flat(d, tone, 'class="hair"')}` +
    flat(`M${-wide} ${-long}C${-wide} ${-long * 0.2} ${-wide * 0.7} 0 0 0C${wide * 0.7} 0 ${wide} ${-long * 0.2} ${wide} ${-long}C${wide * 0.8} ${-long * 0.3} ${wide * 0.5} -3 0 -3C${-wide * 0.5} -3 ${-wide * 0.8} ${-long * 0.3} ${-wide} ${-long}z`, 255, 'opacity="0.6"') +
    `${cutLine(`M${-wide} ${-long}C${-wide} ${-long * 0.2} ${-wide * 0.7} 0 0 0C${wide * 0.7} 0 ${wide} ${-long * 0.2} ${wide} ${-long}`, 1)}${cut(nib(0, -long * 0.75, 0.6, -long * 0.4, 0, -2.4, 0.9))}</g>`;
};
/** Rows of feathers from the lowest up */
const feathers = (rows: readonly (readonly [y: number, from: number, to: number, wide: number, long: number, tone: number])[], turn: (x: number) => number) =>
  rows.map(([y, from, to, wide, long, tone], row) => {
    const count = Math.round((to - from) / (wide * 1.8));
    return steps(count).map((t) => feather(from + (to - from) * t + (row % 2 ? wide * 0.9 : 0), y + 5 * Math.sin(Math.PI * t), wide, long, turn(from + (to - from) * t), tone)).join('');
  }).join('');

/** The wire of the feeder: two families of slanted lines round a drum */
const mesh = [-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((i) => [1, -1].map((side) => `M${257 + i * 13 - side * 34} 60Q${257 + i * 13} 118 ${257 + i * 13 + side * 34} 176`)).join('');
const drum = 'M231 94C231 58 283 58 283 94V142C283 178 231 178 231 142z';

/** A parrot, in profile, with a bird feeder to answer to. */
const parrot = () => [
  SOFT, ground(64), glow(130, 80, 200, 150, 0.36), dim(310, 220, 120, 130, 0.7), dim(0, 0, 90, 90, 0.6), dim(0, 230, 80, 100, 0.5),
  // The feeder on its post
  wash('soft2', [['M250 170H272V262H250z', 0.6]]), flat('M249 164H265V262H249z', 178, 'class="wood"'), wash('soft1', [['M258 164H265V262H258zM249 164H265V178H249z', 0.6]]), cutLine('M249 164V262M265 164V262', 1.2),
  `<clipPath id="drum"><path d="${drum}"/></clipPath><g clip-path="url(#drum)">`, flat('M220 50H300V190H220z', 90, 'class="paper"'), flat('M220 104Q257 94 300 106V190H220z', 214, 'class="paper"'),
  cut(Array.from({ length: 46 }, (_, i) => {
    const [x, y, turn] = [234 + ((i * 17.3) % 47), 107 + ((i * 11.7) % 60), i * 2.4];
    return nib(x - 2.6 * Math.cos(turn), y - 2.6 * Math.sin(turn), x, y, x + 2.6 * Math.cos(turn), y + 2.6 * Math.sin(turn), 1.5);
  }).join('')),
  wash('soft5', [['M268 50H300V190H262C272 150 274 100 268 50z', 0.7]]), cutLine(mesh, 2.4), `<path d="${mesh}" fill="none" stroke="#f00" stroke-width="1"/>`, '</g>', cutLine(drum, 2),
  flat('M226 113H288V123H226z', 220, 'class="metal"'), wash('soft1', [['M264 113H288V123H264z', 0.6]]), cutLine('M226 113H288V123H226z', 1.2),
  // The bird
  wash('soft5', [['M120 40C170 60 196 160 190 262H140z', 0.5]]),
  furry('bird', 'hair', plumage, 206, plumes, 1.8,
    wash('soft5', [['M80 60C66 100 60 140 36 180V262H20V60z', 0.4], ['M150 122C176 150 190 200 180 262H156C164 200 156 160 136 126z', 0.55]], [['M86 60C96 42 118 34 138 40C122 48 104 62 96 84z', 0.7]]) +
    feathers([
      [262, 124, 184, 9.5, 24, 190], [245, 120, 182, 9.2, 24, 196], [228, 114, 180, 8.8, 23, 200], [211, 108, 176, 8.4, 22, 206], [194, 90, 172, 8, 21, 208],
      [178, 40, 168, 7.4, 20, 208], [163, 46, 164, 6.8, 18, 208], [149, 50, 160, 6.2, 16, 208], [137, 56, 154, 5.6, 14, 208],
    ], (x) => (130 - x) * 0.16) +
    // Higher up, the feathers get small, and end in the plain crown.
    cut([[122, 60, 9, 4, 1.2], [112, 66, 7, 3.4, 1], [102, 63, 7, 2.8, 0.9], [92, 68, 6, 2.4, 0.8]].map(([y, from, count, wide, thick]) =>
      steps(count).map((t) => nib(from + 74 * t - wide, y + 5 * Math.sin(3 * t) - 3, from + 74 * t, y + 5 * Math.sin(3 * t) + 3.4, from + 74 * t + wide, y + 5 * Math.sin(3 * t) - 3, thick)).join('')).join('')) +
    wash('soft5', [['M60 96C70 140 120 152 172 140L166 118C130 134 100 122 84 84z', 0.2], ['M158 128C176 150 188 200 182 262H166C172 200 164 160 146 134z', 0.6]])),
  // The wing
  `<clipPath id="wing"><path d="${wing}"/></clipPath>`, wash('soft2', [['M44 162C70 148 104 158 120 184C134 208 138 234 134 262H18z', 0.6]]), `<g clip-path="url(#wing)">`, flat('M0 140H150V262H0z', 128, 'class="hair"'),
  feathers([[276, 20, 124, 11, 46, 112], [252, 22, 122, 10.4, 40, 122], [228, 26, 118, 9.4, 34, 134], [207, 30, 112, 8.4, 28, 146], [189, 36, 100, 7.4, 24, 158], [174, 42, 84, 6.6, 20, 168]], (x) => (70 - x) * 0.2),
  wash('soft5', [['M96 160C122 184 134 220 130 262H106C112 220 106 186 82 166z', 0.5]]), '</g>', cutLine(wing, 1.4),
  // The bare cheek, with its small rows of feathers
  flat(cheek, 250, 'class="skin"'), wash('soft2', [['M136 112C146 124 160 128 168 122L163 108C152 116 142 112 134 100z', 0.45], ['M158 60C152 80 154 104 164 122H170V58z', 0.4]]), cutLine(cheek, 1),
  cut([[134, 94, 16], [137, 102, 15], [142, 110, 12]].map(([x, y, long]) => steps(7).map((t) => nib(x + long * 1.5 * t, y + 5 * Math.sin(t * 2.4), x + long * 1.5 * t + 1.2, y + 1.6 + 5 * Math.sin(t * 2.4), x + long * 1.5 * t + 1.4, y + 4 + 5 * Math.sin(t * 2.4), 1.1)).join('')).join('')),
  // The eye
  cut('M134.8 80.6a10 9.6 0 1 0 20 0a10 9.6 0 1 0 -20 0z'), bare('M136.4 80.8a8.4 8 0 1 0 16.8 0a8.4 8 0 1 0 -16.8 0z'), cutLine('M138.2 80.8a6.6 6.4 0 1 0 13.2 0a6.6 6.4 0 1 0 -13.2 0z', 0.6),
  cut('M139.6 80.4a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0 -10.8 0z'), bare('M141.2 79.4a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0z'),
  // The lid is half down.
  bare('M134 78C137 70 151 69 156 77L153 75.6C147 74 141 74.4 136.6 77z'), cut('M132.6 79.4C139 74.6 149 74 157.6 78.2C149 77 140.6 77.4 132.6 79.4z'),
  cut(nib(134, 74, 143, 65.4, 155, 72.4, 1) + nib(133, 88, 142, 95.4, 154, 89.4, 0.9) + nib(136, 93, 144, 98, 153, 94, 0.7)),
  // The beak
  flat(lowerBill, 70, 'class="metal"'), wash('soft1', [], [['M166 112C168 122 174 128 180 129C174 122 172 116 170 110z', 0.5]]), cutLine(lowerBill, 1.3),
  `<clipPath id="bill"><path d="${bill}"/></clipPath><g clip-path="url(#bill)">`, flat('M150 40H230V150H150z', 236, 'class="metal"'),
  wash('soft2', [['M160 92C172 100 196 100 206 118L212 142H222L200 146L160 112z', 0.6], ['M206 62C220 80 224 112 210 140L226 130V60z', 0.6], ['M160 54C164 68 162 84 166 98H156V54z', 0.6]]), '</g>',
  bare('M176 61C190 58 203 66 209 80C201 70 189 65 176 65z'), cutLine(bill, 1.5), cut('M168 67a2.6 1.9 0 1 0 5.2 0a2.6 1.9 0 1 0 -5.2 0z'), cut(nib(166, 95, 182, 101, 196, 106, 1)),
].join('');
const parrotGrains = grainsFor({
  hair: [plumes],
  skin: [(x, y) => Math.hypot(x - 145, y - 80), (x, y) => Math.atan2(y - 80, 145 - x) * 24],
  metal: [(x, y) => Math.hypot(x - 169, y - 105), (x, y) => Math.atan2(y - 105, x - 169) * 34],
  wood: [(x, y) => x + 1.2 * Math.sin(y / 14)],
});

const both = (d: string) => d + mirror(d, 150);
/** Away from the face on all sides. The seam is below the chin. */
const mane: Run = (x, y) => Math.atan2(x - 150, 112 - y) * 58 + 1.4 * Math.sin(Math.hypot(x - 150, y - 112) / 8 + x / 30);
/** Over the shoulders and down the arms */
const pelt: Run = (x, y) => Math.atan2(x - 150, y - 60) * 112 + 1.8 * Math.sin(y / 9 + Math.abs(x - 150) / 16);
const skull = 'M150 8C168 8 184 16 194 30C206 46 212 64 213 84C216 104 217 124 212 142C204 164 182 176 150 177C118 176 96 164 88 142C83 124 84 104 87 84C88 64 94 46 106 30C116 16 132 8 150 8z';
const shoulders = 'M150 128C176 128 200 134 222 146C252 160 276 184 290 214C296 232 300 250 300 268C200 270 100 270 0 268C0 250 4 232 10 214C24 184 48 160 78 146C100 134 124 128 150 128z';
const mask = 'M150 66C160 62 176 60 187 64C196 68 200 78 199 88C198 96 192 101 189 106C193 116 197 126 196 138C194 154 176 166 150 167C124 166 106 154 104 138C103 126 107 116 111 106C108 101 102 96 101 88C100 78 104 68 113 64C124 60 140 62 150 66z';
const browRidge = 'M150 74C160 66 176 64 188 68C197 72 201 82 199 92C194 86 186 83 176 84C166 85 158 89 154 95C152 97 148 97 146 95C142 89 134 85 124 84C114 83 106 86 101 92C99 82 103 72 112 68C124 64 140 66 150 74z';

/** One eye: small, deep under the bone, and tired */
const apeEye = (x: number) =>
  `<g transform="translate(${x} 95)">` + cut('M-13.6 1.4C-9 -6.6 8 -7 13.6 1C9 7.4 -8 8 -13.6 1.4z') + bare('M-11 1.2C-7 -4.4 6.6 -4.6 11 0.8C7 5.4 -6.6 5.8 -11 1.2z') +
  cut('M-6 0a6 5.6 0 1 0 12 0a6 5.6 0 1 0 -12 0z') + bare('M-4.6 2.2C-3 4.6 3 4.6 4.6 2.2C2.6 3.4 -2.6 3.4 -4.6 2.2z') + bare('M-3.4 -1.8a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0z') +
  cut('M-14 1.8C-10 -7.6 9 -8 14 1.4C8 -4.4 -8 -4.4 -14 1.8z') + cut(nib(-11, 7.4, 0, 12, 11, 7, 0.9) + nib(-9, 11, 0, 15.4, 9, 10.6, 0.8)) + '</g>';

/** A gorilla with a label on, photographed for the lost property ledger. */
const gorilla = () => [
  SOFT,
  // A wall this light needs the plain grid. Ruled lines break into bricks.
  flat('M-400-60H1000V400H-400z', 186, 'class="paper"'), glow(130, 70, 170, 120, 0.8), dim(320, 60, 110, 190, 0.6), dim(-10, 40, 90, 130, 0.4),
  // The shoulders
  furry('shoulders', 'beard', shoulders, 92, pelt, 1.2,
    wash('soft5', [['M84 140C100 176 200 176 216 140L226 180C200 214 100 214 74 180z', 0.8], ['M236 150C276 176 300 220 300 268H252C262 226 256 180 236 150z', 0.6]], [['M22 214C32 188 52 168 76 156C72 176 56 196 48 232z', 0.42], ['M226 160C240 168 254 182 262 200C248 194 236 180 226 160z', 0.3]])),
  // The head
  furry('skull', 'hair', skull, 88, mane, 1.2,
    wash('soft5', [['M180 14C212 40 226 120 204 170H230V10z', 0.6], [both('M192 60C206 70 208 110 200 130L190 104z'), 0.5]], [['M104 56C108 34 124 18 146 14C136 30 124 44 118 62z', 0.5], ['M88 128C88 112 90 100 96 96C98 112 98 132 104 148z', 0.34]]) +
    wash('soft1', [[nib(150, 58, 151, 34, 150, 12, 5) + both(nib(168, 58, 172, 38, 166, 18, 3.4)), 0.5]], [[nib(136, 54, 136, 36, 144, 18, 2.6) + nib(120, 58, 118, 42, 128, 26, 2.6) + nib(162, 52, 164, 38, 160, 22, 2), 0.42]])),
  // The bare face
  wash('soft2', [[mask, 0.6]]), `<clipPath id="mask"><path d="${mask}"/></clipPath><g clip-path="url(#mask)">`, flat('M80 50H220V190H80z', 206, 'class="skin"'),
  wash('soft5', [['M186 60C196 100 206 140 170 170H214V60z', 0.5], ['M110 146C124 166 176 166 190 146V176H110z', 0.5]], [['M118 118C124 108 138 104 146 108C140 126 128 134 116 134z', 0.5]]),
  wash('soft2', [[both('M154 96C160 86 180 80 200 92C198 106 184 112 172 110C162 108 156 104 154 96z'), 0.7], [both(nib(158, 104, 176, 112, 192, 128, 6) + nib(186, 106, 188, 118, 192, 130, 3)), 0.45], ['M128 128C134 136 166 136 172 128L168 140H132z', 0.5]], [[both('M160 110C168 112 176 112 184 108C182 114 172 118 164 116z'), 0.5], ['M128 140C140 137 160 137 168 140C160 146 138 146 128 140z', 0.5], ['M134 158C142 155 156 155 162 158C156 163 140 163 134 158z', 0.7]]), '</g>',
  // The bone over the eyes
  `<clipPath id="ridge"><path d="${browRidge}"/></clipPath><g clip-path="url(#ridge)">`, flat('M90 60H210V100H90z', 214, 'class="metal"'),
  wash('soft2', [['M100 88C120 78 142 82 150 94C158 82 180 78 200 88V100H100z', 0.75], ['M145 66H155L152 84H148z', 0.6]], [['M108 74C118 68 134 69 143 76C134 77 118 75 108 79z', 0.7]]), '</g>', cutLine(browRidge, 1.1),
  apeEye(126.6), apeEye(173.4),
  // The nose
  flat(both('M150 104C158 104 162 108 165 113C172 114 176 119 175 126C174 132 167 135 160 133C156 132 153 131 150 131z'), 178, 'class="metal"'),
  wash('soft1', [['M156 106C164 112 174 118 174 128C170 134 160 134 152 131C160 126 162 116 156 106z', 0.5]], [['M138 112C142 107 148 107 150 111C147 114 142 116 137 116z', 0.8], ['M127 121C129 117 133 116 136 117C133 119 130 121 128 125z', 0.7]]),
  cut(both('M153.4 126C154 118.6 160 116 166 118.6C170 121 169 126 165 127.4C160 128.6 156 126.6 153.4 126z')), cutLine(both('M156 105C162 108 163 112 165.6 113.4C172 114 176 119 175 126C174 132 167 135 160 133C156 132 153 131.6 150 131.6'), 1.2),
  cut(both(nib(151, 112, 151.4, 118, 150, 124, 0.9))), cut(nib(150, 132, 150.6, 137, 150, 143, 1)),
  // The mouth
  cut('M113 151C122 146 134 144.6 143 145.4C147 145.8 153 145.8 157 145.4C166 144.6 178 146 187 151C176 149 166 148.6 157 149C152 149.4 148 149.4 143 149C134 148.6 124 149 113 151z'),
  cut(both(nib(186, 150, 190, 153, 190, 158, 1.2) + nib(166, 153, 158, 156, 150, 156, 1) + nib(178, 128, 185, 134, 187, 145, 1) + nib(181, 116, 188, 121, 191, 130, 0.9) + nib(154, 100, 152, 104, 155, 108, 0.8))),
  // The label
  '<g transform="translate(150 202) rotate(-3)">', wash('soft2', [['M-42 -14H52V26H-42z', 0.8]]), cut('M-29 -19.2H29L45.2 -7V19.2H-45.2V-7z'), bare('M-28.6 -18H28.6L44 -6.4V18H-44V-6.4z'),
  cut('M-3 -12.6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z'), typed(-30, 4.6, 14, 'FOUND', 'textLength="60"'), cutLine('M-34 9.6H34M-34 14H12', 0.9), '</g>',
  cutLine('M91 160C102 178 122 184 149 189.6M209 160C198 178 178 184 149 189.6', 3), '<path d="M91 160C102 178 122 184 149 189.6M209 160C198 178 178 184 149 189.6" fill="none" stroke="#f00" stroke-width="1.4"/>',
].join('');
const gorillaGrains = grainsFor({
  hair: [mane], beard: [pelt],
  skin: [
    (x, y) => (y - 100) * 0.95 + 0.004 * (x - 150) ** 2 + 6 * Math.exp(-(((x - 150) / 34) ** 2) - ((y - 126) / 20) ** 2),
    (x, y) => (x - 150) * (0.95 - 0.00005 * (y - 110) ** 2),
  ],
  metal: [(x, y) => y + 0.05 * Math.abs(x - 150) ** 1.4 * 0.4, (x, y) => x + y * 0.2],
});

/** The road, from the island at 118 to the front. `side` is -1 at its left edge and 1 at the right one. */
const roadAt = (y: number, side: number) => {
  const near = (y - 117) / 123;
  return [150 - 16 * Math.sin(near * Math.PI) * near + side * (4.4 + 92 * near ** 1.45), y];
};
const roadEdge = (side: number, from = 117, to = 250) => steps(24).map((t) => roadAt(from + (to - from) * t, side));
const lineOf = (points: number[][]) => outline(points).slice(0, -1);
/** The rows of stones, from the front edge of the water on */
const COURSES = [178, 185, 193, 202, 212, 223, 235, 248];
/** The edge of the water on the road, from the left to the right */
const lapped = (y: number, high: number, waves: number) => steps(40).map((t) => [roadAt(y, t * 2 - 1)[0], y + high * Math.sin(t * waves) + high * 0.5 * Math.sin(t * waves * 2.3 + 2)]);
const farRoad = outline([...lapped(143, 0.7, 9).reverse(), ...roadEdge(-1, 117, 143).reverse(), ...roadEdge(1, 117, 143)]);
const nearRoad = outline([...lapped(182, 2.4, 13), ...roadEdge(1, 182), ...roadEdge(-1, 182).reverse()]);
const swell: Run = (x, y) => {
  const near = Math.max(0, y - 112) / 110;
  return y * 1.05 + (0.3 + 2.6 * near) * Math.sin(x / (7 + 13 * near) + y / 9) + near * 2 * Math.sin(x / 31 - y / 13);
};
/** Short lights on the water: x, y and half the length */
const GLINTS = [[106, 126, 13], [112, 131, 9], [98, 135, 11], [110, 141, 15], [92, 147, 9], [104, 154, 13], [84, 161, 10], [70, 142, 6], [58, 154, 8], [40, 166, 10], [196, 132, 8], [214, 142, 9], [196, 152, 8], [60, 178, 12], [28, 190, 12], [212, 172, 10], [284, 156, 10], [280, 186, 12], [222, 200, 9], [44, 208, 13], [276, 212, 12]];

/** A causeway with the sea already over the middle of it, and a post that shows how deep. */
const causeway = () => [
  SOFT, ground(78), glow(112, 52, 190, 130, 0.62), dim(310, 0, 170, 120, 0.7), dim(-10, 0, 90, 100, 0.4),
  // The moon, with two thin clouds
  flat('M80 52a32 32 0 1 0 64 0a32 32 0 1 0 -64 0z', 255, 'class="metal"'),
  wash('soft2', [['M92 38C98 32 108 34 108 42C106 50 94 50 92 44zM98 60C104 56 112 60 110 66C106 72 98 68 98 60zM112 28C116 26 120 28 119 32C116 34 112 32 112 28z', 0.24], ['M124 26C140 40 140 66 122 80H146V26z', 0.26]]),
  wash('soft1', [[nib(40, 71, 84, 63, 118, 70, 3.4), 0.7]], [[nib(20, 38, 46, 32, 74, 38, 3) + nib(174, 66, 206, 58, 244, 65, 3.4) + nib(196, 34, 216, 30, 240, 35, 2.4), 0.5]]),
  // The sea
  flat('M-400 113H1000V400H-400z', 92, 'class="cloth"'), wash('soft5', [['M-20 112H320V122H-20z', 0.5], ['M150 200H320V260H130z', 0.4], ['M-20 210H40V260H-20z', 0.5]], [['M84 118H132L128 176C110 190 70 190 60 172z', 0.4]]),
  // The road, and the water that crosses it
  wash('soft2', [[outline([...roadEdge(1, 178), ...roadEdge(1.12, 178).reverse()]), 0.8]], [[outline([...roadEdge(-0.94, 140, 184), ...roadEdge(0.94, 140, 184).reverse()]), 0.2]]),
  flat(farRoad, 238, 'class="stone"'), `<clipPath id="road"><path d="${nearRoad}"/></clipPath><g clip-path="url(#road)">`, flat('M0 100H300V260H0z', 238, 'class="stone"'),
  wash('soft5', [[outline([...roadEdge(0.35, 165), ...roadEdge(1.2, 165).reverse()]), 0.42]]),
  cutLine(COURSES.map((y) => lineOf(steps(8).map((t) => [roadAt(y, t * 2 - 1)[0], y + 2.4 * (1 - (t * 2 - 1) ** 2)]))).join(''), 0.9),
  cutLine(COURSES.slice(0, -1).flatMap((y, row) => steps(6).map((t) => {
    const side = -1 + ((t * 6 + (row % 2 ? 0.5 : 0) + 0.15 * Math.sin(t * 40 + row)) / 6) * 2;
    const [[x0], [x1]] = [roadAt(y, side), roadAt(COURSES[row + 1], side)];
    const sag = 2.4 * (1 - Math.min(1, side * side));
    return `M${x0.toFixed(1)} ${(y + sag).toFixed(1)}L${x1.toFixed(1)} ${(COURSES[row + 1] + sag).toFixed(1)}`;
  })).join(''), 0.9),
  wash('soft2', [[outline([...lapped(180, 2.4, 13), ...lapped(187, 2.4, 13).reverse()]), 0.45]]), '</g>',
  cutLine(lineOf(roadEdge(-1, 183)) + lineOf(roadEdge(1, 183)), 1.5), cutLine(lineOf(roadEdge(-1, 117, 142)) + lineOf(roadEdge(1, 117, 142)), 0.9),
  // The foam at the edge, and the lights on the water
  bare(nib(98, 183, 114, 176, 130, 181, 2.4) + nib(126, 182, 142, 187, 158, 181, 2.4) + nib(154, 182, 168, 176, 188, 184, 2.4) + nib(136, 143, 146, 141, 162, 144, 1.4) + nib(112, 171, 128, 167, 142, 172, 1.6) + nib(140, 164, 156, 168, 172, 163, 1.6) + nib(124, 157, 138, 154, 150, 158, 1.4) + nib(142, 151, 152, 153, 164, 150, 1.2)),
  bare(GLINTS.map(([x, y, long]) => nib(x - long, y, x, y - 1.6, x + long, y, 0.9 + (y - 120) / 90)).join('')),
  // The island
  flat('M36 119C50 110 66 110 80 103C94 98 108 93 126 92C150 90 170 93 188 99C206 105 226 108 246 119C200 123 80 123 36 119z', 74, 'class="wood"'),
  wash('soft1', [['M36 119C90 113 190 113 246 119V124H36z', 0.7]], [['M60 111C72 104 92 100 104 97C98 104 82 108 66 113z', 0.35]]),
  flat('M122 94V50H143V94z', 110, 'class="metal"'), flat('M133 50H143V94H133z', 20), cut('M119 51L132.5 14L146 51z'), bare('M122.6 49L131.6 24L129 49z'), cutLine('M122 94V50H143V94M132.5 14V9', 1.1),
  bare('M125 62C125 57 130 57 130 62V70H125z'), cut('M127.1 58H127.9V70H127.1z'), bare('M136 63C136 60 139 60 139 63V69H136z'), cutLine('M122 77H143', 0.8),
  flat('M151 97V84H175V97zM186 101V92H201V101zM94 101V90H112V101z', 150, 'class="metal"'), cut('M147.6 85L163 72L178.4 85zM183 93L193.5 84L204 93zM91 91L103 81L115 91zM168 76V69H171.6V79z'),
  bare('M154.4 87H158.6V92H154.4zM162.4 87H166.6V92H162.4zM191 94.4H194.6V98H191zM100.6 93H104.6V97.4H100.6z'), cutLine('M151 97V85M175 97V85M94 101V91M112 101V91M186 101V93M201 101V93', 0.8),
  // The post, with a gull on it
  wash('soft2', [['M234 208C246 202 268 204 280 212C268 218 246 218 234 212z', 0.8]]), cut('M239.8 60H261.2V211C254 214.6 247 214.6 239.8 211z'), flat('M241.2 61.4H259.8V210C253 213 247 213 241.2 210z', 250, 'class="skin"'), wash('soft1', [['M253 61H260V213H253z', 0.55]]),
  cut([0, 1, 2, 3, 4].map((i) => `M241 ${76 + i * 29}Q250.5 ${79 + i * 29} 260 ${76 + i * 29}V${90 + i * 29}Q250.5 ${93 + i * 29} 241 ${90 + i * 29}z`).join('')),
  bare(nib(230, 211, 250, 219, 272, 210, 2) + nib(224, 216, 250, 226, 280, 215, 1.6)),
  bare('M236 43C240 36 247 34 253 37C254 31 262 29 265 33.4L272 34.6C274 35.4 274 37.4 272.6 38.4L265 38C265 44 262 52 254 53C246 54 240 50 226 50C230 48 233 46 236 43z'), cutLine('M236 43C240 36 247 34 253 37C254 31 262 29 265 33.4L272 34.6C274 35.4 274 37.4 272.6 38.4L265 38C265 44 262 52 254 53C246 54 240 50 226 50C230 48 233 46 236 43zM249 54V60M255 54V60', 1.1),
  cut('M226 49.6C236 47 240 41 248 41C252 41 254 44 252 47C246 51 238 50 226 49.6zM259.6 34.4a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z'),
].join('');
const causewayGrains = grainsFor({
  // Rings round the moon
  ground: [(x, y) => Math.hypot(x - 112, y - 52), (x, y) => Math.atan2(x - 112, 52 - y) * 100],
  cloth: [swell],
  stone: [(x, y) => y + 0.0006 * (x - 146) ** 2, (x, y) => ((x - 146) / (0.3 + (y - 117) / 90)) * 0.9],
  wood: [(x, y) => y + 3 * Math.sin(x / 13) + 0.12 * Math.abs(x - 140)],
});

const disc = (r: number) => `M${-r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
/** Part of a ring, from one angle to the other, thin at both ends. 0 is at the top, and it goes with the clock. */
const crescent = (r: number, from: number, to: number, wide: number) =>
  outline([1, -1].flatMap((side) => steps(24).map((t) => {
    const at = side > 0 ? t : 1 - t;
    const [turn, far] = [((from + (to - from) * at) * Math.PI) / 180, r + (side * wide * Math.sin(Math.PI * at)) / 2];
    return [far * Math.sin(turn), -far * Math.cos(turn)];
  })));
const round = (x: number, y: number) => [Math.hypot(x - 146, y - 114), Math.atan2(x - 146, 114 - y)];
const WAVES = 'fill="none" stroke="#00f" stroke-width="0.62"';
const hourHand = 'M-2.4 13L-2 -22C-8.6 -26 -8 -35 0 -50C8 -35 8.6 -26 2 -22L2.4 13C1 15 -1 15 -2.4 13z';
const minuteHand = 'M-2.2 20L-1.4 -46C-5.6 -50 -5 -57 0 -73C5 -57 5.6 -50 1.4 -46L2.2 20C1 22 -1 22 -2.2 20z';

/** The clock in the store room. Its dial is engine-turned, like the pattern on a banknote. */
const clock = () => [
  SOFT, ground(70),
  // A wall of boards, and a box with the letter of the room
  flat('M-400 -60H1000V400H-400z', 96, 'class="wood"'), glow(110, 40, 200, 140, 0.34), dim(300, 210, 170, 150, 0.8), dim(0, 0, 80, 80, 0.4),
  cutLine([-34, 8, 50, 92, 134, 176, 218, 260, 302].map((x) => `M${x} -60V400`).join(''), 1.3),
  cut([[14, 20], [44, 20], [224, 20], [254, 20], [266, 20], [296, 20], [266, 204], [296, 204]].map(([x, y]) => `M${x - 1.5} ${y}a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z`).join('')),
  wash('soft5', [['M66 160H90V240H-10V152H60z', 0.6]]), flat('M-20 158H72V260H-20z', 176, 'class="cloth"'), wash('soft2', [['M58 158H74V260H50z', 0.5]]), cutLine('M-20 158H72V260M-20 170H72M60 170V260M-20 158', 1.3),
  roman(27, 217, 46, 'C'), cut('M64 164a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0zM10 164a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0z'),
  '<g transform="translate(146 114)">',
  // The case
  '<circle cx="9" cy="10" r="101" opacity="0.75" filter="url(#soft5)"/>',
  flat(disc(101), 206, 'class="metal"'),
  wash('soft5', [[crescent(95, 60, 215, 26), 0.75]], [[crescent(94, 270, 380, 10), 0.8]]),
  bare(crescent(96, 276, 345, 4) + crescent(96.4, 350, 366, 2.4) + crescent(90.6, 110, 170, 1.8)), cutLine(disc(101), 1.8), cutLine(disc(92.6), 0.8), cut(disc(87.6)),
  // The dial, in the shadow of the case
  flat(disc(85.6), 252, 'class="skin"'), wash('soft2', [[crescent(83, 250, 400, 9), 0.5]]),
  flat(disc(53), 222, 'class="paper"'), dim(26, 28, 44, 42, 0.8), rosette(40, 9, 16, 0.2, WAVES, 260), cut(disc(17)), bare(disc(16)), cutLine(disc(13.6), 0.6), cutLine(disc(53), 1.1), cutLine(disc(55.6), 0.6),
  cutLine(disc(82.4), 0.8), cutLine(disc(77), 0.8),
  Array.from({ length: 60 }, (_, i) => `<path d="M${i % 5 ? -0.5 : -1.5} -82.4h${i % 5 ? 1 : 3}v5.4h${i % 5 ? -1 : -3}z" fill="#00f" transform="rotate(${i * 6})"/>`).join(''),
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].map((hour, i) => roman(0, -59.6, 18.5, hour, `transform="rotate(${i * 30})"`)).join(''),
  // The keyhole
  bare('M19 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z'), cutLine('M19 32a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z', 1.1), cut('M23.4 30.6a2.6 2.6 0 1 1 4.4 1.6L28.8 36.6H23.2L24.4 32.2C23.8 31.8 23.4 31.2 23.4 30.6z'),
  // The hands, and their shadow
  `<g transform="translate(3 4)">${wash('soft1', [[disc(8), 0.6]])}<g transform="rotate(-56)">${wash('soft1', [[hourHand, 0.6]])}</g><g transform="rotate(45)">${wash('soft1', [[minuteHand, 0.6]])}</g></g>`,
  ...([[hourHand, -56, 'M-3 -29C-3 -33 -1.4 -37 0 -40C1.4 -37 3 -33 3 -29C2 -27.4 -2 -27.4 -3 -29z'], [minuteHand, 45, 'M-1.6 -53C-1.6 -56 -0.8 -60 0 -63C0.8 -60 1.6 -56 1.6 -53C1 -52 -1 -52 -1.6 -53z']] as const).map(([hand, turn, eye]) =>
    `<g transform="rotate(${turn})"><path d="${hand}" fill="#f00" stroke="#f00" stroke-width="2.4"/>${cut(hand)}${bare(eye)}</g>`),
  cut(disc(7)), bare(disc(4.4)), cut(disc(1.6)),
  '</g>',
  // The label from the store, on its nail
  '<g transform="translate(273 50)">',
  '<g transform="rotate(3)">', wash('soft2', [['M-16 24H23V73H-16z', 0.8]]), cut('M-11 18.8H11L19.2 28V68.2H-19.2V28z'), bare('M-10.4 20H10.4L18 28.6V67H-18V28.6z'), cut('M-2.8 26a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0z'),
  typed(-15, 42, 7, 'L2026.7', 'textLength="30"'), cutLine('M-13 49H13M-13 54.6H13M-13 60.2H4', 0.9), '</g>',
  cutLine('M0 0Q-5 14 -1.4 26Q4 14 0 0', 2.6), '<path d="M0 0Q-5 14 -1.4 26Q4 14 0 0" fill="none" stroke="#f00" stroke-width="1"/>',
  cut('M-2.4 0a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0z'), bare('M-1.4 -0.8a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0z'), '</g>',
].join('');
const clockGrains = grainsFor({
  // Long grain, with a knot in some of the boards
  wood: [(x, y) => x + 1.6 * Math.sin(y / 26 + x / 9) + 7 * Math.exp(-(((x - 268) / 13) ** 2) - ((y - 168) / 16) ** 2) - 6 * Math.exp(-(((x - 30) / 12) ** 2) - ((y - 84) / 15) ** 2)],
  metal: [(x, y) => round(x, y)[0], (x, y) => round(x, y)[1] * 94],
  skin: [(x, y) => round(x, y)[0], (x, y) => round(x, y)[1] * 70],
  cloth: [(x, y) => y + 1.5 * Math.sin(x / 15 + y / 8)],
});

export const COVERS: Record<string, Cover> = {
  'whiskerlight-suites-2027': { art: sausage, piece: [80, 63, 140, 40, -4], grains: sausageGrains },
  'hollerby-bookings-2027': { art: santa, piece: [96, 88, 112, 35, -3], grains: santaGrains },
  'hoppertide-feeders-2027': { art: parrot, piece: [120, 62, 66, 36, 4], grains: parrotGrains },
  'whoseley-gorilla-2028': { art: gorilla, piece: [94, 76, 112, 34, -2], grains: gorillaGrains },
  'wrackholm-ebbward-2028': { art: causeway, piece: [84, 134, 128, 46, 0], grains: causewayGrains },
  'skarrow-nightfold-2026': { art: clock, piece: [84, 88, 124, 46, -5], grains: clockGrains },
};
