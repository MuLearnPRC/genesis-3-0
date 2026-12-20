import React, { useId } from 'react';
import './retro.css';

export type GroovyVariant = 'hero' | 'periwinkle' | 'warm' | 'footer';

interface GroovyBackgroundProps {
  variant?: GroovyVariant;
  className?: string;
  children?: React.ReactNode;
  animated?: boolean;
  /** Seamless organic cream wave slicing OVER the top of blobs & mesh (eliminates flat horizontal cuts) */
  topWave?: boolean;
  /** Seamless organic cream wave slicing OVER the bottom of blobs & mesh */
  bottomWave?: boolean;
  /** Color of the neighboring band that the wave seamlessly blends into */
  waveColor?: string;
  /** Subtle matching halftone dot pattern inside the wave lip so cream sections fuse invisibly */
  waveDots?: boolean;
  /** Accent echo ribbon hugging the wave contour for tactile 70s screenprint depth */
  waveAccent?: string;
  /** Distinct wave shape seed so adjacent sections never look copy-pasted */
  waveSeed?: number;
}

/**
 * Generates an organic warped curved mesh grid matching the irregular dark
 * reddish-purple mesh woven over the GENESIS 3.0 reference artwork.
 */
function buildWarpedMeshPaths(w: number, h: number, cols: number, rows: number, seed: number) {
  const paths: string[] = [];
  const freq1 = 0.0042 + seed * 0.0004;
  const freq2 = 0.0068 + seed * 0.0005;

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
  hero: buildWarpedMeshPaths(1440, 960, 26, 17, 1),
  periwinkle: buildWarpedMeshPaths(1440, 780, 24, 14, 2),
  warm: buildWarpedMeshPaths(1440, 1080, 24, 18, 3),
  footer: buildWarpedMeshPaths(1440, 640, 24, 12, 4),
};

const BG_LAYERS: Record<
  GroovyVariant,
  { base: string; viewBox: string; blobs: Array<{ d: string; fill: string; anim?: string }> }
