import React, { useEffect, useState } from 'react';
import { ArrowDown, Sparkles, Trophy } from 'lucide-react';
import { EVENT_CONFIG, isEarlyBirdActive } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { RetroPanel } from './retro/RetroPanel';
import { RetroButton } from './retro/RetroUI';
import { GroovyFlower, GroovyMarquee, SparkleStar4, SpinningStamp } from './retro/GroovyMotifs';
import './HeroSection.css';

interface CountdownParts {
  days: string;
  hours: string;
  totalHours: string;
  minutes: string;
  seconds: string;
  stage: 'phase1' | 'phase2' | 'live' | 'ended';
}

function formatDiff(diff: number) {
  const totalSec = Math.floor(Math.max(0, diff) / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const totalHours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    totalHours: String(totalHours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

function getCountdown(now: number = Date.now()): CountdownParts {
  const phase1Target = new Date(EVENT_CONFIG.phase1KickoffIso).getTime();
  const phase2Start = new Date(EVENT_CONFIG.kickoffIso).getTime();
  const phase2End = new Date(EVENT_CONFIG.phase2EndIso).getTime();

  if (now < phase1Target) {
    return { ...formatDiff(phase1Target - now), stage: 'phase1' };
  }
  if (now < phase2Start) {
    return { ...formatDiff(phase2Start - now), stage: 'phase2' };
  }
  if (now < phase2End) {
    return { ...formatDiff(phase2End - now), stage: 'live' };
  }
  return {
    days: '00',
    hours: '00',
    totalHours: '00',
    minutes: '00',
    seconds: '00',
    stage: 'ended',
  };
}

export const HeroSection: React.FC = () => {
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = getCountdown(now);
  const earlyBird = isEarlyBirdActive(now);
  const isSprintView = countdown.stage === 'live' || countdown.stage === 'ended';

  const headline =
    countdown.stage === 'phase1'
      ? 'Phase 1 Kickoff'
      : countdown.stage === 'phase2'
        ? 'Phase 2 Kickoff'
        : countdown.stage === 'live'
          ? '24H Hackathon Live!'
          : 'Hackathon Concluded!';

  const timerLabel =
    countdown.stage === 'phase1'
      ? 'Countdown to Phase 1 Online Ideathon'
      : countdown.stage === 'phase2'
        ? 'Countdown to Phase 2 Offline Hackathon'
        : countdown.stage === 'live'
          ? '24-hour hackathon timer counting down to 30 January 2027, 2:00 PM IST'
          : '24-hour hackathon timer ended';

  const marqueeItems = [
    ...(earlyBird ? [`EARLY BIRD: ${EVENT_CONFIG.earlyBirdFeeAmount}/TEAM · TILL 31 DEC`] : []),
    'TWO CHALLENGES · TWO PHASES',
    '₹1,00,000 PRIZE POOL',
    '6-HOUR ONLINE IDEATHON (10 AM – 4 PM)',
    '24-HOUR OFFLINE HACKATHON',
    '20 JAN & 29–30 JAN 2027',
    'μLearn PRC × HYVE',
  ];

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
          <a
            href="#register"
            className="groovy-sticker-interactive hide-mobile hero-sticker-eb-stamp gsap-parallax-sticker"
            aria-label={
              earlyBird
                ? `Early Bird Offer: ${EVENT_CONFIG.earlyBirdFeeAmount} per team (was ${EVENT_CONFIG.standardFeeAmount}) till 31 December 2026`
                : `Phase 2 Fee: ${EVENT_CONFIG.standardFeeAmount} per team (not per person, max 4 members)`
            }
          >
            <SpinningStamp
              idSuffix="hero-eb"
              tone="yellow"
              size={126}
              centerLabel={earlyBird ? '₹2K' : '₹2.5K'}
              centerSublabel="TEAM"
              text={
                earlyBird
                  ? 'EARLY BIRD • TILL 31 DEC • ₹2,000 •'
                  : 'PHASE 2 FEE • ₹2,500 PER TEAM • MAX 4 •'
              }
            />
          </a>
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
            <p className="descriptor-type hero-descriptor">{EVENT_CONFIG.posterSubtitle}</p>
          </div>

          <RetroPanel
            tabText={
              countdown.stage === 'live'
                ? '24-Hour Build Timer'
                : earlyBird
                  ? 'Early Bird Open!'
                  : 'Heads Up!'
            }
            showOrnaments
            className="hero-announcement-panel"
            innerClassName="hero-announcement-inner"
          >
            <h2 className="poster-headline-blue hero-panel-headline">{headline}</h2>

            <div
              className={`hero-countdown ${isSprintView ? 'is-sprint' : ''}`.trim()}
              role="timer"
              aria-live="off"
              aria-label={timerLabel}
            >
              {!isSprintView && (
                <div className="hero-count-tile is-yellow">
                  <span key={`d-${countdown.days}`} className="hero-count-val mono-data hero-count-tick">
                    {countdown.days}
                  </span>
                  <span className="hero-count-lbl">Days</span>
                </div>
              )}
              <div className="hero-count-tile is-pink">
                <span
                  key={`h-${isSprintView ? countdown.totalHours : countdown.hours}`}
                  className="hero-count-val mono-data hero-count-tick"
                >
                  {isSprintView ? countdown.totalHours : countdown.hours}
                </span>
                <span className="hero-count-lbl">Hrs</span>
              </div>
              <div className="hero-count-tile is-sky">
                <span key={`m-${countdown.minutes}`} className="hero-count-val mono-data hero-count-tick">
                  {countdown.minutes}
                </span>
                <span className="hero-count-lbl">Min</span>
              </div>
              <div className="hero-count-tile is-periwinkle">
                <span key={`s-${countdown.seconds}`} className="hero-count-val mono-data hero-count-tick">
                  {countdown.seconds}
                </span>
                <span className="hero-count-lbl">Sec</span>
              </div>
            </div>

            {countdown.stage === 'live' && (
              <p className="hero-live-note mono-data">
                29 Jan, 2:00 PM → 30 Jan, 2:00 PM IST
              </p>
            )}

            <div className="hero-info-stack">
              <a href="#prizes" className="hero-prize-highlight" aria-label="₹1,00,000 Prize Pool">
                <span className="hero-prize-icon" aria-hidden="true">
                  <Trophy size={17} strokeWidth={2.7} />
                </span>
                <span className="hero-prize-val">{EVENT_CONFIG.prizePool}</span>
                <span className="hero-prize-lbl mono-data">Prize Pool</span>
              </a>

              {earlyBird && (
                <a
                  href="#register"
                  className="hero-early-bird-pill"
                  aria-label={`Early Bird offer: ${EVENT_CONFIG.earlyBirdFeeAmount} per team, discounted from ${EVENT_CONFIG.standardFeeAmount}, valid ${EVENT_CONFIG.earlyBirdRange}`}
                >
                  <span className="hero-eb-tag mono-data">
                    <Sparkles size={13} strokeWidth={2.8} aria-hidden="true" />
                    <span>Early Bird</span>
                  </span>
                  <span className="hero-eb-prices mono-data">
                    <del>{EVENT_CONFIG.standardFeeAmount}</del>
                    <strong>{EVENT_CONFIG.earlyBirdFeeAmount}</strong>
                    <span className="hero-eb-unit">/team</span>
                  </span>
                  <span className="hero-eb-dates mono-data">Till 31 Dec</span>
                </a>
              )}

              <div className="hero-diff-badge">
                <span><strong>Phase 1:</strong> 20 Jan 2027 (Online)</span>
                <span><strong>Phase 2:</strong> 29–30 Jan 2027 (Offline)</span>
              </div>
            </div>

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
          items={marqueeItems}
        />
      </div>
    </section>
  );
};
