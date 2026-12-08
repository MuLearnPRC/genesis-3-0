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

/* Paired 2 left + 2 right hanging cleanly under the blossom canopy, leaving center sky wide open */
const LANTERNS: LanternConfig[] = [
  { id: 'l1', side: 'left', shape: 'cylindrical', size: 'sm', cordHeight: 28, label: 'East Cylindrical Lantern', initialMode: 'amber' },
  { id: 'l2', side: 'left', shape: 'round', size: 'lg', cordHeight: 46, label: 'East Ribbed Blossom Lantern', initialMode: 'crimson' },
  { id: 'l3', side: 'right', shape: 'accordion', size: 'lg', cordHeight: 44, label: 'West Accordion Lantern', initialMode: 'amber' },
  { id: 'l4', side: 'right', shape: 'round', size: 'sm', cordHeight: 26, label: 'West Ribbed Blossom Lantern', initialMode: 'crimson' },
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
          <rect x="19" y="6" width="26" height="6" rx="2" fill="#E4A832" />
          <rect x="14" y="13" width="36" height="46" rx="10" className="lantern-body" stroke="#E4A832" strokeWidth="1.6" />
          <line x1="25" y1="14" x2="25" y2="58" stroke="#181010" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="39" y1="14" x2="39" y2="58" stroke="#181010" strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x="24" y="22" width="16" height="28" rx="7" className="lantern-core" />
          <rect x="19" y="59" width="26" height="6" rx="2" fill="#E4A832" />
        </>
      );
    }
    if (shape === 'accordion') {
      return (
        <>
          <rect x="20" y="6" width="24" height="6" rx="2" fill="#E4A832" />
          <rect x="12" y="13" width="40" height="48" rx="9" className="lantern-body" stroke="#E4A832" strokeWidth="1.6" />
          {[21, 29, 37, 45, 53].map((y) => (
            <line key={y} x1="13" y1={y} x2="51" y2={y} stroke="#181010" strokeOpacity="0.42" strokeWidth="1.3" />
          ))}
          <ellipse cx="32" cy="37" rx="10" ry="14" className="lantern-core" />
          <rect x="20" y="61" width="24" height="5" rx="2" fill="#E4A832" />
        </>
      );
    }
    return (
      <>
        <rect x="20" y="4" width="24" height="6" rx="2" fill="#E4A832" />
        <rect x="16" y="10" width="32" height="5" rx="2" fill="#2A1B1C" stroke="#E4A832" strokeWidth="1.2" />
        <rect x="7" y="15" width="50" height="48" rx="21" className="lantern-body" stroke="#E4A832" strokeWidth="1.6" />
        <path
          d="M21 16 C16 30, 16 49, 21 62 M43 16 C48 30, 48 49, 43 62 M32 15 L32 63"
          stroke="#181010"
          strokeOpacity="0.45"
          strokeWidth="1.3"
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
            <line x1="28" y1="80" x2="27" y2="96" stroke="#E4A832" strokeWidth="1.6" />
            <line x1="32" y1="80" x2="32" y2="99" stroke="#C42018" strokeWidth="1.8" />
            <line x1="36" y1="80" x2="37" y2="96" stroke="#E4A832" strokeWidth="1.6" />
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
