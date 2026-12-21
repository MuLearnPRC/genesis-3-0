# Intentional Features (Do Not Flag or Revert)

Explicit product and design decisions requested by the owner. Future critiques and reviews must treat these as intended features, not bugs:

- **Hero "Register Now" button links to `#register`**: Intentionally scrolls to the Final Call registration section (`src/components/FaqSection.tsx`) rather than opening MakeMyPass directly, so visitors see the full event website before registering. Only the `#register` section button opens MakeMyPass externally.
- **No `Register` CTA in the navbar**: Intentionally omitted; `μLearn PRC` sits on the right side of the navbar instead.
- **Hero top bar removed**: Location pill (`Chengannur, Kerala`) and top-right `μLearn PRC` logo were intentionally removed from the hero; the logo lives in the navbar.
- **No vertical `≠ NEW CHALLENGE` bridge pill**: Intentionally removed between Phase 01 and Phase 02 cards in `ChallengeSection`.
- **Hero pink badge holds dates & prize pool**: Replaces the previous separate dates line and `Phase 1 ≠ Phase 2` badge.
- **No dates in `FirstLoadIntro`**: Intentionally omitted from the opening poster subtitle.
- **Classic `3.0` starburst font**: Keep `<span className="edition-burst-text">` (`Fraunces` 900) inside `EditionBurst`; do not swap back to auto-traced vector paths.
- **Organiser is `μLearn PRC` only**: `HYVE` is not listed as a co-organiser.
