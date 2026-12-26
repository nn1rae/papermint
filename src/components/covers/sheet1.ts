import { dim, flat, glow, ground, letters, numerals, rosette, shaded, stroke, type Cover } from '../artKit';
import { portraitArt } from '../portraitArt';

/** One sausage, photographed as evidence: a number card, a tag and a ruler. */
const banger = 'M52 142C46 112 84 82 142 80C200 78 246 96 250 126C252 146 236 156 220 146C198 132 172 126 146 128C122 130 108 144 96 156C80 172 56 166 52 142z';
const sausage = [
  ground(196), glow(150, 96, 170, 110, 0.7), dim(150, 158, 124, 26, 0.95),
  `<clipPath id="skin"><path d="${banger}"/></clipPath>`,
  flat('M50 150l-15 10l-3-9l12-8zM250 134l16 4l-2 9l-15-3z', 60), flat(banger, 128),
  '<g clip-path="url(#skin)">',
  stroke('M62 160C70 176 100 170 112 152C128 134 170 130 206 148C230 160 250 152 254 134', 0, 26, 'opacity="0.34"'),
  stroke('M66 128C76 104 112 92 148 91C190 90 226 100 238 116', 255, 11, 'opacity="0.6"'),
  stroke('M78 112C96 98 122 92 148 91.5C164 91 180 92 194 95', 255, 5, 'opacity="0.95"'),
  stroke('M112 98q4 8 1 16M150 94q3 8 0 14M188 98q2 7-2 13', 0, 1.6, 'opacity="0.45"'), '</g>',
  stroke(banger, 20, 1.8), stroke('M39 154C30 172 40 186 58 190', 30, 1.8),
  '<g transform="rotate(-7 88 200)">', shaded('M56 188l9-9h66v28h-66l-9-9z', 246, 'side', 0.35), flat('M62 193a3 3 0 1 0 6 0a3 3 0 1 0-6 0z', 0), letters(72, 198, 13, 'EXHIBIT', 10), '</g>',
  shaded('M196 196L208 152H244L256 196z', 250, 'side', 0.45), flat('M244 152L256 196H264L250 153z', 70), letters(214, 189, 38, '1'),
  '<g transform="translate(0 212)">', flat('M20 0h260v17H20z', 250),
  [0, 2, 4, 6, 8, 10, 12].map((i) => flat(`M${20 + i * 20} 0h20v7h-20z`, 0)).join(''),
  Array.from({ length: 27 }, (_, i) => flat(`M${20 + i * 10} 7h1.2v${i % 2 ? 4 : 8}h-1.2z`, 0)).join(''), '</g>',
].join('');

/** Father Christmas sits for an official portrait. */
const beard = 'M61 100C60 150 44 176 58 204C70 226 130 226 142 204C156 176 140 150 139 100C134 116 126 119 118 117C110 112 104 113 100 116C96 113 90 112 82 117C74 119 66 116 61 100z';
const moustache = 'M100 113C90 107 76 111 68 124C80 128 92 127 100 119C108 127 120 128 132 124C124 111 110 107 100 113z';
const santa = [
  ground(128), glow(146, 110, 122, 130, 0.85), '<g transform="translate(42 2) scale(1.08)">',
  portraitArt(
    { skin: 1, hair: 'bald', tone: 'white', top: 'jumper', colour: 'red', specs: 'half' },
    {
      glance: -2.2,
      over: [
        shaded('M10 256C10 190 44 168 78 160H122C156 168 190 190 190 256z', 92, 'side', 0.9),
        shaded('M70 158C56 166 50 184 54 200C80 214 120 214 146 200C150 184 144 166 130 158z', 236, 'side', 0.5),
        shaded(beard, 232, 'side', 0.62),
        stroke('M72 128C66 156 62 176 72 200M84 126C80 154 78 184 86 212M100 134C99 160 99 190 100 216M116 126C121 154 122 184 114 212M128 128C134 156 138 176 128 200', 60, 1.7, 'opacity="0.5"'),
        shaded(moustache, 246, 'side', 0.45), stroke(moustache, 50, 1.2, 'opacity="0.55"'), flat('M93 126q7 3.5 14 0q-7 6-14 0z', 10),
        shaded('M58 66C62 30 88 8 118 8C148 8 168 32 172 66C164 54 156 50 148 52C146 58 144 62 142 68z', 74, 'side', 0.7),
        stroke('M88 30C104 18 126 20 142 38M80 48C100 34 126 36 146 50', 160, 1.8, 'opacity="0.45"'),
        shaded('M160 60a13 13 0 1 0 26 0a13 13 0 1 0-26 0z', 236, 'ball', 0.7),
        shaded('M54 74C52 60 60 56 72 57C90 52 112 52 130 57C142 56 149 61 146 74C146 82 136 84 128 81C110 76 90 76 72 81C64 84 55 82 54 74z', 240, 'side', 0.5),
      ].join(''),
    }
  ),
  '</g>',
].join('');

