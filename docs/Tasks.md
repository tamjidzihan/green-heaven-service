# Implementation Tasks

## Green Heaven Service Website

Use this as the project checklist. Mark tasks complete only after
implementation and verification.

## Phase 0 --- Repository Review

-   [x] Inspect repository and current working tree.
-   [x] Identify package manager, scripts, installed dependencies, and
    existing conventions.
-   [x] Confirm whether this is a new project or an existing
    application.
-   [x] Review `PRD.md`, `Design.md`, `Memory.md`, `Rules.md`, and
    `Architecture.md`.
-   [x] Record any conflicts or missing prerequisites before changing
    configuration.

## Phase 1 --- Foundation

-   [x] Configure React + Vite + TypeScript if not already present.
-   [x] Confirm TypeScript strict mode and working build scripts.
-   [x] Configure Tailwind CSS using the project's compatible version.
-   [x] Add React Router.
-   [x] Add lucide-react.
-   [x] Evaluate motion needs; CSS transitions are sufficient for the
    current interactions and respect reduced-motion preferences.
-   [x] Evaluate React Hook Form and Zod; native validation is sufficient
    for the email-draft enquiry fallback.
-   [x] Configure ESLint and project-appropriate formatting.
-   [x] Define shared color, typography, spacing, radius, and shadow
    tokens.
-   [x] Confirm fonts and font-loading strategy.
-   [x] Create the shared layout, container, button, and link
    primitives.

## Phase 2 --- Shared Components

-   [x] Build responsive site header.
-   [x] Build accessible mobile navigation sheet/drawer.
-   [x] Build Services navigation menu.
-   [x] Build footer with accurate contact information.
-   [x] Build CTA section.
-   [x] Build service card.
-   [x] Build breadcrumbs.
-   [x] Build reusable page hero/banner.
-   [x] Build loading, error, and not-found states where needed.
-   [x] Verify focus, hover, active, and reduced-motion states.

## Phase 3 --- Homepage

-   [x] Build cinematic hero using approved or properly licensed
    imagery.
-   [x] Add a separate dark scrim for readable text.
-   [x] Add headline: "Protection You Trust. Service You Can Rely On."
-   [x] Add Request a Quote and Explore Services CTAs.
-   [x] Build service overview with all nine service categories.
-   [x] Add factual company introduction.
-   [x] Add why-choose-us/operational-practices section using supported
    details.
-   [x] Add quality and safety preview.
-   [x] Add contact CTA and complete footer.
-   [x] Check mobile and desktop layouts.

## Phase 4 --- Service Directory and Detail Pages

-   [x] Build `/services` directory.
-   [x] Build `/services/security-services`.
-   [x] Build `/services/cleaning-housekeeping`.
-   [x] Build `/services/pest-control`.
-   [x] Build `/services/manpower-outsourcing`.
-   [x] Build `/services/gardening-landscaping`.
-   [x] Build `/services/event-management`.
-   [x] Build `/services/contracting-supply`.
-   [x] Build `/services/trading-import-export`.
-   [x] Build `/services/dairy-farm`.
-   [x] Add relevant related-service links and enquiry CTAs.
-   [x] Add breadcrumbs and unique metadata to each page.
-   [x] Flag uncertain scope for the six additional activities for
    client review.

## Phase 5 --- Company, Quality, and Contact Pages

-   [x] Build `/about` using confirmed company facts.
-   [x] Build `/quality-safety` using supported screening, training,
    supervision, and quality practices.
-   [x] Build `/contact` with accurate contact information.
-   [x] Implement enquiry form validation.
-   [x] Decide and implement the actual form delivery mechanism or a
    clearly documented fallback.
-   [x] Build `/privacy-policy` based on the data actually collected.
-   [x] Add working `tel:` and `mailto:` links.
-   [x] Add a 404/not-found page.

## Phase 6 --- SEO, Accessibility, and Performance

-   [x] Add unique page titles and meta descriptions.
-   [x] Add Open Graph metadata.
-   [x] Add sitemap and robots configuration for the confirmed deployment URL.
-   [x] Check heading hierarchy and semantic landmarks.
-   [x] Check keyboard navigation and visible focus.
-   [ ] Check contrast and form error accessibility.
-   [x] Test reduced-motion preferences.
-   [x] Optimize images and lazy-load appropriate below-the-fold assets.
-   [x] Test responsive behavior and horizontal overflow.
-   [x] Check external links and route fallbacks.

