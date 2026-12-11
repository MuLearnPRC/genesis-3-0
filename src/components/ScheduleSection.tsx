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
    time: 'Dec 2026 – Early Jan 2027',
    title: 'Planning & Industry Outreach',
    location: 'μLearn PRC Committee',
    note: 'Institutional coordination, industry partner onboarding, and sponsorship discussions.',
    status: 'live',
    theme: 'vermilion',
  },
  {
    step: '02',
    phase: 'registration',
    time: 'Before 21 Jan 2027',
    title: 'Challenge & Registrations',
    location: 'All-India Online Portal',
    note: 'Challenge finalisation with industry partner, publicity, and student team registrations.',
    status: 'live',
    theme: 'jade',
  },
  {
    step: '03',
    phase: 'registration',
    time: '21 Jan 2027',
    title: 'Phase 1: 4-Hr Online Ideathon',
    location: 'Online · Common Challenge',
    note: 'Teams analyse the common problem statement and submit concept, technical approach, and presentation.',
    status: 'upcoming',
    theme: 'gold',
  },
  {
    step: '04',
    phase: 'registration',
    time: '22–23 Jan 2027',
    title: 'Shortlist Announcement',
    location: '25–30 Finalist Teams',
    note: 'Submissions evaluated on problem understanding, innovation, feasibility, impact, and presentation.',
    status: 'upcoming',
    theme: 'vermilion',
  },
  {
    step: '05',
    phase: 'registration',
    time: '23–28 Jan 2027',
    title: 'Finalist Confirmations & Prep',
    location: '₹2,500 Fee · Campus Readiness',
    note: 'Finalists confirm Phase 2 seats while venue, high-speed network, power, and logistics are arranged.',
    status: 'upcoming',
    theme: 'jade',
  },
  {
    step: '06',
    phase: 'hackathon',
    time: '29–30 Jan 2027',
    title: 'Phase 2: 24-Hr Offline Hackathon',
    location: `${EVENT_CONFIG.venueName}`,
    note: 'Inauguration, 24-hour development, mentor reviews, working prototype demos, and results.',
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
          <h2>Proposed timeline</h2>
          <p className="section-lead">
            Two-phase execution roadmap from the Phase 1 online ideathon to the 24-hour campus finale.
          </p>
        </div>

        <HowItWorks features={pinnedSteps} />
      </div>
    </section>
  );
};
