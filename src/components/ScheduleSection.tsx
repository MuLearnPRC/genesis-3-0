import React, { useState } from 'react';
import { EVENT_CONFIG } from '../config/event';
import { FoldingFanMotif } from './Motifs';
import HowItWorks, { type HowItWorksStep, type PinCardTheme } from './ui/how-it-works';
import './ScheduleSection.css';

type PhaseFilter = 'all' | 'registration' | 'hackathon';

interface JourneyMilestone {
  step: string;
  phase: Exclude<PhaseFilter, 'all'>;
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
    note: 'Kickstart your journey! Early Bird registrations open and the official Fire Goat Cyber-Lantern theme is revealed.',
    status: 'live',
    theme: 'vermilion',
  },
  {
    step: '02',
    phase: 'registration',
    time: '21 Dec 2026',
    title: 'Website Goes Live',
    location: 'GENESIS 3.0 Portal',
    note: 'Explore the event tracks, registration rules, and register your team through MakeMyPass.',
    status: 'live',
    theme: 'jade',
  },
  {
    step: '03',
    phase: 'registration',
    time: '15 Jan 2027',
    title: 'Early Bird Ends',
    location: 'MakeMyPass Portal',
    note: 'Last day to lock in Early Bird passes (or free slots for teams with 2+ μLearn Level 5+ members).',
    status: 'upcoming',
    theme: 'gold',
  },
  {
    step: '04',
    phase: 'registration',
    time: '28 Jan 2027',
    title: 'Final Registrations Close',
    location: 'Round 1 Cutoff',
    note: 'All Round 1 online idea submissions officially close. Make sure your team is onboard before the deadline.',
    status: 'upcoming',
    theme: 'vermilion',
  },
  {
    step: '05',
    phase: 'registration',
    time: '31 Jan 2027',
    title: 'Shortlist Announcement',
    location: 'Email & Discord',
    note: 'Round 1 ideas are evaluated; shortlisted teams advance to the 24-hour offline hackathon at Providence.',
    status: 'upcoming',
    theme: 'jade',
  },
  {
    step: '06',
    phase: 'hackathon',
    time: '06–07 Feb 2027',
    title: 'Offline Hackathon · Cyber-Lantern Finale',
    location: `${EVENT_CONFIG.venueName}`,
    note: 'The main 24-hour offline hackathon under hanging paper lanterns—featuring Hongbao check-in, midnight bao, and live demos.',
    status: 'upcoming',
    theme: 'gold',
  },
];

export const ScheduleSection: React.FC = () => {
  const [phase, setPhase] = useState<PhaseFilter>('all');

  const visibleMilestones =
    phase === 'all'
      ? JOURNEY_STEPS
      : JOURNEY_STEPS.filter((m) => m.phase === phase);

  const pinnedSteps: HowItWorksStep[] = visibleMilestones.map((item) => ({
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
          <h2>The Journey</h2>
          <p className="section-lead">
            From registration to victory, here is your roadmap to{' '}
            {EVENT_CONFIG.fullName} at {EVENT_CONFIG.venueName}.
          </p>
        </div>

        <div className="phase-tabs-wrap">
          <div className="phase-tabs" role="tablist" aria-label="Filter journey milestones">
            {(
              [
                { id: 'all', label: 'Full Roadmap' },
                { id: 'registration', label: 'Round 1 & Selection' },
                { id: 'hackathon', label: '24h Offline Event' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={phase === tab.id}
                className={`phase-tab ${phase === tab.id ? 'is-active' : ''}`}
                onClick={() => setPhase(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <HowItWorks key={phase} features={pinnedSteps} />
      </div>
    </section>
  );
};
