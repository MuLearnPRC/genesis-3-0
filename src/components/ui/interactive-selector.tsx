"use client";

import { useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import {
  OctagonFrameMotif,
  PlumRosetteMotif,
  StarburstMotif,
} from '../Motifs';
import './interactive-selector.css';

export interface EnvelopeTrackOption {
  id: string;
  code: string;
  shortCode: string;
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
  const [activeIndex, setActiveIndex] = useState<number>(defaultActiveIndex);

  const handleSelect = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <div
      className={`env-accordion-wrap ${className}`.trim()}
      role="region"
      aria-label="Interactive Idea Track Envelopes"
    >
      {/* Clear first-time participant switcher & affordance cue */}
      <div className="env-guide-bar">
        <div className="env-quick-pills" role="tablist" aria-label="Select track cover">
          {options.map((opt, idx) => {
            const num = opt.shortCode.replace(/[^0-9]/g, '') || `0${idx + 1}`;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`env-quick-pill ${isSelected ? 'is-active' : ''}`}
                onClick={() => handleSelect(idx)}
              >
                <span className="env-pill-num mono-data">{num}</span>
                <span className="env-pill-name">{opt.title}</span>
              </button>
            );
          })}
        </div>
        <p className="env-guide-hint">
          Click any layered envelope cover to slide open its track brief
        </p>
      </div>

      <div className="env-accordion-stack">
        {options.map((option, index) => {
          const isOpen = activeIndex === index;
          const stepNum = option.shortCode.replace(/[^0-9]/g, '') || `0${index + 1}`;
          const distanceFromActive = index - activeIndex;
          const layerZ = isOpen ? 30 : 20 - Math.abs(distanceFromActive);

          return (
            <div
              key={option.id}
              className={`env-cover-slot ${isOpen ? 'is-open' : 'is-closed'} ${
                distanceFromActive < 0 ? 'is-before' : distanceFromActive > 0 ? 'is-after' : ''
              }`}
              style={
                {
                  '--env-delay': `${index * 45}ms`,
                  '--env-z': layerZ,
                } as CSSProperties
              }
              onClick={() => handleSelect(index)}
            >
              {/* Full-cover hit target when folded */}
              {!isOpen && (
                <button
                  type="button"
                  className="env-closed-hit"
                  aria-label={`Open ${option.title} track envelope`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(index);
                  }}
                />
              )}

              {/* Closed State: Layered Side-Opening Envelope Cover */}
              <div className="env-closed-cover" aria-hidden="true">
                {/* Side-opening V-flap seam along the right edge pointing left */}
                <svg
                  className="env-side-flap-svg"
                  viewBox="0 0 80 440"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M80 0 L80 440 L48 440 L10 220 L48 0 Z"
                    className="env-side-flap-fill"
                  />
                  <path
                    d="M48 0 L10 220 L48 440"
                    fill="none"
                    className="env-side-flap-seam"
                    strokeWidth="1.8"
                  />
                </svg>

                {/* Wax seal positioned along the side-opening flap tip */}
                <div className="env-side-seal">
                  <OctagonFrameMotif size={38} className="env-seal-ring" />
                  <span className="env-seal-num mono-data">{stepNum}</span>
                </div>

                {/* Visible Vertical Cover Title + Clear Expand Affordance */}
                <div className="env-cover-spine">
                  <span className="env-cover-code mono-data">{option.shortCode}</span>
                  <span className="env-cover-title">{option.title}</span>
                </div>

                <div className="env-cover-bottom">
                  <div className="env-circle-icon">{option.icon}</div>
                  <span className="env-expand-cue">
                    <span>Open</span>
                    <ChevronRight size={13} />
                  </span>
                </div>
              </div>

              {/* Open State: Unsealed Side-Spine Pouch + Side-Sliding Letter Sheet */}
              <div className="env-open-stage" aria-hidden={!isOpen}>
                {/* Left Opened Envelope Spine Cover Fold */}
                <div className="env-open-spine" aria-hidden="true">
                  <div className="env-open-spine-seal">
                    <OctagonFrameMotif size={46} className="env-seal-ring" />
                    <span className="env-spine-icon">{option.icon}</span>
                  </div>
                  <span className="env-spine-num mono-data">{stepNum}</span>
                </div>

                {/* Letter Card Sliding Out From Inside the Side-Opening Cover */}
                <div className="env-open-sheet">
                  <div className="env-sheet-starburst" aria-hidden="true">
                    <StarburstMotif size={150} />
                  </div>

                  <div className="env-sheet-head">
                    <span className="env-sheet-pill mono-data">{option.code}</span>
                    <PlumRosetteMotif size={24} className="env-sheet-rosette" />
                  </div>

                  <div className="env-sheet-body">
                    <h3>{option.title}</h3>
                    <p className="env-sheet-tagline">{option.tagline}</p>
                    <p className="env-sheet-desc">{option.description}</p>
                  </div>

                  <div className="env-sheet-foot">
                    <span className="env-sheet-domain">{option.domainNote}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
