export interface FaqItem {
  q: string;
  a: string;
}

export const PHASE1_POINTS: readonly string[] = [
  'No predefined tracks will be published before the competition.',
  'Technology tracks will be announced during Phase 1.',
  'The relevant problem statement will be introduced during the official challenge briefing.',
  'The challenge will define the expected scope and deliverables.',
  'All participating teams will follow the official challenge instructions.',
];

export const PHASE2_POINTS: readonly string[] = [
  'Phase 2 will have its own problem statement.',
  'The Phase 2 challenge will not be a continuation of Phase 1.',
  'Tracks or challenge categories will be announced during the Phase 2 briefing.',
  'Teams will receive the necessary challenge details before development begins.',
  'Judging criteria and submission requirements will be communicated officially.',
];

export const ILLUSTRATIVE_DOMAINS: readonly string[] = [
  'Artificial Intelligence and Machine Learning',
  'Cybersecurity and Digital Trust',
  'Web and Mobile Application Development',
  'Internet of Things',
  'Cloud Computing',
  'Data Science and Analytics',
  'Emerging Technologies',
  'Open Innovation',
];

export const CHECKPOINTS = [
  {
    id: 'eval-1',
    badge: 'Checkpoint 01',
    title: 'Preliminary Evaluation 01',
    time: '29 JANUARY 2027 | 10:00 PM',
    description:
      'First preliminary evaluation checkpoint during the 24-hour offline hackathon to review progress and development.',
    tone: 'yellow' as const,
  },
  {
    id: 'eval-2',
    badge: 'Checkpoint 02',
    title: 'Preliminary Evaluation 02',
    time: '30 JANUARY 2027 | 9:00 AM',
    description:
      'Second preliminary evaluation checkpoint assessing progress and overall implementation before final shortlisting.',
    tone: 'pink' as const,
  },
  {
    id: 'eval-final',
    badge: 'Final Evaluation',
    title: 'Shortlisted Finalists',
    time: '30 JANUARY 2027 | After Shortlisting',
    description:
      'Based on progress and performance across the preliminary evaluations, top shortlisted teams advance to the final evaluation before the panel of judges.',
    tone: 'sky' as const,
  },
] as const;

export const PRIZE_CATEGORIES = [
  {
    title: 'Main Competition Prizes',
    desc: 'Rewards for outstanding teams in the main hackathon competition. Final award categories and prize distribution will be announced by the organising committee.',
    tone: 'yellow' as const,
  },
  {
    title: 'Mystery Gifts',
    desc: 'Special surprise rewards for selected participants and teams. These mystery gifts add an element of excitement and recognition beyond the regular competition awards.',
    tone: 'pink' as const,
  },
  {
    title: 'In-Event Prizes',
    desc: 'Additional prizes and rewards introduced through selected activities and challenges during the event, including mini-challenges, surprise competitions, interactive activities, participation-based rewards and special recognitions.',
    tone: 'sky' as const,
  },
] as const;

export const MULEARN_CONDITIONS: readonly string[] = [
  'At least two members of the registered team must be eligible μLearn members.',
  'Each qualifying member must have attained Level 5 or above.',
  'Eligibility must be verified by the organising committee.',
  'The benefit applies to one team ticket, not individual tickets.',
  'The team must still complete the official finalist confirmation process.',
  'The remaining team members can be from any eligible institution, subject to the event’s general eligibility rules.',
];

export const PLANNED_FACILITIES: readonly string[] = [
  'Dedicated development spaces and working arrangements.',
  'Seating, tables, power outlets and charging facilities.',
  'Internet connectivity and technical assistance.',
  'Projector and presentation facilities.',
  'Drinking water, meals and refreshments.',
  'Designated rest areas.',
  'Registration and participant help desk.',
  'Operational and volunteer support.',
];

export const PHASE2_PERKS = [
  {
    id: 'food',
    title: 'Food',
    desc: 'Food arrangements during the hackathon.',
    tone: 'yellow' as const,
  },
  {
    id: 'refreshments',
    title: 'Refreshments',
    desc: 'Refreshments to keep participants energised throughout the event.',
    tone: 'pink' as const,
  },
  {
    id: 'swags',
    title: 'Swags',
    desc: 'GENESIS 3.0 goodies and event merchandise for participants.',
    tone: 'sky' as const,
  },
] as const;

