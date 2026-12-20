import React, { useEffect, useState } from 'react';
import { ArrowDown, ExternalLink, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { MuLearnMark } from './retro/MuLearnMark';
import { RetroPanel } from './retro/RetroPanel';
import { GroovyDivider, RetroButton } from './retro/RetroUI';
import './HeroSection.css';

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  started: boolean;
}

function getCountdown(): CountdownParts {
  const target = new Date(EVENT_CONFIG.kickoffIso).getTime();
  const diff = Math.max(0, target - Date.now());
  if (diff <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00', started: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    started: false,
  };
}

export const HeroSection: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownParts>(getCountdown);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="home" className="hero-poster-section">
      <GroovyBackground variant="hero" className="hero-groovy-bg">
        <div className="container hero-container">
          {/* Top-right white μLearn PRC mark matching official portrait poster */}
          <div className="hero-top-meta">
            <span className="hero-top-venue">
              <MapPin size={14} strokeWidth={2.8} aria-hidden="true" />
              <span>{EVENT_CONFIG.venueCity}</span>
            </span>
            <MuLearnMark tone="white" />
          </div>

          {/* Monumental GENESIS + 3.0 Starburst + yellow descriptor */}
          <div className="hero-brand-lockup">
            <h1 className="hero-h1-lockup">
              <span className="sr-only">GENESIS 3.0 — A National Level Hackathon</span>
              <GenesisWordmark showBurst showMeshInside />
            </h1>
            <p className="descriptor-type hero-descriptor">
              {EVENT_CONFIG.posterSubtitle}
            </p>
          </div>

          {/* Iconic portrait-poster RetroPanel */}
          <RetroPanel
            tabText="Heads Up!"
            showOrnaments
            className="hero-announcement-panel"
            innerClassName="hero-announcement-inner"
          >
            <h2 className="poster-headline-blue hero-panel-headline">
              {countdown.started ? 'Hackathon Live!' : 'Phase 2 Kickoff'}
            </h2>

            <div className="hero-countdown" role="timer" aria-live="off" aria-label="Countdown to Phase 2 Hackathon">
              <div className="hero-count-tile is-yellow">
                <span className="hero-count-val mono-data">{countdown.days}</span>
                <span className="hero-count-lbl">Days</span>
              </div>
              <div className="hero-count-tile is-pink">
                <span className="hero-count-val mono-data">{countdown.hours}</span>
                <span className="hero-count-lbl">Hrs</span>
              </div>
              <div className="hero-count-tile is-sky">
                <span className="hero-count-val mono-data">{countdown.minutes}</span>
                <span className="hero-count-lbl">Min</span>
              </div>
              <div className="hero-count-tile is-periwinkle">
                <span className="hero-count-val mono-data">{countdown.seconds}</span>
                <span className="hero-count-lbl">Sec</span>
              </div>
            </div>

            <p className="hero-dates-line">
              Phase 1: <strong>21 Jan 2027</strong> · Phase 2: <strong>29–30 Jan 2027</strong>
            </p>

            <div className="hero-cta-row">
              <RetroButton
                href={EVENT_CONFIG.makemypassUrl}
                target="_blank"
                rel="noopener noreferrer"
                tone="orange"
                size="lg"
              >
                <span>Register Now</span>
                <ExternalLink size={18} strokeWidth={2.8} aria-hidden="true" />
              </RetroButton>
              <RetroButton href="#tracks" tone="yellow" size="lg">
                <span>Explore Tracks</span>
                <ArrowDown size={18} strokeWidth={2.8} aria-hidden="true" />
              </RetroButton>
            </div>
          </RetroPanel>

          {/* Verified Organiser Attribution Strip */}
          <p className="hero-organizers-strip">
            <span>
              Organised by <strong>{EVENT_CONFIG.organizers}</strong>
            </span>
            <span className="hero-org-sep" aria-hidden="true">·</span>
            <span>{EVENT_CONFIG.venueName}</span>
          </p>
        </div>
      </GroovyBackground>

      <GroovyDivider topColor="#F0440D" bottomColor="#FFF0C5" />
    </section>
  );
};
