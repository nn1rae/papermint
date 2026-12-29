import type { Run } from '../../engine/engrave';
import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, numerals, shaded, stroke, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, strands, wash } from '../portraitArt';
import { furry, grainsFor, mirror } from './kit';

const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
/** A bare line, where `bare` is a bare shape */
const bareLine = (d: string, width: number) => `<path d="${d}" fill="none" stroke="#f00" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Times has figures of one height. Georgia lets the 4 hang below the line. */
const times = `style="font-family:'Times New Roman',Times,serif"`;
const inkText = (x: number, y: number, size: number, text: string) => numerals(x, y, size, text, 0, times).replace('rgb(0,0,0)', '#00f');
/** A bare line with a cut edge, as thick as `width` in the light */
const inlaid = (d: string, width: number) => cutLine(d, width + 1.8) + bareLine(d, width);

/** Out from under the nose, and then round in the curls */
function combedUp(x: number, y: number) {
  const out = Math.abs(x - 106.4);
  const part = Math.min(1, Math.max(0, (out - 14) / 30));
  const turn = part * part * (3 - 2 * part);
  return (20 + y - 121 - 5 * Math.sin(out / 20)) * (1 - turn) + Math.hypot(out - 48, y - 113) * turn;
}

/** The ringmaster, in his official portrait. He has already spoken to a lawyer. */
const RING_LOOK: Look = { skin: 2, hair: 'short', tone: 'black', top: 'uniform', colour: 'red', face: 'long', lines: true };
/** Where the person sits in the picture: left, top and size. His own parts use the numbers of the portrait too. */
const RING_AT = [39, 2, 1.1] as const;
const onRing = (run: Run): Run => (x, y, fine) => run((x - RING_AT[0]) / RING_AT[2], (y - RING_AT[1]) / RING_AT[2], fine) * RING_AT[2];
const crown = 'M62 10C78 3 124 3 140 10C136 24 134 36 135 55C116 63 86 63 67 55C68 36 66 26 62 10z';
const brim = 'M45 48C53 41 61 47 68 51C88 59.6 114 59.6 134 51C141 47 149 41 157 48C155 61 132 71 101 71C70 71 47 61 45 48z';
const ringCoat = 'M-60 260C-20 210 6 180 40 169C56 164 70 160 79 156L101 186L123 156C132 160 146 164 162 169C196 180 222 210 262 260z';
const lapel = 'M80 154C72 158 66 164 63 171L74 181L67 187L96 240L101 200L84 170z';
const wing = 'M106.4 117C112 113 122 113.6 129 118C138 124 148 126 155 121C160.6 116.6 160.6 108.4 155.4 106.4C151.4 105 148.8 108.8 151.6 111.4C147 111.4 145.4 106 148 102.4C152 97.6 161 98.6 164 105.6C167.4 115 163 126 153 131C139 137 120 134 106.4 125.6z';
const handlebar = [wing, mirror(wing, 106.4)];
const imperial = 'M101.6 136C104 134.8 107.6 134.8 110 136C110.6 143 108.6 152 105.8 159C103 152 101 143 101.6 136z';
const pair = (art: string) => art + `<g transform="translate(202 0) scale(-1 1)">${art}</g>`;
const ringmaster = () => [
  ground(78), Array.from({ length: 12 }, (_, i) => { const [a, b] = [i * 30, i * 30 + 15].map((v) => ((v + 7) * Math.PI) / 180); return flat(`M150 120L${150 + 700 * Math.cos(a)} ${120 + 700 * Math.sin(a)}L${150 + 700 * Math.cos(b)} ${120 + 700 * Math.sin(b)}z`, 108); }).join(''),
  glow(146, 80, 150, 140, 0.8), dim(300, 226, 130, 130, 0.6), dim(0, 226, 130, 130, 0.5),
  `<g transform="translate(${RING_AT[0]} ${RING_AT[1]}) scale(${RING_AT[2]})">`,
  portraitArt(RING_LOOK, {
    glance: -2, id: 'ring',
    over: [
      // The coat, with its braid
      flat(ringCoat, 150, 'class="wood"'),
      wash('soft5', [['M140 160C190 176 220 210 262 260H150z', 0.5], ['M60 176L96 250H50C40 220 46 200 60 176z', 0.35]], [['M20 186C30 178 46 172 58 172C50 190 44 210 44 230H10z', 0.45]]),
      flat('M84 156L101 180L118 156L130 176L112 240H90L72 176z', 250, 'class="paper"'), wash('soft2', [['M82 158Q101 176 120 156V170Q101 186 82 170z', 0.5]]),
      pair(cut(lapel) + bare('M81 157C75 160.4 69 165.4 66.2 170.4L77.6 181L71 186.4L92 226L73.6 186.8L80 180.6L68 170.4C71 165.6 76 161 81.6 158z')),
      cutLine(ringCoat, 1.2),
      // Shoulders with a fringe of gold cord
      pair([
        wash('soft2', [['M0 186L62 176L58 204H4z', 0.6]]),
        Array.from({ length: 10 }, (_, i) => { const d = `M${3 + i * 4.3} ${189 - i * 0.7 + 3.4 * Math.sin((i / 12) * Math.PI)}q${i * 0.3 - 3} 8 ${i * 0.5 - 5} 24`; return cutLine(d, 4.8) + bareLine(d, 2.7); }).join(''),
        '<g transform="rotate(-9 29 181)">', flat('M1 181C1 171 57 171 57 181C57 191 1 191 1 181z', 236, 'class="stone"'), wash('soft1', [['M34 172H60V192H22C44 190 50 182 34 172z', 0.45]]), cutLine('M1 181C1 171 57 171 57 181C57 191 1 191 1 181z', 1.1),
        flat('M7 180.6C7 174.4 51 174.4 51 180.6C51 186.6 7 186.6 7 180.6z', 96, 'class="wood"'), cutLine('M7 180.6C7 174.4 51 174.4 51 180.6C51 186.6 7 186.6 7 180.6z', 0.9), bare('M11 181L17 177.4L23 183.4L29 176.6L35 183.4L41 177.4L47 181L41 179.6L35 185.4L29 179L23 185.4L17 179.6z'), '</g>',
      ].join('')),
      // A stiff collar and the tie
      pair(bare('M82 151L101 171L95 180L77 164z') + cutLine('M82 151L101 171L95 180L77 164z', 1.1)),
      pair(cut('M101 175C95 168 88 166 81 165C79 172 79 180 81 187C88 186 95 184 101 177z') + bare(nib(97, 174, 90, 171, 84, 170, 1) + nib(97, 177.6, 90, 180, 84, 181, 0.9))), cut('M97.6 170.6H104.4V181.4H97.6z'), bare('M99 172H100.4V179H99z'),
      // The hat
      `<clipPath id="crown"><path d="${crown}"/></clipPath><g clip-path="url(#crown)">`, flat('M40 -20H160V80H40z', 62, 'class="metal"'),
      wash('soft5', [['M118 -10H150V70H122z', 0.6], ['M58 -10H70V70H62z', 0.5]], [['M76 -10H92L94 44H80z', 0.75]]), wash('soft1', [], [['M129 -4H133L131 44H128z', 0.4]]),
      '</g>', cutLine(crown, 1.2),
      cut('M66.6 37C86 45 116 45 135.4 37L135 56C116 64 86 64 67 56z'), bare('M67 39.4C86 47.2 116 47.2 135 39.4V41C116 48.8 86 48.8 67 41z'),
      // His own ticket, in the band
      '<g transform="translate(119 34) rotate(9)">', cut('M-13.4 -9H13.4V-3A3 3 0 0 0 13.4 3V9H-13.4V3A3 3 0 0 0 -13.4 -3z'), bare('M-12.2 -7.8H12.2V-3.8A4 4 0 0 0 12.2 3.8V7.8H-12.2V3.8A4 4 0 0 0 -12.2 -3.8z'),
      inkText(0, -0.8, 5.6, 'ADMIT'), inkText(0, 5, 5.6, 'ONE'), '</g>',
      flat(brim, 70, 'class="metal"'), wash('soft2', [['M101 60C126 60 146 54 158 46L156 62L101 74z', 0.5]], [[nib(49, 51, 66, 64, 100, 67, 5), 0.7]]), cutLine(brim, 1.2), bare(nib(47, 49, 60, 63, 104, 67.6, 0.9)),
      // The moustache and the small beard
      wash('soft2', [[nib(80, 128, 106, 138, 134, 128, 7), 0.45]]),
      ...handlebar.map((d, i) => `<clipPath id="wing${i}"><path d="${d}${strands(d, (x, y) => combedUp(x, y) * 2)}"/></clipPath><g clip-path="url(#wing${i})">${flat('M30 80H180V150H30z', 44, 'class="moustache"')}</g>`),
      wash('soft1', [], [[nib(64, 125, 84, 115, 102, 120, 4.6) + nib(111, 120, 126, 116, 144, 126, 3.4) + nib(51, 108, 48, 118, 58, 125, 2.4), 0.72]]),
      furry('imperial', 'beard', imperial, 60, (x) => x),
    ].join(''),
  }),
  '</g>',
].join('');
const ringGrains = (() => {
  const own = grainsOf(RING_LOOK, false, RING_AT);
  const round: Run = (x, y) => y - 7 * ((x - 101) / 38) ** 2;
  return grainsFor({
    skin: own[1]!, hair: own[2]!, beard: [onRing((x) => x)], moustache: [onRing(combedUp)],
    wood: [onRing((x, y) => Math.hypot(x - 260, y + 30) * 0.9), onRing((x, y) => Math.hypot(x + 60, y + 30) * 0.9)],
    metal: [onRing(round), onRing((x) => x)], paper: [onRing((x) => x), onRing((_, y) => y)], stone: [onRing((x, y) => Math.hypot(x - 101, y - 320)), onRing((x) => x)],
  });
})();

/** A tear-off calendar on a wall, at 19. The leaves that came off fall past it. */
const leaf = (move: string, day: string) => {
  const shape = 'M-30 -34L-24 -32L-18 -35L-9 -32.4L-1 -34.6L7 -31.8L16 -34.6L23 -32.4L29 -34Q33 0 31 35Q2 30 -31 36Q-27 0 -30 -34z';
  return `<g transform="${move}">${wash('soft2', [['M-26 -28L37 -28L39 41L-24 41z', 0.75]])}${flat(shape, 238, 'class="paper"')}${wash('soft2', [['M14 -36H34V38L20 32Q26 0 14 -36z', 0.3]])}${cutLine(shape, 1.2)}${cutLine('M-18 -24H-5M1 -24H18', 1.6)}${inkText(0, 21, 50, day)}</g>`;
};
/** Where the leaves came off, there is a fringe of torn paper. */
const tornEdge = Array.from({ length: 28 }, (_, i) => `L${(217 - i * 4.9).toFixed(1)} ${(47 + 2.6 * Math.sin(i * 2.6) + 1.3 * Math.sin(i * 5.3)).toFixed(1)}`).join('');
const calendar = () => [
  SOFT, ground(74), glow(96, 70, 190, 150, 0.6), dim(310, 200, 150, 170, 0.6),
  wash('soft5', [['M88 36H248V206H88z', 0.85]]),
  // The nail, the string and the board
  cutLine('M108 24L150 5L192 24', 3), bareLine('M108 24L150 5L192 24', 1.2), cut(oval(150, 5.4, 4.6, 4.6)), bare(oval(148.8, 4, 1.7, 1.5)),
  flat('M68 18H232V184H68z', 138, 'class="wood"'), wash('soft2', [['M222 18H234V186H70V178H222z', 0.5]]), cutLine('M68 18H232V184H68z', 1.5), bareLine('M70.6 181V20.6H229', 0.9),
  // The leaves that are left, and the one on top
  wash('soft2', [['M86 44H226V176H86z', 0.8]]), ['M86 42H223V174H86z', 'M84.4 40H221V172H84.4z', 'M82.6 38H219V170H82.6z'].map((d) => flat(d, 232, 'class="paper"') + cutLine(d, 0.9)).join(''),
  flat('M80 34H217V145L195 168H80z', 250, 'class="paper"'), wash('soft5', [['M200 40H226V150L190 176H120C170 160 196 110 200 40z', 0.34]]),
  // Sunrise and moon, as on every calendar of this kind
  cut(oval(104, 61, 3.4, 3.4) + Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return nib(104 + 4.6 * Math.cos(a), 61 + 4.6 * Math.sin(a), 104 + 6 * Math.cos(a), 61 + 6 * Math.sin(a), 104 + 7.8 * Math.cos(a), 61 + 7.8 * Math.sin(a), 1.3); }).join('') + 'M194 54.4A7 7 0 1 0 199.6 65A6 6 0 0 1 194 54.4z'),
  cutLine('M119 58.6H180M119 63.4H180', 1.2), cut('M149.5 56L154.5 61L149.5 66L144.5 61z'),
  cut('M96 92C107 90 113 85 117 76H128.6V144Q128.6 149 142 150V153H97V150Q110.6 149 110.6 144V97Q110.6 92 96 95z'), bareLine('M115 97V145', 1.3),
  cut('M178.4 75C197 75 207 89 207 111C207 137 192 155 171.6 155C158.6 155 151 149 151 141C151 135 155 131.4 160 131.4C165 131.4 168.6 135 168.6 139.6C168.6 143.4 166 145.4 166 147.6C166 150 168.6 151.4 171.6 151.4C184 151.4 189 138 189.4 119.6C185.4 126 179.4 129 172.4 129C159 129 150 118.6 150 103.6C150 87 161.4 75 178.4 75zM178.6 78.6C171 78.6 168 86.6 168 102.6C168 118 171 125 178.4 125C185.6 125 189 117 189 103C189 86.6 185.8 78.6 178.6 78.6z').replace('/>', ' fill-rule="evenodd"/>'), bareLine('M155.6 96Q154.6 107 159.4 116M197.4 93Q202.6 116 193.6 137', 1.3),
  // The corner that somebody has begun to lift
  wash('soft2', [['M218 142L190 169L200 173L223 151z', 0.85]]), flat('M217 145C208 144.4 201 145.6 195.6 147.6C197 154.6 197 161 195 168z', 255, 'class="cloth"'), wash('soft1', [['M217 145L195 168L196.6 160C201 155 208 149 217 145z', 0.5]]), cutLine('M217 145C208 144.4 201 145.6 195.6 147.6C197 154.6 197 161 195 168z', 1.3),
  cut(`M80 34H217V48.4${tornEdge}L80 48z`), bare(`M81 34H216V46.8${tornEdge.replace(/L([\d.]+) ([\d.]+)/g, (_, x, y) => `L${x} ${(y - 1.5).toFixed(1)}`)}L81 46z`),
  // The metal strip that holds them
  flat('M72 21H228V38H72z', 190, 'class="metal"'), wash('soft1', [['M72 32H228V39H72z', 0.65], ['M206 21H228V38H206z', 0.4]], [['M72 23.6H200V27H72z', 0.85]]), cutLine('M72 21H228V38H72z', 1.5),
  [88, 212].map((x) => cut(oval(x, 29.5, 5.4, 5.4)) + bare(oval(x, 29.5, 4.1, 4.1)) + cutLine(`M${x - 2.6} 32L${x + 2.6} 27`, 1.2)).join(''),
  // The days that have gone, and a spider that has made itself at home
  '<g transform="translate(-15 0)">', bareLine('M224 184V199', 0.7), bare(oval(224, 204.6, 3.2, 4) + oval(224, 200, 1.9, 1.8)), bareLine('M222 201Q216 197 214 202M226 201Q232 197 234 202M221.6 203Q215 202 213.6 208M226.4 203Q233 202 234.4 208M222 205.6Q217 208 217.4 213M226 205.6Q231 208 230.6 213', 0.8), '</g>',
  leaf('translate(140 226) rotate(5) scale(.96)', '16'),
  leaf('translate(33 178) rotate(-14)', '18'), leaf('translate(270 180) rotate(11) scale(.96)', '17'),
].join('');
const calendarGrains = grainsFor({
  wood: [(x, y) => x + 2.2 * Math.sin(y / 21 + x / 30)], paper: [(x, y) => y + 0.0012 * (x - 148) ** 2, (x) => x], metal: [(_, y) => y, (x) => x],
  cloth: [(x, y) => (x + y) * 0.72, (x, y) => (x - y) * 0.72],
});

/** A carved wardrobe, alone in the light. It is locked, and a sleeve is caught in the door. */
const sleeve = 'M148.6 78C139 68 118 76 106 98C97 115 94 133 92.6 149L131 157C130 142 137 118 148.6 104z';
const lace = 'M92 158L129.6 166L136 180Q134.4 187 129 181.4Q126.6 188.6 121.4 180.6Q118 187.6 113.4 179Q109.6 185.8 105.4 177.4Q101 183.6 97.6 175.6Q92.6 181 90 173Q85 176.6 84.4 170z';
const wardrobeDoor = (x: number) => {
  const panel = (by: number) => `M${x + by} ${168 - by}V${80 + by * 0.4}C${x + by} ${48 + by} ${x + 60 - by} ${48 + by} ${x + 60 - by} ${80 + by * 0.4}V${168 - by}z`;
  return [
    flat(`M${x} 48H${x + 60}V176H${x}z`, 178, 'class="wood"'),
    flat(panel(7), 92, 'class="wood"'), flat(panel(12), 214, 'class="wood"'),
    wash('soft2', [[`M${x + 44} 66H${x + 53}V166H${x + 10}V156H${x + 44}z`, 0.5], [`M${x + 7} 60H${x + 53}V69C${x + 40} 58 ${x + 20} 60 ${x + 12} 84H${x + 7}z`, 0.4]], [[`M${x + 14} 84C${x + 14} 70 ${x + 26} 66 ${x + 32} 66V74C${x + 24} 76 ${x + 21} 82 ${x + 21} 90V150H${x + 14}z`, 0.7]]),
    cutLine(panel(7), 1.2), cutLine(panel(12), 0.9), bare(`M${x + 1.2} 49.4H${x + 58}V50.6H${x + 2.4}V175H${x + 1.2}z`),
  ].join('');
};
/** A twisted column. The lines of the metal wind round it. */
const column = (x: number) => `<clipPath id="col${x}"><path d="M${x} 50H${x + 14}V174H${x}z"/></clipPath><g clip-path="url(#col${x})">${flat(`M${x - 2} 48H${x + 16}V176H${x - 2}z`, 176, 'class="metal"')}${
  wash('soft1', [[Array.from({ length: 12 }, (_, i) => `M${x - 2} ${62 + i * 11}C${x + 5} ${62 + i * 11} ${x + 9} ${52 + i * 11} ${x + 16} ${49 + i * 11}V${54 + i * 11}C${x + 10} ${58 + i * 11} ${x + 6} ${67 + i * 11} ${x - 2} ${67 + i * 11}z`).join(''), 0.8], [`M${x + 10} 48H${x + 15}V176H${x + 10}z`, 0.5]], [[`M${x + 3} 48H${x + 5.4}V176H${x + 3}z`, 0.5]])
}${cutLine(Array.from({ length: 12 }, (_, i) => `M${x - 2} ${64 + i * 11}C${x + 6} ${64 + i * 11} ${x + 9} ${54 + i * 11} ${x + 16} ${51 + i * 11}`).join(''), 1)}</g>${cutLine(`M${x} 50V174M${x + 14} 50V174`, 1.2)}`;
const pediment = 'M66 25C92 25 104 7 148 4C192 7 204 25 230 25z';
const wardrobe = () => [
  SOFT, ground(58), glow(120, 80, 170, 150, 0.5), dim(300, 40, 110, 190, 0.6),
  flat('M-400 202H1000V400H-400z', 96, 'class="hair"'), wash('soft5', [['M56 204H300L330 226H80z', 0.8]], [['M-20 206H60L40 230H-40z', 0.35]]), cut('M-400 201.4H1000V202.6H-400z'),
  // The far side of it, and the front
  flat('M234 38L254 44V196L234 206z', 52, 'class="wood"'), cutLine('M234 38L254 44V196L234 206', 1.1),
  flat('M62 38H234V204H62z', 186, 'class="wood"'), cutLine('M62 48V204H234V48', 1.2),
  column(66), column(216), wardrobeDoor(86), wardrobeDoor(150),
  cut('M146.8 48H149.4V176H146.8z'), cutLine('M83 48V176M213 48V176', 1.2),
  // The drawer, the foot and the cornice
  flat('M58 176H238V183H58zM58 198H238V206H58z', 200, 'class="stone"'), wash('soft1', [['M58 181H238V185H58zM58 203H238V206H58z', 0.6]]),
  flat('M84 185.6H212V196.4H84z', 176, 'class="wood"'), cutLine('M84 185.6H212V196.4H84zM58 176H238V183H58zM58 198H238V206H58z', 1.1),
  [112, 184].map((x) => cut(oval(x, 191, 4.2, 4.2)) + bare(oval(x - 0.6, 190.4, 2.7, 2.7))).join(''),
  cut('M62 206H82C82 218 64 218 62 206zM214 206H234C232 218 214 218 214 206z'), bare(nib(65, 208, 66, 213, 72, 214, 1.4) + nib(217, 208, 218, 213, 224, 214, 1.4)),
  flat('M50 26H246L262 31V44L240 47H56z', 178, 'class="stone"'), wash('soft1', [['M56 34H240V36.6H56zM56 42.6H240V47H56z', 0.75], ['M242 26L262 31V44L240 47z', 0.7]], [['M50 27.4H180V31H50z', 0.7]]),
  cut(Array.from({ length: 23 }, (_, i) => `M${59.4 + i * 7.9} 38.4h4v4.6h-4z`).join('')),
  cutLine('M50 26H246L262 31V44L240 47H56zM56 47V50M240 47V50M58 49.6H238', 1.2),
  flat(pediment, 168, 'class="stone"'), wash('soft2', [['M160 4C200 10 206 22 232 26H170z', 0.5]]), cutLine(pediment, 1.2),
  // A shell, carved in the crest
  flat('M124 25C122 12 136 7 148 7C160 7 174 12 172 25z', 236, 'class="paper"'), wash('soft1', [['M154 7C176 10 174 22 172 26H158z', 0.4]]),
  cut([-68, -46, -23, 0, 23, 46, 68].map((turn) => { const [sin, cos] = [Math.sin((turn * Math.PI) / 180), Math.cos((turn * Math.PI) / 180)]; return nib(148 + 5 * sin, 24 - 4 * cos, 148 + 13 * sin, 24 - 9 * cos, 148 + 23 * sin, 24 - 15.6 * cos, 1.3); }).join('')), cutLine('M124 25C122 12 136 7 148 7C160 7 174 12 172 25', 1.3), cut(oval(148, 24, 5, 3.6)),
  // The sleeve
  wash('soft5', [['M146 80C124 84 112 120 104 160L100 184L138 188L144 160C146 140 150 124 150 104z', 0.75]]),
  `<clipPath id="sleeve"><path d="${sleeve}"/></clipPath><g clip-path="url(#sleeve)">`, flat('M80 60H160V170H80z', 250, 'class="cloth"'),
  wash('soft2', [['M150 100C138 118 132 136 133 160L121 156C122 134 130 112 150 96z', 0.62], [nib(149, 87, 118, 90, 104, 152, 6), 0.6], [nib(149, 92, 128, 104, 114, 154, 4), 0.55], ['M141 70H152V108H142C146 98 146 84 141 70z', 0.6]], [[nib(136, 77, 112, 88, 99, 144, 5), 0.8]]),
  cut(nib(149, 84, 118, 84, 102, 150, 2) + nib(149, 89, 126, 97, 111, 152, 2.2) + nib(149, 94, 133, 106, 121, 154, 1.9) + nib(149, 81, 128, 74, 110, 102, 1.3) + nib(149, 98, 140, 108, 130, 138, 1.1)), '</g>', cutLine(sleeve, 1.4),
  flat(lace, 255, 'class="skin"'), wash('soft1', [['M92 157L130 165L131 171L91 163z', 0.6]]), cutLine(lace, 1.3),
  cut([[92.4, 171], [100.4, 173], [108.6, 174.8], [116.6, 176.6], [124.8, 178], [131.4, 178.4]].map(([x, y]) => oval(x, y, 1.5, 1.9)).join('')), cutLine('M91 166.4L98 169.6L103 168.8L107 171.6L112 170.8L116 173.6L121 172.8L125 175L132 173.6', 0.8),
  cut('M92.4 146.6L132 155L130.4 167.4L90.4 159z'), bare('M93.4 148.4L130.8 156.3L130.6 157.5L93.2 149.6zM91.8 156.6L129.4 164.6L129.2 165.8L91.6 157.8z'),
  bare([98, 105.4, 112.8, 120.2, 127].map((x) => { const y = 153 + (x - 98) * 0.21; return `M${x - 2.4} ${y}L${x} ${y - 2.2}L${x + 2.4} ${y}L${x} ${y + 2.2}z`; }).join('')),
  // The lock, and the tag of the sale
  cut('M160 96C164 99 170 99 170 106C170 112 166 115 169 120C168 126 163 125 160 130C157 125 152 126 151 120C154 115 150 112 150 106C150 99 156 99 160 96z'), bare('M160 98.4C163 100.8 168.4 101 168.4 106C168.4 111 164.4 114.6 167.2 119.6C166.4 123.4 162.4 122.8 160 127.2C157.6 122.8 153.6 123.4 152.8 119.6C155.6 114.6 151.6 111 151.6 106C151.6 101 157 100.8 160 98.4z'),
  cutLine('M160 116C166 122 168 126 171 130', 0.9),
  '<g transform="translate(182 141) rotate(14)">', wash('soft2', [['M-12 -5H19V12H-12z', 0.6]]), cut('M-15 0L-10 -8H16V8H-10z'), bare('M-13.5 0L-9.4 -6.8H14.8V6.8H-9.4z'), cut(oval(-10, 0, 1.3, 1.3)), inkText(3, 2.8, 7.6, 'SOLD'), '</g>',
  // A moth, which waits
  '<g transform="translate(277 92) rotate(24)">', flat('M0 -2C5 -9 13 -9 14 -6C14 -1 9 2 6 2C8 5 5 8 2.4 7L0 3L-2.4 7C-5 8 -8 5 -6 2C-9 2 -14 -1 -14 -6C-13 -9 -5 -9 0 -2z', 226, 'class="skin"'), cut(nib(0, -4, 0.6, 2, 0, 8, 2.2) + oval(8.6, -4.4, 1.3, 1.3) + oval(-8.6, -4.4, 1.3, 1.3)), bare(nib(0.4, -4, 2, -8, 5, -10, 0.7) + nib(-0.4, -4, -2, -8, -5, -10, 0.7)), '</g>',
  cut('M160 104.2A3.4 3.4 0 0 1 161.9 110.4L163 118.6H157L158.1 110.4A3.4 3.4 0 0 1 160 104.2z'),
].join('');
const wardrobeGrains = grainsFor({
  // Plain at the edges, and with long pointed figures in the middle of each board
  wood: [(x, y) => { const mid = y > 180 && x < 235 ? 148 : x < 148 ? 116 : 180; return (x - mid) * 0.95 + (2.6 * Math.sin((y + mid) / 13) + 1.4 * Math.sin((y - mid) / 5.6)) * Math.exp(-(((x - mid) / 16) ** 2)) + 0.5 * Math.sin(y / 9 + x / 6); }],
  stone: [(_, y) => y, (x) => x],
  metal: [(x, y) => { const t = ((x - (x < 148 ? 66 : 216)) / 14) * 2 - 1; return y + 5.6 * Math.sin(t * 1.4); }, (x) => x],
  hair: [(_, y) => y, (x, y) => ((x - 148) / (y - 120)) * 90],
  paper: [(x, y) => Math.hypot(x - 148, y - 26)],
  cloth: [(x, y) => Math.hypot(x - 164, y - 156), (x, y) => Math.atan2(y - 156, 164 - x) * 60],
  skin: [(x, y) => x + y * 0.2, (x, y) => y - x * 0.2],
});

/** An old till in a paper hat, in front of the chart that shows how tall a suspect is. */
const chart = [0, 1, 2].map((i) => {
  const y = 34 + i * 62;
  return cutLine(`M42 ${y}H258`, 1.6) + cutLine([15.5, 31, 46.5].map((down) => `M42 ${y + down}h${down === 31 ? 20 : 11}M258 ${y + down}h${down === 31 ? -20 : -11}`).join(''), 1) + inkText(25, y + 8.6, 26, `${5 - i}`) + inkText(275, y + 8.6, 26, `${5 - i}`);
}).join('');
const tillBody = 'M66 176C66 142 76 112 92 92H208C224 112 234 142 234 176z';
const tillHead = 'M82 96V62C82 53 88 49 97 49C101 41 112 38 120 43C126 34 140 32 150 38C160 32 174 34 180 43C188 38 199 41 203 49C212 49 218 53 218 62V96z';
const tillKeys = [0, 1, 2, 3].map((row) => [-3, -2, -1, 0, 1, 2, 3].map((i) => {
  const [x, y, r] = [150 + i * (13.4 + row * 1.35), 108.4 + row * 15.2, 5.2 + row * 0.5];
  return cut(oval(x, y + 2.4, r, r * 0.9)) + flat(oval(x, y + 1.4, r, r * 0.9), 130, 'class="stone"') + cut(oval(x, y, r, r * 0.88)) + bare(oval(x, y, r - 0.9, r * 0.88 - 0.9)) + cutLine(oval(x, y, r * 0.56, r * 0.48), 0.8);
}).join('')).join('');
const paperHat = 'M-19 2Q1 11 20 0L1 -42z';
const till = () => [
  SOFT, ground(196), glow(90, 60, 190, 140, 0.9), dim(330, 150, 180, 200, 0.75), chart,
  flat('M-400 200H1000V400H-400z', 92, 'class="wood"'), cut('M-400 199.4H1000V200.8H-400z'),
  // Its shadow on the wall and on the counter
  wash('soft5', [['M200 60H236C250 100 262 140 262 206H190z', 0.7], ['M60 206H250L286 222H70z', 0.9]]),
  // The handle
  inlaid('M232 132H250V152', 3.4), flat('M243.4 164C243.4 148 256.6 148 256.6 164C256.6 184 243.4 184 243.4 164z', 90, 'class="hair"'), wash('soft1', [['M251 152H258V180H251z', 0.6]], [[nib(246.4, 156, 245, 164, 246.6, 174, 1.8), 0.8]]), cutLine('M243.4 164C243.4 148 256.6 148 256.6 164C256.6 184 243.4 184 243.4 164z', 1.2),
  // The body
  flat(tillBody, 176, 'class="metal"'), wash('soft5', [['M196 90H236V178H214C214 140 208 116 196 96z', 0.75]], [['M84 110C74 130 72 150 72 176H86C86 150 90 126 98 104z', 0.7]]), cutLine(tillBody, 1.4),
  cut('M87 170C88 142 96 116 105 97H195C204 116 212 142 213 170z'), tillKeys,
  ...[0, 150].map((at) => (at ? `<g transform="translate(300 0) scale(-1 1)">` : '<g>') + cutLine('M83 164C72 162 70 148 78 145C85 143 87 152 81 153M79 140C74 132 80 118 90 112', 1.5) + '</g>'),
  // The drawer
  flat('M60 170H240V178H60z', 236, 'class="metal"'), cutLine('M60 170H240V178H60z', 1.2), cut(Array.from({ length: 22 }, (_, i) => oval(66 + i * 8, 174, 1.7, 1.7)).join('')),
  flat('M58 178H242V206H58z', 150, 'class="metal"'), wash('soft2', [['M190 178H246V208H190z', 0.5], ['M58 178H242V182H58z', 0.6]], [['M60 184H96V204H60z', 0.5]]), cutLine('M58 178H242V206H58z', 1.3),
  cut('M69 183.6H231V201H69z'), bare('M70.2 184.8H229.8V199.8H70.2zM71.2 185.8V198.8H228.8V185.8z').replace('/>', ' fill-rule="evenodd"/>'),
  ...[0, 150].map((at) => (at ? `<g transform="translate(300 0) scale(-1 1)">` : '<g>') + bareLine('M136 193C126 186 112 187 112 192.4C112 197 118.6 196.8 118.6 193M112 192C104 185.6 90 187 90 192.6C90 197 96.6 196.8 96.6 193M90 192C86 188.6 80 189 77 191', 1.4) + '</g>'),
  flat(oval(150, 192.6, 8.4, 8.4), 236, 'class="stone"'), wash('soft1', [['M150 201C160 200 160 186 154 185C156 192 154 198 145 199z', 0.55]]), cutLine(oval(150, 192.6, 8.4, 8.4), 1.2), bare(oval(147, 189.4, 2, 1.6)), cutLine('M144 196Q150 199.6 156 196', 1),
  flat('M50 206H250V213H50z', 226, 'class="metal"'), cutLine('M50 206H250V213H50z', 1.3),
  // The head, with its number
  flat(tillHead, 190, 'class="metal"'), wash('soft5', [['M190 40H224V98H196z', 0.7]], [['M84 54H104V94H84z', 0.7]]), wash('soft1', [['M82 91H218V97H82z', 0.6]]), cutLine(tillHead, 1.4),
  cutLine('M97 49H203M103 48C103 42 112 41 114 47M121 47C122 38 136 37 138 46M143 47C144 39 156 39 157 47M162 46C164 37 178 38 179 47M186 47C188 41 197 42 197 48', 1.1),
  cut('M93 55H207V91H93z'), bareLine('M95 57H205V89H95z', 0.9),
  ...['0', '1', '4'].map((digit, i) => flat(`M${99.6 + i * 34.4} 60H${131.4 + i * 34.4}V86.4H${99.6 + i * 34.4}z`, 255, 'class="paper"') + wash('soft1', [[`M${99.6 + i * 34.4} 59H${131.4 + i * 34.4}V63H${99.6 + i * 34.4}z`, 0.7]]) + inkText(115.5 + i * 34.4, 83.6, 31, digit)),
  // The hat of the party
  '<g transform="translate(172 45) rotate(15) scale(.86)">', wash('soft2', [['M-20 3Q2 14 24 2L18 -8L-16 -4z', 0.6]]),
  `<clipPath id="hat"><path d="${paperHat}"/></clipPath><g clip-path="url(#hat)">`, flat('M-30 -50H30V20H-30z', 246, 'class="skin"'), cut('M-18 -3Q1 5.6 18 -5L14.4 -13Q1 -5 -14 -11zM-10.6 -18Q1 -12 11.4 -19.6L8 -27Q1 -22 -7 -26zM-4 -32Q1 -29.6 6 -32.6L1 -44z'), wash('soft2', [['M6 -44L26 4H8z', 0.5]]), '</g>', cutLine(paperHat, 1.3),
  cut(Array.from({ length: 9 }, (_, i) => { const a = (i * 40 * Math.PI) / 180; return oval(1 + 4 * Math.cos(a), -43 + 4 * Math.sin(a), 3.4, 3.4); }).join('')), bare(Array.from({ length: 9 }, (_, i) => { const a = (i * 40 * Math.PI) / 180; return oval(1 + 4 * Math.cos(a), -43 + 4 * Math.sin(a), 2.4, 2.4); }).join('') + oval(1, -43, 3, 3)), cutLine('M-1.6 -44.4L0.4 -42M3.4 -45L2.4 -42.6M1 -39.4V-41', 0.7), '</g>',
  // What is left of the party
  inlaid('M20 214C28 204 38 206 36 213C34 220 24 219 28 212C32 205 46 206 45 213C44 220 34 219 38 212C42 206 52 208 54 213', 1.5),
  cut([[14, 206], [262, 208], [274, 216], [285, 207], [60, 220], [120, 219], [206, 220]].map(([x, y]) => oval(x, y, 2.9, 1.8)).join('')), bare([[14, 206], [262, 208], [274, 216], [285, 207], [60, 220], [120, 219], [206, 220]].map(([x, y]) => oval(x, y - 0.2, 2, 1)).join('')),
].join('');
const tillGrains = grainsFor({
  ground: [(x, y) => x * 0.5 + y * 0.866, (x, y) => x * 0.866 - y * 0.5],
  // Bent brass: the lines bow down over the front of it
  metal: [(x, y) => y - 12 * ((x - 150) / 92) ** 2, (x) => x],
  stone: [(_, y) => y, (x) => x], paper: [(_, y) => y, (x) => x],
  wood: [(_, y) => y, (x, y) => ((x - 150) / (y - 120)) * 90],
  hair: [(x) => x],
  skin: [(x, y) => (x - 172) * 0.26 + (y - 44) * 0.97 - ((x - 178) / 9) ** 2, (x, y) => x - y * 0.26],
});

/** An X-ray of a left hand on a light box. The ring stayed on. */
type Bone = readonly [x: number, y: number, long: number, turn: number, foot: number, shaft: number, head: number];
const bones: Bone[] = [
  [161, 177, 68, 7, 7.5, 4.4, 7], [149, 175, 64.6, 0.5, 7, 4.4, 7], [138, 177, 58, -7, 6, 3.8, 6.4], [128, 181, 53.7, -16, 6, 3.6, 6], [176, 184, 44, 41, 7.5, 5, 7.5],
  [170, 106.5, 39.8, 9, 7, 4, 5.4], [149.8, 107, 44.6, 1, 7, 4.2, 5.6], [130.4, 116, 41.4, -7, 6.4, 4, 5.2], [112.4, 126.4, 32.7, -17, 5.8, 3.4, 4.6], [206.5, 149.5, 31.6, 36, 7.2, 4.6, 6],
  [176.8, 64.4, 22.4, 8, 5.6, 3.4, 4.6], [150.7, 60, 26.3, 1, 5.8, 3.6, 4.8], [125, 72.4, 25.7, -6, 5.4, 3.4, 4.6], [102, 92.6, 18.1, -15, 4.8, 3, 4],
  [180.3, 39.6, 15.8, 7, 4.8, 2.4, 3.6], [151.3, 31.4, 17.4, 0.5, 5, 2.6, 3.8], [122, 44.6, 17.3, -5, 4.8, 2.4, 3.6], [96.6, 72.8, 16, -14, 4.2, 2.2, 3.2], [226, 121.6, 21.7, 34, 6, 3.4, 4.8],
];
const along = (long: number) => (part: number) => (-long * part).toFixed(1);
const seated = ([x, y, , turn]: Bone, art: string) => `<g transform="translate(${x} ${y}) rotate(${turn})">${art}</g>`;
const boneShape = ([, , long, , foot, shaft, head]: Bone) => {
  const at = along(long);
  return `M${-foot} 0C${-foot} ${at(0.12)} ${-shaft} ${at(0.2)} ${-shaft} ${at(0.38)}V${at(0.66)}C${-shaft} ${at(0.8)} ${-head} ${at(0.82)} ${-head} ${at(0.92)}C${-head} ${at(1.03)} ${head} ${at(1.03)} ${head} ${at(0.92)}C${head} ${at(0.82)} ${shaft} ${at(0.8)} ${shaft} ${at(0.66)}V${at(0.38)}C${shaft} ${at(0.2)} ${foot} ${at(0.12)} ${foot} 0Q0 ${at(0.07)} ${-foot} 0z`;
};
/** The wall of a bone is bright, and the middle of it is not. */
const marrow = ([, , long, , foot, shaft]: Bone) => {
  const at = along(long);
  return flat(`M${-shaft * 0.3} ${at(0.2)}V${at(0.8)}H${shaft * 0.72}V${at(0.2)}z`, 0, 'opacity="0.5"') + flat(`M${foot * 0.3} ${at(0.03)}H${foot}V${at(0.16)}H${shaft * 0.5}z`, 0, 'opacity="0.35"');
};
const fingers = [
  ['M169 110L176 67L180 42L182 24', 19], ['M150 110L150.6 62L151 33L151.4 14', 19.5], ['M131 119L125.4 75L122 47L120.5 28', 18.5], ['M113 129L102.6 95L97 75L93 58', 16.5], ['M176 184L204 152L224.6 124L238 104', 22],
] as const;
const flesh = (wide: number, tone: number) => fingers.map(([line, width]) => stroke(line, tone, width * wide)).join('') + flat('M105 128L128 108L150 100L172 100L188 120L206 146L190 184L180 214L178 440H116L118 214L106 170z', tone);
const wrist = ['M164 189Q171 184 178 190Q179 198 172 201Q164 200 162 195z', 'M155 182Q161 178 166 184Q165 191 158 191.6Q154 188 155 182z', 'M142.6 180Q148.6 176.6 153.6 181Q155 190 153 197Q148 201 144 196Q142 188 142.6 180z', 'M128 185.6Q135 180.6 140.6 182Q141 191 140 199Q132 196 128 185.6z',
    'M155 199Q162 200 170 203.6Q172 210 166 214Q157 212 154 205z', 'M141 203Q148 200.6 152.6 204Q154 212 149 215Q141 214 140 208z', 'M127 197Q134 198.6 138.6 203Q139 210 133 210.6Q127 206 127 197z'];
const ringBand = 'M-11.4 -2.4C-6 1.8 6 1.8 11.4 -2.4V2.8C6 7 -6 7 -11.4 2.8z';
const xray = () => [
  SOFT, ground(50),
  // The light box, and the film on it
  flat('M8 -60H292V400H8z', 236, 'class="paper"'), wash('soft5', [['M36 14H262V400H36z', 0.55]]), cutLine('M8 -60V400M292 -60V400', 1.6), cutLine('M14 -60V400M286 -60V400', 0.8),
  flat('M44 12H256V400H44z', 34, 'class="metal"'), glow(146, 130, 120, 130, 0.22), cutLine('M44 12H256V400H44z', 1.6), bareLine('M48.4 400V16.4H251.6V400', 0.9),
  '<g transform="translate(-10 15) scale(.97)">',
  `<g class="skin">${flesh(1, 84)}</g><g filter="url(#soft5)">${flesh(0.6, 132)}</g>`,
  bones.map((b) => seated(b, flat(boneShape(b), 255, 'class="stone"'))).join(''), `<g filter="url(#soft1)">${bones.map((b) => seated(b, marrow(b))).join('')}</g>`, bones.map((b) => seated(b, cutLine(boneShape(b), 1))).join(''),
  // The wrist: eight small bones, and the two of the arm
  ...['M143 220Q156 215.6 170 219Q174.6 215 176 210Q180 217 177 226Q170 242 168 264L166 440H146L147 264Q146 238 142 228z', 'M122 214Q126 219 131 218.6Q138 218.6 139 222Q139 227 136 232Q134 248 134 264L133 440H119L121 264Q122 242 123 232Q120 224 122 214z'].map((d) => flat(d, 238, 'class="stone"') + cutLine(d, 1)),
  wrist.map((d) => shaded(d, 246, 'ball', 0.5).replace('/>', ' class="stone"/>') + cutLine(d, 1)).join(''),
  // The ring, with its stone
  '<g transform="translate(127.4 98) rotate(-7)">', cutLine(ringBand, 2.6), bare(ringBand), '<g transform="translate(0 -1.6) scale(1.12)">', cut('M-8 -3.6L-4.6 -8.6H4.6L8 -3.6L0 7z'), bare('M-6.4 -3.6L-3.9 -7.4H3.9L6.4 -3.6L0 5z'), cutLine('M-6.4 -3.6H6.4M-2.6 -3.6L0 4.4L2.6 -3.6L0 -7.2z', 0.7), '</g></g></g>',
  // The mark of the side, in lead
  inkText(228, 204, 30, 'L').replace('#00f', '#f00'), bareLine('M217 209H240', 1),
  // The clips
  [96, 204].map((x) => wash('soft2', [[`M${x - 10} 6H${x + 16}V30H${x - 8}z`, 0.7]]) + flat(`M${x - 12} -60H${x + 12}V24Q${x} 30 ${x - 12} 24z`, 214, 'class="wood"') + wash('soft1', [[`M${x + 4} -60H${x + 13}V30H${x + 4}z`, 0.6]], [[`M${x - 9} -60H${x - 5}V26H${x - 9}z`, 0.8]]) + cutLine(`M${x - 12} -60V24Q${x} 30 ${x + 12} 24V-60`, 1.4) + cut(oval(x, 15, 4.6, 4.6)) + bare(oval(x, 15, 3.4, 3.4)) + cutLine(`M${x - 2.4} 17.4L${x + 2.4} 12.6`, 1)).join(''),
].join('');
const xrayGrains = grainsFor({
  paper: [(x) => x, (_, y) => y], metal: [(_, y) => y, (x) => x],
  // Rings round the wrist go across every finger, and rays go along the bones.
  skin: [(x, y) => Math.hypot(x - 140, (y - 260) * 0.96), (x, y) => Math.atan2(x - 140, 260 - y) * 130],
  stone: [(x, y) => Math.atan2(x - 138, 290 - y) * 150, (x, y) => Math.hypot(x - 138, y - 290)],
  wood: [(_, y) => y, (x) => x],
});

/** One roadside cabinet, alone in a flat fen, with a weir behind it. A heron waits for whoever comes to repair it. */
const blades = (from: number, to: number, y: number, high: number) => Array.from({ length: Math.round((to - from) / 3.4) }, (_, i) => {
  const [x, lean, up] = [from + i * 3.4, 5 * Math.sin(i * 2.3), high * (0.65 + 0.35 * Math.sin(i * 5.1))];
  return nib(x, y + 4, x + lean * 0.2, y - up * 0.5, x + lean, y - up, 1.5);
}).join('');
const pole = (x: number, foot: number, high: number) => {
  const w = high / 100;
  return cut(`M${x - 1.7 * w} ${foot}L${x - 1.2 * w} ${foot - high}H${x + 1.2 * w}L${x + 1.7 * w} ${foot}z`) + cutLine(`M${x - 12 * w} ${foot - high * 0.9}h${24 * w}M${x - 8 * w} ${foot - high * 0.78}h${16 * w}`, 2 * w) + cutLine([-11, -5, 5, 11].map((at) => `M${x + at * w} ${foot - high * 0.9}v${-3.4 * w}`).join(''), 1.7 * w);
};
const heronBody = 'M227 166C231 156 246 153 257 160C267 166 274 177 280 191C268 188 252 188 240 183C230 179 225 173 227 166z';
const cabinet = () => [
  SOFT, ground(206), flat('M-400 -60H1000V70H-400z', 0, 'opacity="0.1"'), glow(170, 120, 200, 80, 0.9),
  wash('soft5', [['M186 58Q220 48 250 54Q280 46 340 56V62H186z', 0.34], ['M-20 40Q20 30 60 40V46H-20z', 0.3]], [['M184 52Q206 26 232 34Q250 18 276 30Q300 26 340 40V54H184z', 1], ['M-30 34Q0 14 30 24Q50 20 64 36H-30z', 1]]),
  cut(nib(212, 82, 216, 77, 220, 82, 1.1) + nib(220, 82, 224, 77.4, 228, 81, 1.1) + nib(228, 92, 231, 88.6, 234, 92, 0.9) + nib(234, 92, 237, 88.8, 240, 91.4, 0.9)),
  // The far bank, the weir and the pool under it
  cut('M-400 141Q-20 139 20 139.6Q34 136 44 139.4L176 139Q190 134 202 138.6Q222 136 230 139Q258 133 270 138.4Q290 136 310 139L1000 138V144H-400z'),
  flat('M-400 143H1000V400H-400z', 150, 'class="wood"'), flat('M150 144H1000V160H150z', 214, 'class="cloth"'),
  flat('M150 158H1000V178H150z', 250, 'class="paper"'), wash('soft1', [[Array.from({ length: 16 }, (_, i) => nib(178 + i * 8.6, 160, 177 + i * 8.6, 170, 178 + i * 8.6 + 2 * Math.sin(i * 2), 177, 3 + 1.4 * Math.sin(i * 3.7))).join(''), 0.55]]), cut('M150 156.6H1000V158.6H150z'),
  flat('M150 177H1000V400H150z', 128, 'class="cloth"'), wash('soft2', [], [[Array.from({ length: 9 }, (_, i) => oval(172 + i * 17, 178, 10, 3.4)).join(''), 0.9], [nib(178, 200, 210, 197, 232, 200, 3) + nib(262, 209, 290, 206, 330, 209, 3), 0.7]]),
  // The wires come from a long way off
  pole(11, 160, 108), pole(38, 149, 56), pole(51, 145, 30), cutLine('M-60 50Q-20 74 .4 62.8Q22 104 32 98.6Q42 122 47.6 118M-40 60Q0 84 22.6 62.8Q36 104 44 98.6Q50 120 54.4 118', 0.7),
  // The heron
  bareLine('M238 211.6Q246 209.6 255 211.6M232 215Q246 211.6 262 215', 1), cutLine('M247 184L245.6 198L247 212M253 185L258.6 195L250.6 199', 1.5),
  inlaid('M233 172C223 168 222 158 229.6 151C236.4 145 237.6 138.4 231 134.6', 4.8), flat(heronBody, 186, 'class="beard"'), wash('soft2', [['M234 178C250 184 266 184 280 192L244 190z', 0.6]], [['M230 160C238 154 250 156 258 162C248 162 238 164 232 170z', 0.8]]), cutLine(heronBody, 1.2),
  cut(nib(244, 174, 262, 176, 279, 191, 2.6) + nib(242, 179, 256, 181, 272, 189, 2) + nib(250, 168, 264, 171, 274, 183, 1.8)),
  cut('M234.4 131C231 127.6 225.6 128 222.6 131L199 137.6L222.6 137.4C226 140 232 139.6 234.6 136z'), bare('M233 131.8C230.6 129.4 226.4 129.8 223.6 132.2L206 136.6L223 136C226.4 138.2 231 138 233 135.4z'), cut(nib(224.6, 131, 234, 126.6, 247, 134, 2.4) + oval(226.6, 133.4, 1.2, 1.2) + nib(206, 136.6, 215, 135, 224, 134.4, 0.5)),
  cut(nib(227, 156, 224.4, 162, 227, 167, 1) + nib(230.6, 153, 227.6, 159, 229.6, 165, 0.8) + nib(231, 172, 228, 177, 228.6, 183, 1) + nib(234, 174, 232, 179, 233, 185, 1)),
  // The bank in front
  flat('M-400 178C-60 172 40 178 120 180C168 181 196 188 206 204C212 214 214 226 212 400H-400z', 92, 'class="hair"'), wash('soft5', [['M160 180L214 196L212 240H140z', 0.6]], [['M-20 184C10 180 40 182 58 186L50 204H-20z', 0.4]]), cut(blades(-6, 62, 183, 10) + blades(166, 204, 196, 13) + blades(200, 211, 212, 11)),
  wash('soft2', [['M146 202L186 194L204 208L150 220z', 0.75]]),
  // The cabinet: its concrete foot, its side, its front and its roof
  flat('M150 198L178 190V205L150 214z', 96, 'class="stone"'), flat('M60 198H150V214H60z', 226, 'class="stone"'), cutLine('M60 198H150V214H60zM150 198L178 190V205L150 214', 1.3),
  flat('M148 36L174 44V192L148 200z', 62, 'class="skin"'), cutLine('M148 36L174 44V192L148 200z', 1.3), cutLine([0, 1, 2, 3, 4].map((i) => `M155 ${56 + i * 6}l12 2.4`).join(''), 1.5),
  flat('M66 36H148V200H66z', 146, 'class="metal"'), wash('soft5', [['M126 40H156V204H132z', 0.4]], [['M62 50H84V200H62z', 0.6]]), wash('soft2', [['M64 34H150V48H64z', 0.75]]), cutLine('M66 36H148V200H66z', 1.4),
  cutLine('M75 192V53H139V192z', 1.4), bareLine('M77 190V55H137', 0.9), [68, 122, 176].map((y) => cut(`M71 ${y}h8v11h-8z`) + bare(`M72.2 ${y + 1.2}h5.6v3.6h-5.6zM72.2 ${y + 6}h5.6v3.8h-5.6z`)).join(''),
  flat('M148 24L180 34V47L148 40z', 58, 'class="skin"'), cutLine('M148 24L180 34V47L148 40z', 1.3), flat('M58 28Q104 12 152 26V41H58z', 214, 'class="metal"'), wash('soft1', [['M58 36H152V42H58z', 0.45]]), cutLine('M58 28Q104 12 152 26V41H58z', 1.4), bareLine('M61 31Q104 16 149 29', 1),
  // What it says on the door
  cut('M80 60H134V94H80z'), bare('M81.4 61.4H132.6V92.6H81.4z'), cutLine('M83.6 63.6H130.4V90.4H83.6z', 0.8), inkText(107, 86.6, 30, '142'),
  cut('M99 101.4L115.6 130.6H82.4z'), bare('M99 104.4L113 129H85z'), cut('M101 109.6L93.6 119.8H98.2L95.6 127L104.6 116.6H99.6z'),
  cut('M121 104H132.6V130H121z'), bare('M122.3 105.3H131.3V128.7H122.3z'), cut('M125 108.6H128.6V121H125z'), cut(oval(126.8, 125, 1.6, 1.6)),
  Array.from({ length: 6 }, (_, i) => cut(`M89 ${143 + i * 7.4}H126L124.4 ${148 + i * 7.4}H90.6z`) + bareLine(`M90 ${149.6 + i * 7.4}H125`, 1)).join(''),
  // The vent on top, and a snail, which is early
  cut('M97.4 20V11H93Q93 4.6 101 4.6Q109 4.6 109 11H104.6V20z'), bare(nib(95, 9.6, 97, 6, 102, 6, 1.1)),
  '<g transform="translate(72 23.4) rotate(-15) scale(.9)">', cut('M-12 0.6C-10 -3 -4 -2 0 -2.4C5 -3 8 -4 9.4 -8L10.6 -4.6C10.6 -1 8 0.6 5 0.6z'), cutLine('M9.6 -7L8 -11M10 -7L12 -10.6', 0.8), cut(oval(-2, -5.4, 6, 5.6)), bare(oval(-2, -5.4, 4.8, 4.4)), cutLine('M-2 -5.4C-1 -7.4 1.6 -6 0.6 -4C-0.6 -1.8 -5 -2.4 -5 -5.6C-5 -8.6 -2 -9.4 0 -8.8', 1), '</g>',
].join('');
const cabinetGrains = grainsFor({
  ground: [(_, y) => y, (x) => x], wood: [(_, y) => y], metal: [(_, y) => y, (x) => x], skin: [(x, y) => y - (x - 148) * 0.3, (x) => x * 1.3], stone: [(_, y) => y, (x) => x],
  cloth: [(x, y) => y + 0.7 * Math.sin(x / 13), (x) => x], paper: [(x, y) => x + 0.6 * Math.sin(y / 3)],
  hair: [(x, y) => x + 2 * Math.sin(y / 11 + x / 23) + (y - 180) * 0.25], beard: [(x, y) => y * 0.9 - (x - 230) * 0.5 + 0.3 * Math.sin(x / 2)],
});

/** The way in to a summer music festival, in an empty field. The gates are shut. */
const tentTop = (x: number, y: number, wide: number, foot: number) => {
  // Eight strips of cloth hang from the pole, wider in the middle of the tent.
  const at = (i: number, down: number) => { const u = Math.sin(((i - 4) / 4) * (Math.PI / 2)); return `${(x + u * wide * (down === 1 ? 1 : 0.34)).toFixed(1)} ${(y + (foot - y) * (down === 1 ? 1 : 0.56) + (down === 1 ? 5 * Math.sqrt(1 - u * u) : 0)).toFixed(1)}`; };
  const whole = `M${x} ${y}Q${at(0, 0)} ${at(0, 1)}Q${x} ${foot + 10} ${at(8, 1)}Q${at(8, 0)} ${x} ${y}z`;
  return flat(whole, 250, 'class="cloth"') + cut([0, 2, 4, 6].map((i) => `M${x} ${y}Q${at(i, 0)} ${at(i, 1)}L${at(i + 1, 1)}Q${at(i + 1, 0)} ${x} ${y}z`).join('')) + cutLine(whole, 1.2) +
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const [a, b] = [at(i, 1), at(i + 1, 1)].map((p) => p.split(' ').map(Number)); return (i % 2 ? cut : bare)(`M${a[0]} ${a[1]}C${a[0]} ${a[1] + 9} ${b[0]} ${b[1] + 9} ${b[0]} ${b[1]}z`) + cutLine(`M${a[0]} ${a[1]}C${a[0]} ${a[1] + 9} ${b[0]} ${b[1] + 9} ${b[0]} ${b[1]}`, 1); }).join('') +
    cutLine(`M${x} ${y}V${y - 15}`, 1.5) + cut(`M${x} ${y - 16}C${x + 5} ${y - 20} ${x + 9} ${y - 12} ${x + 17} ${y - 16}L${x + 13} ${y - 11.6}L${x + 17} ${y - 7}C${x + 9} ${y - 4} ${x + 5} ${y - 11} ${x} ${y - 7}z`);
};
const archway = 'M66 206V96C66 -4 234 -4 234 96V206H206V98C206 34 94 34 94 98V206z';
const archCurve = (i: number) => { const t = i / 14; return [80 + 140 * (3 * t * t - 2 * t * t * t), 97 - 225 * t * (1 - t)]; };
const lamps = Array.from({ length: 15 }, (_, i) => archCurve(i)).filter((_, i) => i < 6 || i > 8).concat([112, 127, 142, 157, 172, 187].flatMap((y) => [[80, y], [220, y]]));
const gate = [
  [0, 1, 2, 3, 4].map((i) => { const [x, y] = [95.4 + i * 11, 118 - i * 1.6 + (i - 2) ** 2 * 0.9]; const d = `M${x} ${y + 5}L${x + 4} ${y - 2}L${x + 8} ${y + 5}V201H${x}z`; return flat(d, 246, 'class="wood"') + cutLine(d, 1.1); }).join(''),
  ['M94 131H149V139H94z', 'M94 185H149V193H94z', 'M94 185L140 139H149V141L104 185z'].map((d) => flat(d, 224, 'class="hair"') + cutLine(d, 1.2)).join(''),
  cut([99.4, 110.4, 121.4, 132.4, 143.4].flatMap((x) => [135, 189].map((y) => oval(x, y, 1, 1))).join('')),
].join('');
const festival = () => [
  SOFT, ground(222), '<path d="M-400 -60H1000V130H-400z" fill="url(#down)" opacity="0.5"/>', glow(130, 90, 170, 90, 0.9),
  wash('soft5', [['M-20 50Q20 42 62 50V56H-20z', 0.32], ['M236 44Q270 38 330 46V52H236z', 0.32]], [['M-20 44Q6 22 30 30Q50 24 60 46H-20z', 1], ['M238 40Q256 16 276 26Q300 18 330 40H238z', 1]]),
  // The tents, and the field
  flat('M-400 164H1000V400H-400z', 170, 'class="metal"'), wash('soft5', [['M-20 196H60L90 240H-20zM240 196H330V240H210z', 0.4], ['M-20 164H330V172H-20z', 0.5]]),
  ...[[29, 78, 47], [271, 78, 47]].map(([x, y, wide]) => flat(`M${x - wide + 4} 124H${x + wide - 4}V174H${x - wide + 4}z`, 226, 'class="stone"') + cut(Array.from({ length: 7 }, (_, i) => `M${x - wide + 4 + i * 13} 124h6.4v50h-6.4z`).join('')) + cutLine(`M${x - wide + 4} 124V174H${x + wide - 4}V124`, 1.2) + tentTop(x, y, wide, 124)),
  wash('soft2', [['M-20 172H80V178H-20zM224 172H330V178H224z', 0.7]]),
  // The path, which goes under the gates
  flat('M96 200H204L300 330H0z', 240, 'class="paper"'), cutLine('M96 200L0 330M204 200L300 330', 1.1), wash('soft2', [['M62 200H240V210L250 216H60z', 0.6]]),
  tentTop(150, 78, 50, 117), flat('M96 122H204V204H96z', 54, 'class="stone"'),
  gate, `<g transform="translate(300 0) scale(-1 1)">${gate}</g>`, cut('M149 120H151V203H149z'),
  // A sun on the middle of the gates, and the padlock
  cut(oval(150, 160, 20.6, 20.6)), bare(oval(150, 160, 19, 19)), cut(Array.from({ length: 16 }, (_, i) => { const [a, b, r] = [(i * Math.PI) / 8, Math.PI / 20, 16.8]; return `M${150 + 13 * Math.cos(a - b * 1.6)} ${160 + 13 * Math.sin(a - b * 1.6)}L${150 + r * Math.cos(a)} ${160 + r * Math.sin(a)}L${150 + 13 * Math.cos(a + b * 1.6)} ${160 + 13 * Math.sin(a + b * 1.6)}z`; }).join('')), cutLine(oval(150, 160, 12, 12), 1),
  cutLine('M145.6 159V155.6A4.4 4.4 0 0 1 154.4 155.6V159', 2.2), cut('M142.4 158.4H157.6V168.4H142.4z'), bare(oval(150, 162, 1.6, 1.6) + 'M149.2 162H150.8V166.2H149.2z'),
  // The arch, with its lamps
  flat(archway, 82, 'class="skin"'), wash('soft2', [['M210 110H238V210H210zM158 20C214 26 236 60 236 110H214C212 70 196 44 158 38z', 0.5]], [['M66 96H71V206H66zM66 96C68 50 96 24 130 20V26C96 32 76 60 72 96z', 0.6]]), cutLine(archway, 1.4),
  bareLine('M70.4 206V96C70.4 2 229.6 2 229.6 96V206M89.6 206V97C89.6 29 210.4 29 210.4 97V206', 1),
  cut(lamps.map(([x, y]) => oval(x, y, 4.6, 4.6)).join('')), bare(lamps.map(([x, y]) => oval(x, y, 3.4, 3.4)).join('')),
  [62, 202].map((x) => flat(`M${x} 200H${x + 36}V210H${x}z`, 222, 'class="stone"') + cutLine(`M${x} 200H${x + 36}V210H${x}z`, 1.3)).join(''),
  // The lyre at the top
  cut(oval(150, 31, 23, 23)), bare(oval(150, 31, 21.6, 21.6)), cutLine(oval(150, 31, 18.6, 18.6), 0.9),
  cut('M143.6 44.4C134 41 134.6 30 139.4 25.6C142 23 140.6 19.4 137.4 20.4C139 16 145.4 17.4 145 22.4C144.8 27 139.8 29 140.6 34.6C141.2 38.6 145 40.6 150 40.6C155 40.6 158.8 38.6 159.4 34.6C160.2 29 155.2 27 155 22.4C154.6 17.4 161 16 162.6 20.4C159.4 19.4 158 23 160.6 25.6C165.4 30 166 41 156.4 44.4z'),
  cut('M141.6 21.8H158.4V24H141.6zM144.6 44H155.4L157.4 47.4H142.6z'), cutLine('M146.4 24V41M150 24V41M153.6 24V41', 0.8),
  // Somebody was first in the line, and brought a chair
  '<g transform="translate(37 197)">', wash('soft2', [['M-14 13H20V17H-10z', 0.7]]), cutLine('M-11 14L10 -1M11 14L-10 -1M-9 -2L-10.6 -21M9 -2L10.6 -21', 1.8), flat('M-10.6 -21H10.6L9.6 -9H-9.6z', 246, 'class="stone"'), cut('M-6.4 -21H-2.2L-2 -9H-5.8zM2.2 -21H6.4L5.8 -9H2z'), cutLine('M-10.6 -21H10.6L9.6 -9H-9.6z', 1.3), bare('M-9 -5.6H9L13 0H-13z'), cut('M-5.6 -5.6H-1.8L-2.6 0H-8zM1.8 -5.6H5.6L8 0H2.6z'), cutLine('M-9 -5.6H9L13 0H-13z', 1.3), '</g>',
].join('');
const festivalGrains = grainsFor({
  ground: [(_, y) => y, (x) => x], cloth: [(x, y) => { const mid = x < 88 ? 29 : x > 212 ? 271 : 150; return Math.atan2(x - mid, y - 60) * 70; }, (_, y) => y],
  wood: [(x, y) => x + 0.6 * Math.sin(y / 9 + x)], hair: [(_, y) => y], stone: [(x) => x, (_, y) => y],
  metal: [(x, y) => y + 0.8 * Math.sin(x / 9 + y / 5)], paper: [(_, y) => y, (x, y) => ((x - 150) / (y - 70)) * 120],
  // Round the arch, and straight up its feet
  skin: [(x, y) => (y > 96 ? Math.abs(x - 150) : Math.hypot(x - 150, (y - 96) * 1.12)), (x, y) => (y > 96 ? y - 96 : Math.atan2(96 - y, Math.abs(x - 150)) * -70)],
});

export const COVERS: Record<string, Cover> = {
  'sawdust-ledger-2027': { art: ringmaster, piece: [104, 87, 92, 34, -3], grains: ringGrains },
  'heftmoor-clearance-2027': { art: wardrobe, piece: [92, 80, 88, 48, 3], grains: wardrobeGrains },
  'tidemark-tills-2027': { art: till, piece: [92, 58, 114, 44, -2], grains: tillGrains },
  'merrowby-lanternpost-2026': { art: xray, piece: [80, 88, 102, 44, -5], grains: xrayGrains },
  'keldmoor-weirpulse-2026': { art: cabinet, piece: [64, 55, 92, 46, 2], grains: cabinetGrains },
  'clatterfield-thrum-2026': { art: festival, piece: [100, 134, 100, 48, 3], grains: festivalGrains },
  'varnwick-claimflow-2026': { art: calendar, piece: [88, 88, 124, 48, -3], grains: calendarGrains },
};
