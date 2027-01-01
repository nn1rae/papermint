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

/**
 * The picture on a case. A piece is missing from it until the player finishes the case. Then the
 * piece comes back, printed in the player's own violet ink.
 */
export const CoverPicture = React.memo(function CoverPicture({ caseId, solved }: {
  caseId: string;
  solved: boolean;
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
      <span className="cover-picture__hole" style={{ ...placeOf(piece), rotate: `${tilt}deg` }} />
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
