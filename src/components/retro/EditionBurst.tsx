import React from 'react';
import { OFFICIAL_BURST_PATH, OFFICIAL_BURST_VIEWBOX } from './wordmarkPaths';
import './retro.css';

interface EditionBurstProps {
  edition?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official irregular comic-style Sky Blue (#65BCEB) starburst traced directly
 * from the GENESIS 3.0 brand PNG, carrying a crisp outlined vector-text "3.0"
 * mark centered mathematically inside the burst with a matching down-right shadow.
 */
export const EditionBurst: React.FC<EditionBurstProps> = ({
  edition = '3.0',
  className = '',
  size = 'md',
}) => (
  <span
    className={`edition-burst is-${size} ${className}`.trim()}
    role="img"
    aria-label={`Edition ${edition}`}
  >
    <svg viewBox={OFFICIAL_BURST_VIEWBOX} className="edition-burst-svg" aria-hidden="true">
      {/* Dark comic offset shadow */}
      <path className="edition-burst-shadow" transform="translate(5, 5)" fill="#090909" d={OFFICIAL_BURST_PATH} />
      {/* Sky blue jagged starburst */}
      <path
        className="edition-burst-fill"
        fill="#65BCEB"
        stroke="#090909"
        strokeWidth="4.2"
        strokeLinejoin="round"
        d={OFFICIAL_BURST_PATH}
      />
      {/* Clean outlined display "3.0" centered in the starburst */}
      <g className="edition-burst-mark" transform="translate(91.5, 92) rotate(5)">
        <text
          className="edition-burst-text is-shadow"
          x="3.5"
          y="3.5"
          dy="0.33em"
          textAnchor="middle"
          paintOrder="stroke fill"
        >
          {edition}
        </text>
        <text
          className="edition-burst-text is-face"
          x="0"
          y="0"
          dy="0.33em"
          textAnchor="middle"
          paintOrder="stroke fill"
        >
          {edition}
        </text>
      </g>
    </svg>
  </span>
);
