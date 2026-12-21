export interface FaqItem {
  q: string;
  a: string;
}

export const EVENT_OBJECTIVES = [
  { title: 'Promote Innovation', desc: 'Promote innovation and entrepreneurship among students.', tone: 'yellow' as const },
  { title: 'Practical Application', desc: 'Encourage students to apply technical knowledge to practical problems.', tone: 'sky' as const },
  { title: 'National Platform', desc: 'Provide a national platform for student developers and innovators.', tone: 'pink' as const },
  { title: 'Interdisciplinary Teamwork', desc: 'Promote interdisciplinary teamwork and creative thinking.', tone: 'cream' as const },
  { title: 'Independent Phases', desc: 'Challenge participants with different problem statements across multiple phases.', tone: 'orange' as const },
  { title: 'Rapid Prototyping', desc: 'Encourage rapid prototyping and practical implementation.', tone: 'yellow' as const },
  { title: 'Mentorship & Networking', desc: 'Provide opportunities for mentorship and networking.', tone: 'sky' as const },
  { title: 'Recognise Excellence', desc: 'Recognise outstanding ideas, technical execution and innovation.', tone: 'pink' as const },
] as const;

export const MISSION_POINTS: readonly string[] = [
  'Encourage practical problem-solving through technology and innovation.',
  'Create opportunities for students to collaborate beyond institutional boundaries.',
  'Promote adaptability and creative thinking through diverse challenges.',
  'Connect emerging student talent with the wider innovation ecosystem.',
  'Recognise and reward technical excellence and innovation.',
  'Strengthen the student developer and innovation community.',
];

export const PHASE1_POINTS: readonly string[] = [
  'No predefined tracks will be published before the competition.',
  'Technology tracks will be announced during Phase 1.',
  'The relevant problem statement will be introduced during the official challenge briefing.',
  'The challenge will define the expected scope and deliverables.',
  'All participating teams will follow the official challenge instructions.',
];

export const PHASE2_POINTS: readonly string[] = [
  'Phase 2 will have its own problem statement.',
  'The Phase 2 challenge does not need to be related to Phase 1.',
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
    title: 'Top 8–10 Teams',
    time: '30 JANUARY 2027 | After Shortlisting',
    description:
      'Based on the teams’ progress and performance across these evaluations, only the top 8 to 10 teams will advance to the final evaluation before the panel of judges.',
    tone: 'sky' as const,
  },
] as const;

export const EVALUATION_CRITERIA = [
  {
    title: 'Problem Understanding',
    desc: 'Understanding of the challenge and its requirements.',
    tone: 'yellow' as const,
  },
  {
    title: 'Innovation',
    desc: 'Originality, creativity and meaningful differentiation.',
    tone: 'pink' as const,
  },
  {
    title: 'Technical Implementation',
    desc: 'Quality of architecture, technical decisions and implementation.',
    tone: 'sky' as const,
  },
  {
    title: 'Feasibility',
    desc: 'Possibility of implementing the solution in a real-world environment.',
    tone: 'cream' as const,
  },
  {
    title: 'Impact and Usability',
    desc: 'Potential value and usefulness of the solution.',
    tone: 'orange' as const,
  },
  {
    title: 'Presentation and Demonstration',
    desc: 'Clarity of communication, quality of demonstration and ability to explain technical decisions.',
    tone: 'periwinkle' as const,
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

export const EVENT_TIMELINE = [
  {
    step: '01',
    date: 'EARLY JANUARY 2027',
    title: 'Registrations & Onboarding',
    tone: 'yellow' as const,
    status: 'Registration',
    bullets: ['Registrations open.', 'Before 20 January: Participant onboarding.'],
  },
  {
    step: '02',
    date: '20 JANUARY 2027',
    title: 'Phase 1: Online Ideathon',
    tone: 'sky' as const,
    status: '4–6 Hours',
    bullets: ['10:00 AM start (4–6 hours).', 'Tracks and problem statements revealed at the start.'],
  },
  {
    step: '03',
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
    step: '04',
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
    step: '05',
    date: '30 JANUARY 2027',
    title: 'Evaluations & Finale',
    tone: 'sky' as const,
    status: 'Day 2',
    bullets: [
      '9:00 AM: Second preliminary evaluation.',
      'After shortlisting: Final evaluation for the top 8–10 teams before the judges.',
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
    a: 'Phase 1 takes place on 20 January 2027 (starting at 10:00 AM), and Phase 2 takes place on 29–30 January 2027 (starting at 2:00 PM).',
  },
  {
    q: 'Are the two phases based on the same problem statement?',
    a: 'No. Phase 2 will have a completely different and independent problem statement. This is intended to prevent reliance on prebuilt products.',
  },
  {
    q: 'Will tracks be announced before the event?',
    a: 'No. There will be no pre-announced tracks. Phase 1 tracks and problem statements will be revealed only when Phase 1 begins.',
  },
  {
    q: 'How long is Phase 1?',
    a: 'Approximately 4 to 6 hours; the exact schedule will be announced.',
  },
  {
    q: 'How long is Phase 2?',
    a: '24 hours, from 2:00 PM on 29 January 2027 to 2:00 PM on 30 January 2027.',
  },
  {
    q: 'How will teams reach the final evaluation?',
    a: 'Two preliminary evaluations will take place at 10:00 PM on 29 January and 9:00 AM on 30 January. Based on these evaluations, the top 8–10 teams will be shortlisted for the final evaluation before the judges.',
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
    a: 'Phase 1 (Online Ideathon) is completely free to register and includes a free ideathon participation certificate. Only teams shortlisted and entering Phase 2 (Offline Hackathon) pay ₹2,500 per team (not per person), unless waived through the verified μLearn Level 5+ team benefit.',
  },
  {
    q: 'Is there any special benefit for μLearn members?',
    a: 'Yes. A team with at least two eligible μLearn members at Level 5 or above qualifies for a free Phase 2 team ticket, subject to verification. It waives the ₹2,500 fee only and does not automatically cover travel, accommodation or other expenses.',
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
    q: 'How do I register?',
    a: 'Use the official registration link published by the organising committee.',
  },
];

export interface GalleryPhotoSlot {
  id: string;
  label: string;
  src?: string;
  alt?: string;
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
      { id: 'g1-1', label: 'Frame 01', tapeTone: 'pink', tilt: '-1.8deg' },
      { id: 'g1-2', label: 'Frame 02', tapeTone: 'sky', tilt: '1.2deg' },
      { id: 'g1-3', label: 'Frame 03', tapeTone: 'orange', tilt: '-1deg' },
      { id: 'g1-4', label: 'Frame 04', tapeTone: 'periwinkle', tilt: '1.6deg' },
    ],
  },
  {
    id: 'genesis-2',
    title: 'GENESIS 2.0',
    badge: 'Edition 02',
    summary: '37 abstracts · 20 finalist teams',
    tone: 'pink',
    photos: [
      { id: 'g2-1', label: 'Frame 01', tapeTone: 'yellow', tilt: '-1.4deg' },
      { id: 'g2-2', label: 'Frame 02', tapeTone: 'sky', tilt: '1.6deg' },
      { id: 'g2-3', label: 'Frame 03', tapeTone: 'periwinkle', tilt: '-0.9deg' },
      { id: 'g2-4', label: 'Frame 04', tapeTone: 'orange', tilt: '1.3deg' },
      { id: 'g2-5', label: 'Frame 05', tapeTone: 'yellow', tilt: '-1.5deg' },
      { id: 'g2-6', label: 'Frame 06', tapeTone: 'sky', tilt: '1deg' },
    ],
  },
];