> = {
  hero: {
    base: '#F0440D',
    viewBox: '0 0 1440 960',
    blobs: [
      {
        d: 'M -80 540 C 120 420, 280 580, 390 760 C 460 880, 320 1020, -80 1020 Z',
        fill: '#F47C91',
        anim: 'blob-drift-a',
      },
      {
        d: 'M -60 -60 L 420 -60 C 370 160, 210 280, 60 360 C -40 410, -80 280, -60 -60 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 220 -80 C 560 -90, 700 80, 620 340 C 550 560, 260 610, 170 430 C 90 270, 100 20, 220 -80 Z',
        fill: '#8586B5',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 420 -80 C 530 160, 720 120, 820 330 C 910 530, 730 820, 480 1040 L 210 1040 C 430 820, 610 590, 560 390 C 510 200, 330 220, 290 -80 Z',
        fill: '#F36A0B',
      },
      {
        d: 'M 860 -60 L 1520 -60 L 1520 560 C 1280 580, 1060 690, 880 590 C 710 495, 720 140, 860 -60 Z',
        fill: '#F47C91',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 980 40 C 1180 -10, 1310 150, 1230 330 C 1150 490, 930 470, 900 310 C 875 180, 895 65, 980 40 Z',
        fill: '#8586B5',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 970 -40 C 1090 -40, 1140 160, 1010 340 C 910 480, 820 420, 850 250 C 870 130, 900 -40, 970 -40 Z',
        fill: '#F0440D',
      },
      {
        d: 'M 1520 260 C 1300 340, 1080 520, 860 720 C 730 840, 640 1000, 560 1040 L 1220 1040 C 1350 820, 1460 560, 1520 460 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 1520 560 C 1340 620, 1170 760, 1060 1040 L 1520 1040 Z',
        fill: '#8586B5',
      },
      {
        d: 'M 220 700 C 370 670, 490 830, 560 1040 L 120 1040 C 120 840, 150 715, 220 700 Z',
        fill: '#F7D77A',
      },
    ],
  },
  periwinkle: {
    base: '#8586B5',
    viewBox: '0 0 1440 780',
    blobs: [
      {
        d: 'M -80 -80 L 480 -80 C 440 180, 260 320, -80 390 Z',
        fill: '#F47C91',
        anim: 'blob-drift-a',
      },
      {
        d: 'M -60 470 C 180 370, 390 480, 520 840 L -60 840 Z',
        fill: '#F0440D',
      },
      {
        d: 'M 860 -80 L 1520 -80 L 1520 390 C 1260 460, 1040 310, 860 -80 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 1020 420 C 1210 320, 1380 400, 1520 520 L 1520 840 L 820 840 C 860 640, 910 470, 1020 420 Z',
        fill: '#F36A0B',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 440 70 C 660 -30, 820 140, 740 350 C 660 540, 420 550, 340 370 C 280 220, 310 120, 440 70 Z',
        fill: '#F7D77A',
      },
    ],
  },
  warm: {
    base: '#F36A0B',
    viewBox: '0 0 1440 1080',
    blobs: [
      {
        d: 'M -60 -80 L 560 -80 C 480 260, 270 470, -60 540 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 920 -80 L 1520 -80 L 1520 520 C 1280 570, 1080 420, 980 240 C 900 80, 910 -20, 920 -80 Z',
        fill: '#F47C91',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 420 300 C 680 210, 920 330, 880 610 C 840 880, 560 1020, 360 840 C 180 680, 220 365, 420 300 Z',
        fill: '#8586B5',
        anim: 'blob-drift-a',
      },
      {
        d: 'M -60 720 C 200 630, 360 820, 460 1160 L -60 1160 Z',
        fill: '#F47C91',
      },
      {
        d: 'M 1520 620 C 1280 670, 1040 800, 880 1160 L 1520 1160 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 1040 110 C 1210 30, 1380 130, 1340 310 C 1300 470, 1080 460, 1000 290 C 950 180, 960 140, 1040 110 Z',
        fill: '#F0440D',
      },
    ],
  },
  footer: {
    base: '#F0440D',
    viewBox: '0 0 1440 640',
    blobs: [
      {
        d: 'M -80 -80 L 440 -80 C 390 210, 210 340, -80 430 Z',
        fill: '#F7D77A',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 420 -80 C 660 -80, 760 170, 620 370 C 500 540, 260 510, 200 340 C 150 190, 260 -80, 420 -80 Z',
        fill: '#8586B5',
        anim: 'blob-drift-b',
      },
      {
        d: 'M 860 -80 L 1520 -80 L 1520 370 C 1280 470, 1020 390, 900 200 C 830 90, 840 -10, 860 -80 Z',
        fill: '#F47C91',
        anim: 'blob-drift-a',
      },
      {
        d: 'M 1520 290 C 1280 310, 1040 430, 860 700 L 1520 700 Z',
        fill: '#F7D77A',
      },
    ],
  },
};

/** Varied liquid S-curve wave contours so adjacent section edges feel hand-drawn & organic */
function buildWaveLine(seed: number, baseY: number): string {
  const s = seed % 4;
  if (s === 0) {
    return `M -10 ${baseY + 12} C 220 ${baseY - 38}, 420 ${baseY + 46}, 720 ${baseY + 6} C 1020 ${baseY - 34}, 1240 ${baseY + 34}, 1450 ${baseY - 8}`;
  }
  if (s === 1) {
    return `M -10 ${baseY - 10} C 260 ${baseY + 44}, 520 ${baseY - 36}, 820 ${baseY + 18} C 1080 ${baseY + 58}, 1260 ${baseY - 22}, 1450 ${baseY + 16}`;
  }
  if (s === 2) {
    return `M -10 ${baseY + 18} C 200 ${baseY + 52}, 440 ${baseY - 34}, 760 ${baseY - 10} C 1060 ${baseY + 14}, 1240 ${baseY + 46}, 1450 ${baseY - 12}`;
  }
  return `M -10 ${baseY - 14} C 240 ${baseY + 26}, 480 ${baseY + 44}, 740 ${baseY - 22} C 980 ${baseY - 52}, 1220 ${baseY + 30}, 1450 ${baseY + 4}`;
}