## Phase 7 --- Verification

-   [x] Run TypeScript checks.
-   [x] Run ESLint.
-   [x] Run production build.
-   [ ] Run available tests.
-   [x] Fix broken links and console errors.
-   [x] Confirm every required route renders.
-   [x] Confirm no fake testimonials, statistics, badges, or claims were
    introduced.
-   [x] Confirm form behavior is truthful.
-   [x] Review all company details against `Memory.md`.
-   [x] Update documentation with any implementation decisions.

## Phase 8 --- Client Review / Launch

-   [ ] Confirm official logo and approved brand assets.
-   [ ] Confirm scope for the six additional business activities.
-   [x] Confirm form destination and receiving address.
-   [x] Confirm production domain and hosting.
-   [ ] Confirm whether Bangla localization is required.
-   [ ] Obtain approval for any project photographs, client logos,
    testimonials, or certifications before publishing.
-   [ ] Perform final content and mobile review.
-   [ ] Prepare deployment instructions and handoff summary.

## Definition of Done

A task is complete only when: 1. Its implementation is present. 2. Its
responsive and accessible states have been considered. 3. Relevant
checks pass or any limitation is documented. 4. No unsupported company
claims were added. 5. Any required client decision is recorded rather
than guessed.

## Subtle Motion System Implementation

-   [x] Build typed `useScrollReveal` hook with cleanup, single-reveal execution, and viewport thresholds.
-   [x] Build reusable `ScrollReveal` polymorphic wrapper component with stagger support.
-   [x] Implement staggered entrance for service cards and grids (60ms step, capped at 300ms max delay).
-   [x] Implement single container observer pattern for feature groups (`ServiceGrid`, `practice-grid`, `company-band`, `about-grid`, `contact-grid`, `related-services`).
-   [x] Implement lightweight route transition in `Layout` using React Router DOM v7 (200ms subtle fade + 6px translateY, no blank screens).
-   [x] Implement micro-interactions for cards (`translateY(-3px)`, subtle border and box-shadow transitions, hover-only media query).
-   [x] Implement button and interactive link micro-interactions (hover lift, active press states, arrow icon subtle translation).
-   [x] Guarantee accessibility and reduced-motion compliance (`prefers-reduced-motion: reduce` disables entrance movement, transitions, and delays).
-   [x] Provide progressive enhancement `.no-js` fallback so content is never hidden if JavaScript fails or is disabled.
-   [x] Zero new dependencies introduced.
-   [x] Verify TypeScript compile and build (`npm run build`) and ESLint (`npm run lint`).

## Implementation Status — 2026-10-19

- Phases 0–5 are implemented in this workspace.
- Subtle motion system implemented across all primary and service routes:
  - Scroll reveals on grouped content and section headings.
  - Staggered entrances for service cards and practice items.
  - Smooth 200ms SPA route transitions without content flash or blank layout states.
  - Micro-interactions for buttons, quote CTAs, service cards, practice cards, and links.
  - Global `prefers-reduced-motion: reduce` support and progressive enhancement `.no-js` fallback.
- Browser verification covered all required routes plus the not-found
  route, the desktop Services menu, mobile menu Escape/focus behavior,
  320 × 700 and 390 × 844 mobile viewports, and the 900 × 560 short
  desktop viewport.
- All page heroes use local, topic-relevant background imagery where
  available and a subtle scroll-linked parallax shift, which remains still when
  reduced motion is enabled.
- `npm run build` and `npm run lint` pass with zero errors.
- Contrast has not been quantitatively measured. Reduced-motion behavior
  is implemented in CSS and was browser-tested. No automated test suite
  was present in the initial workspace.
- Production URL/hosting, approved logo/brand colors and photography,
  Bangla localization, additional-activity scope, and any server-backed
  enquiry integration remain client decisions.

## Audit Remediation — 2026-12-23

