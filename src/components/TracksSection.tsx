import React from 'react';
import { Code2, Cpu, Globe, Lock, ShieldCheck } from 'lucide-react';
import { FoldingFanMotif } from './Motifs';
import InteractiveSelector, { type EnvelopeTrackOption } from './ui/interactive-selector';
import './TracksSection.css';

interface TrackItem {
  id: string;
  code: string;
  shortCode: string;
  name: string;
  tagline: string;
  description: string;
  domainNote: string;
  icon: 'code' | 'ai' | 'open' | 'shield' | 'lock';
}

const TRACKS: TrackItem[] = [
  {
    id: 'codeforge',
    code: 'TRACK 01 // FLAGSHIP',
    shortCode: 'TRACK 01',
    name: 'CODEFORGE',
    tagline: 'Building Scalable Solutions for Real-World Impact',
    description:
      'Web, mobile, and backend applications that solve real-world problems with clean engineering, strong execution, and live demo reliability.',
    domainNote: 'Full-Stack Web, Mobile & Distributed Systems',
    icon: 'code',
  },
  {
    id: 'ai-builders-lab',
    code: 'TRACK 02 // APPLIED ML',
    shortCode: 'TRACK 02',
    name: "AI BUILDER'S LAB",
    tagline: 'From Models to Meaningful Products',
    description:
      'AI/ML-based solutions with practical and real-world use cases.',
    domainNote: 'Applied ML, Inference & Intelligent Workflows',
    icon: 'ai',
  },
  {
    id: 'openstack',
    code: 'TRACK 03 // PUBLIC GOOD',
    shortCode: 'TRACK 03',
    name: 'OPENSTACK',
    tagline: 'Open Source for the Public Good',
    description:
      'Open-source tools and platforms built for communities and public benefit.',
    domainNote: 'Civic Tech, Developer Tooling & Open Repositories',
    icon: 'open',
  },
  {
    id: 'cyber-shield',
    code: 'TRACK 04 // DEFENSE',
    shortCode: 'TRACK 04',
    name: 'CYBER SHIELD',
    tagline: 'Defending the Digital Frontier',
    description:
      'Security solutions for threat detection, prevention, and safe systems.',
    domainNote: 'Threat Detection, AppSec & Network Defense',
    icon: 'shield',
  },
  {
    id: 'privacy-by-design',
    code: 'TRACK 05 // ZERO TRUST',
    shortCode: 'TRACK 05',
    name: 'PRIVACY BY DESIGN',
    tagline: 'Security Starts with Respect for Data',
    description:
      'Privacy-focused solutions using encryption, protection, and compliance.',
    domainNote: 'Zero-Tracking Identity & Encrypted Data Systems',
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
    code: track.code,
    shortCode: track.shortCode,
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
          <h2>Idea Tracks</h2>
          <p className="section-lead">
            Choose any envelope to inspect the five GENESIS 3.0 categories—competing
            for the ₹1,00,000 prize pool.
          </p>
        </div>

        <InteractiveSelector options={envelopeOptions} defaultActiveIndex={0} />
      </div>
    </section>
  );
};
