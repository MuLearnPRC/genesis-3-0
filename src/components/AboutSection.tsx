import React from 'react';
import { Compass } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { RetroBadge } from './retro/RetroUI';
import { DashedFrame } from './retro/RetroPanel';
import { GroovyFlower, RetroRainbowArc, SparkleStar4, VinylDisc } from './retro/GroovyMotifs';
import './AboutSection.css';

export const AboutSection: React.FC = () => (
  <section id="about" className="section-band section-band-cream about-retro-section">
    <div className="container groovy-reveal">
      <div className="about-story-wrap">
        <div className="about-rainbow-peek" aria-hidden="true">
          <RetroRainbowArc />
        </div>
        <div className="groovy-sticker-interactive about-vinyl-badge">
          <VinylDisc label="GENESIS" sublabel="33 / 45 RPM" labelTone="orange-red" size={102} />
        </div>
        <div className="groovy-sticker-pos hide-mobile about-sparkle gsap-parallax-sticker">
          <SparkleStar4 tone="sky" size={40} />
        </div>
        <div className="groovy-sticker-pos hide-mobile about-flower gsap-parallax-sticker">
          <GroovyFlower petalTone="sky" centerTone="yellow" size={72} />
        </div>
        <div className="about-story-card">
          <DashedFrame className="about-story-inner">
            <div className="about-badge-row">
              <RetroBadge tone="yellow" rotate={-2}>Edition {EVENT_CONFIG.edition}</RetroBadge>
              <RetroBadge tone="pink" rotate={2}>
                <span className="preserve-case">{EVENT_CONFIG.organizers}</span>
              </RetroBadge>
            </div>
            <h2 className="retro-section-title is-orange about-heading">
              More Than Just a Hackathon.
            </h2>
            <p className="about-lead">
              <strong>{EVENT_CONFIG.fullName}</strong> is a national-level innovation challenge
              organised by <strong>{EVENT_CONFIG.organizersFull}</strong>. With two independent
              competition phases, participants will face different challenges, explore new
              possibilities and demonstrate their ability to innovate under pressure.
            </p>
            <p className="about-body">
              Building upon the experience and achievements of its previous editions,{' '}
              <strong>{EVENT_CONFIG.fullName}</strong> brings together student innovators from
              institutions across India, beginning with a 6-hour online ideathon and
              culminating in a 24-hour offline hackathon where shortlisted teams receive a
              separate problem statement and challenge.
            </p>

            <div className="about-vision-callout">
              <div className="about-vision-icon" aria-hidden="true">
                <Compass size={20} strokeWidth={2.6} />
              </div>
              <div>
                <span className="about-vision-label mono-data">Vision</span>
                <p>
                  To establish GENESIS as a nationally recognised student innovation platform
                  that connects creativity, technology and practical problem-solving.
                </p>
              </div>
            </div>

            <div className="about-fact-stickers">
              <div className="about-fact-sticker is-sky">
                <span className="about-fact-num mono-data">2</span>
                <span className="about-fact-lbl">Phases</span>
              </div>
              <div className="about-fact-sticker is-yellow">
                <span className="about-fact-num mono-data">24h</span>
                <span className="about-fact-lbl">Offline Build</span>
              </div>
              <div className="about-fact-sticker is-pink">
                <span className="about-fact-num mono-data">₹1L</span>
                <span className="about-fact-lbl">Prize Pool</span>
              </div>
            </div>
          </DashedFrame>
        </div>
      </div>
    </div>
  </section>
);