-   [x] Removed unconfirmed placeholder testimonials (`TestimonialsSection`) from `/` and `/about` and labeled `testimonials.ts` as unconfirmed.
-   [x] Removed artificial ~2.4s `InitialVisitIntro` splash loader from `Layout.tsx`, dead `client/src/components/ui/demo.tsx`, and commented-out `AboutPage` JSX.
-   [x] Optimized `rafi-shwapno-kutir.png` (2.65 MB) → `rafi-shwapno-kutir.webp` (187.8 KB, 93% smaller).
-   [x] Fixed `AuthDotWave` so `requestAnimationFrame` stops when `prefers-reduced-motion: reduce` or the tab is hidden.
-   [x] Fixed `AuthLayout` / `LoginPage` / `RegisterPage` heading hierarchy (single `<h1>` visible on mobile & desktop) and replaced `window.location.href` with `useNavigate()`.
-   [x] Added Escape dismissal, backdrop close, focus trap, and focus restoration to the `LoginPage` password-recovery modal.
-   [x] Added outside-click dismissal to the desktop Services menu and removed the 3s auto-hide timer on `BackToTop`.
-   [x] Fixed `Breadcrumbs` separator `aria-hidden`, `QualitySafetyPage` practice card `<h3>` hierarchy, and `role="region"` on labeled scroll containers.
-   [x] Added WCAG 2.2.2 Pause/Play control, hover/focus pause, and reduced-motion disable to the hero slideshow (`ParallaxBackground.tsx` / `HomePage.tsx`).
-   [x] Expanded hero slide indicators to `44×44px` hit boxes and mobile toggle/carousel buttons to `44×44px`.
-   [x] Fixed chemical/vendor typos in `PestControlServiceDetails.tsx`, differentiated `HomePage` directory link copy, and included confirmed divisions in `ServiceDetailPage` `relatedServices`.
-   [x] Harmonized 19 legacy blue/slate hex remnants to the brand-green palette, removed gradient headline text, removed infinite bounce keyframes, removed `transition: all`, removed resting `will-change`, removed header layout-property transitions, softened wildcard reduced-motion kill, merged duplicate `.hero-indicators`, and raised 27 `9px–11px` rules to a `12px` floor.
-   [x] Reconciled `docs/Design.md`, `docs/Memory.md`, and `README.md` with the implemented app.
-   [x] Motion architecture pass (`ParallaxBackground`, `ScrollReveal`, `useScrollReveal`, `InitialVisitIntro`, route/modal transitions, hover gating): eliminated inherited `--parallax-offset` recalc storm, shortened hero crossfade `4s` → `850ms`, stopped scroll/resize listeners under reduced motion, stabilized slideshow interval, converted staggered reveals to one-shot `@keyframes` to eliminate permanent hover stagger lag, added live reduced-motion listener to `useScrollReveal`, tightened `.auth-form-wrapper` (`450ms` → `220ms`), separated backdrop fade from modal `scale(0.96)` entrance, removed `gap` hover animation on `.text-link`, fixed double snap on `.auth-header__back`, gated hover transforms behind `(hover: hover) and (pointer: fine)`, and removed dead `gh-rise-in` / `gh-pulse-pip` keyframes.
-   [x] Navbar expand/collapse animation: moved sticky bar background/border/shadow to `.site-header::after` (`scaleY` GPU transition over `320ms var(--ease-out-expo)`), kept stable outer header height to prevent layout jump, scaled brand/nav links/CTA via `transform`, and upgraded `.mobile-nav` to smooth `opacity + transform` transitions.
-   [x] Services Detail page redesign (`/services/:slug`): unified all 11 divisions on token-driven `ServiceProfileHero` with dual quote/hotline CTAs and structured overview panel, added sticky `ServiceSectionNav` with `scroll-margin-top` anchors, replaced decorative signature bubbles and floating icons with functional controls, removed colored card top stripes, added `width`/`height` on `Rafi Shwapno Kutir`, upgraded FAQ chevron (`rotate(180deg)`), added mobile table scroll cue + zebra striping + `tabular-nums`, fixed wrapping mobile breadcrumbs, and replaced off-brand teals/blues with Green Heaven brand tokens.
-   [x] Site-wide visual cohesion & UX elevation: added verified `trust-strip` (Established May 2019, Police verification, 7-day cleaning training, Trade License) and 3 structured quality pillars on `HomePage`, added accessible division filter pills (`All`, `Core services`, `Detailed profiles`, `Scope to confirm`) on `ServicesPage`, upgraded `ContactCta` into a deep brand-green executive band with dual quote/hotline CTAs, upgraded `SiteFooter` with trade license/established credentials + key divisions + client portal link (no `!important` override), added `htmlFor`/`id`/`spellCheck={false}`/placeholders + registered license card on `ContactPage`, removed muddy blur from `ServiceCard` photos and raised `.service-card__category` from `10.5px` → `12px`, and purged remaining off-brand blue/slate hex values across `button--dark`, `page-intro`, `detail-hero`, `contact-detail`, `legal-copy`, `about-values`, `auth-modal`, and `site-footer`.
-   [x] Client update from `data/new_data.txt` (12 divisions total):
    -   Added new division **Garments & Textile Chemicals Exporter** (`/services/garments-textile-chemicals-exporter`) with interactive 6-category chemical catalog filter, vision/mission, export activities, strengths, quality/compliance (SDS/MSDS, COA), and target markets (ERC/TIN/BIN omitted until confirmed).
    -   Updated **First Class Contractor** (`/services/first-class-contractor`, title preserved) with Construction & General Contracting corporate profile, 5 activity groups, 8-step project management process, QA/HSE, and 6 core values; **omitted Financial & Banking Objectives** per client preference.
    -   Updated **Green Heaven Dairy Farm-1** (`/services/green-heaven-dairy-farm-1`, title preserved) into a clean, professional **Cow Shed Design Guide** (fixing `"rice" → "roof"`, `"8 inches" → "8 feet"`, duplicate trough paragraph, and informal wording) with clear notice that commercial dairy scope is confirmed on enquiry.
    -   Kept `Green Heaven Export & Import` (`/services/green-heaven-export-import`) and all other existing routes intact; added the new route to `sitemap.xml`.
