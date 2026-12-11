# GENESIS 3.0 — National-Level Innovation Challenge and 24-Hour Hackathon

Official event portal for **GENESIS 3.0**, a national-level innovation challenge culminating in a 24-hour offline hackathon organised in collaboration by **μLearn PRC** and **HYVE** at **Providence College of Engineering, Chengannur, Kerala** (proposal submitted to **μLearn Foundation**).

## Introduction & Objectives

**GENESIS 3.0** brings together student innovators from colleges and universities across India to identify real-world problems, collaborate with mentors and industry professionals, and build working solutions.

- Encourage students to apply technical knowledge to practical problems.
- Promote innovation, teamwork, and interdisciplinary collaboration.
- Provide national-level exposure to student innovators.
- Connect students with industry professionals, mentors, and potential collaborators.
- Strengthen the innovation ecosystem of **μLearn** and **Providence College of Engineering**.

## Event Overview

| Parameter | Details |
| --- | --- |
| **Event** | GENESIS 3.0 – National-Level Innovation Challenge and 24-Hour Hackathon |
| **Organiser** | μLearn PRC & HYVE, Providence College of Engineering |
| **Submitted To** | μLearn Foundation |
| **Phase 1** | 4-hour Online Ideathon — `21 January 2027` |
| **Phase 2** | 24-hour Offline Hackathon — `29–30 January 2027` |
| **Venue** | Providence College of Engineering, Chengannur, Kerala |
| **Team Size** | Maximum of 4 members per team |
| **Expected Finalists** | Approximately 25–30 teams |
| **Finalist Participation Fee** | `₹2,500` per shortlisted finalist team |
| **Total Estimated Budget** | `₹2,40,000` (Rupees Two Lakh Forty Thousand Only) |

## Two-Phase Structure & Execution Plan

1. **Phase 1 – Online Ideathon (`21 January 2027 · 4 Hours · Online`)**
   - Open to eligible student teams from colleges and universities across India.
   - Common challenge framed in consultation with an industry partner.
   - Teams submit a structured solution concept covering problem analysis, proposed solution, technical approach, expected impact, and presentation.
   - Evaluated on problem understanding, innovation, feasibility, potential impact, and presentation; approximately **25–30 finalist teams** advance.
2. **Phase 2 – Offline 24-Hour Hackathon (`29–30 January 2027 · Providence College of Engineering, Chengannur`)**
   - Selected finalist teams confirm participation with a **`₹2,500` per team** participation fee.
   - Includes registration, inauguration, challenge briefing, 24-hour development period, mentor interactions, progress reviews, final submission, live prototype demonstrations, evaluation, and results.

## Tentative Technology Areas

1. **Artificial Intelligence and Machine Learning**
2. **Cybersecurity**
3. **Web and Mobile Application Development**
4. **Internet of Things**
5. **Open Innovation**

## Proposed Timeline

| Period | Activity |
| --- | --- |
| `Dec 2026 – Early Jan 2027` | Planning, institutional coordination, industry outreach, and sponsorship discussions |
| `Before 21 Jan 2027` | Finalisation of challenge, publicity, registrations, and participant communication |
| `21 Jan 2027` | Conduct of the 4-hour online ideathon (Phase 1) |
| `22–23 Jan 2027` | Evaluation and announcement of shortlisted teams (25–30 finalists) |
| `23–25 Jan 2027` | Finalist confirmations and participation fee collection (`₹2,500` per team) |
| `26–28 Jan 2027` | Final venue, infrastructure, volunteer, and logistics arrangements |
| `29–30 Jan 2027` | Conduct of the 24-hour offline hackathon (Phase 2) |
| `After the event` | Feedback collection, documentation, sponsor acknowledgements, and financial closure |

## Organisation, Logistics & Safety

- **Organising Teams**: Core organising, Industry & sponsorship, Technical, Outreach & registration, Operations, Design & media, and Finance & documentation teams under μLearn PRC & HYVE.
- **Infrastructure & Logistics**: Seminar hall workspace, adequate tables/seating/power outlets for all teams, high-speed internet, projector/audio facilities, meals & refreshments, designated overnight rest areas, and volunteer help desk.
- **Safety & Security**: Controlled entry/exit procedures, faculty/staff monitoring, security coordination, emergency contacts, and first-aid access aligned with institutional safety rules.
- **Budget & Partnerships**: Total estimated budget of `₹2,40,000` funded primarily through industry sponsorships, ecosystem partners, and institutional/in-kind support, with outreach and network facilitation requested from **μLearn Foundation**.

## Expected Outcomes

- Participation from student teams representing institutions across India.
- Selection of approximately 25–30 finalist teams through the Phase 1 online ideathon.
- Working prototypes demonstrated during the 24-hour offline hackathon.
- Stronger collaboration between students, mentors, industry professionals, and the μLearn ecosystem, documented in a post-event report.

---

## Tech Stack & Local Development

- **Framework**: React `19.3.1` + TypeScript `5.9.3`
- **Build Tool**: Vite `8.4.x` (`@vitejs/plugin-react`)
- **Linter**: Oxlint (`oxlint`)
- **Icons**: `lucide-react`
- **Visuals**: Procedural HiDPI HTML5 Canvas components (`ProceduralCanvas.tsx`) and CSS design tokens (`src/styles/tokens.css`)
- **Node.js**: `^20.19.0` or `>=22.12.0` (`22.x` configured in `package.json`)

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

## Configuration & Structure

Event config, countdown target, URLs, and coordinator contacts live in [`src/config/event.ts`](src/config/event.ts). Vercel deployment (`Vite`, `npm run build` -> `dist`, Node `22.x`) is configured in [`vercel.json`](vercel.json) and [`package.json`](package.json).

## Contact

- **Organiser**: μLearn PRC & HYVE, Providence College of Engineering, Chengannur, Kerala
- **Email**: `prc.mulearn@providence.edu.in`
- **Instagram**: [@mulearn_prc](https://www.instagram.com/mulearn.prc)
- **Coordinators**: George Benoy (`90745 63391`), Jesty Jose (`85904 93677`)
