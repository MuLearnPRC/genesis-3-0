import React, { useEffect, useState } from 'react';
import { ArrowDown, Trophy } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { RetroPanel } from './retro/RetroPanel';
import { RetroButton } from './retro/RetroUI';
import { GroovyFlower, GroovyMarquee, SparkleStar4, SpinningStamp } from './retro/GroovyMotifs';
import './HeroSection.css';

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  stage: 'phase1' | 'phase2' | 'live';
}

function formatDiff(diff: number) {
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
  };
}

function getCountdown(): CountdownParts {
  const now = Date.now();
  const phase1Target = new Date(EVENT_CONFIG.phase1KickoffIso).getTime();
  const phase2Target = new Date(EVENT_CONFIG.kickoffIso).getTime();

  if (now < phase1Target) {
    return { ...formatDiff(phase1Target - now), stage: 'phase1' };
  }
  if (now < phase2Target) {
    return { ...formatDiff(phase2Target - now), stage: 'phase2' };
  }
  return { days: '00', hours: '00', minutes: '00', seconds: '00', stage: 'live' };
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
        waveAccent="#F47C91"
        waveSeed={0}
      >
        <div className="container hero-container">
          <div className="groovy-sticker-pos hide-mobile hero-sticker-flower gsap-parallax-sticker">
            <GroovyFlower petalTone="pink" centerTone="yellow" size={88} spin />
          </div>
          <div className="groovy-sticker-pos hide-mobile hero-sticker-stamp gsap-parallax-sticker">
            <SpinningStamp
              idSuffix="hero"
              tone="pink"
              size={122}
              centerLabel="24H"
              text="GENESIS 3.0 • 29–30 JAN 2027 • 24H •"
            />
          </div>
          <div className="groovy-sticker-pos hide-mobile hero-sticker-spark-l gsap-parallax-sticker">
            <SparkleStar4 tone="yellow" size={46} />
          </div>
          <div className="groovy-sticker-pos hide-mobile hero-sticker-spark-r gsap-parallax-sticker">
            <SparkleStar4 tone="cream" size={42} />
          </div>

          <div className="hero-brand-lockup">
            <h1 className="hero-h1-lockup">
              <span className="sr-only">GENESIS 3.0: A National Level 24hr Hackathon</span>
              <GenesisWordmark showBurst showMeshInside />
            </h1>
            <p className="descriptor-type hero-descriptor">A NATIONAL LEVEL 24HR HACKATHON</p>
          </div>

          <RetroPanel
            tabText="Heads Up!"
            showOrnaments
            className="hero-announcement-panel"
            innerClassName="hero-announcement-inner"
          >
            <h2 className="poster-headline-blue hero-panel-headline">
              {countdown.stage === 'phase1'
                ? 'Phase 1 Kickoff'
                : countdown.stage === 'phase2'
                  ? 'Phase 2 Kickoff'
                  : 'Hackathon Live!'}
            </h2>

            <div
              className="hero-countdown"
              role="timer"
              aria-live="off"
              aria-label={
                countdown.stage === 'phase1'
                  ? 'Countdown to Phase 1 Online Ideathon'
                  : 'Countdown to Phase 2 Offline Hackathon'
              }
            >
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

            <a href="#prizes" className="hero-prize-highlight" aria-label="₹1,00,000 Planned Prize and Reward Pool">
              <span className="hero-prize-icon" aria-hidden="true">
                <Trophy size={18} strokeWidth={2.7} />
              </span>
              <span className="hero-prize-val mono-data">{EVENT_CONFIG.prizePool}</span>
              <span className="hero-prize-lbl mono-data">Planned Prize Pool</span>
            </a>

            <p className="hero-diff-badge">
              <span><strong>Phase 1:</strong> {EVENT_CONFIG.phase1Date}, 10 AM (Online)</span>
              <span className="hero-diff-sep" aria-hidden="true">·</span>
              <span><strong>Phase 2:</strong> {EVENT_CONFIG.phase2Date}, 2 PM (Offline)</span>
            </p>

            <div className="hero-cta-row">
              {/* Intentional: scroll to #register so visitors read the site before MakeMyPass */}
              <RetroButton href="#register" tone="orange" size="lg">
                <span>Register Now</span>
                <ArrowDown size={18} strokeWidth={2.8} aria-hidden="true" />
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
          tone="sky"
          tilt={-0.75}
          items={[
            'TWO CHALLENGES · TWO PHASES',
            '₹1,00,000 PLANNED PRIZE POOL',
            '4–6 HOUR ONLINE IDEATHON',
            '24-HOUR OFFLINE HACKATHON',
            '20 JAN & 29–30 JAN 2027',
            'μLearn PRC × HYVE',
          ]}
        />
      </div>
    </section>
  );
};