-   [x] Client update from `data/new_data_25_12_2026.txt` & `data/Images/25_12_2026/`:
    -   Updated **Green Heaven Events Management Service** (`/services/green-heaven-events-management-service`) with 5 service categories (30 items), vision/mission, 6 core values, 7 strengths, and 8 target client groups (fixed email/phone typos and truncated phrases).
    -   Renamed and optimized all 4 images to fast-loading WebP assets (`events-hero-conference-hall.webp` 94.1 KB, `events-auditorium-stage.webp` 52.1 KB with bottom-right watermark cropped, `events-wedding-stage.webp` 116.9 KB, `events-coordination-planning.webp` 40.8 KB) with lazy-loaded showcase gallery and illustrative captions.
    -   Updated counts: 12 divisions (`3` core + `9` additional), `9` detailed profiles, `3` remaining scope-to-confirm (`R.S Trading Corporation`, `Green Heaven Land Keeping`, `Green Heaven Export & Import`).
-   [x] Skills compliance pass (`vercel-react-best-practices`, `impeccable` `craft-floor.md`, cleanup):
    -   Added route-level `React.lazy` + `Suspense` code-splitting in `App.tsx` and per-division lazy loading in `ServiceDetailPage.tsx` (main JS bundle dropped `365.48 kB` → `232.02 kB`, CSS `139.76 kB` → `130.38 kB`).
    -   Hoisted static arrays/filters outside components (`HomePage.tsx`, `ServicesPage.tsx`) and replaced linear slug search with an O(1) `Map` (`SERVICE_BY_SLUG` in `ServiceDetailPage.tsx`).
    -   Confirmed passive scroll listeners and derived-boolean scroll state across `SiteHeader`, `BackToTop`, and `ParallaxBackground`.
    -   Deleted dead `InitialVisitIntro.tsx`, `ripple-circles.tsx`, orphaned `green-heaven-events-management-service-hero.jpg` (`91.5 KB`), and unused `ripplePulse` / `introFadeIn` keyframes.
    -   Cleaned up `craft-floor.md` micro-eyebrows/sequential card badges on the 3 new division components (`ChemicalExporterServiceDetails`, `ContractorServiceDetails`, `EventsManagementServiceDetails`).
    -   Verified all 21 `/assets/*` references resolve cleanly on disk (`0` missing).
