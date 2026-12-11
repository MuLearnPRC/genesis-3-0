import React, { useEffect, useRef, useState } from 'react';
import { Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { HangingLanterns } from './HangingLanterns';
import {
  EnsoMotif,
  LuckyCoinsMotif,
  StarburstMotif,
  SumiBrushStrokeMotif,
} from './Motifs';
import { PagodaScenery } from './PagodaScenery';
import './HeroSection.css';

const EVENT_TARGET = new Date(EVENT_CONFIG.kickoffIso).getTime();

function getCountdownParts() {
  const now = Date.now();
  const diff = Math.max(0, EVENT_TARGET - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const HeroSection: React.FC = () => {
  const [countdown, setCountdown] = useState(getCountdownParts);
  const [titleSketchKey, setTitleSketchKey] = useState(0);
  const [isHoldingTitle, setIsHoldingTitle] = useState(false);
  const holdTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);
    return () => {
      window.clearInterval(timer);
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const clearHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsHoldingTitle(false);
  };

  const pad = (val: number) => String(val).padStart(2, '0');

  return (
    <section id="home" className="hero-section">
      {/* 3D Scroll-Driven Pagoda, Blossom Canopy & Moon Bridge Diorama */}
      <PagodaScenery />

      {/* Interactive Hanging Lanterns (Cylindrical, Ribbed Oval & Accordion) */}
      <div className="hero-lantern-layer">
        <HangingLanterns />
      </div>

      {/* Centered Courtyard Composition between the Twin Pagodas */}
      <div className="container hero-courtyard-center">
        {/* Vertical Seal Stamp inspired by Reference Image 2 */}
        <div className="hero-vertical-seal" aria-hidden="true">
          <span>μLearn PRC &amp; HYVE present</span>
        </div>

        <div className="hero-editorial-lockup">
          <div className="hero-enso-halo" aria-hidden="true">
            <EnsoMotif size={210} />
          </div>
          <div className="hero-starburst-left" aria-hidden="true">
            <StarburstMotif size={74} />
          </div>
          <h1
            className={`hero-title-serif${isHoldingTitle ? ' is-sketching' : ''}`}
            onPointerDown={(e) => {
              if (e.button !== 0 && e.pointerType === 'mouse') return;
              clearHold();
              holdTimerRef.current = window.setTimeout(() => {
                holdTimerRef.current = null;
                setTitleSketchKey((k) => k + 1);
                setIsHoldingTitle(true);
              }, 1000);
            }}
            onPointerUp={clearHold}
            onPointerLeave={clearHold}
            onPointerCancel={clearHold}
          >
            <span className="hero-title-word" data-intro-target="genesis">
              <span className="hero-title-rest">{EVENT_CONFIG.name}</span>
              {isHoldingTitle && (
                <span key={`g-${titleSketchKey}`} className="hero-title-fx" aria-hidden="true">
                  <span className="hero-title-outline">{EVENT_CONFIG.name}</span>
                  <span className="hero-title-fill">{EVENT_CONFIG.name}</span>
                </span>
              )}
            </span>{' '}
            <span
              className="hero-title-numeral hero-title-word"
              data-intro-target="edition"
            >
              <span className="hero-title-rest">{EVENT_CONFIG.edition}</span>
              {isHoldingTitle && (
                <span key={`e-${titleSketchKey}`} className="hero-title-fx" aria-hidden="true">
                  <span className="hero-title-outline">{EVENT_CONFIG.edition}</span>
                  <span className="hero-title-fill">{EVENT_CONFIG.edition}</span>
                </span>
              )}
            </span>
          </h1>
          <p className="hero-hackathon-subtitle">
            {EVENT_CONFIG.subtitle}
          </p>
          <div className="hero-brush-sweep" aria-hidden="true">
            <SumiBrushStrokeMotif size={210} />
          </div>
          <div className="hero-starburst-right" aria-hidden="true">
            <StarburstMotif size={64} />
          </div>
        </div>

        <div className="hero-national-row">
          <span className="prize-medallion">
            <Users size={17} aria-hidden="true" />
            <span>{EVENT_CONFIG.highlightBadge}</span>
          </span>
        </div>

        <div className="hero-coins-accent" aria-hidden="true">
          <LuckyCoinsMotif size={96} />
        </div>

        {/* Lacquer Status Card with Countdown */}
        <div className="hero-terminal-window ornate-frame">
          <div className="terminal-body">
            <div className="terminal-status-col">
              <div className="status-headline-block">
                <h2 className="status-live-title">PHASE 2 KICKOFF</h2>
                <p className="countdown-target mono-data">
                  {EVENT_CONFIG.kickoffLabel}
                </p>
              </div>

              <div className="countdown-stack">
                <div className="countdown-digits mono-data">
                  <div className="countdown-cell">
                    <span className="countdown-num">
                      {pad(countdown.days)}
                    </span>
                    <span className="countdown-unit">Days</span>
                  </div>
                  <span className="countdown-sep" aria-hidden="true">:</span>
                  <div className="countdown-cell">
                    <span className="countdown-num">
                      {pad(countdown.hours)}
                    </span>
                    <span className="countdown-unit">Hrs</span>
                  </div>
                  <span className="countdown-sep" aria-hidden="true">:</span>
                  <div className="countdown-cell">
                    <span className="countdown-num">
                      {pad(countdown.minutes)}
                    </span>
                    <span className="countdown-unit">Min</span>
                  </div>
                  <span className="countdown-sep" aria-hidden="true">:</span>
                  <div className="countdown-cell">
                    <span className="countdown-num">
                      {pad(countdown.seconds)}
                    </span>
                    <span className="countdown-unit">Sec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-actions">
          <a href="#registration" className="btn btn-primary">
            <span>Register Now</span>
          </a>
        </div>

        <p className="hero-organizer-line">
          <span>Organised by:</span> <strong>{EVENT_CONFIG.organizers}</strong>
        </p>
      </div>
    </section>
  );
};
