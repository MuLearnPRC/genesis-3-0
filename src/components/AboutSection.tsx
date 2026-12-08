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
    title: 'National Level',
    description:
      'Compete with the brightest minds from colleges across India in this flagship hackathon.',
  },
  {
    icon: 'bulb',
    title: 'Innovation Driven',
    description:
      'Showcase your creativity and problem-solving skills to build solutions that matter.',
  },
  {
    icon: 'users',
    title: 'Team Collaboration',
    description:
      'Work with your team to brainstorm, develop, and present innovative project ideas.',
  },
  {
    icon: 'rocket',
    title: 'Launch Your Ideas',
    description:
      'Get the platform to transform your concepts into reality and make a real impact.',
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
            <span className="about-script-kicker">Chapter III · Fire Goat</span>
            <h2>About {EVENT_CONFIG.fullName}</h2>
            <div className="about-brush-divider" aria-hidden="true">
              <SumiBrushStrokeMotif size={160} />
            </div>
            <p className="about-lead">
              <strong>{EVENT_CONFIG.fullName}</strong> is the third edition of our
              national-level hackathon, organized by <strong>μLearn PRC</strong> in
              collaboration with <strong>{EVENT_CONFIG.venueName}</strong>.
            </p>
            <p className="about-body">
              After two hugely successful editions, GENESIS returns in February 2027
              under the <strong>{EVENT_CONFIG.themeTitle}</strong> motif—continuing
              its mission to empower student innovators and problem solvers where
              innovation meets execution.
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
