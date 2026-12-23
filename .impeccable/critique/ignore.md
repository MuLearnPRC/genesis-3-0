# Intentional Features (Do Not Flag or Revert)

Explicit product and design decisions requested by the owner. Future critiques and reviews must treat these as intended features, not bugs:

- **Hero "Register Now" button links to `#register`**: Intentionally scrolls to the Final Call registration section (`src/components/FaqSection.tsx`) rather than opening MakeMyPass directly, so visitors see the full event website before registering. Only the `#register` section button opens MakeMyPass externally.
- **No `Register` CTA in the navbar**: Intentionally omitted; `μLearn PRC` sits on the right side of the navbar instead.
- **Hero top bar removed**: Location pill (`Chengannur, Kerala`) and top-right `μLearn PRC` logo were intentionally removed from the hero; the logo lives in the navbar.
- **No vertical `≠ NEW CHALLENGE` bridge pill**: Intentionally removed between Phase 01 and Phase 02 cards in `ChallengeSection`.
- **Hero info stack holds prize pool, Early Bird, and phase dates**: Unified 3-bar `.hero-info-stack` (yellow prize pill, sky Early Bird pill when active, pink stacked phase dates box) aligned to the countdown width (`520px`).
- **No dates in `FirstLoadIntro`**: Intentionally omitted from the opening poster subtitle.
- **Classic `3.0` starburst font**: Keep `Fraunces` 900 `<text>` inside the `EditionBurst` SVG; do not swap back to auto-traced vector paths.
- **Co-organisers are `μLearn PRC × HYVE`**: Updated in commit `33d0ea5` with the vector HYVE logo mark in `MuLearnMark`.
