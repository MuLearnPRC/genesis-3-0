import React from 'react';
import { CalendarDays, CreditCard, MapPin, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GroovyDivider, TicketCard } from './retro/RetroUI';
import './EventInfoSection.css';

export const EventInfoSection: React.FC = () => (
  <section id="info" className="event-info-band">
    <GroovyDivider topColor="#FFF0C5" bottomColor="#8586B5" />

    <GroovyBackground variant="periwinkle" className="event-info-groovy-bg">
      <div className="container event-info-container groovy-reveal">
        <div className="retro-section-head">
          <h2 className="retro-section-title is-cream">Pass &amp; Event Details</h2>
          <p className="retro-section-lead on-bright">
            Everything verified for {EVENT_CONFIG.fullName} — from the online ideathon pass to the 24-hour campus finale.
          </p>
        </div>

        <div className="event-tickets-grid">
          <TicketCard
            tone="yellow"
            stubLabel="Phase 01"
            title="4-Hr Online Ideathon"
            subtitle={EVENT_CONFIG.importantDates.phase1}
            detail="Common challenge evaluated on problem understanding, innovation, feasibility, impact, and presentation."
            icon={<CalendarDays size={20} strokeWidth={2.5} />}
            tilt={-1.2}
          />
          <TicketCard
            tone="pink"
            stubLabel="Phase 02"
            title="24-Hr Offline Finale"
            subtitle={`${EVENT_CONFIG.importantDates.hackathon} · ${EVENT_CONFIG.venueCity}`}
            detail={`${EVENT_CONFIG.venueName} — seminar hall seating, high-speed internet, meals, refreshments, and overnight rest areas.`}
            icon={<MapPin size={20} strokeWidth={2.5} />}
            tilt={1.1}
          />
          <TicketCard
            tone="sky"
            stubLabel="Squad"
            title="25–30 Finalist Teams"
            subtitle="MAX 4 MEMBERS / TEAM"
            detail="Open to eligible student teams from colleges and universities across India; interdisciplinary builds encouraged."
            icon={<Users size={20} strokeWidth={2.5} />}
            tilt={1.0}
          />
          <TicketCard
            tone="orange"
            stubLabel="Fee"
            title="₹2,500 per Team"
            subtitle="SHORTLISTED FINALISTS ONLY"
            detail="Collected after the shortlist announcement (22–23 Jan 2027) along with Phase 2 confirmation instructions."
            icon={<CreditCard size={20} strokeWidth={2.5} />}
            tilt={-1.1}
          />
        </div>
      </div>
    </GroovyBackground>

    <GroovyDivider topColor="#8586B5" bottomColor="#FFF0C5" />
  </section>
);
