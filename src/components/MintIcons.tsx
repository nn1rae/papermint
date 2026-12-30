import React, { useId } from 'react';

/**
 * Tailored mint blade anchored at its base (0, 0), tapering cleanly to (0, -37).
 * Split into sunlit left and burnished right halves so the central ridge catches the light.
 */
const LEAF_LEFT =
  'M0 -37C-2 -33.2-4.2 -29.6-5.4 -26.2C-7.6 -24-9.4 -20.6-9.6 -16.8C-11.6 -14.2-12.4 -10.2-11.4 -6.6C-12.2 -3.4-10.6 .4-6.8 2C-4 3-1.6 2.2 0 .2Z';
const LEAF_RIGHT =
  'M0 -37C2 -33.2 4.2 -29.6 5.4 -26.2C7.6 -24 9.4 -20.6 9.6 -16.8C11.6 -14.2 12.4 -10.2 11.4 -6.6C12.2 -3.4 10.6 .4 6.8 2C4 3 1.6 2.2 0 .2Z';
const LEAF_OUTLINE =
  'M0 -37C-2 -33.2-4.2 -29.6-5.4 -26.2C-7.6 -24-9.4 -20.6-9.6 -16.8C-11.6 -14.2-12.4 -10.2-11.4 -6.6C-12.2 -3.4-10.6 .4-6.8 2C-4 3-1.6 2.2 0 .2C1.6 2.2 4 3 6.8 2C10.6 .4 12.2 -3.4 11.4 -6.6C12.4 -10.2 11.6 -14.2 9.6 -16.8C9.4 -20.6 7.6 -24 5.4 -26.2C4.2 -29.6 2 -33.2 0 -37Z';
const STEM =
  'M27.8 45.2C26.6 50.8 24.4 55.4 20.6 59C22.4 59.6 24 58.8 25.2 57.2C28.2 53.2 29.8 49 30.2 45Z';
const VEINS_LEFT =
  'M-.6 -5.8C-3.8 -7.8-6.6 -10.8-8.6 -14M-.6 -14.4C-3.8 -16.4-6.2 -19.4-7.6 -22.6M-.4 -23C-2.4 -24.6-4 -26.6-4.8 -28.8';
const VEINS_RIGHT =
  'M.6 -5.8C3.8 -7.8 6.6 -10.8 8.6 -14M.6 -14.4C3.8 -16.4 6.2 -19.4 7.6 -22.6M.4 -23C2.4 -24.6 4 -26.6 4.8 -28.8';
const RIM_CATCH =
  'M-.3 -36.5C-2.2 -32.8-4.2 -29.4-5.3 -26.2C-7.3 -24-8.9 -20.8-9.1 -17.2';

const Blade: React.FC<{ litId: string; shdId: string; bevelId: string }> = ({
  litId,
  shdId,
  bevelId,
}) => (
  <>
    <path d={LEAF_LEFT} fill={`url(#${litId})`} />
    <path d={LEAF_RIGHT} fill={`url(#${shdId})`} />
    <path d={LEAF_OUTLINE} fill="none" stroke={`url(#${bevelId})`} strokeWidth="0.95" strokeLinejoin="round" />
    <path d="M-.2 .8L0 -35.8L.8 .8Z" fill="#fff8cf" opacity="0.92" />
    <path d={VEINS_LEFT} fill="none" stroke="#693b04" strokeWidth="1.15" strokeLinecap="round" opacity="0.62" />
    <path d={VEINS_RIGHT} fill="none" stroke="#fff4be" strokeWidth="1.05" strokeLinecap="round" opacity="0.82" />
    <path d={RIM_CATCH} fill="none" stroke="#fffbe0" strokeWidth="1" strokeLinecap="round" opacity="0.9" />
  </>
);

/** The mint mark: a tailored 24k golden sprig of mint, for any size. */
export const MintLogo: React.FC<{ size?: number; shade?: boolean }> = ({ size = 36, shade = false }) => {
  const id = useId();
  const litId = `${id}-lit`;
  const shdId = `${id}-shd`;
  const subId = `${id}-sub`;
  const stemId = `${id}-stem`;
  const bevelId = `${id}-bevel`;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role={shade ? undefined : 'img'}
      aria-label={shade ? undefined : 'PaperMint logo: a golden sprig of mint'}
      aria-hidden={shade ? 'true' : undefined}
      data-mint-logo={shade ? undefined : ''}
      className="mint-logo"
    >
      {shade ? (
        <g fill="currentColor">
          <path d={STEM} />
          <path d={LEAF_OUTLINE} transform="translate(26.2 45.6) rotate(-48) scale(.74)" />
          <path d={LEAF_OUTLINE} transform="translate(30.2 45.2) rotate(24) scale(1.06)" />
        </g>
      ) : (
        <>
          <defs>
            <linearGradient id={litId} x1="5%" y1="0%" x2="92%" y2="96%">
              <stop offset="0%" stopColor="#fff9d6" />
              <stop offset="28%" stopColor="#ffdc6b" />
              <stop offset="68%" stopColor="#e49f22" />
              <stop offset="100%" stopColor="#9e6009" />
            </linearGradient>
            <linearGradient id={shdId} x1="8%" y1="4%" x2="94%" y2="96%">
              <stop offset="0%" stopColor="#e8ad32" />
              <stop offset="46%" stopColor="#b57210" />
              <stop offset="100%" stopColor="#5c3403" />
            </linearGradient>
            <linearGradient id={subId} x1="4%" y1="6%" x2="94%" y2="94%">
              <stop offset="0%" stopColor="#ffe382" />
              <stop offset="50%" stopColor="#cc8718" />
              <stop offset="100%" stopColor="#6b3e05" />
            </linearGradient>
            <linearGradient id={stemId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe27a" />
              <stop offset="100%" stopColor="#734406" />
            </linearGradient>
            <linearGradient id={bevelId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffbe0" />
              <stop offset="45%" stopColor="#ffdc6b" />
              <stop offset="100%" stopColor="#5c3403" />
            </linearGradient>
          </defs>
          <path d={STEM} fill={`url(#${stemId})`} />
          <g transform="translate(26.2 45.6) rotate(-48) scale(.74)">
            <Blade litId={litId} shdId={subId} bevelId={bevelId} />
          </g>
          <g transform="translate(30.2 45.2) rotate(24) scale(1.06)">
            <path d={LEAF_OUTLINE} fill="#050816" opacity="0.48" transform="translate(-1.4 1.8)" />
            <Blade litId={litId} shdId={shdId} bevelId={bevelId} />
          </g>
          <path
            d="M46.2 5.2Q46.55 9.05 50.4 9.4Q46.55 9.75 46.2 13.6Q45.85 9.75 42 9.4Q45.85 9.05 46.2 5.2Z"
            fill="#fffbe0"
          />
        </>
      )}
    </svg>
  );
};

/** A mug of hot mint tea, for the bar at the top. When it is `away`, only its coaster is left. */
export const TeaMug: React.FC<{ size?: number; away?: boolean }> = ({ size = 20, away }) => (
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
    {away ? (
      <circle cx="12" cy="12" r="8.5" strokeDasharray="3.3 3.4" />
    ) : (
      <>
        <path d="M4 10h12v7.5a3.5 3.5 0 0 1-3.5 3.5h-5A3.5 3.5 0 0 1 4 17.5zM16 12h2a2.8 2.8 0 0 1 0 5.6h-2" />
        <path className="tea-mug__steam" d="M7.5 6.5q-2-2 0-4M12 6.5q-2-2 0-4" />
      </>
    )}
  </svg>
);
