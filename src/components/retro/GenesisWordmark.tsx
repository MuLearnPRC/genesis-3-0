import React, { useId } from 'react';
import { EditionBurst } from './EditionBurst';
import { WORDMARK_GLYPHS, WORDMARK_VIEWBOX } from './wordmarkPaths';
import './retro.css';

interface GenesisWordmarkProps {
  className?: string;
  showBurst?: boolean;
  showMeshInside?: boolean;
  compact?: boolean;
  fill?: string;
}

/**
 * Official GENESIS 3.0 wordmark rendered from pure vector cubic-Bezier paths
 * traced directly from the supplied high-resolution official brand PNG.
 * Uses warm cream (#FFF0C5) fill (or custom compact navbar fill), subtle
 * internal warped mesh lines, and a crisp near-black (#090909) offset shadow.
 */
export const GenesisWordmark: React.FC<GenesisWordmarkProps> = ({
  className = '',
  showBurst = true,
  showMeshInside = true,
  compact = false,
  fill = '#FFF0C5',
}) => {
  const uid = useId().replace(/:/g, '');
  const shadowOffset = compact ? 7 : 11;

  return (
    <span className={`genesis-wordmark-wrap ${compact ? 'is-compact' : ''} ${className}`.trim()}>
      <svg
        className="genesis-wordmark-svg"
        viewBox={WORDMARK_VIEWBOX}
        role="img"
        aria-label="GENESIS"
        fill="none"
      >
        <defs>
          <clipPath id={`genesis-clip-${uid}`}>
            {WORDMARK_GLYPHS.map((g) => (
              <path key={g.id} d={g.d} fillRule="evenodd" />
            ))}
          </clipPath>
          <pattern
            id={`genesis-mesh-${uid}`}
            width="84"
            height="84"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 22 Q 21 10 42 22 T 84 22 M 0 56 Q 21 68 42 56 T 84 56 M 24 0 Q 34 21 24 42 T 24 84 M 62 0 Q 52 21 62 42 T 62 84"
              fill="none"
              stroke="rgba(168, 72, 42, 0.22)"
              strokeWidth="1.8"
            />
          </pattern>
        </defs>

        {/* Thick near-black offset extrusion shadow */}
        <g transform={`translate(${shadowOffset}, ${shadowOffset})`} fill="#090909">
          {WORDMARK_GLYPHS.map((g) => (
            <path key={`s-${g.id}`} d={g.d} fillRule="evenodd" />
          ))}
        </g>

        {/* Official traced lettering fill with crisp dark contour */}
        <g
          fill={fill}
          stroke="#090909"
          strokeWidth={compact ? 8 : 5.5}
          strokeLinejoin="round"
        >
          {WORDMARK_GLYPHS.map((g) => (
            <path key={`f-${g.id}`} d={g.d} fillRule="evenodd" />
          ))}
        </g>

        {/* Subtle warped mesh lines printed inside the cream letters */}
        {showMeshInside && (
          <rect
            x="0"
            y="0"
            width="1605"
            height="388"
            fill={`url(#genesis-mesh-${uid})`}
            clipPath={`url(#genesis-clip-${uid})`}
          />
        )}
      </svg>

      {showBurst && <EditionBurst className="genesis-wordmark-burst" />}
    </span>
  );
};
