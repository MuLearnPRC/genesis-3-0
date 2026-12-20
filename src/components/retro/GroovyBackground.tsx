import React from 'react';
import './retro.css';

export type GroovyVariant = 'hero' | 'periwinkle' | 'warm' | 'footer';

interface GroovyBackgroundProps {
  variant?: GroovyVariant;
  className?: string;
  children?: React.ReactNode;
  animated?: boolean;
}

/**
 * Generates an organic warped curved mesh grid matching the irregular dark
 * reddish-purple mesh woven over the GENESIS 3.0 reference artwork.
 */
function buildWarpedMeshPaths(w: number, h: number, cols: number, rows: number, seed: number) {
  const paths: string[] = [];
  const freq1 = 0.0042 + seed * 0.0004;
  const freq2 = 0.0068 + seed * 0.0005;

  // Vertical-ish wavy curved lines
  for (let c = 0; c <= cols; c += 1) {
    const baseX = (c / cols) * w;
    let d = '';
    const steps = 18;
    for (let s = 0; s <= steps; s += 1) {
      const y = (s / steps) * h;
      const warpX =
        Math.sin(y * freq1 + c * 0.55 + seed) * 44 +
        Math.cos(y * freq2 - c * 0.35 + baseX * 0.002) * 26;
      const px = baseX + warpX;
      d += s === 0 ? `M ${px.toFixed(1)} ${y.toFixed(1)}` : ` L ${px.toFixed(1)} ${y.toFixed(1)}`;
    }
    paths.push(d);
  }

  // Horizontal-ish wavy curved lines
  for (let r = 0; r <= rows; r += 1) {
    const baseY = (r / rows) * h;
    let d = '';
    const steps = 22;
    for (let s = 0; s <= steps; s += 1) {
      const x = (s / steps) * w;
      const warpY =
        Math.sin(x * freq1 * 0.85 + r * 0.72 + seed * 1.4) * 38 +
        Math.cos(x * freq2 * 0.65 - r * 0.48 + baseY * 0.003) * 22;
      const py = baseY + warpY;
      d += s === 0 ? `M ${x.toFixed(1)} ${py.toFixed(1)}` : ` L ${x.toFixed(1)} ${py.toFixed(1)}`;
    }
    paths.push(d);
  }

  return paths;
}

const MESH_CACHE: Record<GroovyVariant, string[]> = {
  hero: buildWarpedMeshPaths(1440, 900, 26, 16, 1),
  periwinkle: buildWarpedMeshPaths(1440, 700, 24, 12, 2),
  warm: buildWarpedMeshPaths(1440, 960, 24, 16, 3),
  footer: buildWarpedMeshPaths(1440, 560, 24, 10, 4),
};

const BG_LAYERS: Record<
  GroovyVariant,
  { base: string; viewBox: string; blobs: Array<{ d: string; fill: string; anim?: string }> }
