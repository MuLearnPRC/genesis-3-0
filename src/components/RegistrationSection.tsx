import React from 'react';
import {
  Building2,
  Clock,
  CreditCard,
  ExternalLink,
  GraduationCap,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import {
  FoldingFanMotif,
  GoldIngotMotif,
  LuckyCoinsMotif,
  OctagonFrameMotif,
  StarburstMotif,
  SumiBrushStrokeMotif,
} from './Motifs';
import './RegistrationSection.css';

interface RegRule {
  title: string;
  body: React.ReactNode;
  icon: 'cap' | 'users' | 'layers' | 'pay' | 'clock' | 'infra' | 'safety';
}

const REG_RULES: RegRule[] = [
  {
    icon: 'cap',
    title: 'Eligibility',
    body: 'Open to eligible student teams from colleges and universities across India.',
  },
  {
    icon: 'users',
    title: 'Team size',
    body: 'Maximum of 4 members per team. Interdisciplinary team collaboration encouraged.',
  },
  {
    icon: 'layers',
    title: 'Two-phase selection',
    body: (
      <>
        <span className="reg-line">Phase 1: 4-hour Online Ideathon (21 Jan 2027).</span>
        <span className="reg-line">
          Approximately 25–30 teams are shortlisted for the offline finale.
        </span>
      </>
    ),
  },
  {
    icon: 'pay',
    title: 'Finalist participation fee',
    body: (
      <>
        <span className="reg-line">₹2,500 per shortlisted finalist team.</span>
        <span className="reg-line">
          Collected after the shortlist announcement along with confirmation instructions.
        </span>
      </>
    ),
  },
  {
    icon: 'clock',
    title: '24-hour offline finale',
    body: 'Hosted 29–30 Jan 2027 with challenge briefing, mentor check-ins, progress reviews, and live project demos.',
  },
  {
    icon: 'infra',
    title: 'Infrastructure & hospitality',
    body: 'Seminar hall seating, power outlets, high-speed internet, audio/projection, meals, refreshments, and overnight rest areas.',
  },
  {
    icon: 'safety',
    title: 'Safety & campus support',
    body: 'Controlled entry and exit, faculty monitoring, security coordination, help desk signage, and first-aid support.',
  },
];

export const RegistrationSection: React.FC = () => {
  const renderIcon = (icon: RegRule['icon']) => {
    switch (icon) {
      case 'cap':
        return <GraduationCap size={20} aria-hidden="true" />;
      case 'users':
        return <Users size={20} aria-hidden="true" />;
      case 'layers':
        return <Layers size={20} aria-hidden="true" />;
      case 'pay':
        return <CreditCard size={20} aria-hidden="true" />;
      case 'clock':
        return <Clock size={20} aria-hidden="true" />;
      case 'infra':
        return <Building2 size={20} aria-hidden="true" />;
      case 'safety':
        return <ShieldCheck size={20} aria-hidden="true" />;
    }
  };

  return (
    <section id="registration" className="section-block registration-section">
      <div className="container scroll-3d-reveal">
        <div className="section-header section-header-ornate">
          <div className="header-fan-crest" aria-hidden="true">
            <FoldingFanMotif size={88} />
          </div>
          <h2>Event & registration guide</h2>
          <p className="section-lead">
            Format, finalist selection, campus infrastructure, and participation guidelines for GENESIS 3.0.
          </p>
        </div>

        <div className="reg-rules-grid">
          {REG_RULES.map((rule) => (
            <article key={rule.title} className="reg-rule-card ornate-frame">
              <div className="reg-rule-icon-wrap">
                <OctagonFrameMotif size={44} className="reg-rule-octagon" />
                <span className="reg-rule-icon">{renderIcon(rule.icon)}</span>
              </div>
              <div className="reg-rule-copy">
                <h3>{rule.title}</h3>
                <p>{rule.body}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Direct MakeMyPass Redirect Banner */}
        <div className="makemypass-cta-box ornate-frame">
          <div className="makemypass-starburst" aria-hidden="true">
            <StarburstMotif size={140} />
          </div>
          <div className="makemypass-copy">
            <div className="makemypass-ingot-row" aria-hidden="true">
              <GoldIngotMotif size={46} />
              <LuckyCoinsMotif size={96} />
            </div>
            <h3>Ready for Phase 1?</h3>
            <p>
              Register your team (up to 4 members) for the 4-hour online ideathon on 21 Jan 2027. Shortlisted finalists (25–30 teams) pay ₹2,500 per team for the 24-hour offline finale.
            </p>
            <div className="makemypass-perks">
              <span className="makemypass-perk-chip">Phase 1: 4-Hr Online Ideathon</span>
              <span className="makemypass-perk-chip">
                25–30 Finalist Teams · ₹2,500/Team If Selected
              </span>
            </div>
          </div>
          <a
            href={EVENT_CONFIG.makemypassUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary makemypass-btn"
          >
            <span>Register Now on MakeMyPass</span>
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        </div>

        {/* Important Dates Bar */}
        <div className="important-dates-bar ornate-frame">
          <h3>Important dates</h3>
          <div className="dates-brush-divider" aria-hidden="true">
            <SumiBrushStrokeMotif size={150} />
          </div>
          <div className="dates-grid">
            <div className="date-cell">
              <span className="date-label">Phase 1: Online Ideathon</span>
              <span className="date-val mono-data">
                {EVENT_CONFIG.importantDates.phase1}
              </span>
            </div>
            <div className="date-cell">
              <span className="date-label">Shortlist Announcement</span>
              <span className="date-val mono-data">
                {EVENT_CONFIG.importantDates.shortlist}
              </span>
            </div>
            <div className="date-cell">
              <span className="date-label">Phase 2: Offline Hackathon</span>
              <span className="date-val mono-data">
                {EVENT_CONFIG.importantDates.hackathon}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
