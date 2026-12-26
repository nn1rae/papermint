export interface Cut {
  /** Canvas pixels from one line to the next */
  pitch: number;
  /** The slope of the lines, in degrees */
  turn: number;
  /** Canvas pixels in one unit of the drawing */
  scale: number;
  /** Red, green and blue, from 0 to 255 */
  ink: readonly number[];
  /** Gold on dark prints the light parts. Ink on paper prints the dark ones. */
  foil?: boolean;
}

/** How far a line moves where the picture goes from black to white, in units of the drawing */
const BEND = 14;

/**
 * Cuts a grey picture into lines, as on a banknote. Darker parts get wider lines, and the lines
 * bend over the shapes. It works in place, on the pixels of a canvas.
 */
export function engrave(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  { pitch, turn, scale, ink: [red, green, blue], foil = false }: Cut
): void {
  // A soft copy of the picture says how far the lines bend.
  const step = Math.max(2, Math.round(3.4 * scale));
  const across = Math.ceil(width / step);
  const down = Math.ceil(height / step);
  const blocks = new Float32Array(across * down);
  const counts = new Uint16Array(across * down);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      // Where nothing is drawn, the paper is white.
      data[i] += ((255 - data[i]) * (255 - data[i + 3])) / 255;
      const block = Math.floor(y / step) * across + Math.floor(x / step);
      blocks[block] += data[i] / 255;
      counts[block]++;
    }
  }
  const clampX = (x: number) => Math.min(across - 1, Math.max(0, x));
  const clampY = (y: number) => Math.min(down - 1, Math.max(0, y));
  const soft = blocks.map((_, block) => {
    let sum = 0;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const near = clampY(Math.floor(block / across) + j) * across + clampX((block % across) + i);
        sum += ((blocks[near] / counts[near]) * (2 - Math.abs(i)) * (2 - Math.abs(j))) / 16;
      }
    }
    return sum;
  });

  const angle = (turn * Math.PI) / 180;
  const [sin, cos] = [-Math.sin(angle) / pitch, Math.cos(angle) / pitch];
  for (let y = 0; y < height; y++) {
    const softY = y / step - 0.5;
    const rowY = Math.floor(softY);
    const [top, bottom] = [clampY(rowY) * across, clampY(rowY + 1) * across];
    for (let x = 0; x < width; x++) {
      const softX = x / step - 0.5;
      const columnX = Math.floor(softX);
      const [left, right] = [clampX(columnX), clampX(columnX + 1)];
      const [partX, partY] = [softX - columnX, softY - rowY];
      const light =
        (soft[top + left] * (1 - partX) + soft[top + right] * partX) * (1 - partY) +
        (soft[bottom + left] * (1 - partX) + soft[bottom + right] * partX) * partY;
      const line = x * sin + (y + BEND * scale * (light - 0.5)) * cos;
      // 0 in the middle of a line, 1 halfway to the next
      const away = Math.abs(line - Math.round(line)) * 2;
      const i = (y * width + x) * 4;
      // The darkest parts close up, and the lightest stay clean.
      const tone = (data[i] / 255 - 0.13) * 1.19;
      const bare = Math.min(1, Math.max(0, 0.5 + ((tone + away - 1) * pitch) / 2));
      data[i] = red;
      data[i + 1] = green;
      data[i + 2] = blue;
      data[i + 3] = 255 * (foil ? bare : 1 - bare);
    }
  }
}

/**
 * How the lines run over one kind of thing: the number grows by one from each line to the next, where
 * a line apart is one unit of the drawing. `fine` is how much of the small form there is room for, from 0 to 1.
 */
export type Run = (x: number, y: number, fine: number) => number;
/** The second family crosses the first in the shadows. Hair has only the first, and gathers in locks. */
export type Grain = readonly [rows: Run, cross?: Run];

export interface FormCut extends Pick<Cut, 'pitch' | 'ink' | 'foil'> {
  /** The point of the drawing at the top left, and canvas pixels in one unit of it */
  place: readonly [x: number, y: number, scale: number];
  /** For each kind of thing, by its number. Number 0 is the ground, a grid of straight lines, and has no grain here. */
  grains: readonly (Grain | null)[];
}

