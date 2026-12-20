import React, { useState } from 'react';
import { BrainCircuit, Check, Code2, Cpu, Lightbulb, ShieldCheck } from 'lucide-react';
import { SparkleStar4 } from './retro/GroovyMotifs';
import './TracksSection.css';

interface TrackItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  domainNote: string;
  icon: 'ai' | 'shield' | 'code' | 'iot' | 'open';
  tone: 'orange-red' | 'periwinkle' | 'sky' | 'yellow' | 'pink';
  tilt: string;
}

const TRACKS: TrackItem[] = [
  {
    id: 'ai-ml',
    number: '01',
    name: 'AI & MACHINE LEARNING',
    tagline: 'Intelligent systems for real-world challenges',
    description:
      'Applied artificial intelligence and machine learning models built around practical problem statements.',
    domainNote: 'Tentative Technology Area · 01',
    icon: 'ai',
    tone: 'orange-red',
    tilt: '-1.2deg',
  },
  {
    id: 'cybersecurity',
    number: '02',
    name: 'CYBERSECURITY',
    tagline: 'Practical defense and system resilience',
    description:
      'Security engineering focused on threat analysis, safer infrastructure, and trustworthy digital systems.',
    domainNote: 'Tentative Technology Area · 02',
    icon: 'shield',
    tone: 'periwinkle',
    tilt: '1deg',
  },
  {
    id: 'web-mobile',
    number: '03',
    name: 'WEB & MOBILE APPS',
    tagline: 'End-to-end applications built to ship',
    description:
      'Full-stack web and mobile application development turning clear user needs into reliable working products.',
    domainNote: 'Tentative Technology Area · 03',
    icon: 'code',
    tone: 'sky',
    tilt: '-0.8deg',
  },
  {
    id: 'iot',
    number: '04',
    name: 'INTERNET OF THINGS',
    tagline: 'Connected hardware and real-time telemetry',
    description:
      'Sensor-driven embedded prototypes and connected IoT workflows designed for physical-world impact.',
    domainNote: 'Tentative Technology Area · 04',
    icon: 'iot',
    tone: 'yellow',
    tilt: '1.1deg',
  },
  {
    id: 'open-innovation',
    number: '05',
    name: 'OPEN INNOVATION',
    tagline: 'Interdisciplinary engineering without boundaries',
    description:
      'Open-ended technical concepts and collaborative solutions addressing real community or industry problems.',
    domainNote: 'Tentative Technology Area · 05',
    icon: 'open',
    tone: 'pink',
    tilt: '-1deg',
  },
];

const renderTrackIcon = (icon: TrackItem['icon']) => {
  switch (icon) {
    case 'ai':
      return <BrainCircuit size={22} strokeWidth={2.6} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={22} strokeWidth={2.6} aria-hidden="true" />;
    case 'code':
      return <Code2 size={22} strokeWidth={2.6} aria-hidden="true" />;
    case 'iot':
      return <Cpu size={22} strokeWidth={2.6} aria-hidden="true" />;
    case 'open':
      return <Lightbulb size={22} strokeWidth={2.6} aria-hidden="true" />;
  }
};

export const TracksSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(TRACKS[0].id);

  return (
    <section id="tracks" className="section-band section-band-cream tracks-retro-section">
      <div className="container groovy-reveal">
        <div className="retro-section-head tracks-head">
          <div className="groovy-sticker-pos hide-mobile tracks-spark-l gsap-parallax-sticker">
            <SparkleStar4 tone="sky" size={44} />
          </div>
          <div className="groovy-sticker-pos hide-mobile tracks-spark-r gsap-parallax-sticker">
            <SparkleStar4 tone="yellow" size={42} />
          </div>
          <h2 className="retro-section-title is-orange">Technology Areas</h2>
          <p className="retro-section-lead">
            Tentative challenge areas framed in consultation with our industry partner. Click any poster card to spotlight it.
          </p>
        </div>

        <div className="tracks-bento-grid">
          {TRACKS.map((track) => {
            const active = selectedId === track.id;
            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(track.id)}
                className={`track-poster-card is-${track.tone} ${active ? 'is-selected' : ''}`}
                style={{ ['--track-tilt' as string]: track.tilt }}
              >
                <div className="track-poster-inner">
                  <div className="track-poster-top">
                    <span className="track-num-sticker mono-data">{track.number}</span>
                    <span className="track-icon-disc">{renderTrackIcon(track.icon)}</span>
                  </div>

                  <p className="track-domain-tag mono-data">{track.domainNote}</p>
                  <h3 className="track-title">{track.name}</h3>
                  <p className="track-tagline">{track.tagline}</p>
                  <p className="track-desc">{track.description}</p>

                  <div className="track-status-row">
                    <span className="track-status-pill mono-data">
                      {active ? (
                        <>
                          <Check size={13} strokeWidth={3} aria-hidden="true" />
                          <span>Spotlighted</span>
                        </>
                      ) : (
                        'Explore area'
                      )}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
