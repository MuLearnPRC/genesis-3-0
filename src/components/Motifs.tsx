import React from 'react';

interface MotifProps {
  className?: string;
  size?: number;
}

/** Folding Hand Fan (Shanzi) from Reference Image 1 */
export const FoldingFanMotif: React.FC<MotifProps> = ({ className = '', size = 96 }) => (
  <svg
    width={size}
    height={Math.round(size * 0.62)}
    viewBox="0 0 120 74"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M60 64 L8 22 A64 64 0 0 1 112 22 Z"
      fill="currentColor"
      fillOpacity="0.92"
    />
    <path
      d="M60 64 L22 34 A46 46 0 0 1 98 34 Z"
      fill="#9E1B14"
      fillOpacity="0.32"
    />
    {[24, 38, 52, 68, 82, 96].map((x) => (
      <line
        key={x}
        x1="60"
        y1="64"
        x2={x}
        y2={x < 40 || x > 80 ? 18 : 11}
        stroke="#7D1609"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />
    ))}
    <path d="M51 64 A10 10 0 0 0 69 64" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="60" cy="64" r="3" fill="#7D1609" />
  </svg>
);

/** Traditional Octagonal Lattice Frame (Chuanghua) from Reference Image 1 */
export const OctagonFrameMotif: React.FC<MotifProps> = ({ className = '', size = 84 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <polygon
      points="32,6 68,6 94,32 94,68 68,94 32,94 6,68 6,32"
      stroke="currentColor"
      strokeWidth="3.2"
      fill="none"
    />
    <polygon
      points="35,14 65,14 86,35 86,65 65,86 35,86 14,65 14,35"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    {[
      [32, 6, 35, 14],
      [68, 6, 65, 14],
      [94, 32, 86, 35],
      [94, 68, 86, 65],
      [68, 94, 65, 86],
      [32, 94, 35, 86],
      [6, 68, 14, 65],
      [6, 32, 14, 35],
    ].map(([x1, y1, x2, y2], idx) => (
      <line
        key={idx}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth="2.2"
      />
    ))}
  </svg>
);

/** Endless Knot (Pan Chang) from Reference Image 1 */
export const EndlessKnotMotif: React.FC<MotifProps> = ({ className = '', size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <g transform="translate(40,40) rotate(45) translate(-26,-26)">
      <rect x="0" y="10" width="52" height="10" rx="5" stroke="currentColor" strokeWidth="3.2" />
      <rect x="0" y="32" width="52" height="10" rx="5" stroke="currentColor" strokeWidth="3.2" />
      <rect x="10" y="0" width="10" height="52" rx="5" stroke="currentColor" strokeWidth="3.2" />
      <rect x="32" y="0" width="10" height="52" rx="5" stroke="currentColor" strokeWidth="3.2" />
      <rect x="21" y="21" width="10" height="10" fill="currentColor" />
    </g>
  </svg>
);

/** Linked Square-Hole Lucky Coins (Tongbao) from Reference Image 1 */
export const LuckyCoinsMotif: React.FC<MotifProps> = ({ className = '', size = 128 }) => (
  <svg
    width={size}
    height={Math.round(size * 0.34)}
    viewBox="0 0 160 54"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {[26, 62, 98, 134].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="27" r="22" fill="currentColor" fillOpacity="0.92" />
        <circle cx={cx} cy="27" r="18" stroke="#7D1609" strokeOpacity="0.45" strokeWidth="1.6" />
        <rect x={cx - 6} y="21" width="12" height="12" fill="#7D1609" />
      </g>
    ))}
  </svg>
);