/** Pixels between the points where the grain is worked out. In between, it is mixed. */
const STEP = 4;
/** The thinnest line, as a part of the pitch. Paler tones break it into dashes, and then dots. */
const FINE = 0.27;
/** From this darkness on, a second family of lines crosses the first. */
const NET = 0.36;

const part = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** For every grey: the width and the length of the rows, the same for the cross lines, and the darkness */
const STROKES = new Float32Array(256 * 5);
for (let grey = 0; grey < 256; grey++) {
  const dark = part(1 - (grey / 255 - 0.13) * 1.19);
  // The cross lines grow until both are the same, and then the two close up together.
  const rows = Math.max(Math.min(dark, NET), 1 - Math.sqrt(1 - dark));
  const cross = 1 - (1 - dark) / Math.max(1e-3, 1 - rows);
  STROKES.set([Math.max(rows, FINE), rows / FINE, Math.max(cross, FINE), cross / FINE, dark], grey * 5);
}

/** For every grey: the width of the lines of the ground. Both ways have the same, and the tone is what they leave open. */
const GRID = Float32Array.from({ length: 256 }, (_, grey) => 1 - Math.sqrt(1 - STROKES[grey * 5 + 4]));

/** Halvings, for lines that are left out: one in two, three in four, and so on */
const HALVES = Float64Array.from({ length: 41 }, (_, i) => 2 ** (20 - i));

/** Ink from a line this far away. Where the gap is wide, a finer line grows halfway to the next one. */
const line = (away: number, gap: number, pitch: number, dark: number) => {
  const spare = part((gap / pitch - 1.4) / 0.6);
  const wide = (dark * gap) / (1 + spare) / 2;
  const near = wide - away * gap;
  const between = wide * spare - (0.5 - away) * gap;
  // Without room for the finer line, not even its edge may show.
  return Math.max(part(near + 0.5), part(spare * 3) * part(between + 0.5));
};
/** Breaks a line into dashes, `long` from 0 to 1 */
const dash = (along: number, gap: number, long: number) =>
  long >= 1 ? 1 : part((long - 2 * Math.abs(along - Math.round(along))) * gap + 0.5) * part(long * 5);

/** In the plan of a head, the green of each kind of thing is its number times this. */
export const KIND_STEP = 50;

/**
 * Cuts a head as on a banknote. The lines follow the form, cross in the shadows and break into dots in
 * the light. `plan` is a second picture of the same size. Its blue is cut solid and its red stays bare, so
 * no line runs through an eye or a lip. Its green says which grain the rest has.
 */
