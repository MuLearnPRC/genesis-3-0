"use client";

import type { CSSProperties } from 'react';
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
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>Live</span>
                    </>
                  ) : (
                    <>
                      <Clock size={13} aria-hidden="true" />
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
              <MapPin size={13} aria-hidden="true" />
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
  isRight: boolean;
  rotateDeg: number;
  style: CSSProperties;
}

function buildGeometry(count: number): {
  height: number;
  nodes: ComputedNodeGeometry[];
  pathD: string;
} {
  if (count <= 1) {
    return {
      height: 360,
      nodes: [
        {
          top: 0,
          cx: 500,
          cy: 155,
          isRight: false,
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
    const rowPair = Math.floor(i / 2);
    const isRight = i % 2 === 1;
    const top = rowPair * 400 + (isRight ? 150 : 0);
    const cx = isRight ? 742 : 258;
    const cy = top + 148;
    const rotateDeg = isRight ? -4.5 : 4.5;

    return {
      top,
      cx,
      cy,
      isRight,
      rotateDeg,
      style: {
        '--hiw-top': `${top}px`,
        '--hiw-rotate': `${rotateDeg}deg`,
      } as CSSProperties,
    };
  });

  const lastNode = nodes[nodes.length - 1];
  const height = lastNode.top + 345;

  const pathD = nodes.reduce((acc, node, index) => {
    if (index >= nodes.length - 1) return acc;
    const next = nodes[index + 1];
    const startMove = index === 0 ? `M ${node.cx} ${node.cy}` : acc;

    if (!node.isRight) {
      return `${startMove} C ${node.cx + 215} ${node.cy}, ${next.cx - 215} ${next.cy}, ${next.cx} ${next.cy}`;
    }

    return `${startMove} C 915 ${node.cy + 12}, 520 ${node.cy + 128}, ${next.cx} ${next.cy}`;
  }, '');

  return { height, nodes, pathD };
}

export default function HowItWorks({
  features = [],
  className = '',
}: HowItWorksProps) {
  const data = features;
  const { height, nodes, pathD } = buildGeometry(data.length);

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
              viewBox={`0 0 1000 ${height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={pathD}
                className="hiw-connector-path"
                strokeWidth="2.2"
                strokeDasharray="8 6"
                fill="none"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}

          {data.map((step, index) => {
            const geom = nodes[index];
            const sideClass =
              data.length === 1
                ? 'is-centered'
                : geom.isRight
                  ? 'is-right'
                  : 'is-left';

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