/** Traditional Gold Ingot (Yuanbao) from Reference Image 1 */
export const GoldIngotMotif: React.FC<MotifProps> = ({ className = '', size = 64 }) => (
  <svg
    width={size}
    height={Math.round(size * 0.72)}
    viewBox="0 0 90 65"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="45" cy="22" rx="18" ry="12" fill="currentColor" />
    <path
      d="M8 22 C 20 34, 70 34, 82 22 C 80 46, 66 58, 45 58 C 24 58, 10 46, 8 22 Z"
      fill="currentColor"
    />
    <path
      d="M15 26 C 28 36, 62 36, 75 26"
      stroke="#7D1609"
      strokeOpacity="0.5"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

/** Plum Blossom Rosette from Reference Image 1 */
export const PlumRosetteMotif: React.FC<MotifProps> = ({ className = '', size = 48 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {[0, 72, 144, 216, 288].map((deg) => (
      <circle
        key={deg}
        cx={32 + Math.cos(((deg - 90) * Math.PI) / 180) * 14}
        cy={32 + Math.sin(((deg - 90) * Math.PI) / 180) * 14}
        r="11.5"
        fill="currentColor"
      />
    ))}
    <circle cx="32" cy="32" r="7" fill="#9E1B14" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <line
        key={deg}
        x1="32"
        y1="32"
        x2={32 + Math.cos((deg * Math.PI) / 180) * 12}
        y2={32 + Math.sin((deg * Math.PI) / 180) * 12}
        stroke="#FFF8EE"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
    ))}
  </svg>
);

/** Radial Starburst Firework from Reference Image 1 */
export const StarburstMotif: React.FC<MotifProps> = ({ className = '', size = 84 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {Array.from({ length: 20 }).map((_, i) => {
      const angle = (i * 18 * Math.PI) / 180;
      const inner = i % 2 === 0 ? 12 : 16;
      const outer = i % 2 === 0 ? 46 : 36;
      return (
        <line
          key={i}
          x1={50 + Math.cos(angle) * inner}
          y1={50 + Math.sin(angle) * inner}
          x2={50 + Math.cos(angle) * outer}
          y2={50 + Math.sin(angle) * outer}
          stroke="currentColor"
          strokeWidth={i % 2 === 0 ? '2.2' : '1.4'}
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="50" cy="50" r="5" fill="currentColor" />
  </svg>
);

/** Curled Auspicious Cloud (Xiangyun) from Reference Image 1 */
export const AuspiciousCloudMotif: React.FC<MotifProps> = ({ className = '', size = 120 }) => (
  <svg
    width={size}
    height={Math.round(size * 0.48)}
    viewBox="0 0 150 72"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 54 C 12 44, 22 32, 36 35 C 44 16, 74 10, 92 26 C 106 16, 134 22, 134 40 C 134 52, 120 58, 108 54 C 98 62, 76 62, 64 54 C 50 62, 28 60, 18 54 Z"
      fill="currentColor"
      fillOpacity="0.88"
    />
    <path
      d="M34 45 C 34 38, 44 37, 46 43 C 47 48, 40 50, 38 46"
      stroke="#7D1609"
      strokeOpacity="0.65"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M114 45 C 114 38, 104 37, 102 43 C 101 48, 108 50, 110 46"
      stroke="#7D1609"
      strokeOpacity="0.65"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

/** Bamboo Stalk Motif from Reference Image 1 */
export const BambooStalkMotif: React.FC<MotifProps> = ({ className = '', size = 72 }) => (
  <svg
    width={size}
    height={Math.round(size * 2.5)}
    viewBox="0 0 80 200"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {[18, 62, 106, 150].map((y) => (
      <g key={y}>
        <rect x="34" y={y} width="12" height="38" rx="2" fill="currentColor" fillOpacity="0.82" />
        <rect x="31" y={y - 3} width="18" height="4" rx="2" fill="currentColor" />
      </g>
    ))}
    <path d="M46 60 Q66 44 74 52 Q62 64 46 64 Z" fill="currentColor" />
    <path d="M46 66 Q68 62 72 72 Q58 74 46 69 Z" fill="currentColor" fillOpacity="0.8" />
    <path d="M34 104 Q14 88 6 96 Q18 108 34 108 Z" fill="currentColor" />
    <path d="M34 148 Q12 138 8 148 Q20 156 34 152 Z" fill="currentColor" fillOpacity="0.8" />
  </svg>
);
