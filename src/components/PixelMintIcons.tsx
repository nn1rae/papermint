import React from 'react';

/**
 * Pixel-art three-leaf mint sprig logo for PaperMint.
 * Drawn on a crisp 20x20 pixel grid with shapeRendering="crispEdges".
 */
export const PixelMintLogo: React.FC<{ size?: number; className?: string }> = ({
  size = 36,
  className,
}) => (
  <svg
    viewBox="0 0 20 20"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    role="img"
    aria-label="PaperMint pixel mint leaves logo"
    data-mint-logo
    className={className}
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
  >
    {/* Top-center main serrated mint leaf */}
    {/* Dark botanical outline & shadow */}
    <rect x="10" y="1" width="2" height="1" fill="#0b4635" />
    <rect x="9" y="2" width="1" height="1" fill="#0b4635" />
    <rect x="12" y="2" width="1" height="1" fill="#0b4635" />
    <rect x="8" y="3" width="1" height="2" fill="#0b4635" />
    <rect x="13" y="3" width="1" height="2" fill="#0b4635" />
    <rect x="7" y="5" width="1" height="3" fill="#0b4635" />
    <rect x="14" y="5" width="1" height="3" fill="#0b4635" />
    <rect x="8" y="8" width="1" height="2" fill="#0b4635" />
    <rect x="13" y="8" width="1" height="2" fill="#0b4635" />
    <rect x="9" y="10" width="3" height="1" fill="#0b4635" />
    {/* Center leaf fill */}
    <rect x="10" y="2" width="2" height="1" fill="#3cffd0" />
    <rect x="9" y="3" width="4" height="2" fill="#3cffd0" />
    <rect x="8" y="5" width="6" height="3" fill="#24c99b" />
    <rect x="8" y="5" width="3" height="2" fill="#3cffd0" />
    <rect x="9" y="8" width="4" height="2" fill="#189370" />
    {/* Dewdrop & central vein */}
    <rect x="10" y="3" width="1" height="1" fill="#d9fff4" />
    <rect x="10" y="5" width="1" height="5" fill="#0f5e47" />

    {/* Left cozy angled mint leaf */}
    <rect x="3" y="6" width="3" height="1" fill="#0b4635" />
    <rect x="2" y="7" width="1" height="3" fill="#0b4635" />
    <rect x="6" y="7" width="2" height="1" fill="#0b4635" />
    <rect x="1" y="9" width="1" height="2" fill="#0b4635" />
    <rect x="2" y="11" width="2" height="1" fill="#0b4635" />
    <rect x="4" y="12" width="4" height="1" fill="#0b4635" />
    <rect x="8" y="10" width="1" height="2" fill="#0b4635" />
    {/* Left leaf fill */}
    <rect x="3" y="7" width="3" height="2" fill="#3cffd0" />
    <rect x="2" y="9" width="6" height="2" fill="#24c99b" />
    <rect x="4" y="11" width="4" height="1" fill="#189370" />
    <rect x="3" y="8" width="1" height="1" fill="#d9fff4" />
    <rect x="4" y="9" width="4" height="1" fill="#0f5e47" />

    {/* Right lower mint leaf */}
    <rect x="14" y="9" width="3" height="1" fill="#0b4635" />
    <rect x="17" y="10" width="2" height="2" fill="#0b4635" />
    <rect x="16" y="12" width="2" height="1" fill="#0b4635" />
    <rect x="12" y="13" width="4" height="1" fill="#0b4635" />
    <rect x="11" y="11" width="1" height="2" fill="#0b4635" />
    {/* Right leaf fill */}
    <rect x="13" y="10" width="4" height="2" fill="#3cffd0" />
    <rect x="12" y="11" width="4" height="2" fill="#24c99b" />
    <rect x="15" y="10" width="1" height="1" fill="#d9fff4" />
    <rect x="12" y="11" width="3" height="1" fill="#0f5e47" />

    {/* Pixel stem */}
    <rect x="9" y="11" width="2" height="3" fill="#189370" />
    <rect x="9" y="14" width="1" height="3" fill="#24c99b" />
    <rect x="8" y="17" width="2" height="1" fill="#3cffd0" />
  </svg>
);

/**
 * Compact 12x12 single pixel mint leaf emoji/tack accent.
 */
