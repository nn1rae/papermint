/** The lines behind each tab repeat after this many pixels each way. */
export const LINES_TILE = 1200;

/** The shortest way between two places, also over the edge of the tile */
const apart = (d: number) => d - LINES_TILE * Math.round(d / LINES_TILE);

/** The same numbers every time, so that a tab always looks the same */
function dice(seed: number) {
  const roll = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return (from = 0, to = 1) => from + (to - from) * roll();
}

/** Points on part of a circle, from one angle to another */
const arc = (x: number, y: number, radius: number, from: number, to: number, steps = 14) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const angle = from + ((to - from) * i) / steps;
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });

/** One wire, bent three times. In some clips the outer leg is pulled open. */
function paperClip(open: number): number[][] {
  const quarter = Math.PI / 2;
  const [endX, endY] = [21 + 8.25 * Math.cos(quarter - open), 0.25 + 8.25 * Math.sin(quarter - open)];
  return [
    [-12, -4.5],
    ...arc(13, 0.25, 4.75, -quarter, quarter),
    ...arc(-19, -1.5, 6.5, quarter, 3 * quarter),
    ...arc(21, 0.25, 8.25, -quarter, quarter - open),
    [endX - 34 * Math.cos(open), endY + 34 * Math.sin(open)],
  ];
}

/** For the desk: what is left lying on a real one. Paper clips, staples and the rings of a cup. */
function traceClutter(): number[][] {
  const random = dice(41);
  const lines: number[][] = [];
  const taken: number[][] = [];
  /** Finds free places for some things of one size, and turns each one its own way. */
  const scatter = (count: number, radius: number, draw: () => number[][][]) => {
    for (let n = 0, tries = 0; n < count && tries < 4000; tries++) {
      const [x, y] = [random(0, LINES_TILE), random(0, LINES_TILE)];
      if (taken.some(([tx, ty, r]) => Math.hypot(apart(tx - x), apart(ty - y)) < r + radius)) continue;
      taken.push([x, y, radius]);
      n++;
      const turn = random(0, 2 * Math.PI);
      const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
      for (const line of draw()) lines.push(line.flatMap(([px, py]) => [x + px * cos - py * sin, y + px * sin + py * cos]));
    }
  };

  scatter(5, 66, () => {
    const radius = random(52, 62);
    const [wave, lean] = [random(0, 6), random(1, 2.5)];
    // A cup leaves a dark edge and a thinner one inside it, and neither goes all the way round.
    return [0, 1.8, 5.5].map((inside) => {
      const from = random(0, 2 * Math.PI);
      return arc(0, 0, 1, from, from + random(3.6, 5.9), 70).map(([x, y], i) => {
        const r = radius - inside + 0.8 * Math.sin(i / 5 + wave) + lean * x;
        return [x * r, y * r];
      });
    });
  });
  // Somebody linked these while they were on the phone.
  scatter(9, 70, () =>
    [-43, 0, 43].map((along) => {
      const [bend, drop] = [random(-0.3, 0.3), random(-5, 5)];
      return paperClip(0).map(([x, y]) => [
        along + x * Math.cos(bend) - y * Math.sin(bend),
        drop + x * Math.sin(bend) + y * Math.cos(bend),
      ]);
    })
  );
  scatter(58, 30, () => [paperClip(random() < 0.25 ? random(0.35, 1) : 0)]);
  scatter(60, 14, () => [[[-8, 5], [-8, 0], [8, 0], [8, 5]]]);
  return lines;
}

/** For the board: slack threads between pins. Some of them hang loose and lead nowhere. */
function traceThreads(): number[][] {
  const random = dice(5);
  // One pin somewhere in each square, so that no part of the page stays empty
  const square = LINES_TILE / 7;
  const pins = Array.from({ length: 49 }, (_, i) => [((i % 7) + random()) * square, (Math.floor(i / 7) + random()) * square]);
  const lines = pins.map(([x, y]) =>
    Array.from({ length: 13 }, (_, i) => [x + 3 * Math.cos((i * Math.PI) / 6), y + 3 * Math.sin((i * Math.PI) / 6)]).flat()
  );
  for (const [x, y] of pins) {
    const near = pins
      .map(([px, py]) => [apart(px - x), apart(py - y)])
      .filter(([dx, dy]) => dx || dy)
      .sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]));
    for (let n = 0; n < 2; n++) {
      const [dx, dy] = near[Math.floor(random(1, 9))];
      const end = random() < 0.3 ? random(0.45, 0.8) : 1;
      const sag = random(20, 90);
      const loop = random() < 0.45 ? random(14, 30) : 0;
      const at = random(0.3, 0.6);
      // The loop runs along its own thread, and stands above it.
      const [ux, uy] = [dx / Math.hypot(dx, dy), dy / Math.hypot(dx, dy)];
      const [nx, ny] = ux < 0 ? [uy, -ux] : [-uy, ux];
      const line: number[] = [];
      for (let i = 0; i <= 90; i++) {
        const t = (i / 90) * end;
        // Once round, in the middle of the thread. It starts and stops gently, so that the thread has no corners.
        const part = Math.min(1, Math.max(0, (t - at) / 0.5 + 0.5));
        const turn = 2 * Math.PI * part * part * part * (part * (part * 6 - 15) + 10);
        line.push(
          x + dx * t + loop * (Math.sin(turn) * ux + (Math.cos(turn) - 1) * nx),
          y + dy * t + sag * Math.sin(Math.PI * t) + loop * (Math.sin(turn) * uy + (Math.cos(turn) - 1) * ny)
        );
      }
      lines.push(line);
    }
  }
  return lines;
}

