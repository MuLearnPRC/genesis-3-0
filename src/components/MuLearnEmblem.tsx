import React from 'react';

interface MuLearnEmblemProps {
  className?: string;
  nightShift?: boolean;
}

/**
 * Stylized μLearn (μ) emblem in brushed gold & vermilion lacquer
 * designed to sit inside the hero terminal's octagonal lattice frame.
 */
export const MuLearnEmblem: React.FC<MuLearnEmblemProps> = ({
  className = '',
  nightShift = true,
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="μLearn μ emblem"
    >
      <defs>
        <linearGradient id="muGoldLeaf" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#F5CFAB" />
          <stop offset="50%" stopColor="#F29B7E" />
          <stop offset="100%" stopColor="#6EC7CF" />
        </linearGradient>

        <linearGradient id="muVermilionInlay" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#489BA3" />
          <stop offset="55%" stopColor="#F29B7E" />
          <stop offset="100%" stopColor="#DCD0EE" />
        </linearGradient>

        <radialGradient id="muEmblemAura" cx="50%" cy="50%" r="48%">
          <stop
            offset="0%"
            stopColor={nightShift ? '#6EC7CF' : '#F29B7E'}
            stopOpacity={nightShift ? '0.32' : '0.26'}
          />
          <stop offset="62%" stopColor="#489BA3" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0D1B24" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient glow inside octagon */}
      <circle cx="60" cy="60" r="54" fill="url(#muEmblemAura)" />

      {/* Subtle inner octagonal ring */}
      <polygon
        points="60,12 94,26 108,60 94,94 60,108 26,94 12,60 26,26"
        stroke="url(#muGoldLeaf)"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        fill="none"
      />

      {/* Calligraphic & geometric μ glyph (left stem + sweeping bowl + right stem + tail) */}
      <path
        d="M 33 27
           L 46 27
           L 46 61
           C 46 72, 51 77, 60 77
           C 69 77, 74 71, 74 60
           L 74 27
           L 87 27
           L 87 72
           C 87 78, 89 81, 93 81
           C 95 81, 96.5 80.3, 98 79.4
           L 100 88.2
           C 97 90.2, 93.2 91.2, 89.2 91.2
           C 81.8 91.2, 76.8 87.2, 75.2 80.5
           C 70.6 85.6, 64.2 88.2, 56.8 88.2
           C 51.8 88.2, 47.6 86.6, 44.6 83.6
           L 44.6 100
           L 33 100
           Z"
        fill="url(#muVermilionInlay)"
        stroke="url(#muGoldLeaf)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
        transform="translate(0, -1)"
      />

      {/* Crisp inner gold highlight stroke for calligraphic depth */}
      <path
        d="M 39.5 31 L 39.5 94 M 80.5 31 L 80.5 67 C 80.5 80, 84.5 85.5, 93 85.5"
        stroke="#F5CFAB"
        strokeOpacity="0.62"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};
