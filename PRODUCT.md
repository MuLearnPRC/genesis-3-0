# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: undergraduate and postgraduate student teams (max 4 members) from colleges and universities across India interested in competing in a national-level innovation challenge and 24-hour on-campus hackathon. Secondary audience: μLearn members (especially Level 5+) checking eligibility for the fee waiver, faculty/college authorities reviewing Phase 1 participation certificates for duty leave, and potential sponsors/ecosystem partners reviewing past editions.

## Product Purpose

Official event website for **GENESIS 3.0** — explaining the two-phase competition format, independent challenge rule, schedule, evaluation checkpoints, prize & reward pool, Early Bird / standard fees, μLearn team benefit, venue, and past editions, and routing visitors to MakeMyPass registration (`https://makemypass.com/event/genesis3-0`).

## Positioning

Two independent problem statements across two distinct phases:
1. **Phase 1 — Online Ideathon** (20 January 2027, 10:00 AM – 4:00 PM IST, 6 hours, free registration + free participation certificate).
2. **Phase 2 — 24-Hour Offline Hackathon** (29 January 2027, 2:00 PM IST to 30 January 2027, 2:00 PM IST, Providence College of Engineering, Chengannur, Kerala) with a completely new, unrelated problem statement revealed on-site to discourage prebuilt products.

No competition tracks are predefined before the official challenge briefings.

## Operating Context

- Organised by **μLearn PRC × HYVE**, Providence College of Engineering, Chengannur, Kerala, India.
- External registration & ticketing handled on **MakeMyPass**.
- Student verification & duty leave documentation rely on Phase 1 participation certificates (subject to each college's policy) and organiser verification of μLearn Level 5+ status (at least 2 qualifying members per team).

## Capabilities and Constraints

- React 19 + TypeScript + Vite static SPA deployed on Vercel (`vercel.json`), with routes `/` (single-page landing), `/code-of-conduct`, `/terms`, `/refund-policy`, and `*` (404).
- Dynamic Early Bird pricing window: **23–31 December 2026** (`₹2,000` per team, discounted from `₹2,500` standard; saves `₹500`, not per person). **No payment upfront.** Teams register free starting 23 December 2026 and pay only after passing into Phase 2. Auto-reverts to standard pricing after 31 December 2026 IST.
- Prize pool (`₹1,00,000`): **1st `₹50,000`**, **2nd `₹25,000`**, **3rd `₹12,500`**, plus mystery gifts and in-event prizes.
- Multi-phase countdown timer: Phase 1 kickoff → Phase 2 kickoff → 24-hour live build timer (`29 Jan 2:00 PM → 30 Jan 2:00 PM IST`) → Concluded.
- **Confirmed open/TBD product facts (do not fabricate):**
  - Exact breakdown of the non-podium portion (mystery gifts, in-event rewards, and event items — do not assign a fixed rupee figure to mystery prizes).
  - Final Phase 2 overnight/campus logistics, mentorship lineup, and final policy text replacing current `"Preliminary Policy"` labels.

## Brand Commitments

- Name: **GENESIS 3.0**
- Tagline: **Two Challenges. Two Phases. One Stage to Innovate.**
- Co-organisers: **μLearn PRC × HYVE**
- Retro-Groovy poster visual identity with official traced `GENESIS` wordmark, Sky Blue comic starburst `3.0` (`Fraunces` 900), and warm halftone palette (documented in `src/styles/tokens.css` and `src/components/retro/`).
- Intentional decisions recorded in `.impeccable/critique/ignore.md`.

## Evidence on Hand

- `public/gallery/genesis-1/` (8 photos from GENESIS 1.0 — 11 participating teams).
- `public/gallery/genesis-2/` (8 photos from GENESIS 2.0 — 37 abstracts, 20 finalists, top 3 winners).
- `public/hyve-logo.svg` (co-organiser vector logo).
- `public/og-image.png` (`1200×630` vector-rendered poster showing `20 & 29–30 Jan 2027`, `Providence College of Engineering`, and `μLearn PRC × HYVE`).
- Contact details: `prc.mulearn@providence.edu.in`, `@mulearn.prc`, student coordinators George Benoy (`90745 63391`) and Febin Abey (`77364 87295`).

## Product Principles

1. **Clarity before registration:** Explain the two-phase structure, independent challenge rule, and real costs before sending students to MakeMyPass.
2. **Honest proof & qualifiers:** Showcase real photos and numbers from GENESIS 1.0 and 2.0 without inventing sponsors, winners, or finalized logistics.
3. **Fairness by design:** Make the no-prebuilt-products rule, team-size limit (4), and μLearn Level 5+ waiver conditions unmistakable.
4. **Bold poster energy, zero reading friction:** Keep the retro-groovy craft while ensuring dates, fees, and countdowns stay aligned, legible, and mobile-safe.
