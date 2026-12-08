import React, { useEffect, useState } from 'react';
import { Calendar, ExternalLink, MapPin, Trophy } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { FireGoatMascot } from './FireGoatMascot';
import { HangingLanterns } from './HangingLanterns';
import {
  LuckyCoinsMotif,
  OctagonFrameMotif,
  StarburstMotif,
} from './Motifs';
import { PagodaScenery } from './PagodaScenery';
import './HeroSection.css';

interface HeroSectionProps {
  nightShift: boolean;
}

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

export const HeroSection: React.FC<HeroSectionProps> = ({ nightShift }) => {
  const [countdown, setCountdown] = useState(getCountdownParts);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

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
          <span>μ</span>
          <span>LEARN</span>
        </div>

        <div className="hero-venue-strip">
          <span className="venue-chip">
            <MapPin size={15} aria-hidden="true" />
            {EVENT_CONFIG.venueName}
          </span>
          <span className="venue-chip venue-chip-gold">
            <Calendar size={15} aria-hidden="true" />
            {EVENT_CONFIG.eventDatesLabel}
          </span>
        </div>

        <div className="hero-editorial-lockup">
          <div className="hero-starburst-left" aria-hidden="true">
            <StarburstMotif size={74} />
          </div>
          <h1 className="hero-title-serif">
            <span className="hero-title-word" data-intro-target="genesis">
              {EVENT_CONFIG.name}
            </span>{' '}
            <span
              className="hero-title-numeral hero-title-word"
              data-intro-target="edition"
            >
              {EVENT_CONFIG.edition}
            </span>
          </h1>
          <p className="hero-hackathon-subtitle">
            {EVENT_CONFIG.subtitle}
          </p>
          <div className="hero-starburst-right" aria-hidden="true">
            <StarburstMotif size={64} />
          </div>
        </div>

        <div className="hero-national-row">
          <span className="prize-medallion">
            <Trophy size={17} aria-hidden="true" />
            <span>{EVENT_CONFIG.prizePool}</span>
          </span>
        </div>

        <div className="hero-coins-accent" aria-hidden="true">
          <LuckyCoinsMotif size={96} />
        </div>

        {/* REMINDER! Lacquer Terminal Window with Octagonal Mascot & Countdown */}
        <div className="hero-terminal-window ornate-frame">
          <div className="terminal-titlebar">
            <div className="terminal-dots" aria-hidden="true">
              <span className="dot dot-red" />
              <span className="dot dot-gold" />
              <span className="dot dot-jade" />
            </div>
            <span className="terminal-heading mono-data">REMINDER!</span>
            <span aria-hidden="true" />
          </div>

          <div className="terminal-body">
            <div className="hero-mascot-frame">
              <div className="mascot-octagon-halo" aria-hidden="true">
                <OctagonFrameMotif size={150} />
              </div>
              <FireGoatMascot className="mascot-svg" nightShift={nightShift} />
            </div>

            <div className="terminal-status-col">
              <div className="status-headline-block">
                <h2 className="status-live-title">REGISTRATION LIVE</h2>
              </div>

              <div className="countdown-stack">
                <div className="countdown-digits mono-data">
                  <div className="countdown-cell">
                    <span key={`d-${countdown.days}`} className="countdown-num">
                      {pad(countdown.days)}
                    </span>
                    <span className="countdown-unit">Days</span>
                  </div>
                  <span className="countdown-sep" aria-hidden="true">:</span>
                  <div className="countdown-cell">
                    <span key={`h-${countdown.hours}`} className="countdown-num">
                      {pad(countdown.hours)}
                    </span>
                    <span className="countdown-unit">Hrs</span>
                  </div>
                  <span className="countdown-sep" aria-hidden="true">:</span>
                  <div className="countdown-cell">
                    <span key={`m-${countdown.minutes}`} className="countdown-num">
                      {pad(countdown.minutes)}
                    </span>
                    <span className="countdown-unit">Min</span>
                  </div>
                  <span className="countdown-sep" aria-hidden="true">:</span>
                  <div className="countdown-cell">
                    <span key={`s-${countdown.seconds}`} className="countdown-num">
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
          <a
            href={EVENT_CONFIG.makemypassUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>Register Now</span>
            <ExternalLink size={17} aria-hidden="true" />
          </a>
        </div>

        <p className="hero-organizer-line">
          <span>Organized by:</span> <strong>{EVENT_CONFIG.organizers}</strong>
        </p>
      </div>
    </section>
  );
};