> = {
  hero: {
    base: '#F0440D',
    viewBox: '0 0 1440 900',
    blobs: [
      // Left diagonal sweeping pink-coral lobe
      {
        d: 'M -80 540 C 120 420, 280 580, 390 760 C 460 880, 320 960, -80 960 Z',
        fill: '#F47C91',
        anim: 'blob-drift-a',
      },
      // Upper-left butter yellow wave dipping around title
      {
        d: 'M -60 -60 L 420 -60 C 370 160, 210 280, 60 360 C -40 410, -80 280, -60 -60 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      // Upper-left-center huge periwinkle oval sweeping behind GENESIS
      {
        d: 'M 220 -80 C 560 -90, 700 80, 620 340 C 550 560, 260 610, 170 430 C 90 270, 100 20, 220 -80 Z',
        fill: '#8586B5',
        anim: 'blob-drift-a',
      },
      // Dramatic center orange-red ribbon swoop carving across the periwinkle
      {
        d: 'M 420 -80 C 530 160, 720 120, 820 330 C 910 530, 730 780, 480 960 L 210 960 C 430 780, 610 590, 560 390 C 510 200, 330 220, 290 -80 Z',
        fill: '#F36A0B',
      },
      // Right sweeping coral pink ocean
      {
        d: 'M 860 -60 L 1520 -60 L 1520 560 C 1280 580, 1060 690, 880 590 C 710 495, 720 140, 860 -60 Z',
        fill: '#F47C91',
        anim: 'blob-drift-b',
      },
      // Inner right periwinkle swirled ribbon
      {
        d: 'M 980 40 C 1180 -10, 1310 150, 1230 330 C 1150 490, 930 470, 900 310 C 875 180, 895 65, 980 40 Z',
        fill: '#8586B5',
        anim: 'blob-drift-a',
      },
      // Inner right bright orange curl
      {
        d: 'M 970 -40 C 1090 -40, 1140 160, 1010 340 C 910 480, 820 420, 850 250 C 870 130, 900 -40, 970 -40 Z',
        fill: '#F0440D',
      },
      // Lower-right diagonal butter yellow sunshine ribbon
      {
        d: 'M 1520 260 C 1300 340, 1080 520, 860 720 C 730 840, 640 940, 560 960 L 1220 960 C 1350 780, 1460 560, 1520 460 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      // Lower-right corner muted periwinkle wave
      {
        d: 'M 1520 560 C 1340 620, 1170 760, 1060 960 L 1520 960 Z',
        fill: '#8586B5',
      },
      // Lower-left butter yellow crest accent
      {
        d: 'M 220 700 C 370 670, 490 790, 560 960 L 120 960 C 120 820, 150 715, 220 700 Z',
        fill: '#F7D77A',
      },
    ],
  },
  periwinkle: {
    base: '#8586B5',
    viewBox: '0 0 1440 700',
    blobs: [
      {
        d: 'M -80 -60 L 480 -60 C 440 160, 260 280, -80 340 Z',
        fill: '#F47C91',
        anim: 'blob-drift-a',
      },
      {
        d: 'M -60 440 C 180 350, 390 460, 520 740 L -60 740 Z',
        fill: '#F0440D',
      },
      {
        d: 'M 860 -60 L 1520 -60 L 1520 340 C 1260 410, 1040 280, 860 -60 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 1020 380 C 1210 290, 1380 360, 1520 480 L 1520 760 L 820 760 C 860 580, 910 430, 1020 380 Z',
        fill: '#F36A0B',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 440 60 C 660 -30, 820 120, 740 310 C 660 490, 420 500, 340 330 C 280 200, 310 110, 440 60 Z',
        fill: '#F7D77A',
      },
    ],
  },
  warm: {
    base: '#F36A0B',
    viewBox: '0 0 1440 960',
    blobs: [
      {
        d: 'M -60 -60 L 540 -60 C 460 240, 260 440, -60 500 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 940 -60 L 1520 -60 L 1520 460 C 1280 510, 1080 380, 980 210 C 900 70, 910 -20, 940 -60 Z',
        fill: '#F47C91',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 420 260 C 680 180, 920 300, 880 560 C 840 800, 560 920, 360 760 C 180 615, 220 325, 420 260 Z',
        fill: '#8586B5',
        anim: 'blob-drift-a',
      },
      {
        d: 'M -60 660 C 200 580, 360 740, 460 1000 L -60 1000 Z',
        fill: '#F47C91',
      },
      {
        d: 'M 1520 560 C 1280 600, 1040 720, 880 1000 L 1520 1000 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 1040 80 C 1210 10, 1380 110, 1340 280 C 1300 430, 1080 420, 1000 260 C 950 160, 960 115, 1040 80 Z',
        fill: '#F0440D',
      },
    ],
  },
  footer: {
    base: '#F0440D',
    viewBox: '0 0 1440 560',
    blobs: [
      {
        d: 'M -80 -40 L 420 -40 C 370 190, 210 310, -80 390 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 420 -40 C 660 -40, 760 150, 620 340 C 500 500, 260 470, 200 310 C 150 180, 260 -40, 420 -40 Z',
        fill: '#8586B5',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 860 -40 L 1520 -40 L 1520 340 C 1280 430, 1020 350, 900 180 C 830 80, 840 -10, 860 -40 Z',
        fill: '#F47C91',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 1520 260 C 1280 280, 1040 390, 860 600 L 1520 600 Z',
        fill: '#F7D77A',
      },
    ],
  },
};

/**
 * Reusable organic flowing background system with warped curved mesh grid
 * faithful to the official GENESIS 3.0 poster artwork.
 */
export const GroovyBackground: React.FC<GroovyBackgroundProps> = ({
  variant = 'hero',
  className = '',
  animated = true,
  children,
}) => {
  const cfg = BG_LAYERS[variant];
  const meshPaths = MESH_CACHE[variant];

  return (
    <div className={`groovy-bg-wrap groovy-bg-${variant} ${className}`.trim()}>
      <svg
        className="groovy-bg-svg"
        viewBox={cfg.viewBox}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect x="-100" y="-100" width="1640" height="1200" fill={cfg.base} />
        {cfg.blobs.map((blob, idx) => (
          <path
            key={idx}
            d={blob.d}
            fill={blob.fill}
            className={animated && blob.anim ? blob.anim : undefined}
          />
        ))}
        {/* Warped curved mesh grid overlay */}
        <g
          fill="none"
          stroke="rgba(68, 22, 54, 0.25)"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          {meshPaths.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </g>
      </svg>
      <div className="groovy-bg-content">{children}</div>
    </div>
  );
};
