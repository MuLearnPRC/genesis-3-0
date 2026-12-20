import React from 'react';
import './retro.css';

/**
 * Lightweight static printed-paper grain overlay matching the subtle poster
 * stock texture. Uses a tiny cached CSS tile (no live full-screen feTurbulence
 * filter or mix-blend-mode: multiply) so Android Chrome/Brave and iOS Safari
 * never suffer GPU tile clipping or frame drops.
 */
export const PaperTexture: React.FC<{ className?: string; opacity?: number }> = ({
  className = '',
  opacity = 0.06,
}) => (
  <div
    className={`retro-paper-grain ${className}`.trim()}
    style={{ opacity }}
    aria-hidden="true"
  />
);