/**
 * Reusable organic flowing background system with warped curved mesh grid
 * faithful to the official GENESIS 3.0 poster artwork.
 *
 * When topWave / bottomWave are enabled, the neighboring cream surface curves
 * seamlessly OVER the live multi-colour blobs & warped mesh — eliminating flat
 * horizontal guillotine seams completely.
 */
export const GroovyBackground: React.FC<GroovyBackgroundProps> = ({
  variant = 'hero',
  className = '',
  animated = true,
  topWave = false,
  bottomWave = false,
  waveColor = '#FFF0C5',
  waveDots = true,
  waveAccent,
  waveSeed = 0,
  children,
}) => {
  const uid = useId().replace(/:/g, '');
  const cfg = BG_LAYERS[variant];
  const meshPaths = MESH_CACHE[variant];
  const topLine = buildWaveLine(waveSeed, 54);
  const bottomLine = buildWaveLine(waveSeed + 2, 56);

  return (
    <div
      className={`groovy-bg-wrap groovy-bg-${variant} ${topWave ? 'has-top-wave' : ''} ${bottomWave ? 'has-bottom-wave' : ''} ${className}`.trim()}
    >
      <svg
        className="groovy-bg-svg"
        viewBox={cfg.viewBox}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect className="groovy-bg-base" x="-120" y="-120" width="1680" height="1400" fill={cfg.base} />
        {cfg.blobs.map((blob, idx) => (
          <path
            key={idx}
            d={blob.d}
            fill={blob.fill}
            className={`groovy-blob groovy-blob-${(idx % 4) + 1}${animated && blob.anim ? ` ${blob.anim}` : ''}`}
          />
        ))}
        {/* Warped curved mesh grid overlay */}
        <g
          className="groovy-bg-mesh"
          fill="none"
          stroke="rgba(68, 22, 54, 0.24)"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          {meshPaths.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </g>
      </svg>

      {/* Seamless organic top wave slicing directly over blobs & mesh */}
      {topWave && (
        <svg
          className="groovy-seam-wave is-top"
          viewBox="0 0 1440 112"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {waveDots && (
              <pattern
                id={`wave-dots-top-${uid}`}
                width="26"
                height="26"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="13" cy="13" r="1.4" fill="rgba(9, 9, 9, 0.055)" />
              </pattern>
            )}
          </defs>
          {waveAccent && (
            <path
              d={`${topLine} L 1450 -10 L -10 -10 Z`}
              transform="translate(0, 14)"
              fill={waveAccent}
              stroke="#090909"
              strokeWidth="3.5"
              vectorEffect="non-scaling-stroke"
            />
          )}
          <path d={`${topLine} L 1450 -10 L -10 -10 Z`} fill={waveColor} />
          {waveDots && (
            <path d={`${topLine} L 1450 -10 L -10 -10 Z`} fill={`url(#wave-dots-top-${uid})`} />
          )}
          <path
            d={topLine}
            fill="none"
            stroke="#090909"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}

      {/* Seamless organic bottom wave slicing directly over blobs & mesh */}
      {bottomWave && (
        <svg
          className="groovy-seam-wave is-bottom"
          viewBox="0 0 1440 112"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {waveDots && (
              <pattern
                id={`wave-dots-bot-${uid}`}
                width="26"
                height="26"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="13" cy="13" r="1.4" fill="rgba(9, 9, 9, 0.055)" />
              </pattern>
            )}
          </defs>
          {waveAccent && (
            <path
              d={`${bottomLine} L 1450 124 L -10 124 Z`}
              transform="translate(0, -14)"
              fill={waveAccent}
              stroke="#090909"
              strokeWidth="3.5"
              vectorEffect="non-scaling-stroke"
            />
          )}
          <path d={`${bottomLine} L 1450 124 L -10 124 Z`} fill={waveColor} />
          {waveDots && (
            <path d={`${bottomLine} L 1450 124 L -10 124 Z`} fill={`url(#wave-dots-bot-${uid})`} />
          )}
          <path
            d={bottomLine}
            fill="none"
            stroke="#090909"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}

      <div className="groovy-bg-content">{children}</div>
    </div>
  );
};