export function engraveForm(
  data: Uint8ClampedArray,
  plan: Uint8ClampedArray,
  width: number,
  height: number,
  { pitch, ink: [red, green, blue], foil = false, place: [left, top, scale], grains }: FormCut
): void {
  const across = Math.ceil(width / STEP) + 1;
  const down = Math.ceil(height / STEP) + 1;
  // One unit apart in the grain is one pitch apart in print, at any size.
  const dense = scale / pitch;
  const fine = part((dense - 0.3) * 1.6);
  // The grid of the ground lies on whole pixels, so that it prints without bands.
  const mesh = Math.round(pitch);

  const kinds = new Uint8Array(width * height);
  for (let i = 0; i < kinds.length; i++) {
    const rest = 255 - plan[i * 4] - plan[i * 4 + 2];
    if (rest > 9) kinds[i] = Math.min(grains.length - 1, Math.round((plan[i * 4 + 1] * 255) / rest / KIND_STEP));
  }
  // Where each kind is, so that its grain is only worked out there
  const reach = grains.map(() => [across, 0, down, 0]);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const box = reach[kinds[y * width + x]];
      if (x < box[0] * STEP) box[0] = Math.floor(x / STEP);
      if (x > box[1] * STEP) box[1] = Math.ceil(x / STEP);
      if (y < box[2] * STEP) box[2] = Math.floor(y / STEP);
      if (y > box[3] * STEP) box[3] = Math.ceil(y / STEP);
    }
  }

  /** The number of the line at each point, and how crowded they are: 0 is one line to a pitch, 1 is two */
  const plot = (run: Run, [x0, x1, y0, y1]: number[]) => {
    const phase = new Float32Array(across * down);
    const crowd = new Float32Array(across * down);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) phase[j * across + i] = run(left + (i * STEP) / scale, top + (j * STEP) / scale, fine) * dense;
    }
    for (let j = y0; j <= y1; j++) {
      const [above, below] = [Math.max(y0, j - 1), Math.min(y1, j + 1)];
      for (let i = x0; i <= x1; i++) {
        const [before, after] = [Math.max(x0, i - 1), Math.min(x1, i + 1)];
        const dx = (phase[j * across + after] - phase[j * across + before]) / (after - before || 1);
        const dy = (phase[below * across + i] - phase[above * across + i]) / (below - above || 1);
        crowd[j * across + i] = Math.log2((Math.sqrt(dx * dx + dy * dy) / STEP) * pitch + 1e-3);
      }
    }
    return [phase, crowd];
  };
  const plots = grains.map((grain, kind) => {
    if (!grain) return [];
    const [rows, cross] = grain;
    const grids = plot(rows, reach[kind]);
    return cross ? [...grids, ...plot(cross, reach[kind])] : [...grids, grids[0].map((line) => 15 * (Math.sin((line / dense) * 0.83) + Math.sin((line / dense) * 0.37 + 2)))];
  });

  // The same numbers along one row of pixels
  const lines = new Float32Array(grains.length * 4 * across);
  for (let y = 0; y < height; y++) {
    const cellY = Math.floor(y / STEP);
    const partY = y / STEP - cellY;
    plots.forEach((grids, kind) => {
      if (cellY < reach[kind][2] || cellY > reach[kind][3]) return;
      grids.forEach((grid, g) => {
        const [row, from] = [(kind * 4 + g) * across, cellY * across];
        for (let i = reach[kind][0]; i <= reach[kind][1]; i++) {
          lines[row + i] = grid[from + i] * (1 - partY) + grid[from + across + i] * partY;
        }
      });
    });
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const kind = kinds[y * width + x];
      const solid = plan[i + 2] / 255;
      const rest = 1 - solid - plan[i] / 255;
      let mark = solid;
      if (rest > 0.04 && !grains[kind]) {
        const wide = GRID[data[i]] * mesh;
        const near = Math.min(Math.abs((x % mesh) + 0.5 - mesh / 2), Math.abs((y % mesh) + 0.5 - mesh / 2));
        mark += rest * Math.min(wide, part(wide / 2 - near + 0.5));
      } else if (rest > 0.04) {
        const at = kind * 4 * across + (x >> 2);
        const partX = (x & 3) / STEP;
        const mix = (grid: number) => lines[at + grid * across] * (1 - partX) + lines[at + grid * across + 1] * partX;
        const crossed = grains[kind]!.length > 1;
        const grey = data[i] + (crossed ? 0 : mix(2));
        const stroke = (grey < 0 ? 0 : grey > 255 ? 255 : Math.round(grey)) * 5;
        // Lines closer than the pitch are left out, one in two.
        const crowd = mix(1);
        const level = Math.ceil(crowd);
        const open = level - crowd;
        // Nearly 2 ** open, and far quicker
        const gap = pitch * (1 + open * (0.656 + 0.344 * open));
        const at1 = mix(0) * HALVES[level + 20];
        const row = Math.round(at1);
        let print: number;
        if (crossed) {
          const crowd2 = mix(3);
          const level2 = Math.ceil(crowd2);
          const open2 = level2 - crowd2;
          const gap2 = pitch * (1 + open2 * (0.656 + 0.344 * open2));
          const at2 = mix(2) * HALVES[level2 + 20];
          const row2 = Math.round(at2);
          const rows = line(Math.abs(at1 - row), gap, pitch, STROKES[stroke]) * dash(at2 / 2 + (row & 1) / 2, gap2, STROKES[stroke + 1]);
          const cross =
            STROKES[stroke + 3] < 0.02
              ? 0
              : line(Math.abs(at2 - row2), gap2, pitch, STROKES[stroke + 2]) * dash(at1 / 2 + (row2 & 1) / 2, gap, STROKES[stroke + 3]);
          print = Math.max(rows, cross);
        } else {
          print = line(Math.abs(at1 - row), gap, pitch, STROKES[stroke + 4]);
        }
        mark += rest * print;
      }
      data[i] = red;
      data[i + 1] = green;
      data[i + 2] = blue;
      data[i + 3] = 255 * (foil ? 1 - mark : mark);
    }
  }
}
