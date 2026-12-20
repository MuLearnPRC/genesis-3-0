import React from 'react';
import './retro.css';

interface EditionBurstProps {
  edition?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Irregular comic-style Sky Blue (#65BCEB) starburst carrying the "3.0"
 * edition marker, positioned overlapping the lower-right of GENESIS.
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
    <svg viewBox="0 0 140 130" className="edition-burst-svg" aria-hidden="true">
      {/* Dark comic offset shadow */}
      <path
        transform="translate(4, 4)"
        fill="#090909"
        d="M72 4 L83 34 L106 14 L98 44 L132 34 L108 60 L138 72 L106 80 L126 108 L94 94 L92 126 L72 100 L54 126 L50 96 L18 110 L36 80 L6 74 L34 58 L10 34 L44 42 L38 10 L62 34 Z"
      />
      {/* Sky blue jagged starburst */}
      <path
        fill="#65BCEB"
        stroke="#090909"
        strokeWidth="3.5"
        strokeLinejoin="round"
        d="M72 4 L83 34 L106 14 L98 44 L132 34 L108 60 L138 72 L106 80 L126 108 L94 94 L92 126 L72 100 L54 126 L50 96 L18 110 L36 80 L6 74 L34 58 L10 34 L44 42 L38 10 L62 34 Z"
      />
    </svg>
    <span className="edition-burst-text">{edition}</span>
  </span>
);
