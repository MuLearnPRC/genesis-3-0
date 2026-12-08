import React, { useState } from 'react';
import './HangingLanterns.css';

type LanternSilhouette = 'cylindrical' | 'round' | 'accordion';

interface LanternConfig {
  id: string;
  side: 'left' | 'right';
  shape: LanternSilhouette;
  size: 'sm' | 'md' | 'lg';
  cordHeight: number;
  label: string;
  initialMode: 'amber' | 'crimson';
}

/* Paired 3 left + 3 right hanging down from the canopy with an inner lantern framing each side */
const LANTERNS: LanternConfig[] = [
  { id: 'l1', side: 'left', shape: 'cylindrical', size: 'sm', cordHeight: 62, label: 'East Outer Cylindrical Lantern', initialMode: 'amber' },
  { id: 'l2', side: 'left', shape: 'round', size: 'lg', cordHeight: 114, label: 'East Ribbed Blossom Lantern', initialMode: 'crimson' },
  { id: 'l3', side: 'left', shape: 'accordion', size: 'md', cordHeight: 84, label: 'East Inner Accordion Lantern', initialMode: 'amber' },
  { id: 'l4', side: 'right', shape: 'cylindrical', size: 'md', cordHeight: 82, label: 'West Inner Cylindrical Lantern', initialMode: 'crimson' },
  { id: 'l5', side: 'right', shape: 'accordion', size: 'lg', cordHeight: 112, label: 'West Accordion Lantern', initialMode: 'amber' },
  { id: 'l6', side: 'right', shape: 'round', size: 'sm', cordHeight: 60, label: 'West Outer Ribbed Blossom Lantern', initialMode: 'crimson' },
];

export const HangingLanterns: React.FC = () => {
  const [modes, setModes] = useState<Record<string, 'amber' | 'crimson'>>(() =>
    Object.fromEntries(LANTERNS.map((l) => [l.id, l.initialMode]))
  );

  const toggleLantern = (id: string) => {
    setModes((prev) => ({
      ...prev,
      [id]: prev[id] === 'amber' ? 'crimson' : 'amber',
    }));
  };

  const renderLanternBody = (shape: LanternSilhouette) => {
    if (shape === 'cylindrical') {
      return (
        <>
          <path
            d="M 19 6 Q 32 4, 45 6 Q 46 9, 45 12 Q 32 13, 19 12 Q 18 9, 19 6 Z"
            fill="#E4A832"
            className="lantern-ink-stroke"
          />
          <path
            d="M 15 13 Q 32 11, 49 13 C 52 28, 52 44, 49 59 Q 32 61, 15 59 C 12 44, 12 28, 15 13 Z"
            className="lantern-body lantern-ink-stroke"
          />
          <path d="M 24 14 Q 21 36, 24 58" className="lantern-brush-rib" strokeLinecap="round" />
          <path d="M 40 14 Q 43 36, 40 58" className="lantern-brush-rib" strokeLinecap="round" />
          <rect x="24" y="22" width="16" height="28" rx="7" className="lantern-core" />
          <path
            d="M 19 59 Q 32 58, 45 59 Q 46 62, 45 65 Q 32 66, 19 65 Q 18 62, 19 59 Z"
            fill="#E4A832"
            className="lantern-ink-stroke"
          />
        </>
      );
    }
    if (shape === 'accordion') {
      return (
        <>
          <path
            d="M 20 6 Q 32 4, 44 6 Q 45 9, 44 12 Q 32 13, 20 12 Q 19 9, 20 6 Z"
            fill="#E4A832"
            className="lantern-ink-stroke"
          />
          <path
            d="M 14 13 Q 32 11, 50 13 C 54 27, 54 47, 50 61 Q 32 63, 14 61 C 10 47, 10 27, 14 13 Z"
            className="lantern-body lantern-ink-stroke"
          />
          {[21, 29, 37, 45, 53].map((y) => (
            <path
              key={y}
              d={`M 13 ${y} Q 32 ${y + 2}, 51 ${y}`}
              className="lantern-brush-rib"
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <ellipse cx="32" cy="37" rx="10" ry="14" className="lantern-core" />
          <path
            d="M 20 61 Q 32 60, 44 61 Q 45 64, 44 66 Q 32 67, 20 66 Q 19 64, 20 61 Z"
            fill="#E4A832"
            className="lantern-ink-stroke"
          />
        </>
      );
    }
    return (
      <>
        <path
          d="M 20 4 Q 32 2.5, 44 4 Q 45 7, 44 10 Q 32 11, 20 10 Q 19 7, 20 4 Z"
          fill="#E4A832"
          className="lantern-ink-stroke"
        />
        <rect x="16" y="10" width="32" height="5" rx="2" fill="#2A1B1C" stroke="#E4A832" strokeWidth="1.2" />
        <path
          d="M 16 15 Q 32 13, 48 15 C 60 27, 60 51, 48 63 Q 32 65, 16 63 C 4 51, 4 27, 16 15 Z"
          className="lantern-body lantern-ink-stroke"
        />
        <path
          d="M 21 16 C 15 30, 15 49, 21 62 M 43 16 C 49 30, 49 49, 43 62 M 32 15 Q 31 39, 32 63"
          className="lantern-brush-rib"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="32" cy="39" rx="11" ry="15" className="lantern-core" />
        <rect x="18" y="62" width="28" height="5" rx="2" fill="#2A1B1C" stroke="#E4A832" strokeWidth="1.2" />
      </>
    );
  };

  const renderGroup = (side: 'left' | 'right') =>
    LANTERNS.filter((l) => l.side === side).map((lantern, idx) => {
      const mode = modes[lantern.id];
      return (
        <button
          key={lantern.id}
          type="button"
          className={`lantern-unit lantern-${lantern.size} lantern-mode-${mode}`}
          style={
            {
              '--cord-h': `${lantern.cordHeight}px`,
              '--sway-delay': `${idx * -1.3}s`,
            } as React.CSSProperties
          }
          onClick={() => toggleLantern(lantern.id)}
          aria-label={`${lantern.label} (${mode} LED — click to switch color)`}
          title="Click to switch lantern LED filament"
        >
          <span className="lantern-cord" aria-hidden="true" />
          <svg viewBox="0 0 64 102" className="lantern-svg" fill="none" aria-hidden="true">
            {renderLanternBody(lantern.shape)}
            <rect
              x="27"
              y="68"
              width="10"
              height="10"
              rx="2"
              transform="rotate(45 32 73)"
              stroke="#E4A832"
              strokeWidth="1.5"
              fill="#981610"
            />
            <path d="M 28 80 Q 26 88, 27 96" stroke="#E4A832" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 32 80 Q 31.5 90, 32 99" stroke="#C42018" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 36 80 Q 38 88, 37 96" stroke="#E4A832" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      );
    });

  return (
    <div className="lantern-canopy" aria-label="Interactive hanging hall lanterns">
      <div className="lantern-cable" aria-hidden="true" />
      <div className="lantern-wings">
        <div className="lantern-wing lantern-wing-left">{renderGroup('left')}</div>
        <div className="lantern-wing lantern-wing-right">{renderGroup('right')}</div>
      </div>
    </div>
  );
};
