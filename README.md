# GENESIS 3.0

Official web portal for **GENESIS 3.0**, a 24-hour national-level offline hackathon organized by **μLearn PRC & HYVE** at **Providence College of Engineering, Chengannur, Kerala**.

## Event Overview

- **Kickoff**: January 29, 2027 at 2:00 PM IST (`2027-01-29T14:00:00+05:30`)
- **Format**: 24-hour offline hackathon (January 29 to 30, 2027 · team size: 2–4 members; cross-college teams welcome)
- **Prize Pool**: ₹1,00,000
- **Registration**: [MakeMyPass](https://makemypass.com/event/genesis-3-0) (no upfront fee; Early Bird ₹800 per team for Round 2 qualifiers, free if 2+ members are μLearn Level 5+)
- **Key Dates**:
  - Registration Opens: `20 DEC 2026`
  - Early Bird Ends: `26 DEC 2026`
  - Registration Closes: `19 JAN 2027`
  - Shortlist Announcement: `25 JAN 2027`
  - Hackathon Dates: `29 to 30 JAN 2027`

## Hackathon Tracks

1. **CODEFORGE** — Full-Stack Web & Mobile Systems
2. **AI BUILDER'S LAB** — Applied ML & Inference Workflows
3. **OPENSTACK** — Civic Tech & Developer Tooling
4. **CYBER SHIELD** — AppSec & Network Defense
5. **PRIVACY BY DESIGN** — Encrypted Identity & Data Systems

## Tech Stack

- **Framework**: React `19.3.1` + TypeScript `5.9.3`
- **Build Tool**: Vite `8.4.x` (`@vitejs/plugin-react`)
- **Linter**: Oxlint (`oxlint`)
- **Icons**: `lucide-react`
- **Visuals**: Procedural HiDPI HTML5 Canvas components (`ProceduralCanvas.tsx`) and CSS design tokens (`src/styles/tokens.css`)

## Local Development

### Prerequisites

- **Node.js**: `^20.19.0` or `>=22.12.0` (`22.x` configured in `package.json`)
- **npm**: `10+`

### Setup & Commands

```bash
npm ci
npm run dev
```

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Start the local dev server (default: `http://localhost:5173/`) |
| `lint` | `oxlint` | Run Oxlint across `src/` |
| `build` | `tsc -b && vite build` | Type-check and build production assets to `dist/` |
| `preview` | `vite preview` | Preview the production `dist/` build locally |

## Configuration

Event metadata, dates, countdown target, links, and coordinator contacts are centralized in [`src/config/event.ts`](src/config/event.ts).

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Site icon
│   └── og-image.png             # Open Graph / Twitter preview card (1200x630)
├── src/
│   ├── config/
│   │   └── event.ts             # Central event config, dates, URLs, and contacts
│   ├── styles/
│   │   ├── tokens.css           # Color, typography, spacing, and motion tokens
│   │   └── global.css           # Base layout, 3D scroll reveals, and button styles
│   ├── components/
│   │   ├── ProceduralCanvas.tsx # HiDPI, IntersectionObserver-culled Canvas engine
│   │   ├── Motifs.tsx           # Procedural interactive Canvas motifs
│   │   ├── FirstLoadIntro.tsx   # Opening reveal overlay with skip/replay
│   │   ├── Navbar.tsx           # Sticky navigation bar and mobile drawer
│   │   ├── HeroSection.tsx      # Hero lockup, countdown timer, and pagoda stage
│   │   ├── PagodaScenery.tsx    # Procedural mountains, pagodas, bridge, and blossoms
│   │   ├── DistantArchitecture.tsx # Procedural distant village silhouettes
│   │   ├── CourtyardTravelers.tsx  # Procedural walking travelers across the bridge
│   │   ├── HangingLanterns.tsx  # Interactive amber/crimson Canvas lanterns
│   │   ├── GlobalScrollStage3D.tsx # Site-wide scroll parallax backdrop
│   │   ├── CustomKoiCursor.tsx  # Custom Koi pointer and trail for fine pointers
│   │   ├── AboutSection.tsx     # Event overview and pillars
│   │   ├── TracksSection.tsx    # 5 tracks via ui/interactive-selector
│   │   ├── ScheduleSection.tsx  # Milestone timeline via ui/how-it-works
│   │   ├── RegistrationSection.tsx # Rules, MakeMyPass CTA, and important dates
│   │   └── FooterSection.tsx    # Venue, social/contact links, and organizers
│   ├── App.tsx
│   └── main.tsx
├── index.html                   # Meta tags, Open Graph/Twitter cards, Google Fonts
├── package.json
└── vercel.json                  # Vercel Vite preset, SPA rewrite, and asset caching
```

## Deployment (Vercel)

Deployment is pre-configured via [`vercel.json`](vercel.json) and [`package.json`](package.json):

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node.js Version**: `22.x`
- **Environment Variables**: None required

## Contact

- **Email**: `prc.mulearn@providence.edu.in`
- **Instagram**: [@mulearn_prc](https://www.instagram.com/mulearn.prc)
- **Coordinators**: George Benoy (`90745 63391`), Jesty Jose (`85904 93677`)
