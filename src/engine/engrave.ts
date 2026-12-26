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
