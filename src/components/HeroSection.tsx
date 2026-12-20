import React, { useEffect, useState } from 'react';
import { ArrowDown, ExternalLink, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { MuLearnMark } from './retro/MuLearnMark';
import { RetroPanel } from './retro/RetroPanel';
import { RetroButton } from './retro/RetroUI';
import { GroovyFlower, GroovyMarquee, SparkleStar4, SpinningStamp } from './retro/GroovyMotifs';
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
      <GroovyBackground
        variant="hero"
        className="hero-groovy-bg"
        bottomWave
        waveColor="#FFF0C5"
        waveAccent="#F7D77A"
        waveSeed={0}
      >
        <div className="container hero-container">
          <div className="groovy-sticker-pos hide-mobile hero-sticker-flower gsap-parallax-sticker">
            <GroovyFlower petalTone="pink" centerTone="yellow" size={88} spin />
          </div>
          <div className="groovy-sticker-pos hide-mobile hero-sticker-stamp gsap-parallax-sticker">
            <SpinningStamp
              idSuffix="hero"
              tone="yellow"
              size={122}
              centerLabel="24H"
              text="GENESIS 3.0 • 29–30 JAN 2027 • 24H HACK • "
            />
          </div>
          <div className="groovy-sticker-pos hide-mobile hero-sticker-spark-l gsap-parallax-sticker">
            <SparkleStar4 tone="yellow" size={46} />
          </div>
          <div className="groovy-sticker-pos hide-mobile hero-sticker-spark-r gsap-parallax-sticker">
            <SparkleStar4 tone="cream" size={42} />
          </div>

          <div className="hero-top-meta">
            <span className="hero-top-venue">
              <MapPin size={14} strokeWidth={2.8} aria-hidden="true" />
              <span>{EVENT_CONFIG.venueCity}</span>
            </span>
            <MuLearnMark tone="white" />
          </div>

          <div className="hero-brand-lockup">
            <h1 className="hero-h1-lockup">
              <span className="sr-only">GENESIS 3.0 — {EVENT_CONFIG.heroHeadline}</span>
              <GenesisWordmark showBurst showMeshInside />
            </h1>
            <p className="descriptor-type hero-descriptor">{EVENT_CONFIG.heroHeadline}</p>
            <p className="hero-sub-banner">
              A national-level innovation challenge bringing together student innovators to think beyond boundaries, tackle unexpected problems and build solutions that matter.
            </p>
          </div>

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
              <strong>4–6 Hour Online Ideathon</strong> ({EVENT_CONFIG.phase1Date}) ·{' '}
              <strong>24-Hour Offline Hackathon</strong> ({EVENT_CONFIG.phase2Date}) ·{' '}
              <strong>{EVENT_CONFIG.prizePool} Planned Prize Pool</strong>
            </p>
            <p className="hero-diff-badge mono-data">
              <strong>Phase 1 ≠ Phase 2</strong> · Independent challenges · {EVENT_CONFIG.expectedFinalists} advance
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
              <RetroButton href="#challenge" tone="yellow" size="lg">
                <span>Explore the Challenge</span>
                <ArrowDown size={18} strokeWidth={2.8} aria-hidden="true" />
              </RetroButton>
            </div>
          </RetroPanel>

          <p className="hero-organizers-strip">
            <span>
              Organised by <strong>{EVENT_CONFIG.organizers}</strong>
            </span>
            <span className="hero-org-sep" aria-hidden="true">·</span>
            <span>{EVENT_CONFIG.venueName}, {EVENT_CONFIG.venueCity}</span>
          </p>
        </div>
      </GroovyBackground>

      <div className="hero-marquee-bridge">
        <GroovyMarquee
          tone="yellow"
          tilt={-0.75}
          items={[
            'TWO CHALLENGES · TWO PHASES',
            '₹1,00,000 PLANNED PRIZE POOL',
            '4–6 HOUR ONLINE IDEATHON',
            '24-HOUR OFFLINE HACKATHON',
            '21 JAN & 29–30 JAN 2027',
            'μLearn PRC',
          ]}
        />
      </div>
    </section>
  );
};
