# GENESIS 3.0: National-Level Innovation Challenge and 24-Hour Hackathon

Official event website for **GENESIS 3.0**, a two-phase national-level innovation challenge organised by **μLearn PRC × HYVE, Providence College of Engineering, Chengannur, Kerala**.

## Event Overview

| Parameter | Details |
| --- | --- |
| **Event** | GENESIS 3.0 |
| **Category** | National-Level Innovation Challenge & 24-Hour Hackathon |
| **Organiser** | μLearn PRC × HYVE, Providence College of Engineering |
| **Phase 1** | Online Ideathon (20 January 2027, 10:00 AM to 4:00 PM, 6 hours) |
| **Phase 2** | 24-Hour Offline Hackathon (29 January 2027, 2:00 PM to 30 January 2027, 2:00 PM) |
| **Venue** | Providence College of Engineering, Chengannur, Kerala, India |
| **Team Size** | Maximum 4 members per team |
| **Expected Finalists** | Approximately 25 to 30 teams |
| **Phase 1 Registration Fee** | Free (includes a free ideathon participation certificate) |
| **Early Bird Offer (23–31 Dec 2026)** | `₹2,000` per team (down from `₹2,500`; no payment upfront, pay only if shortlisted for Phase 2) |
| **Phase 2 Fee (Shortlisted Only)** | `₹2,500` per team after 31 Dec 2026 (not per person; pay only after passing into Phase 2) |
| **μLearn Benefit** | Two eligible μLearn Level 5+ members = one free Phase 2 team ticket (subject to verification; covers fee only) |
| **Prize & Reward Pool** | `₹1,00,000` total (`₹50,000` 1st, `₹25,000` 2nd, `₹12,500` 3rd, plus mystery gifts & in-event prizes) |
| **Certificates** | Participation certificates for all Phase 1 and Phase 2 participants (Phase 1 certificates can support duty leave applications; approval is subject to each college's policies) |
| **Phase 2 Perks** | Food arrangements, refreshments throughout the event, and GENESIS 3.0 swags, goodies and event merchandise |

## Two-Phase Format

Phase 1 and Phase 2 have completely separate, independent problem statements. No predefined competition tracks are published before the official briefings.

1. **Phase 1: Online Ideathon (20 January 2027, 10:00 AM to 4:00 PM, 6 hours, Online)**
   - Tracks and problem statements are revealed at the start of the ideathon.
   - Teams analyse the announced challenge and submit their proposed solution.
   - Approximately 25 to 30 teams are shortlisted for Phase 2.
2. **Phase 2: Offline 24-Hour Hackathon (29 Jan, 2:00 PM to 30 Jan, 2:00 PM, Offline)**
   - A new, independent problem statement is announced at the start of Phase 2.
   - Designed to discourage prebuilt products and test real problem-solving and implementation during the event.
   - Preliminary Evaluation 01: `29 January 2027, 10:00 PM`.
   - Preliminary Evaluation 02: `30 January 2027, 9:00 AM`.
   - Final Evaluation: `30 January 2027` after shortlisting (shortlisted teams).

## Participant Timeline

| Period | Milestone |
| --- | --- |
| `23–31 December 2026` | Early Bird registration (`₹2,000` per team, discounted from `₹2,500`) |
| `January 2027` | Standard registration (`₹2,500` per team) and participant onboarding before 20 January |
| `20 January 2027` | Phase 1 · Online Ideathon (10:00 AM – 4:00 PM IST, 6 hours) |
| `22 to 25 January 2027` | Finalist list (~25 to 30 teams), confirmation, and fee verification |
| `29 January 2027` | Phase 2 begins at 2:00 PM IST; first checkpoint at 10:00 PM IST |
| `30 January 2027` | Second checkpoint at 9:00 AM IST; final demos (shortlisted teams); Phase 2 ends at 2:00 PM IST |

All operational details, schedules, partnerships, and participant policies remain subject to official confirmation by the organising committee.

## Tech Stack & Local Development

- **Framework**: React `19.3.1` + TypeScript `5.9.3`
- **Build Tool**: Vite `8.4.x` (`@vitejs/plugin-react`)
- **Motion**: GSAP (`gsap` + ScrollTrigger) + CSS transitions
- **Linter**: Oxlint (`oxlint`)
- **Icons**: `lucide-react`
- **Design System**: CSS tokens (`src/styles/tokens.css`), vector SVG wordmark & starburst, and modular retro components (`src/components/retro/`)

```bash
npm ci
npm run dev
```

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Start the local dev server (`http://localhost:5173/`) |
| `lint` | `oxlint` | Run Oxlint across `src/` |
| `build` | `tsc -b && vite build` | Type-check and build production assets to `dist/` |
| `preview` | `vite preview` | Preview the production build locally |

Event config and links live in [`src/config/event.ts`](src/config/event.ts), and website copy lives in [`src/data/content.ts`](src/data/content.ts). Vercel deployment is configured in [`vercel.json`](vercel.json) and [`package.json`](package.json).

## Contact

- **Organiser**: μLearn PRC × HYVE, Providence College of Engineering, Chengannur, Kerala
- **Email**: `prc.mulearn@providence.edu.in`
- **Instagram**: [@mulearn.prc](https://www.instagram.com/mulearn.prc)
- **Coordinators**: George Benoy (`90745 63391`), Febin Abey (`77364 87295`)
