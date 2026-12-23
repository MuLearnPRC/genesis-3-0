import React from 'react';
import { CalendarDays, CheckCircle2, Coffee, Gift, MapPin, UtensilsCrossed } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { EVENT_TIMELINE, PHASE2_PERKS, PLANNED_FACILITIES } from '../data/content';
import { RetroBadge } from './retro/RetroUI';
import { DashedFrame } from './retro/RetroPanel';
import { RetroRainbowArc } from './retro/GroovyMotifs';
import './ScheduleSection.css';

export const ScheduleSection: React.FC = () => (
  <section id="schedule" className="section-band section-band-cream schedule-retro-band">
    <div className="container schedule-container groovy-reveal">
      <div className="retro-section-head timeline-head">
        <div className="timeline-rainbow-crest" aria-hidden="true">
          <RetroRainbowArc />
        </div>
        <h2 className="retro-section-title is-orange">Event Timeline</h2>
        <p className="retro-section-lead">
          Key dates for participants, from registration through the Phase 1 online ideathon and the 24-hour offline hackathon finale.
        </p>
      </div>

      <div className="timeline-track">
        <div className="timeline-dashed-spine" aria-hidden="true" />
        <div className="timeline-spine-fill" aria-hidden="true" />

        {EVENT_TIMELINE.map((day, idx) => {
          const side = idx % 2 === 0 ? 'is-left' : 'is-right';
          return (
            <div key={day.step} className={`timeline-row ${side}`}>
              <div className={`timeline-node is-${day.tone}`} aria-hidden="true">
                <span className="mono-data">{day.step}</span>
              </div>

              <article className={`timeline-ticket is-${day.tone}`}>
                <div className="timeline-ticket-top">
                  <RetroBadge tone="cream">
                    <CalendarDays size={13} strokeWidth={2.6} aria-hidden="true" />
                    <span>{day.date}</span>
                  </RetroBadge>
                  <span className="timeline-status-chip mono-data">{day.status}</span>
                </div>
                <h3 className="timeline-ticket-title">{day.title}</h3>
                <ul className="timeline-bullets">
                  {day.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            </div>
          );
        })}
      </div>

      <p className="schedule-note">
        The detailed schedule, including reporting instructions and final presentation timings, will be communicated to confirmed finalists. All timings remain subject to official confirmation by the organising committee.
      </p>

      {/* 08. VENUE & PARTICIPANT EXPERIENCE (§11) */}
      <div className="venue-poster-card">
        <div className="venue-top-row">
          <div className="venue-icon-badge" aria-hidden="true">
            <MapPin size={28} strokeWidth={2.6} />
          </div>
          <div className="venue-copy">
            <RetroBadge tone="yellow">Venue &amp; Participant Experience</RetroBadge>
            <h3>{EVENT_CONFIG.venueFull}</h3>
            <p className="venue-desc">
              Venue facilities (subject to institutional approval):
            </p>
          </div>
        </div>
        <ul className="venue-facilities-grid">
          {PLANNED_FACILITIES.map((facility) => (
            <li key={facility}>
              <CheckCircle2 size={16} strokeWidth={2.6} aria-hidden="true" />
              <span>{facility}</span>
            </li>
          ))}
        </ul>

        <DashedFrame className="venue-perks-block" aria-label="Phase 2 Food, Refreshments and Swags">
          <div className="venue-perks-head">
            <RetroBadge tone="yellow">Phase 2 Perks</RetroBadge>
            <h4>More Than 24 Hours of Coding</h4>
            <p>
              We&apos;ve got more than just challenges planned for you. Participants attending the Phase 2 offline hackathon will be provided with:
            </p>
          </div>
          <div className="venue-perks-grid">
            {PHASE2_PERKS.map((perk) => (
              <article key={perk.id} className={`venue-perk-card is-${perk.tone}`}>
                <span className="venue-perk-icon" aria-hidden="true">
                  {perk.id === 'food' ? (
                    <UtensilsCrossed size={20} strokeWidth={2.6} />
                  ) : perk.id === 'refreshments' ? (
                    <Coffee size={20} strokeWidth={2.6} />
                  ) : (
                    <Gift size={20} strokeWidth={2.6} />
                  )}
                </span>
                <h5>{perk.title}</h5>
                <p>{perk.desc}</p>
              </article>
            ))}
          </div>
          <p className="venue-perks-tagline">
            Come for the challenge, stay for the experience, and take home more than just memories.
          </p>
        </DashedFrame>

        <p className="venue-disclaimer">
          Final campus arrangements, including overnight access and rest facilities, will be communicated to confirmed finalists and will be subject to institutional approval.
        </p>
      </div>
    </div>
  </section>
);
