import React, { useCallback, useMemo } from 'react';
import { dim, flat, glow, ground, readDrawing, rosette, shaded, stroke, type Cover } from './artKit';
import { COVERS } from './covers';
import type { Run } from '../engine/engrave';
import { Engraving } from './Engraving';

/** A sealed envelope, for a case that has no picture of its own */
const ENVELOPE: Cover = {
  art: [
    ground(70), glow(150, 100, 170, 120, 0.8), dim(150, 190, 130, 16, 0.9),
    shaded('M40 56H260V184H40z', 214, 'side', 0.5), flat('M40 184L128 116H172L260 184z', 236), flat('M40 56L150 142L260 56z', 250),
    stroke('M40 56L150 142L260 56M40 184L120 122M260 184L180 122M40 56H260V184H40z', 20, 2.4),
    shaded('M122 128a28 28 0 1 0 56 0a28 28 0 1 0-56 0z', 60, 'ball', 0.8),
    `<g transform="translate(150 128)">${rosette(19, 5, 8, 0.24, 'fill="none" stroke="#fff" stroke-width="1.6"', 120)}</g>`,
  ].join(''),
  piece: [92, 104, 118, 48, -3],
};

/** The same lines, turned back round the middle of the piece together with its drawing */
function turnBack(grains: Cover['grains'], [x, y, width, height, tilt]: Cover['piece']) {
  const [midX, midY, angle] = [x + width / 2, y + height / 2, (tilt * Math.PI) / 180];
  const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
  const turned = (run: Run): Run => (a, b, fine) =>
    run(midX + (a - midX) * cos - (b - midY) * sin, midY + (a - midX) * sin + (b - midY) * cos, fine);
  return grains?.map((grain) => grain && ([turned(grain[0]), ...(grain[1] ? [turned(grain[1])] : [])] as [Run, Run?]));
}

/** A case that lies under the picture, in the pile */
export interface CaseBelow {
  caseId: string;
  /** The class with the paper of that case */
  paper: string;
}

/** Whether a part of the one hole lies over the other. They are turned too little to matter. */
const overlap = ([x, y, width, height]: Cover['piece'], [x2, y2, width2, height2]: Cover['piece']) =>
  x < x2 + width2 && x2 < x + width && y < y2 + height2 && y2 < y + height;

/**
 * What shows through the hole: the picture of the next case, in the place where it lies. Where its own
 * hole is under this one, the case after that shows, and so on down the pile to the desk.
 */
function LooksThrough({ hole, below: [next, ...rest] }: { hole: Cover['piece']; below: readonly CaseBelow[] }) {
  const { art, piece, turn, grains } = COVERS[next.caseId] ?? ENVELOPE;
  const [x, y, width, height, tilt] = hole;
  const place = {
    left: `${(-x / width) * 100}%`,
    top: `${(-y / height) * 100}%`,
    width: `${30000 / width}%`,
    height: `${22600 / height}%`,
    transformOrigin: `${(x + width / 2) / 3}% ${(y + height / 2) / 2.26}%`,
    // Turned back by as much as the hole is turned. Nobody lays a pile quite straight.
    rotate: `${0.7 - tilt}deg`,
  };
  return (
    <span className={`cover-picture__below ${next.paper}`} style={{ ...place, ...cutOut(piece) }}>
      <Engraving art={art} viewBox="0 0 300 226" turn={turn} grains={grains} />
      <Hole piece={piece} below={overlap(hole, piece) ? rest : []} />
    </span>
  );
}

const placeOf = ([x, y, width, height]: Cover['piece']) =>
  ({ left: `${x / 3}%`, top: `${y / 2.26}%`, width: `${width / 3}%`, height: `${height / 2.26}%` });

/** The picture with the hole cut out of it */
function cutOut([x, y, width, height, tilt]: Cover['piece']) {
  const [sin, cos] = [Math.sin((tilt * Math.PI) / 180), Math.cos((tilt * Math.PI) / 180)];
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([a, b]) => {
    const [dx, dy] = [(a * width) / 2, (b * height) / 2];
    return `${(x + width / 2 + dx * cos - dy * sin) / 3}% ${(y + height / 2 + dx * sin + dy * cos) / 2.26}%`;
  });
  return { '--cut': `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${corners.join(', ')})` } as React.CSSProperties;
}

const Hole: React.FC<{ piece: Cover['piece']; below: readonly CaseBelow[] }> = ({ piece, below }) => (
  <span className="cover-picture__hole" style={{ ...placeOf(piece), rotate: `${piece[4]}deg` }}>
    {below.length > 0 && <LooksThrough hole={piece} below={below} />}
  </span>
);

const DESK: readonly CaseBelow[] = [];

/**
 * The picture on a case. A piece is missing from it until the player finishes the case. Then the
 * piece comes back, printed in the player's own violet ink.
 */
export const CoverPicture = React.memo(function CoverPicture({ caseId, solved, below = DESK }: {
  caseId: string;
  solved: boolean;
  /** The cases under it, from the top of the pile. Without them, the hole shows the desk. */
  below?: readonly CaseBelow[];
}) {
  const cover = COVERS[caseId] ?? ENVELOPE;
  const { art, piece, turn, grains } = cover;
  const pieceGrains = useMemo(() => solved ? turnBack(grains, piece) : undefined, [solved, grains, piece]);
  const [x, y, width, height, tilt] = piece;
  const pieceArt = useCallback(
    () => `<g transform="rotate(${-tilt} ${x + width / 2} ${y + height / 2})">${readDrawing(art)}</g>`,
    [art, tilt, x, y, width, height]
  );
  return (
    <span className={solved ? 'cover-picture' : 'cover-picture cover-picture--cut'} style={solved ? undefined : cutOut(piece)}>
      <Engraving art={art} viewBox="0 0 300 226" turn={turn} grains={grains} />
      <Hole piece={piece} below={solved ? DESK : below} />
      {solved && (
        // Turned back by as much as its strip is turned, so that it meets the lines around it, or nearly.
        <span className="cover-picture__piece" style={{ ...placeOf(piece), rotate: `${tilt + 1.2}deg` }}>
          <Engraving
            art={pieceArt}
            viewBox={`${x} ${y} ${width} ${height}`}
            turn={turn}
            grains={pieceGrains}
          />
        </span>
      )}
    </span>
  );
});