/** A parrot, in profile, with a bird feeder to answer to. */
const parrot = [
  ground(168), glow(120, 80, 190, 150, 1),
  shaded('M40 262C44 206 56 170 78 146C74 100 92 60 128 52C166 46 190 70 190 102C188 126 178 142 176 164C178 200 170 236 166 262z', 112, 'side', 0.9),
  shaded('M54 262C56 214 70 184 96 164C120 184 130 222 126 262z', 62),
  stroke('M66 226q26-14 54-2M62 244q30-14 64-2M74 208q20-12 42-2M84 192q14-8 28 0', 225, 2.4, 'opacity="0.8"'),
  stroke('M150 160q12 6 24 2M146 178q14 7 28 2M144 198q14 7 28 2M142 218q14 7 27 2M140 238q14 6 26 2', 215, 2.2, 'opacity="0.6"'),
  shaded('M138 84C146 68 178 70 184 92C184 112 164 120 148 114C136 108 132 96 138 84z', 232, 'ball', 0.55),
  stroke('M146 104q14 6 30 0M148 109q12 5 24 1', 60, 1.4, 'opacity="0.6"'),
  '<circle cx="162" cy="88" r="9.5" fill="#fafafa"/><circle cx="164.4" cy="88" r="5.8"/><circle cx="162.4" cy="85.8" r="1.7" fill="#fff"/>',
  stroke('M150 84Q160 74 174 81', 0, 3.4),
  shaded('M180 78C204 72 218 92 212 126C206 116 198 112 188 112C180 106 176 90 180 78z', 34, 'ball', 0.6),
  stroke('M184 84q14-2 22 16', 200, 2, 'opacity="0.7"'), flat('M184 114q10 0 16 7q-8 8-17 3z', 30),
  shaded('M244 262L247 164h12l3 98z', 70, 'side', 0.72),
  shaded('M226 88a27 34 0 0 1 54 0v30a27 34 0 0 1-54 0z', 214, 'ball', 0.7),
  stroke('M228 82h50M226 94h54M226 106h54M227 118h52M231 130h44M233 70h40', 16, 3), stroke('M239 60v84M253 55v94M267 60v84', 16, 1.6, 'opacity="0.8"'),
  shaded('M222 100h62v9h-62z', 70, 'side', 0.72),
].join('');

/** A gorilla with a label on, photographed for the lost property ledger. */
const gorilla = [
  ground(176), glow(130, 80, 200, 150, 1),
  shaded('M14 262C18 204 54 168 104 154H198C246 168 282 204 286 262z', 58, 'side', 0.72),
  stroke('M60 214q14-24 40-34M44 240q10-34 40-54M240 214q-14-24-40-34M256 240q-10-34-40-54', 190, 2, 'opacity="0.6"'),
  shaded('M92 100C84 48 112 14 150 12C190 14 216 48 208 100C212 134 190 170 150 172C110 170 88 134 92 100z', 50, 'side', 0.72),
  stroke('M112 48q14-22 38-24M104 66q10-32 40-42', 205, 2.2, 'opacity="0.7"'),
  shaded('M108 92C108 70 132 68 150 80C168 68 192 70 192 92C192 104 186 108 186 120C188 144 172 156 150 156C128 156 112 144 114 120C114 108 108 104 108 92z', 204, 'ball', 0.55),
  flat('M104 90C116 72 136 74 150 82C164 74 184 72 196 90C184 86 170 88 162 94C156 90 144 90 138 94C130 88 116 86 104 90z', 22),
  dim(129, 98, 15, 9, 0.5), dim(172, 98, 15, 9, 0.5),
  flat('M119 99Q129 91 139 99Q129 105 119 99z', 245), flat('M162 99Q172 91 182 99Q172 105 162 99z', 225),
  '<circle cx="131" cy="98.6" r="4"/><circle cx="174" cy="98.6" r="4"/>', stroke('M118 98Q129 89 140 98M161 98Q172 89 183 98', 0, 2.6),
  flat('M136 120Q143 111 150 116Q157 111 165 120Q160 127 152 123Q149 127 146 123Q140 126 136 120z', 14),
  stroke('M128 139Q150 134 173 139', 10, 3), stroke('M138 146q12 3 25 0M124 112q-6 10-2 22M178 112q6 10 2 22', 40, 1.6, 'opacity="0.55"'),
  stroke('M112 158Q150 206 190 158', 235, 2),
  '<g transform="rotate(-5 150 212)">', shaded('M112 198l13-14h66v54h-66l-13-13z', 232, 'side', 0.4), '<circle cx="125" cy="211" r="4.4"/>', stroke('M139 199h42M139 211h42M139 223h26', 20, 2.6), '</g>',
].join('');

