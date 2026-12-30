import React, { useEffect, useMemo, useRef } from 'react';
import { PLAYABLE_CASES } from '../activeCase';
import { readCareer } from '../engine/career';
import { loadCaseResults, loadCompletedCaseIds } from '../engine/caseSelector';
import { prefersReducedMotion } from '../engine/motion';
import type { Look } from '../engine/types';
import { flat, glow, shaded, stroke } from './artKit';
import { ARCHIVE_KEY, COLLEAGUES } from './colleagueArt';
import { Engraving } from './Engraving';
import { grainsOf, portraitArt, portraitGround, type Pose } from './portraitArt';

/** Noor wears the key to the archive until it is the player's. After that the cord is empty, and nobody mentions it. */
const noorHasKey = () => !readCareer(PLAYABLE_CASES, loadCaseResults(), loadCompletedCaseIds()).archiveOpen;

/** A head and shoulders, cut in lines. It is made of simple shapes, chosen by the person's Look. */
export const Portrait: React.FC<{ look: Look; foil?: boolean }> = ({ look, foil }) => (
  <Engraving
    grains={useMemo(() => grainsOf(look), [look])}
    className="portrait"
    art={useMemo(() => {
      const ours = look.colleague && COLLEAGUES[look.colleague];
      const over = look.colleague === 'noor' && noorHasKey() ? ARCHIVE_KEY : '';
      return portraitGround(look) + portraitArt(look, { glance: ours?.gaze, over });
    }, [look])}
    viewBox={look.colleague ? '-1 16 204 247.5' : '32 25 136 165'}
    foil={foil}
  />
);

/** The meeting room, far wider than its frame, so that it fills any window */
const WALL = [
  flat('M-400-120H1000V300H-400z', 96),
  shaded('M-400-120H1000V300H-400z', 96, 'side', 0.8),
  glow(270, 70, 230, 150, 0.36),
  // The window, and the light it throws on the wall
  flat('M30 18h104v106H30z', 255),
  flat('M36 104q20-26 40-10t52-14v44H36z', 150),
  stroke('M30 18h104v106H30zM82 18v106M30 70h104', 0, 6),
  flat('M24 124h116v8H24z', 220),
  '<path d="M134 40L300 240H200L134 130z" fill="#fff" opacity="0.1"/>',
  // Files that nobody has opened for a while
  flat('M424 88h140v8H424z', 215),
  flat('M424 96h140v5H424z', 0),
  ...(
    [[430, 38, 14, 200], [446, 30, 17, 120], [465, 44, 11, 230], [478, 34, 18, 90], [498, 40, 13, 190], [513, 28, 16, 130], [531, 42, 12, 220]] as const
  ).map(
    ([x, y, width, tone]) =>
      flat(`M${x} ${y}h${width}V88h-${width}z`, tone) +
      stroke(`M${x + 2} ${y + 8}h${width - 4}M${x + 2} ${y + 13}h${width - 4}`, tone > 150 ? 40 : 230, 1.6)
  ),
].join('');
const TABLE = flat('M-400 194H1000v140H-400z', 70, 'class="ground"') + flat('M-400 194H1000v8H-400z', 245);

/** Where the person sits in the room, and how large */
const SEAT = [150, -22, 1.22] as const;

const POSES: Pose[] = ['still', 'blink', 'talk', 'read'];

/**
 * Somebody across the table. Engraved lines cannot move, so there is one picture for each face,
 * and the faces take turns.
 */
export const Sitter: React.FC<{
  look: Look;
  mood?: 'reading' | 'talking';
  /** A new one starts the face again. */
  said: string;
}> = ({ look, mood, said }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [seated, nodding] = useMemo(() => [false, true].map((nods) => grainsOf(look, nods, SEAT)), [look]);
  const faces = useMemo(() => POSES.map((pose) => ({
    pose,
    art: `${WALL}<g transform="translate(${SEAT[0]} ${SEAT[1]}) scale(${SEAT[2]})">${portraitArt(look, { pose })}</g>${TABLE}`,
  })), [look]);

  useEffect(() => {
    if (!mood || prefersReducedMotion()) return;
    const face = (pose: Pose) => ref.current?.querySelector(`.sitter__face--${pose}`);
    // Everybody reads a paper in the same way and for the same time, so the face gives nothing away.
    const show = (pose: Pose, timing: KeyframeAnimationOptions) =>
      face(pose)?.animate?.(
        [{ visibility: 'visible', easing: 'step-end' }, { visibility: 'hidden', easing: 'step-end', offset: 0.5 }, { visibility: 'hidden' }],
        timing
      );
    const reads = mood === 'reading' ? show('read', { duration: 1500, delay: 100 }) : undefined;
    const talks = show('talk', { duration: 300, iterations: 4, delay: mood === 'reading' ? 950 : 200 });
    return () => {
      reads?.cancel();
      talks?.cancel();
    };
  }, [mood, said]);

  return (
    <div ref={ref} className="sitter" aria-hidden="true">
      {faces.map(({ pose, art }) => (
        <Engraving
          key={pose}
          className={`sitter__face sitter__face--${pose}`}
          art={art}
          viewBox="132 0 280 214"
          grains={pose === 'read' ? nodding : seated}
        />
      ))}
    </div>
  );
};
