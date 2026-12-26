import React, { useEffect, useRef } from 'react';
import { engrave, engraveForm, KIND_STEP, type Grain } from '../engine/engrave';
import { prefersLowGraphics } from '../engine/motion';
import { SHADES } from './artKit';

interface EngravingProps {
  /** SVG shapes in greys. SHADES has the gradients they can use. */
  art: string;
  /** The part of the drawing that always shows. A wider or taller frame shows more around it. */
  viewBox: string;
  /** The slope of the lines, in degrees. The grains of a head have their own. */
  turn?: number;
  /** Print the light parts, for gold on dark */
  foil?: boolean;
  /** For a head: how the lines run over each of the KINDS. A plain picture has one straight family. */
  grains?: readonly (Grain | null)[];
  className?: string;
}

/** The parts of a head that are cut solid, in blue, or stay bare, in red */
const CUTS = '[fill="#00f"],[stroke="#00f"],[fill="#f00"],[stroke="#f00"]';
const TONES = `<style>${CUTS}{display:none}</style>`;
/** The shapes with one of these classes say what is where, so that every kind of thing gets its own lines. */
const KINDS = ['ground', 'skin', 'hair', 'beard', 'moustache', 'cloth'] as const;
/** The plan of a head, in the colours that engraveForm reads. It has no soft shapes, which are slow to draw. */
const PLAN = `<style>:is(path,ellipse,circle,text):not([class],[class] *,clipPath>*,${CUTS}){display:none}${KINDS.map((kind, i) => {
  const paint = `rgb(0,${i * KIND_STEP},0)`;
  return `.${kind},.${kind} :not(${CUTS}){fill:${paint};opacity:1;shape-rendering:crispEdges}.${kind} [fill=none]:not(${CUTS}){fill:none;stroke:${paint}}`;
}).join('')}</style><path class="ground" d="M-999-999H1999V1999H-999z"/>`;

/** Dots of the print per CSS pixel. A slow device cuts no more than one. */
const getSharpness = () =>
  prefersLowGraphics() ? Math.min(1, window.devicePixelRatio) : window.devicePixelRatio;

let workbench: CanvasRenderingContext2D | null = null;

/** Finished prints, oldest first. Cutting one takes Safari about 35 ms, or 60 for a head, and the home page has dozens. */
const prints = new Map<string, ImageData>();
const MOST_PRINTS = 60;

function show(canvas: HTMLCanvasElement, picture: ImageData) {
  canvas.width = picture.width;
  canvas.height = picture.height;
  canvas.getContext('2d')?.putImageData(picture, 0, 0);
  canvas.classList.add('is-printed');
}

/** The pixels of a drawing. A rough one is drawn small first, and then stretched. */
async function draw(art: string, view: number[], width: number, height: number, rough = 1) {
  const [w, h] = [Math.ceil(width / rough), Math.ceil(height / rough)];
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" preserveAspectRatio="none" viewBox="${view.join(' ')}">${SHADES}${art}</svg>`
  )}`;
  await image.decode();
  workbench ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  workbench.canvas.width = width;
  workbench.canvas.height = height;
  workbench.drawImage(image, 0, 0, w, h);
  if (rough > 1) workbench.drawImage(workbench.canvas, 0, 0, w, h, 0, 0, width, height);
  return workbench.getImageData(0, 0, width, height);
}

async function print(canvas: HTMLCanvasElement, { art, viewBox, turn = 4, foil = false, grains }: EngravingProps) {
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
  // The solid cuts of a face get thicker in a small picture, or they would be lost.
  const bold = grains ? Math.max(0, 1.7 / scale - 0.55) : 1.1;
  const cuts = `<style>[fill="#00f"]{stroke:#00f;stroke-width:${bold}}</style>${art}`;
  // The tones of a head are soft, and Safari takes long over soft shapes, so they are drawn at one dot per CSS pixel.
  const picture = await (grains ? draw(TONES + art, view, width, height, Math.max(1, sharpness)) : draw(cuts, view, width, height));
  const cut = {
    // A line needs three dots of the screen, or the picture breaks up into false bands.
    pitch: Math.max(3, 1.85 * sharpness),
    ink: colour.match(/[\d.]+/g)!.map(Number),
    foil,
  };
  if (grains) {
    const plan = await draw(PLAN + cuts, view, width, height);
    // A small face needs finer lines, and a large one shows how they run.
    const pitch = Math.max(2.7, Math.min(scale, 1.65 * sharpness));
    engraveForm(picture.data, plan.data, width, height, { ...cut, pitch, place: [view[0], view[1], scale], grains });
  } else {
    engrave(picture.data, width, height, { ...cut, turn, scale });
  }
  prints.set(key, picture);
  if (prints.size > MOST_PRINTS) prints.delete(prints.keys().next().value!);
  show(canvas, picture);
}

/** Pictures wait for each other, so that a page full of them still scrolls. */
let queue = Promise.resolve();

/** A picture cut in lines, like the ones on a banknote. It prints in its own text colour. */
export const Engraving: React.FC<EngravingProps> = ({ art, viewBox, turn, foil, grains, className = '' }) => {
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
        .then(() => (gone ? undefined : print(canvas, { art, viewBox, turn, foil, grains })))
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
  }, [art, viewBox, turn, foil, grains]);

  return <canvas ref={ref} className={`engraving ${className}`} aria-hidden="true" />;
};
