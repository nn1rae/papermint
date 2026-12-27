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
  const blockCount = across * down;
  const blocks = new Float32Array(blockCount);
  const counts = new Uint16Array(blockCount);
  const inv255 = 1 / 255;

  for (let y = 0; y < height; y++) {
    const by = ((y / step) | 0) * across;
    const rowOff = y * width;
    for (let x = 0; x < width; x++) {
      const i = (rowOff + x) * 4;
      // Where nothing is drawn, the paper is white.
      const g = data[i] + ((255 - data[i]) * (255 - data[i + 3])) * inv255;
      data[i] = g;
      const block = by + ((x / step) | 0);
      blocks[block] += data[i] * inv255;
      counts[block]++;
    }
  }

  for (let i = 0; i < blockCount; i++) {
    if (counts[i]) blocks[i] /= counts[i];
  }

  const maxX = across - 1;
  const maxY = down - 1;
  const soft = new Float32Array(blockCount);
  for (let by = 0; by < down; by++) {
    const yUp = (by > 0 ? by - 1 : 0) * across;
    const yMid = by * across;
    const yDn = (by < maxY ? by + 1 : maxY) * across;
    for (let bx = 0; bx < across; bx++) {
      const xL = bx > 0 ? bx - 1 : 0;
      const xR = bx < maxX ? bx + 1 : maxX;
      soft[yMid + bx] =
        (blocks[yUp + xL] +
          blocks[yUp + bx] * 2 +
          blocks[yUp + xR] +
          blocks[yMid + xL] * 2 +
          blocks[yMid + bx] * 4 +
          blocks[yMid + xR] * 2 +
          blocks[yDn + xL] +
          blocks[yDn + bx] * 2 +
          blocks[yDn + xR]) *
        0.0625;
    }
  }

  const angle = (turn * Math.PI) / 180;
  const sin = -Math.sin(angle) / pitch;
  const cos = Math.cos(angle) / pitch;
  const invStep = 1 / step;
  const bendScale = BEND * scale;
  const halfPitch = pitch * 0.5;

  for (let y = 0; y < height; y++) {
    const softY = y * invStep - 0.5;
    const rowY = Math.floor(softY);
    const partY = softY - rowY;
    const invPartY = 1 - partY;
    const top = (rowY < 0 ? 0 : rowY > maxY ? maxY : rowY) * across;
    const bottom = (rowY + 1 < 0 ? 0 : rowY + 1 > maxY ? maxY : rowY + 1) * across;
    const rowOff = y * width;

    for (let x = 0; x < width; x++) {
      const softX = x * invStep - 0.5;
      const columnX = Math.floor(softX);
      const partX = softX - columnX;
      const invPartX = 1 - partX;
      const left = columnX < 0 ? 0 : columnX > maxX ? maxX : columnX;
      const right = columnX + 1 < 0 ? 0 : columnX + 1 > maxX ? maxX : columnX + 1;
      const light =
        (soft[top + left] * invPartX + soft[top + right] * partX) * invPartY +
        (soft[bottom + left] * invPartX + soft[bottom + right] * partX) * partY;
      const lineVal = x * sin + (y + bendScale * (light - 0.5)) * cos;
      // 0 in the middle of a line, 1 halfway to the next
      const away = Math.abs(lineVal - Math.round(lineVal)) * 2;
      const i = (rowOff + x) * 4;
      // The darkest parts close up, and the lightest stay clean.
      const tone = (data[i] * inv255 - 0.13) * 1.19;
      let bare = 0.5 + (tone + away - 1) * halfPitch;
      if (bare < 0) bare = 0;
      else if (bare > 1) bare = 1;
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
export const FORM_STEP = 4;
const STEP = FORM_STEP;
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
export const KIND_STEP = 25;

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
  const invDense = 1 / dense;
  const fine = part((dense - 0.3) * 1.6);
  // The grid of the ground lies on whole pixels, so that it prints without bands.
  const mesh = Math.round(pitch);
  const halfMesh = mesh * 0.5;
  const numGrains = grains.length;
  const maxKind = numGrains - 1;

  // Fused pass: decode kind per pixel and accumulate coarse bounding boxes (reach) per kind.
  const kinds = new Uint8Array(width * height);
  const rX0 = new Int32Array(numGrains).fill(across);
  const rX1 = new Int32Array(numGrains);
  const rY0 = new Int32Array(numGrains).fill(down);
  const rY1 = new Int32Array(numGrains);
  const invKindStep = 255 / KIND_STEP;

  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    const cellYFloor = y >> 2;
    const cellYCeil = (y + 3) >> 2;
    for (let x = 0; x < width; x++) {
      const idx = rowOff + x;
      const p = idx * 4;
      const rest = 255 - plan[p] - plan[p + 2];
      let kind = 0;
      if (rest > 9) {
        kind = Math.round((plan[p + 1] * invKindStep) / rest);
        if (kind > maxKind) kind = maxKind;
        kinds[idx] = kind;
      }
      if (x < rX0[kind] * STEP) rX0[kind] = x >> 2;
      if (x > rX1[kind] * STEP) rX1[kind] = (x + 3) >> 2;
      if (y < rY0[kind] * STEP) rY0[kind] = cellYFloor;
      if (y > rY1[kind] * STEP) rY1[kind] = cellYCeil;
    }
  }

  const invScaleStep = STEP / scale;
  const crowdFactor = pitch / STEP;

  /** The number of the line at each point, and how crowded they are: 0 is one line to a pitch, 1 is two */
  const plot = (run: Run, x0: number, x1: number, y0: number, y1: number): [Float32Array, Float32Array] => {
    const phase = new Float32Array(across * down);
    const crowd = new Float32Array(across * down);
    for (let j = y0; j <= y1; j++) {
      const gy = top + j * invScaleStep;
      const rowBase = j * across;
      for (let i = x0; i <= x1; i++) {
        phase[rowBase + i] = run(left + i * invScaleStep, gy, fine) * dense;
      }
    }
    for (let j = y0; j <= y1; j++) {
      const above = j > y0 ? j - 1 : y0;
      const below = j < y1 ? j + 1 : y1;
      const dyDiv = 1 / (below - above || 1);
      const rowBase = j * across;
      const aboveBase = above * across;
      const belowBase = below * across;
      for (let i = x0; i <= x1; i++) {
        const before = i > x0 ? i - 1 : x0;
        const after = i < x1 ? i + 1 : x1;
        const dx = (phase[rowBase + after] - phase[rowBase + before]) / (after - before || 1);
        const dy = (phase[belowBase + i] - phase[aboveBase + i]) * dyDiv;
        crowd[rowBase + i] = Math.log2(Math.sqrt(dx * dx + dy * dy) * crowdFactor + 1e-3);
      }
    }
    return [phase, crowd];
  };

  const plots: Float32Array[][] = new Array(numGrains);
  const isCrossed = new Uint8Array(numGrains);
  const hasGrain = new Uint8Array(numGrains);
  const activeKinds: number[] = [];

  for (let kind = 0; kind < numGrains; kind++) {
    const grain = grains[kind];
    if (!grain) {
      plots[kind] = [];
      continue;
    }
    hasGrain[kind] = 1;
    const x0 = rX0[kind];
    const x1 = rX1[kind];
    const y0 = rY0[kind];
    const y1 = rY1[kind];
    if (x0 > x1 || y0 > y1) {
      plots[kind] = [];
      continue;
    }
    activeKinds.push(kind);
    const [rows, cross] = grain;
    const grids = plot(rows, x0, x1, y0, y1);
    if (cross) {
      isCrossed[kind] = 1;
      const cGrids = plot(cross, x0, x1, y0, y1);
      plots[kind] = [grids[0], grids[1], cGrids[0], cGrids[1]];
    } else {
      const wave = new Float32Array(across * down);
      const src = grids[0];
      for (let j = y0; j <= y1; j++) {
        const rowBase = j * across;
        for (let i = x0; i <= x1; i++) {
          const v = src[rowBase + i] * invDense;
          wave[rowBase + i] = 15 * (Math.sin(v * 0.83) + Math.sin(v * 0.37 + 2));
        }
      }
      plots[kind] = [grids[0], grids[1], wave];
    }
  }

  // The same numbers along one row of pixels
  const lines = new Float32Array(numGrains * 4 * across);
  const inv255 = 1 / 255;
  const activeCount = activeKinds.length;

  for (let y = 0; y < height; y++) {
    const cellY = y >> 2;
    const partY = (y & 3) * 0.25;
    const invPartY = 1 - partY;
    const from = cellY * across;
    const nextFrom = from + across;

    for (let a = 0; a < activeCount; a++) {
      const kind = activeKinds[a];
      if (cellY < rY0[kind] || cellY > rY1[kind]) continue;
      const grids = plots[kind];
      const x0 = rX0[kind];
      const x1 = rX1[kind];
      const kBase = kind * 4 * across;
      for (let g = 0; g < grids.length; g++) {
        const grid = grids[g];
        const row = kBase + g * across;
        for (let i = x0; i <= x1; i++) {
          lines[row + i] = grid[from + i] * invPartY + grid[nextFrom + i] * partY;
        }
      }
    }

    const rowOff = y * width;
    const nearY = Math.abs((y % mesh) + 0.5 - halfMesh);

    for (let x = 0; x < width; x++) {
      const idx = rowOff + x;
      const i = idx * 4;
      const kind = kinds[idx];
      const solid = plan[i + 2] * inv255;
      const rest = 1 - solid - plan[i] * inv255;
      let mark = solid;

      if (rest > 0.04) {
        if (!hasGrain[kind]) {
          const wide = GRID[data[i]] * mesh;
          const nearX = Math.abs((x % mesh) + 0.5 - halfMesh);
          const near = nearX < nearY ? nearX : nearY;
          const cov = part(wide * 0.5 - near + 0.5);
          mark += rest * (wide < cov ? wide : cov);
        } else {
          const base = kind * 4 * across + (x >> 2);
          const partX = (x & 3) * 0.25;
          const invPartX = 1 - partX;
          const m0 = lines[base] * invPartX + lines[base + 1] * partX;
          const m1 = lines[base + across] * invPartX + lines[base + across + 1] * partX;
          const m2 = lines[base + 2 * across] * invPartX + lines[base + 2 * across + 1] * partX;

          const crossed = isCrossed[kind] !== 0;
          const grey = crossed ? data[i] : data[i] + m2;
          const stroke = (grey < 0 ? 0 : grey > 255 ? 255 : Math.round(grey)) * 5;
          // Lines closer than the pitch are left out, one in two.
          const level = Math.ceil(m1);
          const open = level - m1;
          // Nearly 2 ** open, and far quicker
          const gap = pitch * (1 + open * (0.656 + 0.344 * open));
          const at1 = m0 * HALVES[level + 20];
          const row = Math.round(at1);
          let print: number;
          if (crossed) {
            const m3 = lines[base + 3 * across] * invPartX + lines[base + 3 * across + 1] * partX;
            const level2 = Math.ceil(m3);
            const open2 = level2 - m3;
            const gap2 = pitch * (1 + open2 * (0.656 + 0.344 * open2));
            const at2 = m2 * HALVES[level2 + 20];
            const row2 = Math.round(at2);
            const rowsInk = line(Math.abs(at1 - row), gap, pitch, STROKES[stroke]) * dash(at2 * 0.5 + (row & 1) * 0.5, gap2, STROKES[stroke + 1]);
            const crossInk =
              STROKES[stroke + 3] < 0.02
                ? 0
                : line(Math.abs(at2 - row2), gap2, pitch, STROKES[stroke + 2]) * dash(at1 * 0.5 + (row2 & 1) * 0.5, gap, STROKES[stroke + 3]);
            print = rowsInk > crossInk ? rowsInk : crossInk;
          } else {
            print = line(Math.abs(at1 - row), gap, pitch, STROKES[stroke + 4]);
          }
          mark += rest * print;
        }
      }
      data[i] = red;
      data[i + 1] = green;
      data[i + 2] = blue;
      data[i + 3] = 255 * (foil ? 1 - mark : mark);
    }
  }
}
