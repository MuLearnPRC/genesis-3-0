import React from 'react';
import { EVENT_CONFIG } from '../config/event';
import { FoldingFanMotif } from './Motifs';
import HowItWorks, { type HowItWorksStep, type PinCardTheme } from './ui/how-it-works';
import './ScheduleSection.css';

interface JourneyMilestone {
  step: string;
  phase: 'registration' | 'hackathon';
  time: string;
  title: string;
  location: string;
  note: string;
  status: 'live' | 'upcoming';
  theme: PinCardTheme;
}

const JOURNEY_STEPS: JourneyMilestone[] = [
  {
    step: '01',
    phase: 'registration',
    time: '20 Dec 2026',
    title: 'Early Bird Starts',
    location: 'MakeMyPass Portal',
    note: 'Early Bird registrations open on MakeMyPass.',
    status: 'live',
    theme: 'vermilion',
  },
  {
    step: '02',
    phase: 'registration',
    time: '21 Dec 2026',
    title: 'Website Goes Live',
    location: 'GENESIS 3.0 Portal',
    note: 'Event tracks, eligibility rules, and registration details go live.',
    status: 'live',
    theme: 'jade',
  },
  {
    step: '03',
    phase: 'registration',
    time: '15 Jan 2027',
    title: 'Early Bird Ends',
    location: 'MakeMyPass Portal',
    note: 'Last day for Early Bird passes, or free slots for teams with 2+ μLearn Level 5+ members.',
    status: 'upcoming',
    theme: 'gold',
  },
  {
    step: '04',
    phase: 'registration',
    time: '28 Jan 2027',
    title: 'Final Registrations Close',
    location: 'Round 1 Cutoff',
    note: 'Round 1 online idea submissions close on MakeMyPass.',
    status: 'upcoming',
    theme: 'vermilion',
  },
  {
    step: '05',
    phase: 'registration',
    time: '29 Jan 2027 (AM)',
    title: 'Shortlist Announcement',
    location: 'Email & Discord',
    note: 'Round 1 ideas are evaluated; shortlisted teams advance to the 24-hour offline hackathon at Providence.',
    status: 'upcoming',
    theme: 'jade',
  },
  {
    step: '06',
    phase: 'hackathon',
    time: '29 Jan 2027 · 2:00 PM',
    title: 'Offline hackathon, Lunar New Year finale',
    location: `${EVENT_CONFIG.venueName}`,
    note: 'The 24-hour offline hackathon on campus, ending with live project demos.',
    status: 'upcoming',
    theme: 'gold',
  },
];

export const ScheduleSection: React.FC = () => {
  const pinnedSteps: HowItWorksStep[] = JOURNEY_STEPS.map((item) => ({
    number: item.step,
    date: item.time,
    title: item.title,
    location: item.location,
    description: item.note,
    status: item.status,
    colorTheme: item.theme,
  }));

  return (
    <section id="journey" className="section-block schedule-section">
      <div className="container scroll-3d-reveal">
        <div className="section-header section-header-ornate">
          <div className="header-fan-crest" aria-hidden="true">
            <FoldingFanMotif size={88} />
          </div>
          <h2>The journey</h2>
          <p className="section-lead">
            Key milestones for {EVENT_CONFIG.fullName} at {EVENT_CONFIG.venueName}.
          </p>
        </div>

        <HowItWorks features={pinnedSteps} />
      </div>
    </section>
  );
};