export const PixelMintLeaf: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    viewBox="0 0 12 12"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    aria-hidden="true"
    style={{ display: 'inline-block', verticalAlign: '-2px', flexShrink: 0 }}
  >
    <rect x="7" y="1" width="3" height="1" fill="#0b4635" />
    <rect x="5" y="2" width="2" height="1" fill="#0b4635" />
    <rect x="10" y="2" width="1" height="3" fill="#0b4635" />
    <rect x="3" y="3" width="2" height="1" fill="#0b4635" />
    <rect x="9" y="5" width="1" height="2" fill="#0b4635" />
    <rect x="2" y="4" width="1" height="4" fill="#0b4635" />
    <rect x="7" y="7" width="2" height="1" fill="#0b4635" />
    <rect x="3" y="8" width="4" height="1" fill="#0b4635" />

    <rect x="7" y="2" width="3" height="2" fill="#3cffd0" />
    <rect x="5" y="3" width="5" height="2" fill="#3cffd0" />
    <rect x="3" y="4" width="6" height="3" fill="#24c99b" />
    <rect x="3" y="7" width="4" height="1" fill="#189370" />
    <rect x="8" y="2" width="1" height="1" fill="#d9fff4" />
    <rect x="4" y="6" width="3" height="1" fill="#0f5e47" />
    <rect x="6" y="4" width="2" height="2" fill="#0f5e47" />
    {/* Little stem */}
    <rect x="2" y="8" width="1" height="2" fill="#24c99b" />
    <rect x="1" y="10" width="1" height="1" fill="#3cffd0" />
  </svg>
);

/**
 * Cozy Stardew-style 16x16 pixel ceramic mug of hot mint tea for the desk HUD.
 */
export const PixelMintTea: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    viewBox="0 0 16 16"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    aria-hidden="true"
    style={{ display: 'inline-block', verticalAlign: '-3px', flexShrink: 0 }}
  >
    {/* Pixel steam wisps */}
    <rect x="5" y="1" width="1" height="2" fill="#c9fff0" opacity="0.75" />
    <rect x="9" y="0" width="1" height="2" fill="#c9fff0" opacity="0.75" />
    <rect x="8" y="2" width="1" height="1" fill="#c9fff0" opacity="0.55" />
    {/* Tiny mint leaf garnish peeking over mug rim */}
    <rect x="9" y="3" width="3" height="1" fill="#3cffd0" />
    <rect x="8" y="4" width="3" height="1" fill="#24c99b" />
    {/* Ceramic cream mug body */}
    <rect x="3" y="5" width="9" height="1" fill="#f7f3e8" />
    <rect x="3" y="6" width="9" height="7" fill="#efe9d8" />
    <rect x="4" y="6" width="7" height="1" fill="#24c99b" />
    {/* Mug handle */}
    <rect x="12" y="7" width="2" height="1" fill="#f7f3e8" />
    <rect x="13" y="8" width="1" height="3" fill="#f7f3e8" />
    <rect x="12" y="11" width="2" height="1" fill="#dfd7c2" />
    {/* Little mint heart/dot motif on mug */}
    <rect x="6" y="8" width="3" height="2" fill="#24c99b" />
    <rect x="7" y="10" width="1" height="1" fill="#189370" />
    {/* Base shadow */}
    <rect x="4" y="13" width="7" height="1" fill="#c8bfaa" />
  </svg>
);

/**
 * Cozy 12x12 pixel sparkle + dew accent for headings and badges.
 */
export const PixelMintSparkle: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    viewBox="0 0 12 12"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    aria-hidden="true"
    style={{ display: 'inline-block', verticalAlign: '-1px', flexShrink: 0 }}
  >
    <rect x="5" y="1" width="1" height="2" fill="#3cffd0" />
    <rect x="5" y="8" width="1" height="2" fill="#3cffd0" />
    <rect x="1" y="5" width="2" height="1" fill="#3cffd0" />
    <rect x="8" y="5" width="2" height="1" fill="#3cffd0" />
    <rect x="4" y="4" width="3" height="3" fill="#24c99b" />
    <rect x="5" y="5" width="1" height="1" fill="#d9fff4" />
    <rect x="9" y="1" width="1" height="1" fill="#ffd600" />
    <rect x="8" y="2" width="3" height="1" fill="#ffd600" />
    <rect x="9" y="3" width="1" height="1" fill="#ffd600" />
  </svg>
);
