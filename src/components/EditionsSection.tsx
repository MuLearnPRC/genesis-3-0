import React from 'react';
import { Flame, Globe, Handshake, Layers, Lightbulb, Rocket, Trophy, Users } from 'lucide-react';
import { EVENT_OBJECTIVES } from '../data/content';
import { GroovyBackground } from './retro/GroovyBackground';
import { RetroBadge } from './retro/RetroUI';
import { GroovyFlower, SparkleStar4 } from './retro/GroovyMotifs';
import { EditionGallery } from './EditionGallery';
import './EditionsSection.css';

const OBJECTIVE_ICONS = [Lightbulb, Rocket, Globe, Users, Layers, Flame, Handshake, Trophy] as const;

export const EditionsSection: React.FC = () => (
  <section id="editions" className="editions-band">
    <GroovyBackground
      variant="periwinkle"
      className="editions-groovy-bg"
      topWave
      bottomWave
      waveColor="#FFF0C5"
      waveAccent="#65BCEB"
      waveSeed={1}
    >
      <div className="container editions-container groovy-reveal">
        {/* 02. EVENT OBJECTIVES (Master Document §2) */}
        <div className="retro-section-head">
          <h2 className="retro-section-title is-cream">Event Objectives</h2>
          <p className="retro-section-lead on-bright">
            What GENESIS 3.0 is built to foster for student developers, designers and innovators across India.
          </p>
        </div>

        <div className="why-grid">
          {EVENT_OBJECTIVES.map((item, idx) => {
            const Icon = OBJECTIVE_ICONS[idx % OBJECTIVE_ICONS.length];
            return (
              <article key={item.title} className={`why-card is-${item.tone}`}>
                <span className="why-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.6} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>

        {/* 09. PREVIOUS EDITIONS: THE GENESIS JOURNEY */}
        <div className="editions-history-block">
          <div className="retro-section-head editions-head">
            <div className="groovy-sticker-pos hide-mobile editions-flower gsap-parallax-sticker">
              <GroovyFlower petalTone="yellow" centerTone="pink" size={74} spin />
            </div>
            <div className="groovy-sticker-pos hide-mobile editions-spark gsap-parallax-sticker">
              <SparkleStar4 tone="cream" size={40} />
            </div>
            <h2 className="retro-section-title is-orange">A Legacy of Innovation. A Bigger Stage Ahead.</h2>
            <p className="retro-section-lead on-bright">
              GENESIS has grown from 11 participating teams in its first edition to 37 abstract submissions and 20 finalist teams in its second edition. Now, GENESIS 3.0 takes the next step towards a national innovation experience.
            </p>
          </div>

          <div className="editions-grid">
            <article className="edition-card is-cream">
              <RetroBadge tone="yellow">Edition 01</RetroBadge>
              <h3>GENESIS 1.0</h3>
              <p className="edition-stat mono-data">11 Participating Teams</p>
              <p className="edition-desc">
                The first edition established GENESIS as a student innovation initiative, bringing together 11 participating teams. It involved collaborations with <strong>IEEE SB PRC, Lumino, CSI, Process</strong> and the <strong>College Senate</strong>.
              </p>
            </article>

            <article className="edition-card is-pink">
              <RetroBadge tone="dark">Edition 02</RetroBadge>
              <h3>GENESIS 2.0</h3>
              <p className="edition-stat mono-data">37 Abstracts · 20 Finalists</p>
              <ul className="edition-breakdown">
                <li>4 teams from Providence College of Engineering.</li>
                <li>14 teams from other institutions across Kerala.</li>
                <li>2 teams from outside Kerala.</li>
              </ul>
              <p className="edition-desc">
                Institutional and ecosystem support included <strong>IEEE SB PRC</strong> and the <strong>College Senate</strong>, with refreshment partnerships from <strong>Kulti Ice Cream</strong> and <strong>Mysterious Penna</strong>. The edition culminated in a 24-hour on-campus hackathon.
              </p>
            </article>

            <article className="edition-card is-orange">
              <RetroBadge tone="yellow">Edition 03 · Next Chapter</RetroBadge>
              <h3>GENESIS 3.0</h3>
              <p className="edition-stat mono-data">National-Level Experience</p>
              <p className="edition-desc">
                Building upon the experience of its previous editions, GENESIS 3.0 aims to expand participation to a national audience, introduce independent challenges across two phases, increase industry and ecosystem engagement, and strengthen the overall participant experience through a planned <strong>₹1,00,000</strong> prize and reward pool.
              </p>
            </article>
          </div>
        </div>

        {/* Previous Editions Photo Gallery (1.0 & 2.0) */}
        <EditionGallery />
      </div>
    </GroovyBackground>
  </section>
);
