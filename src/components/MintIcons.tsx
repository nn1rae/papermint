import React from 'react';

/** A leaf from 0 0 up to 0 -24. The veins are cut out of it, like the lines on a coin. */
const LEAF =
  'M0 0Q6.5 -2.1 7.3 -4.2L6.5 -4.4Q9.3 -5.6 8.9 -7.8L7.7 -8Q9.9 -9.1 8.9 -11.3L7.6 -11.5Q9 -12.7 7.8 -14.8L6.3 -15Q7.1 -16.2 5.7 -18.3L4.4 -18.5Q4.4 -19.7 3.1 -21.8L1.8 -22L0-24L-1.8 -22L-3.1 -21.8Q-4.4 -19.7 -4.2 -18.8L-4.4 -18.5L-5.7 -18.3Q-7.1 -16.2 -6.2 -15.3L-6.3 -15L-7.8 -14.8Q-9 -12.7 -7.5 -11.8L-7.6 -11.5L-8.9 -11.3Q-9.9 -9.1 -7.8 -8.2L-7.7 -8L-8.9 -7.8Q-9.3 -5.6 -6.6 -4.7L-6.5 -4.4L-7.3 -4.2Q-6.5 -2.1 -3.2 -1.2zM-.6-1.4L0-20.6L.6-1.4zM0.5 -4.8L5.9 -8.4L0.5 -5.9zM-0.5 -4.8L-5.9 -8.4L-0.5 -5.9zM0.5 -8.6L5.9 -12.2L0.5 -9.7zM-0.5 -8.6L-5.9 -12.2L-0.5 -9.7zM0.5 -12.5L5 -16.1L0.5 -13.6zM-0.5 -12.5L-5 -16.1L-0.5 -13.6zM0.5 -15.8L3.5 -19.4L0.5 -16.9zM-0.5 -15.8L-3.5 -19.4L-0.5 -16.9z';

/** The mint mark: a sprig of three leaves in one colour, for any size. */
export const MintLogo: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    fill="currentColor"
    fillRule="evenodd"
    role="img"
    aria-label="PaperMint logo: a sprig of mint"
    data-mint-logo
    className="mint-logo"
  >
    <path d={LEAF} transform="translate(24 27) scale(1.1)" />
    <path d={LEAF} transform="translate(21.8 31.6) rotate(-74) scale(.86)" />
    <path d={LEAF} transform="translate(26.2 31.6) rotate(74) scale(.86)" />
    <path d="M22.8 27.6h2.4c-.4 7 .2 12.6 2 18.2l-3 .7c-1.6-6-1.9-12-1.4-18.9z" />
  </svg>
);

/** One loose leaf */
export const MintLeaf: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg viewBox="-12 -25 24 26" width={size} height={size} fill="currentColor" fillRule="evenodd" aria-hidden="true">
    <path d={LEAF} />
  </svg>
);

/** A mug of hot mint tea, for the bar at the top */
export const TeaMug: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="tea-mug"
  >
    <path d="M4 10h12v7.5a3.5 3.5 0 0 1-3.5 3.5h-5A3.5 3.5 0 0 1 4 17.5zM16 12h2a2.8 2.8 0 0 1 0 5.6h-2" />
    <path className="tea-mug__steam" d="M7.5 6.5q-2-2 0-4M12 6.5q-2-2 0-4" />
  </svg>
);
