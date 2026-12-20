import React from 'react';
import { MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GroovyDivider, RetroBadge } from './retro/RetroUI';
import { GroovyFlower, RetroRainbowArc } from './retro/GroovyMotifs';
import './ScheduleSection.css';

interface JourneyMilestone {
  step: string;
  time: string;
  title: string;
  location: string;
  note: string;
  status: 'live' | 'upcoming';
  tone: 'yellow' | 'sky' | 'pink' | 'periwinkle' | 'cream' | 'orange';
}

const JOURNEY_STEPS: JourneyMilestone[] = [
  {
    step: '01',
    time: 'Dec 2026 – Early Jan 2027',
    title: 'Planning & Industry Outreach',
    location: 'μLearn PRC & HYVE',
    note: 'Institutional coordination, industry partner onboarding, and sponsorship discussions.',
    status: 'live',
    tone: 'yellow',
  },
  {
    step: '02',
    time: 'Before 21 Jan 2027',
    title: 'Challenge & Registrations',
    location: 'All-India Online Portal',
    note: 'Challenge finalisation with industry partner, publicity, and student team registrations.',
    status: 'live',
    tone: 'sky',
  },
  {
    step: '03',
    time: '21 Jan 2027',
    title: 'Phase 1: 4-Hr Online Ideathon',
    location: 'Online · Common Challenge',
    note: 'Teams analyse the common problem statement and submit concept, technical approach, and presentation.',
    status: 'upcoming',
    tone: 'pink',
  },
  {
    step: '04',
    time: '22–23 Jan 2027',
    title: 'Shortlist Announcement',
    location: '25–30 Finalist Teams',
    note: 'Submissions evaluated on problem understanding, innovation, feasibility, impact, and presentation.',
    status: 'upcoming',
    tone: 'periwinkle',
  },
  {
    step: '05',
    time: '23–28 Jan 2027',
    title: 'Finalist Confirmations & Prep',
    location: '₹2,500 Fee · Campus Readiness',
    note: 'Finalists confirm Phase 2 seats while venue, high-speed network, power, and logistics are arranged.',
    status: 'upcoming',
    tone: 'cream',
  },
  {
    step: '06',
    time: '29–30 Jan 2027',
    title: 'Phase 2: 24-Hr Offline Hackathon',
    location: EVENT_CONFIG.venueName,
    note: 'Inauguration, 24-hour development, mentor reviews, working prototype demos, and results.',
    status: 'upcoming',
    tone: 'yellow',
  },
];

export const ScheduleSection: React.FC = () => (
  <section id="journey" className="schedule-retro-band">
    <GroovyDivider topColor="#FFF0C5" bottomColor="#F36A0B" />

    <GroovyBackground variant="warm" className="schedule-groovy-bg">
      <div className="container schedule-container groovy-reveal">
        <div className="retro-section-head timeline-head">
          <div className="timeline-rainbow-crest" aria-hidden="true">
            <RetroRainbowArc />
          </div>
          <div className="groovy-sticker-pos hide-mobile timeline-flower gsap-parallax-sticker">
            <GroovyFlower petalTone="yellow" centerTone="pink" size={72} spin />
          </div>
          <h2 className="retro-section-title is-cream">Proposed Timeline</h2>
          <p className="retro-section-lead on-bright">
            Two-phase execution roadmap from the Phase 1 online ideathon to the 24-hour campus finale.
          </p>
        </div>

        <div className="timeline-track">
          {/* Thick winding dashed connector spine + live scroll-scrubbed progress bar */}
          <div className="timeline-dashed-spine" aria-hidden="true" />
          <div className="timeline-spine-fill" aria-hidden="true" />

          {JOURNEY_STEPS.map((item, idx) => {
            const side = idx % 2 === 0 ? 'is-left' : 'is-right';
            return (
              <div key={item.step} className={`timeline-row ${side}`}>
                {/* Circular numbered badge centered on spine */}
                <div className={`timeline-node is-${item.tone}`} aria-hidden="true">
                  <span className="mono-data">{item.step}</span>
                </div>

                {/* Alternating retro ticket card */}
                <article className={`timeline-ticket is-${item.tone}`}>
                  <div className="timeline-ticket-top">
                    <RetroBadge tone={item.status === 'live' ? 'orange' : 'cream'}>
                      {item.time}
                    </RetroBadge>
                    <span className="timeline-status-chip mono-data">
                      {item.status === 'live' ? 'Now Live' : 'Upcoming'}
                    </span>
                  </div>
                  <h3 className="timeline-ticket-title">{item.title}</h3>
                  <p className="timeline-ticket-loc">
                    <MapPin size={14} strokeWidth={2.8} aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>
                  <p className="timeline-ticket-note">{item.note}</p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </GroovyBackground>

    <GroovyDivider topColor="#F36A0B" bottomColor="#FFF0C5" />
  </section>
);
