import React from 'react';
import { AlertCircle, CheckCircle2, Clock, Globe, Info, MapPin, ShieldAlert } from 'lucide-react';
import { EVENT_CONFIG, isEarlyBirdActive } from '../config/event';
import { ILLUSTRATIVE_DOMAINS, PHASE1_POINTS, PHASE2_POINTS } from '../data/content';
import { GroovyBackground } from './retro/GroovyBackground';
import { DashedFrame } from './retro/RetroPanel';
import { RetroBadge } from './retro/RetroUI';
import { GroovyMarquee } from './retro/GroovyMotifs';
import './ChallengeSection.css';

export const ChallengeSection: React.FC = () => {
  const earlyBird = isEarlyBirdActive();
  return (
  <section id="challenge" className="challenge-band">
    <GroovyBackground
      variant="periwinkle"
      className="challenge-groovy-bg"
      topWave
      bottomWave
      waveColor="#FFF0C5"
      waveAccent="#F47C91"
      waveSeed={1}
    >
      <div className="container challenge-container groovy-reveal">
        <div className="retro-section-head">
          <h2 className="retro-section-title is-cream">
            Two Phases. Two Independent Challenges.
          </h2>
          <p className="retro-section-lead on-bright">
            GENESIS 3.0 follows a two-phase structure with independent challenges in each phase. Phase 1 is the selection round, while Phase 2 is the main offline development competition.
          </p>
        </div>

        {/* Centerpiece visual differentiator: Phase 1 ≠ Phase 2 */}
        <div className="diff-spotlight-banner" role="note" aria-label="Phase 1 and Phase 2 have completely different challenges">
          <DashedFrame className="diff-spotlight-inner">
            <div className="diff-visual-flow">
              <div className="diff-pill is-yellow">
                <span className="diff-pill-tag mono-data">Phase 01 · 20 Jan</span>
                <strong>Online Ideathon · 6 Hours</strong>
              </div>

              <div className="diff-not-equal" aria-hidden="true">
                <svg viewBox="0 0 112 112" className="diff-ne-burst">
                  <path
                    transform="translate(4,4)"
                    fill="#090909"
                    d="M56 4 L66 24 L88 12 L80 34 L104 34 L86 50 L106 66 L82 68 L90 92 L68 80 L56 106 L44 80 L22 92 L30 68 L6 66 L26 50 L8 34 L32 34 L24 12 L46 24 Z"
                  />
                  <path
                    fill="#F0440D"
                    stroke="#090909"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    d="M56 4 L66 24 L88 12 L80 34 L104 34 L86 50 L106 66 L82 68 L90 92 L68 80 L56 106 L44 80 L22 92 L30 68 L6 66 L26 50 L8 34 L32 34 L24 12 L46 24 Z"
                  />
                </svg>
                <span className="diff-ne-text">≠</span>
              </div>

              <div className="diff-pill is-sky">
                <span className="diff-pill-tag mono-data">Phase 02 · 29–30 Jan</span>
                <strong>Independent 24-Hour Hackathon</strong>
              </div>
            </div>

            <div className="diff-spotlight-copy">
              <h3>Different Challenges. Intended to Discourage Prebuilt Products.</h3>
              <p>
                The problem statement and technology tracks of Phase 1 do <strong>not</strong> determine the problem statement or tracks of Phase 2. On <strong>29 January 2027 at 2:00 PM</strong>, a completely different and independent problem statement is announced, giving shortlisted teams ({EVENT_CONFIG.expectedFinalists}) a fresh challenge to solve during the offline hackathon.
              </p>
            </div>
          </DashedFrame>
        </div>

        <div className="challenge-phases-grid">
          {/* PHASE 01 */}
          <article className="phase-poster-card is-yellow">
            <DashedFrame className="phase-poster-inner">
              <div className="phase-head-row">
                <RetroBadge tone="dark">Phase 01: Ideate</RetroBadge>
                <span className="phase-mode-chip mono-data">
                  <Globe size={14} strokeWidth={2.6} aria-hidden="true" />
                  <span>Online · 6 Hours</span>
                </span>
              </div>

              <h3 className="phase-title">The Online Ideathon</h3>
              <p className="phase-meta mono-data">
                <Clock size={14} strokeWidth={2.6} aria-hidden="true" />
                <span>20 JANUARY 2027, 10:00 AM – 4:00 PM | ONLINE | 6 HOURS</span>
              </p>
              <p className="phase-fee-pill is-free mono-data">
                FREE REGISTRATION · FREE IDEATHON CERTIFICATE
              </p>
              <p className="phase-copy">
                Enter the challenge, discover the tracks and develop your approach. Compete with teams across India for a place in the offline finale. Exact schedule will be announced.
              </p>
              <p className="phase-copy">
                Expected finalists: <strong>{EVENT_CONFIG.expectedFinalists}</strong> shortlisted based on Phase 1 performance to advance to the offline hackathon.
              </p>

              <div className="phase-list-box">
                <h4>Challenge &amp; Track Announcement</h4>
                <ul>
                  {PHASE1_POINTS.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} strokeWidth={2.6} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="phase-callout is-pink">
                <AlertCircle size={18} strokeWidth={2.6} aria-hidden="true" />
                <p>
                  <strong>Remember:</strong> Phase 1 problem statement and tracks do not determine Phase 2. Phase 2 will have a completely different and independent challenge.
                </p>
              </div>
            </DashedFrame>
          </article>

          {/* PHASE 02 */}
          <article className="phase-poster-card is-sky">
            <DashedFrame className="phase-poster-inner">
              <div className="phase-head-row">
                <RetroBadge tone="dark">Phase 02: Build</RetroBadge>
                <span className="phase-mode-chip mono-data">
                  <MapPin size={14} strokeWidth={2.6} aria-hidden="true" />
                  <span>Offline · 24 Hours</span>
                </span>
              </div>

              <h3 className="phase-title">The 24-Hour Offline Hackathon</h3>
              <p className="phase-meta mono-data">
                <Clock size={14} strokeWidth={2.6} aria-hidden="true" />
                <span>29 JAN, 2:00 PM to 30 JAN, 2:00 PM</span>
              </p>
              <p className="phase-venue-line">
                OFFLINE | {EVENT_CONFIG.venueName}, {EVENT_CONFIG.venueCity}
              </p>
              <p className="phase-fee-pill is-paid mono-data">
                {earlyBird ? (
                  <>
                    EARLY BIRD: <del>{EVENT_CONFIG.standardFeeAmount}</del>{' '}
                    <strong>{EVENT_CONFIG.earlyBirdFeeAmount}</strong> / TEAM · TILL 31 DEC 2026 (SHORTLISTED ONLY)
                  </>
                ) : (
                  '₹2,500 / TEAM (SHORTLISTED TEAMS ONLY)'
                )}
              </p>
              <p className="phase-copy">
                Make it to the finale, face an entirely new challenge and build your solution within 24 hours. The Phase 2 problem statement will not be a continuation of Phase 1.
              </p>

              <div className="phase-why-diff">
                <h4>
                  <ShieldAlert size={16} strokeWidth={2.8} aria-hidden="true" />
                  <span>Why are the challenges separate?</span>
                </h4>
                <p>
                  This separation is intentional and is designed to discourage prebuilt products. Teams must build their solutions in response to the Phase 2 challenge during the offline hackathon, demonstrating their ability to understand a new problem, adapt, collaborate and develop a working solution within the allotted time.
                </p>
              </div>

              <div className="phase-list-box">
                <h4>Independent Challenge Structure</h4>
                <ul>
                  {PHASE2_POINTS.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} strokeWidth={2.6} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </DashedFrame>
          </article>
        </div>

        {/* Illustrative Technology Areas (§6.2): clearly NOT confirmed tracks */}
        <div className="domains-note-panel">
          <DashedFrame className="domains-note-inner">
            <div className="domains-head">
              <RetroBadge tone="yellow">No Predefined Tracks</RetroBadge>
              <h3>Illustrative Technology Areas (Not Confirmed Tracks)</h3>
              <p>
                Although no specific tracks are predefined before the official challenge briefing, challenges may involve areas such as:
              </p>
            </div>
            <div className="domains-pill-grid">
              {ILLUSTRATIVE_DOMAINS.map((domain, idx) => (
                <span
                  key={domain}
                  className={`domain-chip is-${idx % 4 === 0 ? 'yellow' : idx % 4 === 1 ? 'sky' : idx % 4 === 2 ? 'pink' : 'cream'}`}
                >
                  {domain}
                </span>
              ))}
            </div>
            <p className="domains-disclaimer">
              <Info size={16} strokeWidth={2.6} aria-hidden="true" />
              <span>
                These are illustrative technology domains only and do not represent confirmed competition tracks.
              </span>
            </p>
          </DashedFrame>
        </div>
      </div>
    </GroovyBackground>

    <div className="challenge-marquee-bridge">
      <GroovyMarquee
        tone="sky"
        reverse
        tilt={0.65}
        items={[
          'NO PRE-ANNOUNCED TRACKS',
          'INDEPENDENT PHASE CHALLENGES',
          'REVEALED AT BRIEFING',
          'FREE FOR μLearn LVL 5+ TEAMS',
          '25–30 PHASE 2 TEAMS',
        ]}
      />
    </div>
  </section>
  );
};
