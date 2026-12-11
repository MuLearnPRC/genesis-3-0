import React from 'react';
import { Lightbulb, Rocket, Trophy, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import {
  AuspiciousCloudMotif,
  EnsoMotif,
  FoldingFanMotif,
  OctagonFrameMotif,
  PlumRosetteMotif,
  SumiBrushStrokeMotif,
} from './Motifs';
import './AboutSection.css';

interface PillarItem {
  title: string;
  description: string;
  icon: 'trophy' | 'bulb' | 'users' | 'rocket';
}

const PILLARS: PillarItem[] = [
  {
    icon: 'trophy',
    title: 'Practical problem solving',
    description:
      'Apply technical knowledge to real-world challenges framed in consultation with industry partners.',
  },
  {
    icon: 'bulb',
    title: 'Two-phase format',
    description:
      'Start with a 4-hour online ideathon on 21 Jan 2027; 25–30 shortlisted teams advance to the campus finale.',
  },
  {
    icon: 'users',
    title: 'Industry & mentorship',
    description:
      'Connect students across India with mentors, judges, industry professionals, and the μLearn ecosystem.',
  },
  {
    icon: 'rocket',
    title: '24-hour prototype build',
    description:
      'Collaborate across disciplines in Chengannur to develop and demonstrate a working solution within 24 hours.',
  },
];

export const AboutSection: React.FC = () => {
  const renderIcon = (icon: PillarItem['icon']) => {
    switch (icon) {
      case 'trophy':
        return <Trophy size={20} aria-hidden="true" />;
      case 'bulb':
        return <Lightbulb size={20} aria-hidden="true" />;
      case 'users':
        return <Users size={20} aria-hidden="true" />;
      case 'rocket':
        return <Rocket size={20} aria-hidden="true" />;
    }
  };

  return (
    <section id="about" className="section-block about-section">
      <div className="container scroll-3d-reveal">
        <div className="about-split">
          <div className="about-narrative ornate-frame">
            <div className="about-enso-bg" aria-hidden="true">
              <EnsoMotif size={220} />
            </div>
            <div className="about-fan-header" aria-hidden="true">
              <FoldingFanMotif size={82} />
            </div>
            <span className="about-script-kicker">National Innovation Challenge · μLearn PRC &amp; HYVE</span>
            <h2>About {EVENT_CONFIG.fullName}</h2>
            <div className="about-brush-divider" aria-hidden="true">
              <SumiBrushStrokeMotif size={160} />
            </div>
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
            <div className="about-cloud-seal" aria-hidden="true">
              <AuspiciousCloudMotif size={110} />
            </div>
          </div>

          <div className="about-pillars">
            {PILLARS.map((pillar) => (
              <article key={pillar.title} className="pillar-item ornate-frame">
                <div className="pillar-corner-rosette" aria-hidden="true">
                  <PlumRosetteMotif size={30} />
                </div>
                <div className="pillar-icon-wrap">
                  <OctagonFrameMotif size={56} className="pillar-octagon" />
                  <span className="pillar-icon">{renderIcon(pillar.icon)}</span>
                </div>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
