import React from 'react';
import { Code2, Cpu, Globe, Lock, ShieldCheck } from 'lucide-react';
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
  icon: 'code' | 'ai' | 'open' | 'shield' | 'lock';
}

const TRACKS: TrackItem[] = [
  {
    id: 'codeforge',
    number: '01',
    name: 'CODEFORGE',
    tagline: 'Web and mobile software built for live reliability',
    description:
      'Web, mobile, and backend apps engineered with clean architecture and dependable live demos.',
    domainNote: 'Full-Stack Web & Mobile Systems',
    icon: 'code',
  },
  {
    id: 'ai-builders-lab',
    number: '02',
    name: "AI BUILDER'S LAB",
    tagline: 'Applied machine learning for practical tools',
    description:
      'AI and machine learning software designed for verifiable everyday workflows.',
    domainNote: 'Applied ML & Inference Workflows',
    icon: 'ai',
  },
  {
    id: 'openstack',
    number: '03',
    name: 'OPENSTACK',
    tagline: 'Open-source tools built for community use',
    description:
      'Public-good platforms and developer utilities built for open collaboration.',
    domainNote: 'Civic Tech & Developer Tooling',
    icon: 'open',
  },
  {
    id: 'cyber-shield',
    number: '04',
    name: 'CYBER SHIELD',
    tagline: 'Practical defense for modern applications',
    description:
      'Security tooling focused on threat detection and safer system architecture.',
    domainNote: 'AppSec & Network Defense',
    icon: 'shield',
  },
  {
    id: 'privacy-by-design',
    number: '05',
    name: 'PRIVACY BY DESIGN',
    tagline: 'Encrypted data systems built on user consent',
    description:
      'Privacy tools built on client-side encryption and strict data protection.',
    domainNote: 'Encrypted Identity & Data Systems',
    icon: 'lock',
  },
];

const renderTrackIcon = (icon: TrackItem['icon']) => {
  switch (icon) {
    case 'code':
      return <Code2 size={18} aria-hidden="true" />;
    case 'ai':
      return <Cpu size={18} aria-hidden="true" />;
    case 'open':
      return <Globe size={18} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={18} aria-hidden="true" />;
    case 'lock':
      return <Lock size={18} aria-hidden="true" />;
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
          <h2>Idea tracks</h2>
          <p className="section-lead">
            Pick one of five GENESIS 3.0 tracks competing for the ₹1,00,000
            prize pool.
          </p>
        </div>

        <InteractiveSelector options={envelopeOptions} defaultActiveIndex={0} />
      </div>
    </section>
  );
};
