import React, { useEffect, useState } from 'react';
import { soundEngine } from '../engine/audio';
import type { FolderColour } from '../engine/caseSelector';
import { prefersReducedMotion } from '../engine/motion';

/** When the stamp touches the folder. Must match the filing-* delays in theme.css. */
const STAMP_HIT_MS = 1840;

const LEAVES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + 0.2;
  const reach = 190 + ((i * 7) % 5) * 28;
  return { x: Math.round(Math.cos(angle) * reach), y: Math.round(Math.sin(angle) * reach * 0.7) };
});

const INK = Array.from({ length: 16 }, (_, i) => {
  const reach = 185 + ((i * 37) % 70);
  return {
    x: Math.round(Math.cos(i * 0.4) * reach),
    y: Math.round(Math.sin(i * 0.4) * reach * 0.62),
    size: 6 + (i % 4) * 4,
  };
});

interface ReportFiledProps {
  colour: FolderColour;
  verdict: string;
  /** Who and what was filed, in one line. */
  summary: string;
  onReveal: () => void;
}

/** The player's verdict is stamped on the case folder. It never hints whether the verdict was right. */
export const ReportFiled: React.FC<ReportFiledProps> = ({
  colour,
  verdict,
  summary,
  onReveal,
}) => {
  const [skipped, setSkipped] = useState(prefersReducedMotion);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (skipped) return;
    const timers = [
      ...[620, 760, 900, 1280].map((at) =>
        window.setTimeout(() => soundEngine.playFilingPaper(), at)
      ),
      window.setTimeout(() => soundEngine.playSealReport(), STAMP_HIT_MS),
    ];
    const skip = () => setSkipped(true);
    window.addEventListener('keydown', skip);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', skip);
    };
  }, [skipped]);

  return (
    <main
      className={`filing${skipped ? ' filing--skipped' : ''}`}
      aria-labelledby="filed-title"
      onClick={() => setSkipped(true)}
    >
      <div className="filing__scene">
        <div className={`filing__folder filing__folder--${colour}`} aria-hidden="true">
          <div className="filing__back">
            <span className="filing__tab" />
          </div>
          <span className="filing__sheet" />
          <span className="filing__sheet" />
          <span className="filing__sheet" />
          <div className="filing__front" />
          {INK.map(({ x, y, size }, i) => (
            <span
              key={i}
              className="filing__ink"
              style={{ '--x': x, '--y': y, '--size': size } as React.CSSProperties}
            />
          ))}
          <div className={`filing__mark${verdict.length > 8 ? ' filing__mark--long' : ''}`}>
            <span>{verdict}</span>
          </div>
          {LEAVES.map(({ x, y }, i) => (
            <span
              key={i}
              className="filing__leaf"
              style={{ '--x': x, '--y': y } as React.CSSProperties}
            />
          ))}
          <div className="filing__stamp" />
        </div>
        <div className="filing__words">
          <h1 id="filed-title" className="display-hero">
            REPORT FILED
          </h1>
          <p className="mono-kicker">{summary}</p>
          <button type="button" className="btn-mint" onClick={onReveal}>
            REVEAL COMMITTEE DEBRIEF →
          </button>
        </div>
      </div>
    </main>
  );
};
