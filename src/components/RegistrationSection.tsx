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
import { RetroPanel } from './retro/RetroPanel';
import { RetroButton } from './retro/RetroUI';
import { CheckeredTape, GroovyFlower, SpinningStamp } from './retro/GroovyMotifs';
import './RegistrationSection.css';

interface RegRule {
  title: string;
  body: React.ReactNode;
  icon: 'cap' | 'users' | 'layers' | 'pay' | 'clock' | 'infra' | 'safety';
  tone: 'yellow' | 'sky' | 'pink' | 'periwinkle' | 'orange' | 'cream';
}

const REG_RULES: RegRule[] = [
  {
    icon: 'cap',
    tone: 'yellow',
    title: 'Eligibility',
    body: 'Open to eligible student teams from colleges and universities across India.',
  },
  {
    icon: 'users',
    tone: 'sky',
    title: 'Team size',
    body: 'Maximum of 4 members per team. Interdisciplinary team collaboration encouraged.',
  },
  {
    icon: 'layers',
    tone: 'pink',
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
    tone: 'periwinkle',
    title: 'Registration fee',
    body: (
      <>
        <span className="reg-line">₹2,500 per team (one-time fee).</span>
        <span className="reg-line">
          No additional cost for Phase 1 or Phase 2.
        </span>
      </>
    ),
  },
  {
    icon: 'clock',
    tone: 'orange',
    title: '24-hour offline finale',
    body: 'Hosted 29–30 Jan 2027 with challenge briefing, mentor check-ins, progress reviews, and live project demos.',
  },
  {
    icon: 'infra',
    tone: 'cream',
    title: 'Infrastructure & hospitality',
    body: 'Seminar hall seating, power outlets, high-speed internet, audio/projection, meals, refreshments, and overnight rest areas.',
  },
  {
    icon: 'safety',
    tone: 'yellow',
    title: 'Safety & campus support',
    body: 'Controlled entry and exit, faculty monitoring, security coordination, help desk signage, and first-aid support.',
  },
];

export const RegistrationSection: React.FC = () => {
  const renderIcon = (icon: RegRule['icon']) => {
    switch (icon) {
      case 'cap':
        return <GraduationCap size={20} strokeWidth={2.6} aria-hidden="true" />;
      case 'users':
        return <Users size={20} strokeWidth={2.6} aria-hidden="true" />;
      case 'layers':
        return <Layers size={20} strokeWidth={2.6} aria-hidden="true" />;
      case 'pay':
        return <CreditCard size={20} strokeWidth={2.6} aria-hidden="true" />;
      case 'clock':
        return <Clock size={20} strokeWidth={2.6} aria-hidden="true" />;
      case 'infra':
        return <Building2 size={20} strokeWidth={2.6} aria-hidden="true" />;
      case 'safety':
        return <ShieldCheck size={20} strokeWidth={2.6} aria-hidden="true" />;
    }
  };

  return (
    <section id="registration" className="section-band section-band-cream reg-retro-section">
      <div className="container groovy-reveal">
        <div className="retro-section-head">
          <h2 className="retro-section-title is-orange">Event &amp; Registration Guide</h2>
          <p className="retro-section-lead">
            Format, finalist selection, campus infrastructure, and participation guidelines for {EVENT_CONFIG.fullName}.
          </p>
        </div>

        <div className="reg-stickers-grid">
          {REG_RULES.map((rule) => (
            <article key={rule.title} className={`reg-sticker-card is-${rule.tone}`}>
              <div className="reg-sticker-icon">{renderIcon(rule.icon)}</div>
              <div className="reg-sticker-copy">
                <h3>{rule.title}</h3>
                <p>{rule.body}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Flagship Conversion RetroPanel matching portrait poster */}
        <div className="reg-cta-wrap">
          <div className="groovy-sticker-pos hide-mobile reg-cta-stamp gsap-parallax-sticker">
            <SpinningStamp
              idSuffix="reg"
              tone="pink"
              size={120}
              centerLabel="21"
              centerSublabel="JAN"
              text="APPLY NOW • MAX 4 • PHASE 1 IDEATHON • "
            />
          </div>
          <div className="groovy-sticker-pos hide-mobile reg-cta-flower gsap-parallax-sticker">
            <GroovyFlower petalTone="yellow" centerTone="sky" size={68} />
          </div>
          <RetroPanel
            id="register-cta"
            tabText="Register"
            showOrnaments
            className="reg-flagship-panel"
            innerClassName="reg-flagship-inner"
          >
            <h3 className="poster-headline-blue reg-flagship-title">
              Ready for Phase 1?
            </h3>
            <p className="reg-flagship-copy">
              Register your team (up to 4 members) for the 4-hour online ideathon on{' '}
              <strong>21 Jan 2027</strong>. Registration is{' '}
              <strong>₹2,500 per team</strong> — no additional cost for Phase 1 or Phase 2.
            </p>
            <RetroButton
              href={EVENT_CONFIG.makemypassUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="orange"
              size="lg"
            >
              <span>
                Register Now on MakeMyPass
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
              <ExternalLink size={18} strokeWidth={2.8} aria-hidden="true" />
            </RetroButton>
          </RetroPanel>
        </div>

        {/* Vintage Important Dates Stub Strip */}
        <div className="dates-stub-strip">
          <CheckeredTape tone="cream" className="dates-stub-tape" />
          <h3 className="dates-stub-heading">Important Dates</h3>
          <div className="dates-stub-grid">
            <div className="dates-stub-cell is-yellow">
              <span className="dates-stub-lbl">Phase 1: Online Ideathon</span>
              <span className="dates-stub-val mono-data">
                {EVENT_CONFIG.importantDates.phase1}
              </span>
            </div>
            <div className="dates-stub-cell is-pink">
              <span className="dates-stub-lbl">Shortlist Announcement</span>
              <span className="dates-stub-val mono-data">
                {EVENT_CONFIG.importantDates.shortlist}
              </span>
            </div>
            <div className="dates-stub-cell is-sky">
              <span className="dates-stub-lbl">Phase 2: Offline Hackathon</span>
              <span className="dates-stub-val mono-data">
                {EVENT_CONFIG.importantDates.hackathon}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