export const EVENT_TIMELINE = [
  {
    step: '01',
    date: '23–31 DECEMBER 2026',
    title: 'Early Bird Registration',
    tone: 'yellow' as const,
    status: 'Early Bird',
    bullets: [
      'Early Bird registration opens 23 December and closes 31 December 2026.',
      'Discounted Phase 2 fee: ₹2,000 per team (regularly ₹2,500 — save ₹500).',
      'Phase 1 Online Ideathon remains free with a participation certificate.',
    ],
  },
  {
    step: '02',
    date: 'JANUARY 2027',
    title: 'Standard Registration & Onboarding',
    tone: 'pink' as const,
    status: 'Registration',
    bullets: [
      'Standard Phase 2 fee of ₹2,500 per team applies after 31 December 2026.',
      'Before 20 January: Participant onboarding.',
    ],
  },
  {
    step: '03',
    date: '20 JANUARY 2027',
    title: 'Phase 1: Online Ideathon',
    tone: 'sky' as const,
    status: '6 Hours',
    bullets: ['10:00 AM – 4:00 PM IST (6 hours).', 'Tracks and problem statements revealed at the start.'],
  },
  {
    step: '04',
    date: '22–25 JANUARY 2027',
    title: 'Finalist Announcement & Confirmation',
    tone: 'pink' as const,
    status: 'Selection',
    bullets: [
      '22–23 Jan: Evaluation and finalist announcement (approximately 25–30 teams).',
      '23–25 Jan: Finalist confirmation and fee verification.',
    ],
  },
  {
    step: '05',
    date: '29 JANUARY 2027',
    title: 'Phase 2: Offline Hackathon Begins',
    tone: 'yellow' as const,
    status: 'Day 1',
    bullets: [
      '2:00 PM: Phase 2 offline hackathon begins. A new, independent problem statement is announced.',
      '10:00 PM: First preliminary evaluation.',
    ],
  },
  {
    step: '06',
    date: '30 JANUARY 2027',
    title: 'Evaluations & Finale',
    tone: 'sky' as const,
    status: 'Day 2',
    bullets: [
      '9:00 AM: Second preliminary evaluation.',
      'After shortlisting: Final evaluation for shortlisted teams before the judges.',
      '2:00 PM: Phase 2 concludes.',
    ],
  },
] as const;

