import React from 'react';

/**
 * Geometric editorial avatar portraits drawn purely in SVG code for interviewees.
 */
export const PersonPortraitSvg: React.FC<{
  variant: 1 | 2 | 3 | 4 | 5 | 6;
  inverted?: boolean;
}> = ({ variant, inverted = false }) => {
  const fg = inverted ? '#ffffff' : '#131313';
  const bg = inverted ? '#131313' : '#ffffff';
  const hi = variant % 2 === 0 ? '#5200ff' : '#3cffd0';

  return (
    <svg
      viewBox="0 0 88 88"
      width="68"
      height="68"
      aria-hidden="true"
      style={{
        borderRadius: '50%',
        border: `2px solid ${fg}`,
        backgroundColor: bg,
        flexShrink: 0,
      }}
    >
      {/* Shoulders */}
      <path d="M14 86 C14 63, 74 63, 74 86 Z" fill={fg} />
      {/* Collar detail */}
      <polygon points="36,66 44,78 52,66" fill={hi} />
      {/* Head */}
      <circle cx="44" cy="36" r="17" fill={fg} />
      {/* Distinct Editorial Hair / Glasses / Geometry per variant */}
      {variant === 1 && (
        <>
          <rect x="29" y="32" width="12" height="8" rx="2" fill={bg} />
          <rect x="47" y="32" width="12" height="8" rx="2" fill={bg} />
          <line x1="41" y1="36" x2="47" y2="36" stroke={bg} strokeWidth="2" />
        </>
      )}
      {variant === 2 && (
        <>
          <path d="M25 34 C25 14, 63 14, 63 34 L59 26 L29 26 Z" fill={hi} />
          <circle cx="38" cy="37" r="2.2" fill={bg} />
          <circle cx="50" cy="37" r="2.2" fill={bg} />
        </>
      )}
      {variant === 3 && (
        <>
          <rect x="27" y="18" width="34" height="9" rx="4" fill={hi} />
          <circle cx="38" cy="36" r="2.2" fill={bg} />
          <circle cx="50" cy="36" r="2.2" fill={bg} />
          <path d="M36 45 Q44 49 52 45" stroke={bg} strokeWidth="2" fill="none" />
        </>
      )}
      {variant >= 4 && (
        <>
          <circle cx="38" cy="35" r="2.5" fill={bg} />
          <circle cx="50" cy="35" r="2.5" fill={bg} />
          <line x1="38" y1="44" x2="50" y2="44" stroke={hi} strokeWidth="2.5" />
        </>
      )}
    </svg>
  );
};

export const CertificateSealSvg: React.FC = () => (
  <svg
    viewBox="0 0 80 80"
    width="64"
    height="64"
    aria-hidden="true"
    style={{ margin: '0 auto 12px', display: 'block' }}
  >
    <circle cx="40" cy="40" r="36" fill="none" stroke="#131313" strokeWidth="2.5" />
    <circle cx="40" cy="40" r="29" fill="none" stroke="#131313" strokeWidth="1" strokeDasharray="3 3" />
    <polygon points="40,18 46,32 61,32 49,41 53,56 40,47 27,56 31,41 19,32 34,32" fill="#131313" />
  </svg>
);
