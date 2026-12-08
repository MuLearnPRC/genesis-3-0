import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EVENT_CONFIG } from '../config/event';
import './FirstLoadIntro.css';

export type IntroPhase = 'hold' | 'transforming' | 'settling' | 'done';

interface FirstLoadIntroProps {
  phase: IntroPhase;
  onStartTransform: () => void;
  onStartSettle: () => void;
  onComplete: () => void;
  onSkip: () => void;
}

interface FlyDeltas {
  gx: number;
  gy: number;
  gs: number;
  ex: number;
  ey: number;
  es: number;
}

const DEFAULT_DELTAS: FlyDeltas = {
  gx: 0,
  gy: 0,
  gs: 1,
  ex: 0,
  ey: 0,
  es: 1,
};

export const FirstLoadIntro: React.FC<FirstLoadIntroProps> = ({
  phase,
  onStartTransform,
  onStartSettle,
  onComplete,
  onSkip,
}) => {
  const [deltas, setDeltas] = useState<FlyDeltas>(DEFAULT_DELTAS);

  // Refs sit on the untransformed outer slots so resize recomputations stay exact
  const genesisSlotRef = useRef<HTMLDivElement | null>(null);
  const editionSlotRef = useRef<HTMLDivElement | null>(null);

  const measureFlyDeltas = useCallback(() => {
    const targetGenesis = document.querySelector<HTMLElement>(
      '[data-intro-target="genesis"]'
    );
    const targetEdition = document.querySelector<HTMLElement>(
      '[data-intro-target="edition"]'
    );

    if (
      !targetGenesis ||
      !targetEdition ||
      !genesisSlotRef.current ||
      !editionSlotRef.current
    ) {
      return;
    }

    // Batch all DOM reads before state write
    const tGenRect = targetGenesis.getBoundingClientRect();
    const tEdRect = targetEdition.getBoundingClientRect();
    const iGenRect = genesisSlotRef.current.getBoundingClientRect();
    const iEdRect = editionSlotRef.current.getBoundingClientRect();

    if (iGenRect.width > 0 && iEdRect.width > 0) {
      setDeltas({
        gx:
          tGenRect.left +
          tGenRect.width / 2 -
          (iGenRect.left + iGenRect.width / 2),
        gy:
          tGenRect.top +
          tGenRect.height / 2 -
          (iGenRect.top + iGenRect.height / 2),
        gs: tGenRect.width / iGenRect.width,
        ex:
          tEdRect.left +
          tEdRect.width / 2 -
          (iEdRect.left + iEdRect.width / 2),
        ey:
          tEdRect.top +
          tEdRect.height / 2 -
          (iEdRect.top + iEdRect.height / 2),
        es: tEdRect.width / iEdRect.width,
      });
    }
  }, []);

  // Measure and trigger flight back into Hero slots after outline + fill sweeps finish
  useEffect(() => {
    if (phase !== 'hold') return;

    const transformTimer = window.setTimeout(() => {
      measureFlyDeltas();
      onStartTransform();
    }, 1420);

    return () => window.clearTimeout(transformTimer);
  }, [phase, measureFlyDeltas, onStartTransform]);

  // Keep landing target aligned if viewport resizes mid-flight
  useEffect(() => {
    if (phase !== 'transforming') return;
    window.addEventListener('resize', measureFlyDeltas);
    return () => window.removeEventListener('resize', measureFlyDeltas);
  }, [phase, measureFlyDeltas]);

  // Orchestrate transforming -> settling -> done after staggered courtyard elements finish
  useEffect(() => {
    if (phase === 'transforming') {
      const settleTimer = window.setTimeout(() => {
        onStartSettle();
      }, 720);
      return () => window.clearTimeout(settleTimer);
    }

    if (phase === 'settling') {
      const doneTimer = window.setTimeout(() => {
        onComplete();
      }, 360);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase, onStartSettle, onComplete]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSkip]);

  const stageClass = [
    'first-load-intro',
    'is-drawing',
    phase === 'transforming' ? 'is-transforming' : '',
    phase === 'settling' ? 'is-settling' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const flyStyle = {
    '--fly-genesis-x': `${deltas.gx.toFixed(2)}px`,
    '--fly-genesis-y': `${deltas.gy.toFixed(2)}px`,
    '--fly-genesis-s': deltas.gs.toFixed(4),
    '--fly-edition-x': `${deltas.ex.toFixed(2)}px`,
    '--fly-edition-y': `${deltas.ey.toFixed(2)}px`,
    '--fly-edition-s': deltas.es.toFixed(4),
  } as React.CSSProperties;

  return (
    <div className={stageClass} style={flyStyle} aria-hidden="true">
      <div className="intro-backdrop" />
      <div className="intro-grid-lines" />

      <div className="intro-topbar">
        <span className="intro-kicker">
          {EVENT_CONFIG.venueName} · {EVENT_CONFIG.eventDatesLabel} · 火羊年
        </span>
        <button
          type="button"
          className="intro-skip-btn"
          onClick={onSkip}
          tabIndex={phase === 'hold' ? 0 : -1}
        >
          <span>Enter Courtyard</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="intro-stage-center">
        <div ref={genesisSlotRef} className="intro-word-flyer intro-word-genesis">
          <div className="intro-word-mover">
            <span className="intro-glyph-base intro-glyph-outline">
              {EVENT_CONFIG.name}
            </span>
            <span className="intro-glyph-base intro-glyph-fill">
              {EVENT_CONFIG.name}
            </span>
          </div>
        </div>

        <div ref={editionSlotRef} className="intro-word-flyer intro-word-edition">
          <div className="intro-word-mover">
            <span className="intro-glyph-base intro-glyph-outline">
              {EVENT_CONFIG.edition}
            </span>
            <span className="intro-glyph-base intro-glyph-fill">
              {EVENT_CONFIG.edition}
            </span>
          </div>
        </div>

        <p className="intro-subline">
          {EVENT_CONFIG.subtitle} · {EVENT_CONFIG.themeTitle}
        </p>
      </div>

      <div className="intro-bottombar">
        <span className="intro-bottom-note">
          {EVENT_CONFIG.organizers}
        </span>
        <span className="intro-bottom-note">03 // {EVENT_CONFIG.subtitle.toUpperCase()}</span>
      </div>
    </div>
  );
};
