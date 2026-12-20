import React from 'react';
import './retro.css';

/**
 * Reusable printed-paper grain overlay matching the subtle poster stock
 * texture visible across both GENESIS 3.0 reference graphics.
 */
export const PaperTexture: React.FC<{ className?: string; opacity?: number }> = ({
  className = '',
  opacity = 0.14,
}) => (
  <svg
    className={`retro-paper-grain ${className}`.trim()}
    style={{ opacity }}
    aria-hidden="true"
    width="100%"
    height="100%"
  >
    <filter id="genesis-paper-noise">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.82"
        numOctaves="3"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#genesis-paper-noise)" />
  </svg>
);
