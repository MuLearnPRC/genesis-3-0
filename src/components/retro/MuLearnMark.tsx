import React from 'react';
import './retro.css';

interface MuLearnMarkProps {
  className?: string;
  tone?: 'white' | 'ink';
}

/**
 * Minimal μLearn PRC mark faithful to design.md Section 8:
 * clean rounded sans-serif "μLearn" with smaller right-aligned "PRC" beneath.
 * No enclosing badge or background plate.
 */
export const MuLearnMark: React.FC<MuLearnMarkProps> = ({
  className = '',
  tone = 'white',
}) => (
  <span
    className={`mulearn-mark is-${tone} ${className}`.trim()}
    role="img"
    aria-label="μLearn PRC"
  >
    <span className="mulearn-mark-main" aria-hidden="true">μLearn</span>
    <span className="mulearn-mark-sub" aria-hidden="true">PRC</span>
  </span>
);
