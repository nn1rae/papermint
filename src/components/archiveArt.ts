import { dim, flat, glow, ground, shaded, stroke } from './artKit';

/** Pictures of the company archive, in greys like the covers. The aisle is 1200 by 520. */
export const ROOM_VIEW = '0 0 1200 520';
/** The strongroom door. A wide frame shows the wall around it. */
export const LEAF_VIEW = '388 20 424 500';
export const KEY_VIEW = '40 0 270 120';

/** The `ground` of a cover is too small for a wide room. */
const wide = (tone: number) => flat('M-3000-3000H4000V4000H-3000z', tone);

type Point = [number, number];
/** One view down the middle: x across, y up from the floor and z away from the eye */
const place = (x: number, y: number, z: number): Point => [600 + (560 * x) / z, 236 - (560 * (y - 1.55)) / z];
const at = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const shape = (...points: Point[]) => `M${points.map(at).join('L')}z`;
/** A flat piece of the shelves on one side */
const panel = (x: number, y0: number, y1: number, z0: number, z1: number) =>
  shape(place(x, y0, z0), place(x, y0, z1), place(x, y1, z1), place(x, y1, z0));
/** The same boxes are missing on every visit. */
const chance = (i: number) => {
  const s = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};

const FAR = 9;
const WALL = 1.7;

function shelves(side: 1 | -1): string {
  const x = side * WALL;
  let art = flat(panel(x, 0, 3.3, 0.7, FAR), 18);
  let box = side > 0 ? 500 : 0;
  for (let bay = 13; bay >= 0; bay--) {
    const z0 = 0.85 + bay * 0.62;
    const z1 = z0 + 0.56;
    const middle = (z0 + z1) / 2;
    // The lamp hangs 4 away.
    const lit = Math.max(0, 1 - Math.abs(z0 + 0.3 - 4) / 3.6);
    for (let row = 0; row < 5; row++) {
      box++;
      if (chance(box) < 0.07) continue;
      const y = 0.1 + row * 0.64;
      const top = y + 0.4 + chance(box + 90) * 0.12;
      const gap = 0.02 * chance(box + 7);
      const tone = 34 + lit * 88 + chance(box + 3) * 22;
      const front = x - side * 0.05;
      art += flat(panel(x - side * 0.03, y, top, z0 + gap, z1 - gap), tone);
      art += flat(panel(front, top - 0.075, top, z0 + gap - 0.01, z1 - gap + 0.01), tone + 34);
      // Some have a paper label, and the others a painted name.
      if (chance(box + 20) > 0.62) {
        art += flat(panel(front, y + 0.13, y + 0.28, middle - 0.17, middle + 0.17), 150 + lit * 95);
      } else {
        art += flat(panel(front, y + 0.13, y + 0.18, middle - 0.17, middle + 0.17), 110 + lit * 120);
        art += flat(panel(front, y + 0.21, y + 0.235, middle - 0.11, middle + 0.11), 100 + lit * 110);
      }
    }
    const post = x - side * 0.06;
    art += stroke(`M${at(place(post, 0, z1 + 0.03))}L${at(place(post, 3.3, z1 + 0.03))}`, 60 + lit * 70, Math.max(1.4, 13 / z1));
  }
  for (let row = 0; row <= 5; row++) {
    const y = 0.07 + row * 0.64;
    art += flat(panel(x - side * 0.07, y - 0.045, y + 0.02, 0.8, FAR), 64 + (row % 2) * 12);
  }
  return art;
}

function cobweb(): string {
  const turn = (i: number) => ((i / 5) * Math.PI) / 2;
  const spot = (r: number, t: number) => at([1200 - r * Math.cos(t), r * Math.sin(t)]);
  let art = '';
  for (let i = 0; i <= 5; i++) art += stroke(`M1200 0L${spot(150, turn(i))}`, 150, 1);
  for (let r = 30; r < 150; r += 26) {
    const thread = [1, 2, 3, 4, 5].map((i) => `Q${spot(r * 0.86, turn(i - 0.5))} ${spot(r, turn(i))}`).join('');
    art += stroke(`M${spot(r, 0)}${thread}`, 140, 0.9);
  }
  return art;
}

/** Nobody mentions the small door at the far end, or the light under it. */
function farDoor(): string {
  const [left, floor] = place(-0.62, 0, FAR);
  const [right] = place(0.62, 0, FAR);
  const [, top] = place(0, 1.75, FAR);
  const outline = `M${left} ${floor}V${top}Q600 ${top - 44} ${right} ${top}V${floor}`;
  return (
    flat(shape(place(-WALL, 0, FAR), place(WALL, 0, FAR), place(WALL, 3.3, FAR), place(-WALL, 3.3, FAR)), 36) +
    flat(`${outline}z`, 8) +
    stroke(outline, 150, 3) +
    stroke(`M${left + 9} ${floor}V${top + 4}Q600 ${top - 30} ${right - 9} ${top + 4}V${floor}`, 70, 1.6) +
    stroke(`M${right - 19} ${(floor + top) / 2 + 6}h7`, 235, 3.4) +
    stroke(`M${left + 5} ${floor}H${right - 5}`, 255, 2.6)
  );
}