/** A causeway with the sea already over the middle of it, and a post that shows how deep. */
const causeway = [
  ground(206), shaded('M-400-60H1000V120H-400z', 206, 'sky', 1), glow(216, 48, 100, 70, 1), '<circle cx="216" cy="46" r="20" fill="#fff"/>',
  stroke('M14 38q44-10 90 0t74-3M52 62q46-8 100 0', 110, 3, 'opacity="0.5"'),
  flat('M44 121C60 113 74 110 92 109C104 104 118 101 134 101C156 100 176 105 194 110C214 112 232 115 246 121z', 40),
  flat('M128 102V66h13v36zM126 67L134.5 48L143 67zM146 102V90h26v12zM144 91L159 82L174 91zM96 109V99h16v10zM94 100L104 93L114 100zM182 108v-7h12v7z', 24),
  flat('M132 73h5v8h-5zM152 94h4v5h-4zM162 94h4v5h-4z', 235),
  shaded('M-400 120H1000V400H-400z', 150, 'down', 0.45),
  stroke('M-10 131h112M190 131h136M-10 145h86M206 146h120M-10 163h56M236 166h90M4 188h30M258 194h50', 250, 2.4, 'opacity="0.85"'),
  flat('M143 121h14L172 150H126zM96 194H206L276 276H16z', 232), stroke('M143 121L126 150M157 121L172 150M96 194L16 276M206 194L276 276', 20, 3),
  stroke('M150 124v20M150 202v16M150 228v24', 20, 4.6),
  stroke('M82 158C104 150 122 164 146 158C170 151 190 165 222 157M70 172C100 163 124 179 150 172C178 165 200 180 236 171M62 187C96 178 122 194 150 187C182 180 206 195 244 186', 255, 4.6),
  stroke('M88 165C108 158 126 171 148 165C172 158 192 172 218 164M78 180C102 172 126 187 150 180C180 173 202 188 232 179', 40, 1.8, 'opacity="0.7"'),
  flat('M242 78h17v150h-17z', 250), [0, 1, 2, 3, 4, 5].map((i) => flat(`M242 ${84 + i * 24}h17v12h-17z`, 0)).join(''), dim(250, 230, 26, 7, 1),
].join('');

/** The clock in the store room. Its dial is engine-turned, like the pattern on a banknote. */
const clock = [
  ground(104), glow(120, 70, 190, 150, 0.75), stroke('M-10 30h330M-10 214h330', 30, 5),
  shaded('M8 50h30v162H8zM44 74h20v138H44zM250 60h34v152h-34zM228 96h16v116h-16z', 84, 'side', 1), stroke('M14 70h18M14 84h18M256 84h22M256 98h22', 190, 2.4),
  '<g transform="translate(150 124)">', shaded('M-101 0a101 101 0 1 0 202 0a101 101 0 1 0-202 0z', 38, 'ball'), shaded('M-90 0a90 90 0 1 0 180 0a90 90 0 1 0-180 0z', 238, 'ball', 0.42),
  rosette(52, 9, 16, 0.22, 'fill="none" stroke="#606060" stroke-width="1"', 180),
  '<circle r="86" fill="none" stroke="#000" stroke-width="1.5"/><circle r="80" fill="none" stroke="#000"/>',
  Array.from({ length: 60 }, (_, i) => `<path d="M0-86v6" stroke="#000" stroke-width="${i % 5 ? 1 : 3.2}" transform="rotate(${i * 6})"/>`).join(''),
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].map((hour, i) => numerals(0, 0, 16, hour, 0, `transform="rotate(${i * 30}) translate(0 -61)"`)).join(''),
  flat('M-3.4 12L-2.6-40L-7-46L0-60L7-46L2.6-40L3.4 12z', 0, 'transform="rotate(-62)"'), flat('M-2.6 16L-1.8-58L-5-64L0-79L5-64L1.8-58L2.6 16z', 0, 'transform="rotate(66)"'),
  '<circle r="6.5"/><circle r="2.4" fill="#fff"/></g>', flat('M178 158h9v12h-9z', 20), '<circle cx="182.5" cy="158" r="6.5"/>',
].join('');

export const COVERS: Record<string, Cover> = {
  'whiskerlight-suites-2027': { art: sausage, piece: [70, 100, 150, 44, -4] },
  'hollerby-bookings-2027': { art: santa, piece: [92, 80, 118, 36, -3], turn: 18 },
  'hoppertide-feeders-2027': { art: parrot, piece: [128, 72, 62, 34, 4], turn: -20 },
  'whoseley-gorilla-2028': { art: gorilla, piece: [88, 78, 124, 36, -2], turn: 18 },
  'wrackholm-ebbward-2028': { art: causeway, piece: [84, 128, 132, 50, 0], turn: 0 },
  'skarrow-nightfold-2026': { art: clock, piece: [84, 96, 136, 50, -5], turn: -20 },
};
