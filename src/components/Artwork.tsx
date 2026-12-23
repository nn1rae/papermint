import React from 'react';

/**
 * Editorial architectural & dossier vector illustration for the opening masthead
 * (strictly avoiding hacker clichés: no padlocks, matrix rain, terminals, or globes).
 */
export const EditorialDossierArt: React.FC = () => (
  <svg
    viewBox="0 0 360 220"
    width="100%"
    height="190"
    role="img"
    aria-label="Tactile paper dossier with pixel mint leaf seal and glass reference cards"
    style={{ display: 'block' }}
  >
    <rect x="8" y="8" width="344" height="204" rx="16" fill="#131716" stroke="rgba(255,255,255,0.2)" />
    {/* Stacked Warm Cotton Paper Sheets */}
    <rect x="33" y="33" width="144" height="162" rx="8" fill="#dfd8c5" />
    <rect x="28" y="28" width="144" height="162" rx="8" fill="#f8f4ea" stroke="#c8c0ab" />
    <rect x="44" y="48" width="72" height="8" fill="#151918" />
    <rect x="44" y="66" width="112" height="5" fill="#8b8577" />
    <rect x="44" y="78" width="98" height="5" fill="#8b8577" />
    <rect x="44" y="96" width="112" height="12" fill="#151918" />
    <rect x="44" y="118" width="88" height="5" fill="#8b8577" />
    <rect x="44" y="130" width="104" height="5" fill="#8b8577" />
    <rect x="44" y="154" width="52" height="18" rx="9" fill="#3cffd0" />
    {/* Mini pixel mint leaf stamp on paper */}
    <g shapeRendering="crispEdges" transform="translate(132, 148) scale(2.2)">
      <rect x="4" y="0" width="3" height="2" fill="#24c99b" />
      <rect x="2" y="2" width="5" height="3" fill="#3cffd0" />
      <rect x="1" y="4" width="4" height="2" fill="#189370" />
      <rect x="0" y="6" width="2" height="1" fill="#0b4635" />
    </g>

    {/* Cross-Reference Thread Nodes */}
    <line x1="156" y1="102" x2="226" y2="68" stroke="#3cffd0" strokeWidth="2.5" />
    <line x1="156" y1="163" x2="226" y2="148" stroke="#ffd600" strokeWidth="2.5" strokeDasharray="5 4" />

    {/* Translucent Glass Cards */}
    <rect x="216" y="34" width="116" height="68" rx="14" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.38)" strokeWidth="1.5" />
    <circle cx="236" cy="54" r="6" fill="#3cffd0" />
    <rect x="250" y="50" width="64" height="7" fill="#ffffff" />
    <rect x="230" y="72" width="84" height="5" fill="#dce5e1" />

    <rect x="216" y="118" width="116" height="72" rx="14" fill="rgba(36, 52, 47, 0.72)" stroke="rgba(60,255,208,0.5)" strokeWidth="1.5" />
    <circle cx="236" cy="146" r="6" fill="#ffd600" />
    <rect x="250" y="142" width="60" height="7" fill="#ffffff" />
    <rect x="230" y="164" width="76" height="5" fill="#c5cfcb" />
  </svg>
);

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
