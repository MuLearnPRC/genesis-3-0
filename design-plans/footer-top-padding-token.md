# Restore desktop footer top spacing with defined `--space-12` token

Written against: `4d850a9cc49a3a27a9c7bccb757d5668e588a70d`

## Evidence chain

- Surface: `src/App.tsx` (`<FooterSection />`) -> `src/components/FooterSection.tsx` (`<footer id="contact" className="footer-section">`) -> `src/components/FooterSection.css` (`.footer-section`)
- Problem: `.footer-section` in `src/components/FooterSection.css:6` sets `padding-top: var(--space-14);` with no fallback value, while `:root` in `src/styles/tokens.css:63-72` defines `--space-1` through `--space-12` and `--space-16` with no `--space-14` token. At computed-value time on any viewport wider than `600px`, the invalid `var(--space-14)` reference resolves `padding-top` to its initial value `0px`, placing `.footer-columns` flush against `border-top: 2px solid var(--metallic-gold)` (`FooterSection.css:8`) while `padding-bottom` computes to `var(--space-10)` (`40px`) and `@media (max-width: 600px)` (`FooterSection.css:182`) jumps up to `var(--space-10)` (`40px`).
- Design evidence:
  - `src/styles/tokens.css:63-72`: `:root` spacing scale defines `--space-8: 2rem`, `--space-10: 2.5rem`, `--space-12: 3rem`, and `--space-16: 4rem` (loaded in `src/main.tsx:3`).
  - `src/styles/global.css:151-169`: `.section-block` establishes `padding-block: var(--space-12)` (`3rem`) on desktop, stepping down to `padding-block: var(--space-10)` (`2.5rem`) at `@media (max-width: 768px)`.
  - `src/components/FooterSection.css:6-8` & `180-184`: `.footer-section` is designed with a one-step desktop-to-mobile vertical rhythm (`padding-bottom: var(--space-10)` desktop -> `var(--space-8)` at `<= 600px`), so `var(--space-12)` is the defined token one step above mobile `padding-top: var(--space-10)`.
- Owner: `src/components/FooterSection.css` (consuming `:root` tokens from `src/styles/tokens.css`).
- Scope and affected surfaces: `#contact` / `FooterSection` (`src/components/FooterSection.tsx`, `src/components/FooterSection.css`) rendered at the bottom of the landing page (`src/App.tsx:91`).
- Uncertainty: None.

## Design decision

Replace the undefined `var(--space-14)` in `.footer-section` (`src/components/FooterSection.css:6`) with the existing `var(--space-12)` token (`3rem` / `48px`). This eliminates the invalid custom property fallback to `0px`, keeps footer top padding proportional to both its `40px` (`--space-10`) bottom padding and the mobile top padding override (`--space-10`), and reuses the exact desktop vertical padding token already governing every `.section-block` without inventing a new spacing primitive.

## Reuse

- `--space-12` (`3rem`) defined in `src/styles/tokens.css:71`
- Exemplar: `.section-block` in `src/styles/global.css:151-169` (`padding-block: var(--space-12)` desktop, `padding-block: var(--space-10)` mobile)

No new primitive is required; `--space-12` already expresses standard desktop section spacing in the token scale.

## Changes

1. `src/components/FooterSection.css` (line 6)
   - Change: Update `.footer-section` declaration from `padding-top: var(--space-14);` to `padding-top: var(--space-12);`.
   - Preserve: `padding-bottom: var(--space-10);`, `border-top: 2px solid var(--metallic-gold);`, the `#contact` `scroll-margin-top: var(--header-height)` rule in `src/styles/global.css:160-163`, the mobile `@media (max-width: 600px)` padding step-down (`padding-top: var(--space-10); padding-bottom: var(--space-8);` in `FooterSection.css:181-184`), and all `.footer-columns`, `.footer-brush-rule`, `.footer-bottom`, and `.footer-ornaments-bg` styling.
   - Verify: Computed `getComputedStyle(document.getElementById('contact')).paddingTop` resolves to `48px` (`3rem`) at `>= 601px` viewports and `40px` (`2.5rem`) at `<= 600px` viewports.

## Scope

- Inherit: `FooterSection` (`#contact`) across desktop (`> 860px`), stacked tablet (`601px` to `860px`), and mobile (`<= 600px`) viewports.
- Verify: Anchor navigation to `#contact` from `Navbar` and visual separation between the top gold border and `.footer-columns` heading/brand row across desktop (`1440px`) and tablet (`768px`).
- Exclude: Changes to `src/styles/tokens.css` (do not add `--space-14`), `src/components/FooterSection.tsx`, `src/styles/global.css`, or unrelated sections.

## Validation

- Product: Scrolling or clicking `Contact` (`#contact`) lands cleanly below the sticky header with clear breathing room between the footer's gold top border and the brand/location/contact columns.
- Interface:
  - Desktop (`1440×900`): `#contact` renders `48px` top padding and `40px` bottom padding with 3 balanced columns.
  - Tablet (`768×1024`): `#contact` stacks to 1 column (`@media (max-width: 860px)`) while retaining `48px` top padding (`> 600px`).
  - Mobile (`390×844`): `#contact` steps down smoothly to `40px` top padding and `32px` bottom padding (`@media (max-width: 600px)`).
- System: No undefined CSS custom properties remain across active component stylesheets, and no parallel spacing primitive was added alongside `src/styles/tokens.css`.
- Repository:
  - `npm run lint` -> `0` warnings and `0` errors
  - `npm run build` -> TypeScript check and Vite production bundle complete with exit code `0`

## Stop conditions

- Stop if `--space-14` is introduced intentionally in `src/styles/tokens.css` by upstream work before execution, or if footer layout ownership changes in `src/components/FooterSection.tsx` (for example adopting `.section-block`).

## Design documentation

- After acceptance and validation: none (no separate design specification file exists outside `src/styles/tokens.css` and `src/styles/global.css`).
