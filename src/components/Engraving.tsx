import React, { useEffect, useRef } from 'react';
import { engrave } from '../engine/engrave';
import { prefersLowGraphics } from '../engine/motion';
import { SHADES } from './artKit';

interface EngravingProps {
  /** SVG shapes in greys. SHADES has the gradients they can use. */
  art: string;
  /** The part of the drawing that always shows. A wider or taller frame shows more around it. */
  viewBox: string;
  /** The slope of the lines, in degrees */
  turn?: number;
  /** Print the light parts, for gold on dark */
  foil?: boolean;
  className?: string;
}

/** Dots of the print per CSS pixel. A slow device cuts no more than one. */
const getSharpness = () =>
  prefersLowGraphics() ? Math.min(1, window.devicePixelRatio) : window.devicePixelRatio;

let workbench: CanvasRenderingContext2D | null = null;

/** Finished prints, oldest first. Cutting one takes Safari about 35 ms, and the home page has dozens. */
const prints = new Map<string, ImageData>();
const MOST_PRINTS = 60;

function show(canvas: HTMLCanvasElement, picture: ImageData) {
  canvas.width = picture.width;
  canvas.height = picture.height;
  canvas.getContext('2d')?.putImageData(picture, 0, 0);
  canvas.classList.add('is-printed');
}

async function print(canvas: HTMLCanvasElement, art: string, viewBox: string, turn: number, foil: boolean) {
  const sharpness = getSharpness();
  const width = Math.round(canvas.clientWidth * sharpness);
  const height = Math.round(canvas.clientHeight * sharpness);
  if (!width || !height) return;
  const colour = getComputedStyle(canvas).color;
  const key = [width, height, sharpness, turn, foil, colour, viewBox, art].join('|');
  const ready = prints.get(key);
  if (ready) return show(canvas, ready);
  const [x, y, w, h] = viewBox.split(' ').map(Number);
  const scale = Math.min(width / w, height / h);
  const view = [x + (w - width / scale) / 2, y + (h - height / scale) / 2, width / scale, height / scale];
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${view.join(' ')}">${SHADES}${art}</svg>`
  )}`;
  await image.decode();
  workbench ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!workbench) return;
  workbench.canvas.width = width;
  workbench.canvas.height = height;
  workbench.drawImage(image, 0, 0, width, height);
  const picture = workbench.getImageData(0, 0, width, height);
  engrave(picture.data, width, height, {
    // A line needs three dots of the screen, or the picture breaks up into false bands.
    pitch: Math.max(3, 1.85 * sharpness),
    turn,
    scale,
    ink: colour.match(/[\d.]+/g)!.map(Number),
    foil,
  });
  prints.set(key, picture);
  if (prints.size > MOST_PRINTS) prints.delete(prints.keys().next().value!);
  show(canvas, picture);
}

/** Pictures wait for each other, so that a page full of them still scrolls. */
let queue = Promise.resolve();

/** A picture cut in lines, like the ones on a banknote. It prints in its own text colour. */
export const Engraving: React.FC<EngravingProps> = ({ art, viewBox, turn = 4, foil = false, className = '' }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || typeof IntersectionObserver === 'undefined') return;
    let near = false;
    let gone = false;
    let printed = '';
    const update = () => {
      const size = `${canvas.clientWidth} ${canvas.clientHeight} ${getSharpness()}`;
      if (!near || size === printed) return;
      printed = size;
      queue = queue
        .then(() => (gone ? undefined : print(canvas, art, viewBox, turn, foil)))
        .catch(() => {});
    };
    const approach = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        update();
      },
      { rootMargin: '700px' }
    );
    const resize = new ResizeObserver(update);
    approach.observe(canvas);
    resize.observe(canvas);
    // Zooming in changes the sharpness, and can leave the size as it was.
    window.addEventListener('resize', update);
    return () => {
      gone = true;
      approach.disconnect();
      resize.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [art, viewBox, turn, foil]);

  return <canvas ref={ref} className={`engraving ${className}`} aria-hidden="true" />;
};
