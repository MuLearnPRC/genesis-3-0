"use client";

import { useState, type ReactNode } from 'react';
import './interactive-selector.css';

export interface EnvelopeTrackOption {
  id: string;
  number?: string;
  title: string;
  tagline: string;
  description: string;
  domainNote: string;
  icon: ReactNode;
}

interface InteractiveSelectorProps {
  options: EnvelopeTrackOption[];
  defaultActiveIndex?: number;
  className?: string;
}

export default function InteractiveSelector({
  options,
  defaultActiveIndex = 0,
  className = '',
}: InteractiveSelectorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    options[defaultActiveIndex]?.id ?? null
  );

  if (options.length === 0) return null;

  return (
    <div
      className={`tracks-folio-wrap ${className}`.trim()}
      role="region"
      aria-label="GENESIS 3.0 Hackathon Tracks"
    >
      <div className="tracks-bento-grid">
        {options.map((opt, idx) => {
          const num = opt.number ?? `0${idx + 1}`;
          const isSelected = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={isSelected}
              className={`track-folio-card ornate-frame ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedId((prev) => (prev === opt.id ? null : opt.id))}
            >
              <div className="track-folio-head">
                <span className="track-folio-num tabular-nums">{num}</span>
                <h3 className="track-folio-title">{opt.title}</h3>
                <span className="track-folio-icon" aria-hidden="true">{opt.icon}</span>
              </div>

              <div className="track-folio-body">
                <p className="track-folio-tagline">{opt.tagline}</p>
                <p className="track-folio-desc">{opt.description}</p>
              </div>

              <div className="track-folio-foot">
                <span className="track-folio-domain">{opt.domainNote}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
