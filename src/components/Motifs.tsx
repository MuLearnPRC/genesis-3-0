import React from 'react';

interface MotifProps {
  className?: string;
  size?: number;
}

/** Folding Hand Fan (Shanzi) with calligraphic brush ribs */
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
      stroke="#5C2012"
      strokeOpacity="0.48"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M60 64 L22 34 A46 46 0 0 1 98 34 Z"
      fill="#9E1B14"
      fillOpacity="0.32"
    />
    {[24, 38, 52, 68, 82, 96].map((x) => {
      const tipY = x < 40 || x > 80 ? 18 : 11;
      const midX = 60 + (x - 60) * 0.52;
      const midY = 64 - (64 - tipY) * 0.56;
      return (
        <path
          key={x}
          d={`M 60 64 Q ${midX + (x < 60 ? -2 : 2)} ${midY}, ${x} ${tipY}`}
          stroke="#6A1408"
          strokeOpacity="0.58"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      );
    })}
    <path d="M51 64 A10 10 0 0 0 69 64" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
    <circle cx="60" cy="64" r="3" fill="#6A1408" />
  </svg>
);

/** Traditional Octagonal Lattice Frame (Chuanghua) with rounded ink-brush corners */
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
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <polygon
      points="35,14 65,14 86,35 86,65 65,86 35,86 14,65 14,35"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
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
        strokeLinecap="round"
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

/** Curled Auspicious Cloud (Xiangyun) with ink-brush swirls */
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
      stroke="#5C2012"
      strokeOpacity="0.38"
      strokeWidth="1.6"
      strokeLinejoin="round"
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

/** Bamboo Stalk Motif with tapered sumi-e ink brush strokes */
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
        <path
          d={`M 34 ${y} Q 35.5 ${y + 19}, 34 ${y + 38} L 46 ${y + 38} Q 44.5 ${y + 19}, 46 ${y} Z`}
          fill="currentColor"
          fillOpacity="0.84"
        />
        <path
          d={`M 30 ${y - 2} Q 40 ${y - 4}, 50 ${y - 2} Q 40 ${y + 1.5}, 30 ${y - 2} Z`}
          fill="currentColor"
        />
      </g>
    ))}
    <path d="M46 60 Q66 42, 75 51 Q62 65, 46 64 Z" fill="currentColor" />
    <path d="M46 66 Q69 61, 73 72 Q58 75, 46 69 Z" fill="currentColor" fillOpacity="0.8" />
    <path d="M34 104 Q13 86, 5 95 Q18 109, 34 108 Z" fill="currentColor" />
    <path d="M34 148 Q11 136, 7 147 Q20 157, 34 152 Z" fill="currentColor" fillOpacity="0.8" />
  </svg>
);

/** Hand-brushed Japanese Sumi-e Enso (円相) Zen Ink Circle */
export const EnsoMotif: React.FC<MotifProps> = ({ className = '', size = 180 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Primary broad sumi ink sweep */}
    <path
      d="M 134 32
         C 162 50, 176 82, 168 118
         C 160 152, 128 176, 90 174
         C 52 172, 24 142, 26 102
         C 28 64, 58 34, 98 30
         C 114 28, 128 32, 138 38
         C 122 36, 108 35, 96 38
         C 62 44, 38 72, 38 104
         C 38 136, 62 162, 94 162
         C 126 162, 152 140, 156 108
         C 160 80, 148 52, 126 38 Z"
      fill="currentColor"
      fillOpacity="0.85"
    />
    {/* Dry-brush bristle trails at start & end of stroke */}
    <path
      d="M 134 30 C 146 36, 156 46, 162 58"
      stroke="currentColor"
      strokeOpacity="0.48"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M 118 32 C 128 30, 138 32, 146 37"
      stroke="currentColor"
      strokeOpacity="0.36"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M 140 42 C 154 56, 164 76, 164 98"
      stroke="currentColor"
      strokeOpacity="0.32"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/** Tapered Sumi-e Horizontal Ink Brush Sweep */
export const SumiBrushStrokeMotif: React.FC<MotifProps> = ({ className = '', size = 220 }) => (
  <svg
    width={size}
    height={Math.round(size * 0.12)}
    viewBox="0 0 240 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M 8 15
         C 48 9, 104 7, 168 10
         C 198 11.5, 220 13, 234 15
         C 214 17.5, 186 19, 144 19.5
         C 92 20, 44 19, 8 15 Z"
      fill="currentColor"
      fillOpacity="0.72"
    />
    <path
      d="M 22 18 C 76 22, 148 22, 218 17"
      stroke="currentColor"
      strokeOpacity="0.38"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);
