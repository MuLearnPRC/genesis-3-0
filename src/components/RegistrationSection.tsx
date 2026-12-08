import React from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  GraduationCap,
  Layers,
  Trophy,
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
  icon: 'cap' | 'users' | 'clock' | 'fee' | 'pay' | 'layers' | 'trophy';
}

const REG_RULES: RegRule[] = [
  {
    icon: 'cap',
    title: 'Eligibility',
    body: 'Open to all undergraduate students from recognized institutions across India.',
  },
  {
    icon: 'users',
    title: 'Team Size',
    body: 'Teams of 2–4 members. Cross-college teams are welcome and encouraged.',
  },
  {
    icon: 'clock',
    title: 'Duration',
    body: '24-hour intensive offline hackathon with mentorship, night-shift fuel, and networking.',
  },
  {
    icon: 'fee',
    title: 'Registration Fee',
    body: (
      <>
        <span className="reg-line">Early Bird: ₹800 per team.</span>
        <span className="reg-line">
          FREE if any 2 members are Level 5+ in μLearn.
        </span>
      </>
    ),
  },
  {
    icon: 'pay',
    title: 'Payment Details',
    body: (
      <>
        <span className="reg-line">No upfront payment required.</span>
        <span className="reg-line">
          Teams pay the registration fee only if they qualify for Round 2.
        </span>
      </>
    ),
  },
  {
    icon: 'layers',
    title: 'Selection Process',
    body: (
      <>
        <span className="reg-line">Round 1: Online idea submission via MakeMyPass.</span>
        <span className="reg-line">
          Round 2: Shortlisted teams advance to the 24-hour offline hackathon.
        </span>
      </>
    ),
  },
  {
    icon: 'trophy',
    title: 'Prizes & Perks',
    body: '₹1,00,000 Prize Pool, certificates, Fire Goat swag, and check-in Hongbao drops.',
  },
];

export const RegistrationSection: React.FC = () => {
  const renderIcon = (icon: RegRule['icon']) => {
    switch (icon) {
      case 'cap':
        return <GraduationCap size={20} aria-hidden="true" />;
      case 'users':
        return <Users size={20} aria-hidden="true" />;
      case 'clock':
        return <Clock size={20} aria-hidden="true" />;
      case 'fee':
        return <CheckCircle2 size={20} aria-hidden="true" />;
      case 'pay':
        return <CreditCard size={20} aria-hidden="true" />;
      case 'layers':
        return <Layers size={20} aria-hidden="true" />;
      case 'trophy':
        return <Trophy size={20} aria-hidden="true" />;
    }
  };

  return (
    <section id="registration" className="section-block registration-section">
      <div className="container scroll-3d-reveal">
        <div className="section-header section-header-ornate">
          <div className="header-fan-crest" aria-hidden="true">
            <FoldingFanMotif size={88} />
          </div>
          <h2>Registration Details</h2>
          <p className="section-lead">
            Everything you need to know before registering your team on MakeMyPass.
          </p>
        </div>

        <div className="reg-rules-grid">
          {REG_RULES.map((rule) => (
            <article key={rule.title} className="reg-rule-card ornate-frame">
              <div className="reg-rule-icon-wrap">
                <OctagonFrameMotif size={52} className="reg-rule-octagon" />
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
            <h3>Ready to Enter the Courtyard?</h3>
            <p>
              Round 1 online idea submissions are hosted on MakeMyPass with zero
              upfront fee.
            </p>
            <div className="makemypass-perks">
              <span className="makemypass-perk-chip">No Upfront Fee</span>
              <span className="makemypass-perk-chip">
                Free Round 2 w/ 2+ μLearn Level 5+ Members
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
          <h3>Important Dates</h3>
          <div className="dates-brush-divider" aria-hidden="true">
            <SumiBrushStrokeMotif size={150} />
          </div>
          <div className="dates-grid">
            <div className="date-cell">
              <span className="date-label">Registration Opens</span>
              <span className="date-val mono-data">
                {EVENT_CONFIG.importantDates.opens}
              </span>
            </div>
            <div className="date-cell">
              <span className="date-label">Registration Closes</span>
              <span className="date-val mono-data">
                {EVENT_CONFIG.importantDates.closes}
              </span>
            </div>
            <div className="date-cell">
              <span className="date-label">Hackathon Date</span>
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
