/** Half the thickness of the drawn pencil, and the line along its middle */
const RADIUS = 9;
const MIDDLE = 13;
const SIDE = 60;

const mix = (from: number[], to: number[], part: number) =>
  `rgb(${from.map((value, i) => Math.round(value + (to[i] - value) * part)).join(' ')})`;
/** From the side in the shade to the side under the lamp */
const paint = (height: number) => mix([24, 15, 84], [92, 73, 203], Math.min(1, Math.max(0, (height + 1) / 2)));

/** The colours down the pencil: two for each of the three sides that show, after a turn in degrees */
export function pencilSides(turn: number): { offset: number; color: string }[] {
  const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
  const near = ((turn % SIDE) + SIDE) % SIDE;
  // The middle of each side, where 0 looks at the player and 90 at the lamp
  return [near + SIDE, near, near - SIDE, near - 2 * SIDE]
    .filter((side) => side < 89.99 && side > -89.99)
    .flatMap((side) => [
      { offset: (1 - sin(side + 30)) / 2, color: paint(sin(side) + 0.13) },
      { offset: (1 - sin(side - 30)) / 2, color: paint(sin(side) - 0.13) },
    ]);
}

/** Where the lettering is after a turn. It is on one side only, so most of the time it is out of sight. */
export function letteringAt(turn: number): { shown: boolean; transform: string } {
  const radians = (turn * Math.PI) / 180;
  const flat = Math.cos(radians);
  const middle = MIDDLE - Math.sin(radians) * RADIUS * Math.cos(Math.PI / 6);
  return { shown: flat > 0.05, transform: `translate(0 ${(middle - MIDDLE * flat).toFixed(2)}) scale(1 ${Math.max(0, flat).toFixed(3)})` };
}

/** Rolls the drawing over as the pencil goes this many pixels across the desk. Returns the side that is up. */
export function rollPencil(pencil: Element, across: number): number {
  const sides = (-across / RADIUS) * (180 / Math.PI) / SIDE;
  const whole = Math.floor(sides);
  const part = sides - whole;
  // It rests on a side, and then falls over the edge.
  const turn = (whole + part * part * (3 - 2 * part)) * SIDE;
  const colours = pencilSides(turn);
  pencil.querySelectorAll('[data-sides] stop').forEach((stop, i) => {
    const colour = colours[Math.min(i, colours.length - 1)];
    stop.setAttribute('offset', colour.offset.toFixed(3));
    stop.setAttribute('stop-color', colour.color);
  });
  const { shown, transform } = letteringAt(turn);
  const words = pencil.querySelector('[data-lettering]');
  words?.setAttribute('transform', transform);
  words?.setAttribute('visibility', shown ? 'visible' : 'hidden');
  return Math.round(sides);
}
