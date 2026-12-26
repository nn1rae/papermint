import React from 'react';
import { rosette } from './artKit';

const NET = [
  `<g opacity="0.5">${rosette(384, 15, 14, 0.2, 'fill="none" stroke="#5d86b8" stroke-width="0.8"', 460)}</g>`,
  `<g opacity="0.42">${rosette(292, 15, 10, 0.3, 'fill="none" stroke="#e3cb96" stroke-width="0.8"', 460)}</g>`,
].join('');

/** The front of the office, printed like a banknote. */
export const Masthead: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className = '',
  children,
}) => (
  <header className={`home__head ${className}`}>
    <div className="masthead__print" aria-hidden="true">
      <svg
        viewBox="-417 -330 835 700"
        preserveAspectRatio="xMidYMid slice"
        dangerouslySetInnerHTML={{ __html: NET }}
      />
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
