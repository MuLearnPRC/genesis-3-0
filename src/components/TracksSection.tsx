import React from 'react';
import { BrainCircuit, Code2, Cpu, Lightbulb, ShieldCheck } from 'lucide-react';
import { FoldingFanMotif } from './Motifs';
import InteractiveSelector, { type EnvelopeTrackOption } from './ui/interactive-selector';
import './TracksSection.css';

interface TrackItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  domainNote: string;
  icon: 'ai' | 'shield' | 'code' | 'iot' | 'open';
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
  },
];

const renderTrackIcon = (icon: TrackItem['icon']) => {
  switch (icon) {
    case 'ai':
      return <BrainCircuit size={18} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={18} aria-hidden="true" />;
    case 'code':
      return <Code2 size={18} aria-hidden="true" />;
    case 'iot':
      return <Cpu size={18} aria-hidden="true" />;
    case 'open':
      return <Lightbulb size={18} aria-hidden="true" />;
  }
};

export const TracksSection: React.FC = () => {
  const envelopeOptions: EnvelopeTrackOption[] = TRACKS.map((track) => ({
    id: track.id,
    number: track.number,
    title: track.name,
    tagline: track.tagline,
    description: track.description,
    domainNote: track.domainNote,
    icon: renderTrackIcon(track.icon),
  }));

  return (
    <section id="tracks" className="section-block tracks-section">
      <div className="container scroll-3d-reveal">
        <div className="section-header section-header-ornate">
          <div className="header-fan-crest" aria-hidden="true">
            <FoldingFanMotif size={88} />
          </div>
          <h2>Technology areas</h2>
          <p className="section-lead">
            Tentative challenge areas framed in consultation with our industry partner.
          </p>
        </div>

        <InteractiveSelector options={envelopeOptions} defaultActiveIndex={0} />
      </div>
    </section>
  );
};