export const FAQS: readonly FaqItem[] = [
  {
    q: 'What is GENESIS 3.0?',
    a: 'A national-level innovation challenge featuring an online ideathon and an offline 24-hour hackathon.',
  },
  {
    q: 'When is GENESIS 3.0 happening?',
    a: 'Phase 1 takes place on 20 January 2027 (10:00 AM – 4:00 PM IST), and Phase 2 takes place on 29–30 January 2027 (starting at 2:00 PM IST).',
  },
  {
    q: 'Are the two phases based on the same problem statement?',
    a: 'No. Phase 2 will have a completely different and independent problem statement. This is intended to discourage reliance on prebuilt products.',
  },
  {
    q: 'Will tracks be announced before the event?',
    a: 'No. There will be no pre-announced tracks. Phase 1 tracks and problem statements will be revealed only when Phase 1 begins.',
  },
  {
    q: 'How long is Phase 1?',
    a: '6 hours, from 10:00 AM to 4:00 PM IST on 20 January 2027.',
  },
  {
    q: 'How long is Phase 2?',
    a: '24 hours, from 2:00 PM IST on 29 January 2027 to 2:00 PM IST on 30 January 2027.',
  },
  {
    q: 'How will teams reach the final evaluation?',
    a: 'Two preliminary evaluations will take place at 10:00 PM on 29 January and 9:00 AM on 30 January. Based on these evaluations, top-performing teams will be shortlisted for the final evaluation before the judges.',
  },
  {
    q: 'Who can participate?',
    a: 'Eligible student teams from colleges and universities across India. Final eligibility requirements will be communicated through the official registration guidelines.',
  },
  {
    q: 'What is the maximum team size?',
    a: 'Four members. Changes to team composition after selection require organiser approval.',
  },
  {
    q: 'How many teams will qualify for Phase 2?',
    a: 'Approximately 25–30 teams.',
  },
  {
    q: 'What is the registration and participation fee?',
    a: 'Phase 1 (Online Ideathon) is completely free to register and includes a free ideathon participation certificate. Only teams shortlisted and entering Phase 2 (Offline Hackathon) pay the team fee — discounted to ₹2,000 per team during Early Bird registration (23–31 December 2026), and ₹2,500 per team (not per person) after 31 December 2026, unless waived through the verified μLearn Level 5+ team benefit.',
  },
  {
    q: 'Is there an Early Bird discount?',
    a: 'Yes! Early Bird registration runs from 23 December to 31 December 2026. Teams registering during this window get the Phase 2 team fee discounted from ₹2,500 to ₹2,000 per team (saving ₹500 per team, not per person). Phase 1 remains completely free.',
  },
  {
    q: 'Is there any special benefit for μLearn members?',
    a: 'Yes. A team with at least two eligible μLearn members at Level 5 or above qualifies for a free Phase 2 team ticket, subject to verification. It waives the Phase 2 team fee (₹2,000 Early Bird / ₹2,500 standard) only and does not automatically cover travel, accommodation or other expenses.',
  },
  {
    q: 'What is the prize pool?',
    a: 'The planned overall prize and reward pool is ₹1,00,000, including main competition prizes, mystery gifts and in-event rewards. Individual allocation will be announced separately.',
  },
  {
    q: 'Will mentors be available?',
    a: 'Mentorship opportunities are planned for Phase 2, subject to availability.',
  },
  {
    q: 'Where is the offline hackathon conducted?',
    a: 'Providence College of Engineering, Chengannur, Kerala.',
  },
  {
    q: 'Will all participants receive certificates?',
    a: 'Yes. All participants who take part in Phase 1 and Phase 2 will receive free participation certificates.',
  },
  {
    q: 'Can I use the Phase 1 certificate to apply for duty leave at my college?',
    a: "Yes. The Phase 1 participation certificate can be submitted as supporting documentation when applying for duty leave at your respective college. However, duty leave approval is subject to your institution's policies.",
  },
  {
    q: "Will I receive a certificate even if my team doesn't qualify for Phase 2?",
    a: 'Yes. All participants who take part in Phase 1 will receive a participation certificate, regardless of whether their team qualifies for Phase 2.',
  },
  {
    q: 'Will food, refreshments and swags be provided in Phase 2?',
    a: 'Yes. Participants attending the Phase 2 offline hackathon will be provided with food arrangements during the event, refreshments to keep participants energised, and GENESIS 3.0 swags, goodies and event merchandise.',
  },
  {
    q: 'How do I register?',
    a: 'Register via the official MakeMyPass link in the Register section at the bottom of this page (makemypass.com/event/genesis3-0).',
  },
];

export interface GalleryPhotoSlot {
  id: string;
  label: string;
  src?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
  tapeTone: 'yellow' | 'pink' | 'sky' | 'orange' | 'periwinkle';
  tilt: string;
}

export interface EditionGalleryAlbum {
  id: 'genesis-1' | 'genesis-2';
  title: string;
  badge: string;
  summary: string;
  tone: 'yellow' | 'pink';
  photos: readonly GalleryPhotoSlot[];
}

/**
 * Drop real photos into `public/gallery/genesis-1/` or `public/gallery/genesis-2/`
 * and set `src` (e.g. '/gallery/genesis-1/photo-1.jpg') and `alt` on any slot below.
 * Slots without a `src` automatically render a retro Polaroid placeholder frame.
 */
