import type { Run } from '../../engine/engrave';
import type { Look } from '../../engine/types';
import { dim, flat, glow, ground, numerals, type Cover } from '../artKit';
import { bare, cut, cutLine, grainsOf, nib, portraitArt, SOFT, strands, wash } from '../portraitArt';
import { furry, grainsFor, mirror } from './kit';

const oval = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`;
/** A bare line, where `bare` is a bare shape */
const bareLine = (d: string, width: number) => `<path d="${d}" fill="none" stroke="#f00" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Times has figures of one height. Georgia lets the 4 hang below the line. */
const times = `style="font-family:'Times New Roman',Times,serif"`;
const inkText = (x: number, y: number, size: number, text: string) => numerals(x, y, size, text, 0, times).replace('rgb(0,0,0)', '#00f');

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
  'clatterfield-thrum-2026': { art: festival, piece: [100, 134, 100, 48, 3], grains: festivalGrains },
};
