"use client";

import { useEffect, useState, type CSSProperties } from 'react';
import { CheckCircle2, Clock, MapPin } from 'lucide-react';
import './how-it-works.css';

export type PinCardTheme =
  | 'vermilion'
  | 'gold'
  | 'jade'
  | 'orange'
  | 'blue'
  | 'purple';

export interface HowItWorksStep {
  number?: string;
  title: string;
  description: string;
  date?: string;
  location?: string;
  status?: 'live' | 'upcoming';
  colorTheme?: PinCardTheme;
  colors?: {
    bg: string;
    text: string;
    border: string;
  };
}

interface HowItWorksProps {
  features?: HowItWorksStep[];
  className?: string;
}

const THEME_CLASS_MAP: Record<PinCardTheme, 'vermilion' | 'gold' | 'jade'> = {
  vermilion: 'vermilion',
  orange: 'vermilion',
  gold: 'gold',
  purple: 'gold',
  jade: 'jade',
  blue: 'jade',
};

const JOURNEY_KANJI_BASE = [
  '創',
  '新',
  '火',
  '燈',
  '夢',
  '想',
  '道',
  '途',
  '勇',
  '氣',
  '光',
  '明',
  '智',
  '慧',
  '起',
  '點',
] as const;

const STREAM_COUNT = 72;
const JOURNEY_STREAM = Array.from(
  { length: STREAM_COUNT },
  (_, i) => JOURNEY_KANJI_BASE[i % JOURNEY_KANJI_BASE.length]
);

const PATH_DURATION_SEC = 20;

const Pin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
  </svg>
);

interface PinCardProps {
  number: string;
  step: HowItWorksStep;
  className?: string;
  rotateClass?: string;
  style?: CSSProperties;
}

const PinCard = ({
  number,
  step,
  className = '',
  rotateClass = '',
  style,
}: PinCardProps) => {
  const themeKey = THEME_CLASS_MAP[step.colorTheme ?? 'vermilion'];
  const customStyle = step.colors
    ? ({
        backgroundColor: step.colors.bg,
        borderColor: step.colors.border,
        color: step.colors.text,
      } satisfies CSSProperties)
    : undefined;

  return (
    <article
      className={`hiw-card-slot hiw-theme-${themeKey} ${rotateClass} ${className}`.trim()}
      style={style}
    >
      <div className="hiw-card-mat">
        <Pin className="hiw-pin" />
        <div className="hiw-card-note" style={customStyle}>
          <div className="hiw-note-top">
            <span className="hiw-step-num tabular-nums">{number}</span>
            <div className="hiw-note-badges">
              {step.date && (
                <time className="hiw-date-chip mono-data">{step.date}</time>
              )}
              {step.status && (
                <span
                  className={`hiw-status-chip ${
                    step.status === 'live' ? 'is-live' : 'is-upcoming'
                  }`}
                >
                  {step.status === 'live' ? (
                    <>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>Live</span>
                    </>
                  ) : (
                    <>
                      <Clock size={14} aria-hidden="true" />
                      <span>Upcoming</span>
                    </>
                  )}
                </span>
              )}
            </div>
          </div>

          <h3 className="hiw-card-title">{step.title}</h3>

          {step.location && (
            <div className="hiw-card-location">
              <MapPin size={14} aria-hidden="true" />
              <span>{step.location}</span>
            </div>
          )}

          <p className="hiw-card-desc">{step.description}</p>
        </div>
      </div>
    </article>
  );
};

interface ComputedNodeGeometry {
  top: number;
  cx: number;
  cy: number;
  col: number;
  row: number;
  rotateDeg: number;
  style: CSSProperties;
}

const COL_X = [182, 550, 918] as const;
const ROW0_TOP = [0, 16, 4] as const;
const ROW1_TOP = [286, 300, 284] as const;
const ROW0_ROT = [2.2, -1.6, 2.0] as const;
const ROW1_ROT = [-1.8, 1.6, -2.0] as const;

