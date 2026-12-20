import React, { useId } from 'react';
import { EditionBurst } from './EditionBurst';
import './retro.css';

interface GenesisWordmarkProps {
  className?: string;
  showBurst?: boolean;
  showMeshInside?: boolean;
  compact?: boolean;
  fill?: string;
}

/**
 * Hand-crafted custom vector lettering recreating the distinctive bulbous,
 * psychedelic interlocking "GENESIS" wordmark from the official posters.
 * Uses warm cream (#FFF0C5) fills, faint internal warped mesh lines, and a
 * thick hard near-black (#090909) offset shadow extrusion.
 */
const GLYPH_PATHS: ReadonlyArray<{ id: string; d: string }> = [
  // G: plump C-curve with bold inward right bar & sturdy baseline foot
  {
    id: 'g',
    d: 'M 171 96 C 171 42, 134 18, 92 18 C 40 18, 12 66, 12 132 C 12 198, 44 242, 96 242 C 124 242, 146 226, 158 206 L 158 236 L 178 236 L 178 122 L 104 122 L 104 148 L 146 148 C 142 178, 126 196, 102 196 C 72 196, 56 170, 56 132 C 56 90, 72 64, 98 64 C 120 64, 132 76, 136 98 L 171 96 Z',
  },
  // e (1): chunky organic bean with tilted eye counter & crisp right pinch
  {
    id: 'e1',
    d: 'M 284 22 C 228 22, 190 66, 190 132 C 190 202, 228 242, 286 242 C 330 242, 362 214, 366 172 L 322 162 C 318 184, 304 196, 284 196 C 258 196, 240 178, 238 150 L 366 122 C 366 64, 332 22, 284 22 Z M 238 118 C 242 84, 260 66, 284 66 C 308 66, 322 82, 324 102 L 238 118 Z',
  },
  // n: tall rounded left stem flaring cleanly into a plump lower-right lobe
  {
    id: 'n',
    d: 'M 378 236 L 424 236 L 424 114 C 424 88, 438 72, 458 72 C 476 72, 488 86, 488 112 L 488 164 C 488 206, 502 242, 536 242 L 548 242 L 548 200 C 538 198, 534 186, 534 166 L 534 106 C 534 52, 504 20, 462 20 C 440 20, 424 30, 414 48 L 414 26 L 378 26 L 378 236 Z',
  },
  // e (2): plump oval companion leaning gently with smiling crescent counter
  {
    id: 'e2',
    d: 'M 642 22 C 586 22, 548 66, 548 132 C 548 202, 586 242, 644 242 C 688 242, 720 214, 724 172 L 680 162 C 676 184, 662 196, 642 196 C 616 196, 598 178, 596 150 L 724 122 C 724 64, 690 22, 642 22 Z M 596 118 C 600 84, 618 66, 642 66 C 666 66, 680 82, 682 102 L 596 118 Z',
  },
  // s (1): bold double-bellied psychedelic S
  {
    id: 's1',
    d: 'M 812 20 C 762 20, 728 50, 728 92 C 728 134, 756 152, 800 158 C 824 162, 834 170, 834 182 C 834 196, 822 204, 802 204 C 780 204, 766 192, 762 172 L 724 182 C 728 220, 758 242, 804 242 C 854 242, 882 214, 882 172 C 882 132, 856 112, 808 106 C 784 102, 774 96, 774 84 C 774 70, 786 60, 806 60 C 824 60, 836 70, 840 88 L 876 78 C 872 42, 848 20, 812 20 Z',
  },
  // i: oversized floating round dot + thick pill stem
  {
    id: 'i-dot',
    d: 'M 924 18 C 898 18, 882 36, 882 58 C 882 80, 898 98, 924 98 C 950 98, 966 80, 966 58 C 966 36, 950 18, 924 18 Z',
  },
  {
    id: 'i-stem',
    d: 'M 894 114 C 890 154, 894 196, 894 236 L 952 236 C 952 196, 956 154, 950 114 Z',
  },
  // s (2): final plump double-bellied psychedelic S
  {
    id: 's2',
    d: 'M 1044 20 C 994 20, 960 50, 960 92 C 960 134, 988 152, 1032 158 C 1056 162, 1066 170, 1066 182 C 1066 196, 1054 204, 1034 204 C 1012 204, 998 192, 994 172 L 956 182 C 960 220, 990 242, 1036 242 C 1086 242, 1114 214, 1114 172 C 1114 132, 1088 112, 1040 106 C 1016 102, 1006 96, 1006 84 C 1006 70, 1018 60, 1038 60 C 1056 60, 1068 70, 1072 88 L 1108 78 C 1104 42, 1080 20, 1044 20 Z',
  },
];

export const GenesisWordmark: React.FC<GenesisWordmarkProps> = ({
  className = '',
  showBurst = true,
  showMeshInside = true,
  compact = false,
  fill = '#FFF0C5',
}) => {
  const uid = useId().replace(/:/g, '');
  const shadowOffset = compact ? 5 : 8;

  return (
    <span className={`genesis-wordmark-wrap ${compact ? 'is-compact' : ''} ${className}`.trim()}>
      <svg
        className="genesis-wordmark-svg"
        viewBox="0 0 1134 264"
        role="img"
        aria-label="GENESIS"
        fill="none"
      >
        <defs>
          <clipPath id={`genesis-clip-${uid}`}>
            {GLYPH_PATHS.map((g) => (
              <path key={g.id} d={g.d} fillRule="evenodd" />
            ))}
          </clipPath>
          <pattern
            id={`genesis-mesh-${uid}`}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 16 Q 16 8 32 16 T 64 16 M 0 40 Q 16 48 32 40 T 64 40 M 16 0 Q 24 16 16 32 T 16 64 M 44 0 Q 36 16 44 32 T 44 64"
              fill="none"
              stroke="rgba(68, 22, 54, 0.14)"
              strokeWidth="1.2"
            />
          </pattern>
        </defs>

        {/* Thick near-black offset extrusion shadow */}
        <g transform={`translate(${shadowOffset}, ${shadowOffset})`} fill="#090909">
          {GLYPH_PATHS.map((g) => (
            <path key={`s-${g.id}`} d={g.d} fillRule="evenodd" />
          ))}
        </g>

        {/* Warm cream (or custom compact) lettering fill with crisp dark contour */}
        <g fill={fill} stroke="#090909" strokeWidth={compact ? 5 : 4} strokeLinejoin="round">
          {GLYPH_PATHS.map((g) => (
            <path key={`f-${g.id}`} d={g.d} fillRule="evenodd" />
          ))}
        </g>

        {/* Subtle warped mesh lines printed inside the cream letters (landscape banner fidelity) */}
        {showMeshInside && (
          <rect
            x="0"
            y="0"
            width="1134"
            height="264"
            fill={`url(#genesis-mesh-${uid})`}
            clipPath={`url(#genesis-clip-${uid})`}
          />
        )}
      </svg>

      {showBurst && <EditionBurst className="genesis-wordmark-burst" />}
    </span>
  );
};