function ladder(): string {
  const rail = (z: number) => [place(-1.12, 0, z), place(-1.6, 2.95, z)] as const;
  const [near, far] = [rail(2.5), rail(2.95)];
  const along = ([from, to]: readonly [Point, Point], t: number): Point => [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
  ];
  let art = '';
  for (let i = 1; i < 10; i++) art += stroke(`M${at(along(near, i / 10))}L${at(along(far, i / 10))}`, 190, 5);
  return art + stroke(`M${near.map(at).join('L')}`, 225, 7) + stroke(`M${far.map(at).join('L')}`, 170, 6);
}

/** Two walls of deed boxes, one lamp and a ladder */
export function drawAisle(): string {
  const [, lampLight] = place(0, 0, 4.1);
  const [, ceiling] = place(0, 3.3, 4);
  const [, lamp] = place(0, 2.62, 4);
  const across = (y: number) => shape(place(-WALL, y, 0.7), place(WALL, y, 0.7), place(WALL, y, FAR), place(-WALL, y, FAR));
  const boards = Array.from({ length: 11 }, (_, i) =>
    stroke(`M${at(place((i - 5) * 0.31, 0, 0.7))}L${at(place((i - 5) * 0.31, 0, FAR))}`, 26, 2)
  ).join('');
  return [
    wide(14), flat(across(0), 70), flat(across(3.3), 24), boards, glow(600, lampLight, 210, 46, 0.95),
    shelves(-1), shelves(1), farDoor(), ladder(),
    stroke(`M600 ${ceiling}V${lamp}`, 120, 2.4), glow(600, lamp + 20, 250, 170, 0.5),
    shaded(`M600 ${lamp - 8}C578 ${lamp - 6} 566 ${lamp + 8} 560 ${lamp + 20}H640C634 ${lamp + 8} 622 ${lamp - 6} 600 ${lamp - 8}z`, 150),
    flat(`M588 ${lamp + 20}a12 11 0 0 0 24 0z`, 255),
    dim(60, 470, 330, 190, 0.9), dim(1140, 470, 330, 190, 0.9), dim(40, 20, 300, 170, 0.8), dim(1160, 20, 300, 170, 0.8),
    cobweb(),
  ].join('');
}

const disc = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0z`;

/** The strongroom door, from the front */
export function drawDoor(): string {
  let wall = '';
  for (let row = 0; row < 11; row++) {
    for (let brick = -7; brick < 22; brick++) {
      const [x, y] = [brick * 92 + (row % 2) * 46, row * 50 - 10];
      wall += flat(`M${x + 2} ${y + 2}h87v45h-87z`, 34 + chance(row * 40 + brick) * 30);
    }
  }
  const rivet = (x: number, y: number) => shaded(disc(x, y, 6), 185, 'ball');
  const down = Array.from({ length: 13 }, (_, i) => rivet(413, 66 + i * 39) + rivet(787, 66 + i * 39)).join('');
  const along = Array.from({ length: 9 }, (_, i) => rivet(436 + i * 41, 45)).join('');
  const panels = 'M448 262V82H752V262zM448 520V286H752V520z';
  const spokes = Array.from({ length: 6 }, (_, i) => {
    const turn = (i * Math.PI) / 3 + 0.3;
    const [x, y] = [600 + 76 * Math.cos(turn), 400 + 76 * Math.sin(turn)];
    return stroke(`M600 400L${x} ${y}`, 210, 8) + shaded(disc(x, y, 8), 235, 'ball');
  }).join('');
  return [
    wide(110), wall, dim(180, 420, 420, 260, 0.9), dim(1020, 420, 420, 260, 0.9),
    flat('M388 540V20H812V540z', 14), shaded('M402 540V34H798V540z', 118, 'side', 0.9),
    shaded('M424 540V56H776V540z', 88, 'side', 0.7), shaded(panels, 104), stroke(panels, 190, 2.4),
    stroke('M424 540V56H776V540', 30, 3), down, along,
    ...[128, 430].map((y) => shaded(`M376 ${y}h52v54h-52z`, 150, 'down', 0.5) + stroke(`M376 ${y + 18}h52M376 ${y + 36}h52`, 40, 2)),
    stroke(disc(600, 400, 62), 225, 11), stroke(disc(600, 400, 62), 120, 3), spokes, shaded(disc(600, 400, 22), 220, 'ball'),
    shaded('M694 372h34v62h-34z', 225, 'side', 0.6), flat('M711 389a8 8 0 0 1 5 14l4 18h-18l4-18a8 8 0 0 1 5-14z', 0),
    // The dust lies on every ledge.
    stroke('M452 284H748M452 80H748', 255, 3),
  ].join('');
}

export const drawKey = () =>
  [
    ground(255), stroke(disc(94, 60, 34), 40, 17), stroke(disc(94, 60, 34), 150, 5),
    shaded('M126 52H300V68H126z', 110, 'down', 0.6), shaded('M136 45h12v30h-12zM156 48h7v24h-7z', 70, 'down', 0.4),
    shaded('M260 66h13v34h-13zM280 66h17v42h-17zM273 82h7v10h-7z', 90, 'side', 0.7),
  ].join('');