function buildGeometry(count: number): {
  height: number;
  nodes: ComputedNodeGeometry[];
  pathD: string;
} {
  if (count <= 1) {
    return {
      height: 290,
      nodes: [
        {
          top: 0,
          cx: 550,
          cy: 130,
          col: 1,
          row: 0,
          rotateDeg: 0,
          style: {
            '--hiw-top': '0px',
            '--hiw-rotate': '0deg',
          } as CSSProperties,
        },
      ],
      pathD: '',
    };
  }

  const nodes: ComputedNodeGeometry[] = Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const topBase = row === 0 ? ROW0_TOP[col] : ROW1_TOP[col];
    const top = row > 1 ? row * 286 + ROW0_TOP[col] : topBase;
    const cx = COL_X[col];
    const cy = top + 132;
    const rotateDeg = row % 2 === 0 ? ROW0_ROT[col] : ROW1_ROT[col];

    return {
      top,
      cx,
      cy,
      col,
      row,
      rotateDeg,
      style: {
        '--hiw-top': `${top}px`,
        '--hiw-rotate': `${rotateDeg}deg`,
      } as CSSProperties,
    };
  });

  const height = Math.max(...nodes.map((n) => n.top + 270));

  const pathD = nodes.reduce((acc, node, index) => {
    if (index >= nodes.length - 1) return acc;
    const next = nodes[index + 1];
    const startMove = index === 0 ? `M ${node.cx} ${node.cy}` : acc;

    if (node.row === next.row) {
      return `${startMove} C ${node.cx + 125} ${node.cy - 22}, ${next.cx - 125} ${next.cy + 22}, ${next.cx} ${next.cy}`;
    }

    return `${startMove} C 1030 ${node.cy + 95}, 70 ${next.cy - 95}, ${next.cx} ${next.cy}`;
  }, '');

  return { height, nodes, pathD };
}

export default function HowItWorks({
  features = [],
  className = '',
}: HowItWorksProps) {
  const data = features;
  const { height, nodes, pathD } = buildGeometry(data.length);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className={`hiw-root ${className}`.trim()}>
      <div className="hiw-ruled-lines" aria-hidden="true" />

      <div className="hiw-inner">
        <div
          className={`hiw-stage ${data.length === 1 ? 'is-single' : ''}`}
          style={{ '--hiw-stage-height': `${height}px` } as CSSProperties}
        >
          {data.length > 1 && pathD && (
            <svg
              className="hiw-connector-svg"
              viewBox={`0 0 1100 ${height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {JOURNEY_STREAM.map((glyph, idx) => {
                const offsetFraction = (idx / JOURNEY_STREAM.length).toFixed(4);
                const delay = -((idx * PATH_DURATION_SEC) / JOURNEY_STREAM.length);
                return (
                  <g key={`${idx}-${glyph}`} className="hiw-kanji-walker">
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="hiw-kanji-glyph"
                    >
                      {glyph}
                    </text>
                    {reducedMotion ? (
                      <animateMotion
                        path={pathD}
                        dur="0.001s"
                        fill="freeze"
                        keyPoints={`${offsetFraction};${offsetFraction}`}
                        keyTimes="0;1"
                        rotate="0"
                      />
                    ) : (
                      <animateMotion
                        path={pathD}
                        dur={`${PATH_DURATION_SEC}s`}
                        begin={`${delay.toFixed(2)}s`}
                        repeatCount="indefinite"
                        rotate="0"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          )}

          {data.map((step, index) => {
            const geom = nodes[index];
            const sideClass =
              data.length === 1
                ? 'is-centered'
                : `is-col-${geom.col}`;

            return (
              <PinCard
                key={step.number ? `${step.number}-${step.title}` : step.title}
                number={step.number ?? `0${index + 1}`}
                step={step}
                className={sideClass}
                style={geom.style}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