/** For the interviews: voices on a recording. They stop in the middle, and some answers are silence. */
function traceVoices(): number[][] {
  const random = dice(23);
  const lines: number[][] = [];
  const rows = 25;
  for (let row = 0; row < rows; row++) {
    const y = ((row + 0.5) * LINES_TILE) / rows;
    const start = random(0, LINES_TILE);
    let x = start;
    while (x < start + LINES_TILE - 60) {
      const length = Math.min(random(60, 330), start + LINES_TILE - x);
      const loud = random() < 0.25 ? 0.6 : random(7, 21);
      const cutOff = random() < 0.35;
      const [beat, pitch] = [random(18, 34), random(1.7, 2.6)];
      const line: number[] = [];
      for (let i = 0; i <= length; i += 1.6) {
        const t = i / length;
        const swell = Math.min(1, t * 5) * (cutOff ? 1 : Math.min(1, (1 - t) * 4));
        const syllable = 0.25 + 0.75 * Math.abs(Math.sin(i / beat) * Math.cos(i / (beat * 2.7)));
        line.push(x + i, y + loud * swell * syllable * Math.sin(i / pitch + Math.sin(i / 23)));
      }
      lines.push(line);
      x += length + random(14, 70);
    }
  }
  return lines;
}

/** For the report: quick handwriting that nobody can read, with blanks where a word is missing */
function traceWriting(): number[][] {
  const random = dice(31);
  const lines: number[][] = [];
  const rows = 30;
  for (let row = 0; row < rows; row++) {
    const y = ((row + 0.5) * LINES_TILE) / rows;
    const start = random(0, LINES_TILE);
    // Some rows end early, like the last one of a paragraph.
    const end = start + LINES_TILE * (random() < 0.3 ? random(0.4, 0.8) : 1) - 40;
    let x = start;
    while (x < end) {
      const letters = Math.floor(random(2, 10));
      if (random() < 0.14) {
        lines.push([x, y + 4, x + letters * 11, y + 4]);
        x += letters * 11 + 13;
        continue;
      }
      const line: number[] = [];
      for (let letter = 0; letter < letters; letter++) {
        const [wide, tall] = [random(6, 11), random() < 0.25 ? random(11, 16) : random(4, 7)];
        // Some letters are loops, and some are only a bump.
        const curl = random() < 0.4 ? 3.2 : random(-0.6, 0.8);
        const drop = random() < 0.12 ? 9 : 0;
        for (let i = 0; i < 12; i++) {
          const turn = (i / 12) * 2 * Math.PI;
          const rise = (1 - Math.cos(turn)) / 2;
          line.push(
            x + (wide * i) / 12 + curl * Math.sin(turn) + tall * rise * 0.35,
            y - tall * rise + drop * Math.max(0, Math.sin(turn * 2 - 1)) * (1 - rise)
          );
        }
        x += wide;
      }
      lines.push(line);
      x += random(9, 18);
    }
  }
  return lines;
}

/** What the lines behind each tab are made of. Each line is a list of x, y, x, y. */
export const LINE_PATTERNS = {
  desk: traceClutter,
  board: traceThreads,
  interviews: traceVoices,
  findings: traceWriting,
};
export type LinePattern = keyof typeof LINE_PATTERNS;

const WIDTHS = [0.5, 0.7, 0.7, 1];

/** The lines as CSS pictures: the faint ink, and the same lines in white on black for the light to fall on */
export function printLines(lines: number[][]): { ink: string; shine: string } {
  const paths = WIDTHS.map((width, i) => {
    let d = '';
    for (let n = i; n < lines.length; n += WIDTHS.length) {
      for (let k = 0; k < lines[n].length; k += 2) {
        d += `${k ? 'L' : 'M'}${lines[n][k].toFixed(1)} ${lines[n][k + 1].toFixed(1)}`;
      }
    }
    return `<path stroke-width='${width}' d='${d}'/>`;
  }).join('');
  // A line that leaves the tile comes back in on the other side.
  const sides = [-LINES_TILE, 0, LINES_TILE];
  const copies = sides.flatMap((x) => sides.map((y) => `<use href='#l' x='${x}' y='${y}'/>`)).join('');
  const picture = (body: string) => {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${LINES_TILE}' height='${LINES_TILE}'><defs><g id='l' fill='none' stroke-linecap='round'>${paths}</g></defs>${body}</svg>`;
    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && typeof Blob !== 'undefined') {
      return `url("${URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))}")`;
    }
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  };
  return {
    ink: picture(`<g stroke='#8f9ee6' opacity='.15'>${copies}</g>`),
    shine: picture(`<rect width='100%' height='100%'/><g stroke='#fff' opacity='.9'>${copies}</g>`),
  };
}