-   [x] Added shared GPU scroll parallax (`useHeroParallax` hook) for both background imagery and foreground text across all scrollable heroes (`HomePage`, `PageIntro`, `ServiceProfileHero`, `NotFoundPage`) with zero edge bleed (`inset: -64px 0`), separate wrapper layers so entry animations never conflict, and full `prefers-reduced-motion: reduce` support.
-   [x] Added real asset-driven loading spinner (`PageLoader` + `usePageAssetsLoaded`): uses the symmetrical `greenheavenservice_logo.svg` spinning inside an orbital arc over a blurred view of the actual site while document, fonts, lazy route chunks, and visible images finish loading & decoding, then plays a smooth blurred-to-sharp reveal (clearing `filter`/`transform` afterward so sticky/fixed nav stays intact). Preloaded logo SVG in `index.html`, skipped overlay flash on instant cached navigations (<120ms), added 10s safety timeout, and honored `prefers-reduced-motion`.
-   [x] Client update from `data/new_data_27_12_2026.txt` & `data/Images/`:
    -   Updated **Green Heaven Land Keeping** (`/services/green-heaven-land-keeping`, title & route preserved) with 5 service categories (20 items), vision/mission, 7 strengths, commitment, and 6 target property types (fixed typos/truncations: `Fertilizer application`, `Leaf and waste removal`, `Open space maintenance`, `Water management`, `LAND SKIPPING`, email/phone).
    -   Optimized and included all 5 clean images as WebP (`land-keeping-hero-irrigation.webp` 141.7 KB, `land-keeping-campus-maintenance.webp` 128.5 KB, `land-keeping-lawn-mowing.webp` 54.3 KB, `land-keeping-garden-design.webp` 106.2 KB, `land-keeping-pathway-cleaning.webp` 97.2 KB — total `915.3 KB` → `527.9 KB`) in a featured wide card + 2×2 gallery with explicit dimensions and lazy loading.
    -   **Flagged & excluded 1 image** (`WhatsApp Image 2026-12-25 at 11.03.29 PM.jpeg`) because it visibly displays another company's branding (`Fein Rein Gebäudeservice`) on the signboard, shirts, and gloves.
    -   Updated counts: 12 divisions (`3` core + `9` additional), `10` detailed profiles, `2` remaining scope-to-confirm (`R.S Trading Corporation`, `Green Heaven Export & Import`).
-   [x] Built native `StickyCardStack` 3D stacked card deck (zero new dependencies, inspired by the Framer Sticky Card module) and integrated it into `EventsManagementServiceDetails` (4 photos) and `LandKeepingServiceDetails` (5 photos): sticky desktop scroll runway, `rotateX(-86deg)` GPU peel/flip transition, Prev/Next buttons, dot selectors, `Arrow` keyboard support, compact mobile deck, and static grid fallback under `prefers-reduced-motion: reduce`.
-   [ ] Follow-up: Live browser visual & contrast QA (blocked: Chrome remote debugging at `chrome://inspect/#remote-debugging` is not enabled yet), and optional split of `globals.css` into focused stylesheets.

## Quotation Backend Integration — 2026-12-28

-   [x] Connected the public Contact page form to `POST /api/v1/quotations` without changing the existing frontend dependencies.
-   [x] Added required service category and service location fields matching the backend request contract.
-   [x] Added optional attachments (up to five, 5 MB each) and client-side submission constraints.
-   [x] Added submitting, backend error, and saved-reference success states; retained the requirement for an email address or phone number.
-   [x] Updated the privacy notice and setup documentation for server-stored quotation data.
-   [x] Added local Vite `/api` proxy and documented the production `VITE_API_URL` and server `CORS_ORIGIN` settings.
-   [x] Verified contact page rendering, no-contact validation, and no horizontal overflow at mobile/tablet/desktop widths.
-   [x] Verified client lint/build and server tests.
-   [ ] Configure the deployed API origin, production database, CORS allowlist, uploads persistence, and SMTP settings before accepting live production quotations.
