import React from 'react';
import { prefersLowGraphics } from '../engine/motion';
import { rosette } from './artKit';

const NET = [
  `<g opacity="0.5">${rosette(384, 15, 14, 0.2, 'fill="none" stroke="#5d86b8" stroke-width="0.8"', 460)}</g>`,
  `<g opacity="0.42">${rosette(292, 15, 10, 0.3, 'fill="none" stroke="#e3cb96" stroke-width="0.8"', 460)}</g>`,
].join('');

/** The lamp follows the mouse or the finger, except on a slow device. */
const moveLamp = (e: React.PointerEvent<HTMLElement>) => {
  if (prefersLowGraphics()) return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--lamp-x', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--lamp-y', `${e.clientY - box.top}px`);
};

/** The front of the office, printed like a banknote. Under the lamp it asks SAYS WHO? */
export const Masthead: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className = '',
  children,
}) => (
  <header className={`home__head ${className}`} onPointerDown={moveLamp} onPointerMove={moveLamp}>
    <div className="masthead__print" aria-hidden="true">
      <svg
        viewBox="-417 -330 835 700"
        preserveAspectRatio="xMidYMid slice"
        dangerouslySetInnerHTML={{ __html: NET }}
      />
      <div className="masthead__lamp">
        <div className="masthead__hidden">
          {Array.from({ length: 26 }, (_, row) => (
            <span key={row}>{'SAYS WHO? '.repeat(14)}</span>
          ))}
        </div>
      </div>
    </div>
    {children}
  </header>
);

/** The name of the firm, engraved in small capitals. It still reads as one word. */
export const GoldName: React.FC = () => (
  <>
    P<small>aper</small>M<small>int</small>
  </>
);
