import React from 'react';
import {
  OFFICIAL_BURST_PATH,
  OFFICIAL_BURST_VIEWBOX,
  OFFICIAL_EDITION_FACE_PATH,
  OFFICIAL_EDITION_SHADOW_PATH,
  OFFICIAL_EDITION_VIEWBOX,
} from './wordmarkPaths';
import './retro.css';

interface EditionBurstProps {
  edition?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official irregular comic-style Sky Blue (#65BCEB) starburst traced directly
 * from the GENESIS 3.0 brand PNG, carrying the traced vector "3.0" mark.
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
    </svg>
    <svg
      viewBox={OFFICIAL_EDITION_VIEWBOX}
      className="edition-burst-mark"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <path
        className="edition-burst-mark-shadow"
        fill="#090909"
        fillRule="evenodd"
        d={OFFICIAL_EDITION_SHADOW_PATH}
      />
      <path
        className="edition-burst-mark-face"
        fill="#FFF0C5"
        fillRule="evenodd"
        d={OFFICIAL_EDITION_FACE_PATH}
      />
    </svg>
  </span>
);