export const EDITION_GALLERY: readonly EditionGalleryAlbum[] = [
  {
    id: 'genesis-1',
    title: 'GENESIS 1.0',
    badge: 'Edition 01',
    summary: '11 participating teams',
    tone: 'yellow',
    photos: [
      {
        id: 'g1-1',
        label: 'Edition Poster',
        src: '/gallery/genesis-1/genesis-1-poster.jpg',
        alt: 'Official GENESIS 1.0 poster for 1 February 2025 at Providence College of Engineering',
        fit: 'contain',
        tapeTone: 'pink',
        tilt: '-1.6deg',
      },
      {
        id: 'g1-2',
        label: 'Inauguration',
        src: '/gallery/genesis-1/inauguration-speaker.jpg',
        alt: 'Dr. Pramod Mathew inaugurating GENESIS 1.0 at Providence College of Engineering',
        tapeTone: 'sky',
        tilt: '1.2deg',
      },
      {
        id: 'g1-3',
        label: 'Opening Address',
        src: '/gallery/genesis-1/opening-podium.jpg',
        alt: 'Organisers addressing participants from the podium on Day 01 of GENESIS 1.0',
        tapeTone: 'orange',
        tilt: '-1deg',
      },
      {
        id: 'g1-4',
        label: 'Inauguration Hall',
        src: '/gallery/genesis-1/inauguration-hall.jpg',
        alt: 'GENESIS 1.0 participating teams seated in the auditorium during inauguration',
        tapeTone: 'periwinkle',
        tilt: '1.5deg',
      },
      {
        id: 'g1-5',
        label: 'Mentor Huddle',
        src: '/gallery/genesis-1/mentor-huddle.jpg',
        alt: 'GENESIS 1.0 participants and mentors discussing project ideas over laptops',
        fit: 'contain',
        tapeTone: 'sky',
        tilt: '-1.3deg',
      },
      {
        id: 'g1-6',
        label: 'Build Hall',
        src: '/gallery/genesis-1/build-hall.jpg',
        alt: 'Wide view of teams building during GENESIS 1.0 in the campus hall',
        fit: 'contain',
        tapeTone: 'pink',
        tilt: '1.1deg',
      },
      {
        id: 'g1-7',
        label: 'Hackathon Sprint',
        src: '/gallery/genesis-1/builder-laptop.jpg',
        alt: 'Participant smiling while building on a sticker-covered laptop during GENESIS 1.0',
        tapeTone: 'orange',
        tilt: '-1.1deg',
      },
      {
        id: 'g1-8',
        label: 'Team Focus',
        src: '/gallery/genesis-1/team-focus.jpg',
        alt: 'Two GENESIS 1.0 teammates focused on solving their challenge together',
        fit: 'contain',
        tapeTone: 'periwinkle',
        tilt: '1.4deg',
      },
    ],
  },
  {
    id: 'genesis-2',
    title: 'GENESIS 2.0',
    badge: 'Edition 02',
    summary: '37 abstracts · 20 finalist teams',
    tone: 'pink',
    photos: [
      {
        id: 'g2-1',
        label: 'Group Photo',
        src: '/gallery/genesis-2/group-dome.jpg',
        alt: 'GENESIS 2.0 participants and organisers gathered under the Providence College of Engineering dome holding GENESIS 2.0 letters',
        tapeTone: 'yellow',
        tilt: '-1.4deg',
      },
      {
        id: 'g2-2',
        label: '24-Hr Countdown',
        src: '/gallery/genesis-2/timer-kulti-panel.jpg',
        alt: 'GENESIS 2.0 24-hour hackathon countdown timer alongside the Kulti Ice Cream partner standee and panel discussion',
        tapeTone: 'sky',
        tilt: '1.5deg',
      },
      {
        id: 'g2-3',
        label: 'Problem Briefing',
        src: '/gallery/genesis-2/problem-statement.jpg',
        alt: 'Participant reviewing the GENESIS 2.0 problem statement presentation on a laptop',
        tapeTone: 'periwinkle',
        tilt: '-0.9deg',
      },
      {
        id: 'g2-4',
        label: 'Team Build',
        src: '/gallery/genesis-2/team-collaboration.jpg',
        alt: 'GENESIS 2.0 finalist team collaborating over laptops during the hackathon',
        tapeTone: 'orange',
        tilt: '1.3deg',
      },
      {
        id: 'g2-5',
        label: 'Sprint Session',
        src: '/gallery/genesis-2/coding-session.jpg',
        alt: 'Hackathon participants coding and testing solutions in front of the live GENESIS 2.0 countdown screen',
        tapeTone: 'yellow',
        tilt: '-1.5deg',
      },
      {
        id: 'g2-6',
        label: '1st · Caramel Pudding',
        src: '/gallery/genesis-2/winner-1-caramel-pudding.jpg',
        alt: 'GENESIS 2.0 First Prize winners Team Caramel Pudding receiving the winner cheque',
        fit: 'contain',
        tapeTone: 'sky',
        tilt: '1.1deg',
      },
      {
        id: 'g2-7',
        label: '2nd · R3ACTR',
        src: '/gallery/genesis-2/winner-2-r3actr.jpg',
        alt: 'GENESIS 2.0 Second Prize winners Team R3ACTR receiving their award certificate',
        fit: 'contain',
        tapeTone: 'orange',
        tilt: '-1.2deg',
      },
      {
        id: 'g2-8',
        label: '3rd · Laddu',
        src: '/gallery/genesis-2/winner-3-laddu.jpg',
        alt: 'GENESIS 2.0 Third Prize winners Team Laddu receiving their award certificate',
        fit: 'contain',
        tapeTone: 'periwinkle',
        tilt: '1.4deg',
      },
    ],
  },
];
