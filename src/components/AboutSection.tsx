import React from 'react';
import { Lightbulb, Rocket, Trophy, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { RetroBadge } from './retro/RetroUI';
import { GroovyFlower, RetroRainbowArc, SparkleStar4, VinylDisc } from './retro/GroovyMotifs';
import './AboutSection.css';

interface PillarItem {
  title: string;
  description: string;
  icon: 'trophy' | 'bulb' | 'users' | 'rocket';
  tone: 'yellow' | 'sky' | 'pink' | 'periwinkle';
  tilt: string;
}

const PILLARS: PillarItem[] = [
  {
    icon: 'trophy',
    tone: 'yellow',
    tilt: '-1.4deg',
    title: 'Practical problem solving',
    description:
      'Apply technical knowledge to real-world challenges framed in consultation with industry partners.',
  },
  {
    icon: 'bulb',
    tone: 'sky',
    tilt: '1.2deg',
    title: 'Two-phase format',
    description:
      'Start with a 4-hour online ideathon on 21 Jan 2027; 25–30 shortlisted teams advance to the campus finale.',
  },
  {
    icon: 'users',
    tone: 'pink',
    tilt: '-1deg',
    title: 'Industry & mentorship',
    description:
      'Connect students across India with mentors, judges, industry professionals, and the μLearn ecosystem.',
  },
  {
    icon: 'rocket',
    tone: 'periwinkle',
    tilt: '1.3deg',
    title: '24-hour prototype build',
    description:
      'Collaborate across disciplines in Chengannur to develop and demonstrate a working solution within 24 hours.',
  },
];

export const AboutSection: React.FC = () => {
  const renderIcon = (icon: PillarItem['icon']) => {
    switch (icon) {
      case 'trophy':
        return <Trophy size={22} strokeWidth={2.6} aria-hidden="true" />;
      case 'bulb':
        return <Lightbulb size={22} strokeWidth={2.6} aria-hidden="true" />;
      case 'users':
        return <Users size={22} strokeWidth={2.6} aria-hidden="true" />;
      case 'rocket':
        return <Rocket size={22} strokeWidth={2.6} aria-hidden="true" />;
    }
  };

  return (
    <section id="about" className="section-band section-band-cream about-retro-section">
      <div className="container groovy-reveal">
        <div className="about-editorial-grid">
          {/* Asymmetrical Editorial Poster Statement */}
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
            <div className="about-story-card">
            <div className="about-story-inner">
              <div className="about-badge-row">
                <RetroBadge tone="yellow" rotate={-2}>Edition {EVENT_CONFIG.edition}</RetroBadge>
                <RetroBadge tone="pink" rotate={2}>
                  <span>
                    Submitted to <span className="preserve-case">{EVENT_CONFIG.submittedTo}</span>
                  </span>
                </RetroBadge>
              </div>
              <h2 className="retro-section-title is-orange about-heading">
                About {EVENT_CONFIG.fullName}
              </h2>
              <p className="about-lead">
                <strong>{EVENT_CONFIG.fullName}</strong> is a national-level
                innovation challenge culminating in a 24-hour offline hackathon,
                organised in collaboration by <strong>μLearn PRC</strong> and{' '}
                <strong>HYVE</strong> at{' '}
                <strong>{EVENT_CONFIG.venueName}, {EVENT_CONFIG.venueCity}</strong>.
              </p>
              <p className="about-body">
                Bringing together student innovators from colleges and universities
                across India under the <strong>{EVENT_CONFIG.themeTitle}</strong>{' '}
                theme, the event offers a two-phase journey to collaborate, learn
                from industry mentors, and build practical prototypes.
              </p>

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
                  <span className="about-fact-num mono-data">25–30</span>
                  <span className="about-fact-lbl">Finalist Teams</span>
                </div>
              </div>
            </div>
            </div>
          </div>

          {/* Staggered Colour-Blocked Pillar Cards */}
          <div className="about-pillars-wrap">
            <div className="groovy-sticker-pos hide-mobile about-flower gsap-parallax-sticker">
              <GroovyFlower petalTone="sky" centerTone="yellow" size={70} />
            </div>
            <div className="about-pillars-grid">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className={`about-pillar-card is-${pillar.tone}`}
                style={{ ['--card-tilt' as string]: pillar.tilt }}
              >
                <div className="about-pillar-icon">{renderIcon(pillar.icon)}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
