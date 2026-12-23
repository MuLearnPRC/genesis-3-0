import React, { useEffect } from 'react';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from '../components/retro/GroovyBackground';
import { GenesisWordmark } from '../components/retro/GenesisWordmark';
import { MuLearnMark } from '../components/retro/MuLearnMark';
import { RetroPanel } from '../components/retro/RetroPanel';
import { RetroButton } from '../components/retro/RetroUI';
import './LegalPage.css';

export type LegalSlug = 'code-of-conduct' | 'terms' | 'refund-policy';

interface LegalDoc {
  title: string;
  tab: string;
  summary: string;
  sections: ReadonlyArray<{ heading: string; body: string }>;
}

const LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  'code-of-conduct': {
    title: 'Code of Conduct',
    tab: 'Fair Play',
    summary:
      'GENESIS 3.0 is committed to a respectful, safe, and collaborative environment for all participants, mentors, judges, volunteers, and organisers.',
    sections: [
      {
        heading: 'Respectful Participation',
        body: 'Treat every participant, mentor, judge, volunteer, and campus staff member with respect. Harassment, discrimination, intimidation, or disruptive behaviour will not be tolerated during either the online ideathon (Phase 1) or the offline hackathon (Phase 2).',
      },
      {
        heading: 'Original Work & Integrity',
        body: 'Phase 1 and Phase 2 have separate, independent problem statements. Teams must build their Phase 2 solution during the 24-hour offline hackathon in response to the announced challenge. Misrepresentation, plagiarism, or submitting prebuilt products violates the spirit of the event and may lead to disqualification.',
      },
      {
        heading: 'Campus Safety & Compliance',
        body: 'During Phase 2 at Providence College of Engineering, Chengannur, participants must follow all institutional rules, check-in/check-out procedures, and instructions from faculty coordinators and volunteers.',
      },
      {
        heading: 'Reporting Concerns',
        body: 'If you experience or witness any concern, contact a student coordinator or faculty mentor on site, or email prc.mulearn@providence.edu.in. The complete participant handbook will be shared with registered teams before the event.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    tab: 'Guidelines',
    summary:
      'These preliminary terms outline how GENESIS 3.0 operates. Final detailed rules and guidelines are published by the organising committee before the relevant phase.',
    sections: [
      {
        heading: 'Event Structure & Teams',
        body: 'GENESIS 3.0 consists of Phase 1 (6-hour online ideathon on 20 January 2027, 10:00 AM to 4:00 PM) and Phase 2 (24-hour offline hackathon on 29–30 January 2027, starting 2:00 PM). Teams may have up to 4 members. Approximately 25–30 shortlisted teams advance to Phase 2.',
      },
      {
        heading: 'Judging & Prizes',
        body: 'Evaluation criteria, scoring weightage, and final decisions of the judging panel are communicated before the relevant phase and are final. The planned prize and reward pool of ₹1,00,000 covers main competition prizes, mystery gifts, and in-event rewards; final allocation is announced by the organising committee.',
      },
      {
        heading: 'Schedule & Policy Updates',
        body: 'All schedules, logistics, partnerships, and policies remain subject to confirmation and adjustment by μLearn PRC × HYVE, Providence College of Engineering. Material updates will be communicated to registered teams via official channels.',
      },
      {
        heading: 'μLearn Level 5+ Benefit',
        body: 'Teams meeting the verified eligibility requirement of two μLearn Level 5 or above members may qualify for one free Phase 2 team ticket, subject to verification. This benefit waives the Phase 2 team fee (₹2,000 Early Bird / ₹2,500 standard) only and does not cover travel, accommodation, or personal expenses.',
      },
    ],
  },
  'refund-policy': {
    title: 'Refund & Cancellation Policy',
    tab: 'Fees & Tickets',
    summary:
      'Important information about participation fees, ticket transfers, and cancellations for GENESIS 3.0.',
    sections: [
      {
        heading: 'Phase 1 & Phase 2 Fees',
        body: 'Phase 1 (Online Ideathon) registration is completely free and includes a free participation certificate for all participants. Only shortlisted teams entering Phase 2 (Offline Hackathon) pay the team fee — discounted to ₹2,000 per team during Early Bird registration (23–31 December 2026) and ₹2,500 per team (not per person) after 31 December 2026 — unless waived through the verified μLearn Level 5+ team benefit.',
      },
      {
        heading: 'Cancellations & Refunds',
        body: 'Specific refund timelines, eligibility conditions, and transfer rules for confirmed tickets are governed by the official registration notice and MakeMyPass event terms. Teams requesting assistance regarding a payment or cancellation should contact the organising committee as early as possible.',
      },
      {
        heading: 'Event Changes or Cancellation',
        body: 'In the event of unforeseen circumstances requiring rescheduling or cancellation by the organisers, registered teams will be notified through official communication channels with guidance on next steps.',
      },
      {
        heading: 'Need Help with Registration?',
        body: 'Reach out to prc.mulearn@providence.edu.in or contact coordinators George Benoy (+91 90745 63391) and Febin Abey (+91 77364 87295) for verification or ticket-related queries.',
      },
    ],
  },
};

interface LegalPageProps {
  slug: LegalSlug;
  onNavigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ slug, onNavigate }) => {
  const doc = LEGAL_DOCS[slug];

  useEffect(() => {
    document.title = `${doc.title} | GENESIS 3.0`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [doc.title, slug]);

  return (
    <main className="legal-page">
      <GroovyBackground variant="periwinkle" className="legal-groovy-bg">
        <div className="container legal-container">
          <header className="legal-topbar">
            <a
              href="/"
              className="legal-home-wordmark"
              aria-label="GENESIS 3.0 Home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              <GenesisWordmark compact showBurst={false} showMeshInside={false} fill="#F0440D" />
            </a>
            <MuLearnMark tone="white" />
          </header>

          <RetroPanel
            tabText={doc.tab}
            showOrnaments
            className="legal-panel"
            innerClassName="legal-panel-inner"
          >
            <div className="legal-header">
              <span className="legal-kicker mono-data">
                <ShieldCheck size={14} strokeWidth={2.6} aria-hidden="true" />
                <span>{EVENT_CONFIG.fullName} · Preliminary Policy</span>
              </span>
              <h1 className="poster-headline-blue legal-title">{doc.title}</h1>
              <p className="legal-summary">{doc.summary}</p>
            </div>

            <div className="legal-sections">
              {doc.sections.map((section) => (
                <section key={section.heading} className="legal-section">
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </section>
              ))}
            </div>

            <nav className="legal-cross-links" aria-label="Legal documents">
              {(['code-of-conduct', 'terms', 'refund-policy'] as const).map((item) => (
                <a
                  key={item}
                  href={`/${item}`}
                  className={`legal-cross-pill ${item === slug ? 'is-active' : ''}`}
                  aria-current={item === slug ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/${item}`);
                  }}
                >
                  {LEGAL_DOCS[item].title}
                </a>
              ))}
            </nav>

            <div className="legal-footer-actions">
              <RetroButton
                href="/"
                tone="orange"
                size="md"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
              >
                <ArrowLeft size={16} strokeWidth={2.8} aria-hidden="true" />
                <span>Back to Home</span>
              </RetroButton>
              <a href={`mailto:${EVENT_CONFIG.email}`} className="legal-email-link">
                <Mail size={16} strokeWidth={2.5} aria-hidden="true" />
                <span>{EVENT_CONFIG.email}</span>
              </a>
            </div>
          </RetroPanel>
        </div>
      </GroovyBackground>
    </main>
  );
};
