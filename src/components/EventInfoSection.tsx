import React from 'react';
import { CalendarDays, CreditCard, MapPin, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { TicketCard } from './retro/RetroUI';
import { GroovyMarquee, SparkleStar4 } from './retro/GroovyMotifs';
import './EventInfoSection.css';

export const EventInfoSection: React.FC = () => (
  <section id="info" className="event-info-band">
    <GroovyBackground
      variant="periwinkle"
      className="event-info-groovy-bg"
      topWave
      bottomWave
      waveColor="#FFF0C5"
      waveAccent="#F47C91"
      waveSeed={1}
    >
      <div className="container event-info-container groovy-reveal">
        <div className="retro-section-head event-info-head">
          <div className="groovy-sticker-pos hide-mobile info-spark-l gsap-parallax-sticker">
            <SparkleStar4 tone="yellow" size={44} />
          </div>
          <div className="groovy-sticker-pos hide-mobile info-spark-r gsap-parallax-sticker">
            <SparkleStar4 tone="pink" size={40} />
          </div>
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

    <div className="info-marquee-bridge">
      <GroovyMarquee
        tone="pink"
        reverse
        tilt={0.65}
        items={[
          'AI & MACHINE LEARNING',
          'CYBERSECURITY',
          'WEB & MOBILE APPS',
          'INTERNET OF THINGS',
          'OPEN INNOVATION',
        ]}
      />
    </div>
  </section>
);
