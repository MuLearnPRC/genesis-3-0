import React from 'react';
import { HyveMark } from './HyveMark';
import './retro.css';

interface MuLearnMarkProps {
  className?: string;
  tone?: 'white' | 'ink';
}

/**
 * Co-organiser brand lockup: μLearn PRC × HYVE (black vector SVG).
 */
export const MuLearnMark: React.FC<MuLearnMarkProps> = ({
  className = '',
  tone = 'white',
}) => (
  <span
    className={`mulearn-mark is-${tone} ${className}`.trim()}
    role="img"
    aria-label="μLearn PRC × HYVE"
  >
    <span className="mulearn-mark-brand" aria-hidden="true">
      <span className="mulearn-mark-main">μLearn</span>
      <span className="mulearn-mark-sub">PRC</span>
    </span>
    <span className="mulearn-mark-sep" aria-hidden="true">×</span>
    <HyveMark className="mulearn-mark-hyve" />
  </span>
);
