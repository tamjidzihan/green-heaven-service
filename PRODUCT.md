# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary users:** Businesses, organizations, property owners, and facility managers in Bangladesh seeking security personnel, cleaning/housekeeping, pest control, or residential property information.
- **Secondary audiences:** Foreign firms seeking verified skilled and unskilled manpower (via Green Heaven Outsourcing), and prospective clients checking the company's broader group of listed business concerns.
- **Internal users:** Green Heaven Service administrators reviewing incoming quotation requests, updating statuses, adding notes, checking activity logs, and downloading attachments through the separate admin dashboard (`admin/`).
- **User job:** Public visitors evaluate Green Heaven Service's identity, documented operating practices, and service offerings, then contact the company directly by phone/email or submit a quotation request with optional attachments. Administrators triage, track, and respond to submitted quotations.

## Product Purpose
Present Green Heaven Service accurately as a Bangladesh-based corporate service provider (established May 2019), organize its 12 divisions clearly—leading with core services (Security, Pest Control, Cleaning) and Rafi Real Estate—and convert prospective clients into direct phone/email enquiries or tracked quotation requests backed by an Express/MySQL API and internal admin dashboard.

Success means visitors can find accurate details for every division, verify company identity and contact information, and submit a quotation request with a confirmed reference number—and administrators can securely manage those requests—without misleading claims or broken flows.

## Positioning
- Established in May 2019 with trade license `TRAD/DNCC/020668/2023`, offering documented operational practices rather than generic promises: background checks and police verification for security recruitment, ex-Defence trainer-led security training, a stated seven-day cleaning staff training program, project coordinators, weekly site evaluations with quality-control sheets, standby cleaning staff, and site-specific pest-control methods.
- Security-specific slogan: **"Security is Stronger than the Threat."**
- Company-wide service philosophy: **"Quality service at minimum cost."**
- **Portfolio hierarchy:** Lead with **Green Heaven Security Service**, **Green Heaven Pest Control Service**, **Green Heaven Cleaning Service**, and **Rafi Real Estate** (`Rafi Real Estat Ltd.`). List the remaining seven concerns as secondary activities with explicit scope-to-confirm messaging where details are not yet documented (with Green Heaven Outsourcing carrying a limited confirmed manpower-provision statement).

## Operating Context
- **Market:** Bangladesh (head office: House- 2/1, Block-A, Lalmatia, Mohammadpur, Dhaka-1209, Bangladesh).
- **Enquiry channel:** Direct `tel:` calls (Hotline `09697228400`, T&T `+8802223314766`, Mobile `+88 01711348400`), direct `mailto:` email (`info@greenheavenserviceltd.com`), and a quotation request form in `client/` that submits `multipart/form-data` (up to five optional attachments, 5 MB per file) to `POST /api/v1/quotations` on the Express/MySQL backend (`server/`). Saved requests return a quotation reference number; SMTP email delivery is optional and handled separately so email failures do not roll back stored requests.
- **Product applications (monorepo root scope):**
  - `client/` — public corporate website (React 18, TypeScript, Vite, Tailwind CSS v4, React Router v7), deployed to `https://greenheavenserviceltd.com/` on Netlify (SPA fallback via `client/netlify.toml`).
  - `server/` — independent quotation and administrator API (Express 5, MySQL 8, Sequelize 6, HTTP-only cookie JWT auth, Multer, Nodemailer). Requires `VITE_API_URL` on the frontend when hosted on a different origin and `CORS_ORIGIN` on the backend.
  - `admin/` — separate internal administrator dashboard (React 18, Vite, React Router v7; dev port `5174`, proxying `/api` to `http://localhost:5000`) for dashboard overview, quotation statistics, filtering/listing quotations, status updates, internal notes, activity logs, and authenticated attachment downloads.
- **Source materials:** Company profile book (`data/Green Heven Service, Book-1.pdf`), Managing Director bio (`data/Managing Director.txt`), Managing Director portrait (`data/md_rabiul_karim.jpg`), Rafi Real Estate profile (`data/Rafi Real Estat Ltd.txt`), and supplemental service briefs (`data/new_data.txt`, `data/new_data_25_12_2026.txt`, `data/new_data_27_12_2026.txt`).

## Capabilities and Constraints
- **Current public routes:** `/`, `/about`, `/services`, `/services/:slug` (12 divisions with legacy slug aliases supported), `/quality-safety`, `/contact`, `/privacy-policy`, and `*` (404).
- **Quotation backend & truthfulness constraint:** The quotation form submits to `server/` (`POST /api/v1/quotations`, requiring at least email or phone, plus customer name, service category, service location, message, and optional company name, subject, and up to five 5 MB attachments). Only display a submitted confirmation with a reference number after the API responds successfully; surface real connection or validation errors otherwise.
- **Admin dashboard security constraints:** Administrator routes use HTTP-only access/refresh cookies, bcrypt password hashing, rate limiting, restricted CORS origins, Helmet headers, parameterized Sequelize queries, allowlisted upload MIME types/size limits, and authenticated attachment downloads. There is no public administrator registration endpoint; the initial super administrator is seeded manually.
- **Planned client portal (`/login`, `/register`):** Customer authentication routes and UI are in the `client/` codebase and planned as a client portal, currently pending customer-auth backend integration (`VITE_AUTH_API_URL`). When unconfigured, auth actions must truthfully report `BACKEND_UNAVAILABLE`.
- **12 divisions in exact sequence:**
  1. Rafi Real Estate (`/services/rafi-real-estate`) — confirmed profile and featured project `Rafi Shwapno Kutir`
  2. Green Heaven Security Service (`/services/green-heaven-security-service`) — confirmed primary service
  3. Green Heaven Pest Control Service (`/services/green-heaven-pest-control-service`) — confirmed primary service
  4. Green Heaven Cleaning Service (`/services/green-heaven-cleaning-service`) — confirmed primary service
  5. Green Heaven Events Management Service (`/services/green-heaven-events-management-service`) — confirmed Event Management & Corporate Services profile (nationwide)
  6. R.S Trading Corporation (`/services/rs-trading-corporation`) — scope to confirm
  7. Green Heaven Dairy Farm-1 (`/services/green-heaven-dairy-farm-1`) — clean Cow Shed Design Guide (commercial scope confirmed on enquiry)
  8. Green Heaven Land Keeping (`/services/green-heaven-land-keeping`) — confirmed landscaping, gardening & grounds profile (nationwide)
  9. Green Heaven Outsourcing (`/services/green-heaven-outsourcing`) — limited confirmed manpower-provision statement
  10. Green Heaven Export & Import (`/services/green-heaven-export-import`) — scope to confirm
  11. Garments & Textile Chemicals Exporter (`/services/garments-textile-chemicals-exporter`) — confirmed export profile (`Green Heaven Ltd.`, 6 product categories; ERC/TIN/BIN pending)
  12. First Class Contractor (`/services/first-class-contractor`) — confirmed Construction & General Contracting corporate profile (newly established; banking objectives omitted)
- **Content integrity constraint:** Do not fabricate client names, logos, testimonials, reviews, staff/project counts, awards, certifications, response times, pricing, or unconfirmed service scope.
- **Open / undecided decisions:**
  - Bangla localization (undecided / potential future phase; initial release is English only).
  - Detailed current scope for the two remaining unconfirmed divisions (R.S Trading Corporation, Export & Import) plus additional profile mentions (`Green Heaven Trading`, `Green Heaven All Kinds of Supplier`).
  - Backend integration for customer-facing client portal authentication (`/login`, `/register`); SMTP configuration for optional quotation email notifications in production.
  - Approval of any real client testimonials, case studies, client logos, or project photographs.

## Brand Commitments
- **Company name:** Green Heaven Service (Leadership: Managing Director Md. Rabiul Karim, Director Sabina Yesmin).
- **Official logo:** `client/public/assets/greenheavenservice_logo.svg` (confirmed as the official company logo).
- **Exact contact details:**
  - Address: `House- 2/1, Block-A, Lalmatia, Mohammadpur, Dhaka-1209, Bangladesh`
  - Hotline: `09697228400`
  - T&T: `+8802223314766`
  - Mobile: `+88 01711348400`
  - Email: `info@greenheavenserviceltd.com`
  - Trade license: `TRAD/DNCC/020668/2023`
- **Voice:** Direct, factual, restrained, and transparent—distinguishing confirmed company-profile practices from unconfirmed scope and never overclaiming.

## Evidence on Hand
- **Confirmed company documents:** `data/Green Heven Service, Book-1.pdf`, `data/Managing Director.txt`, `data/Rafi Real Estat Ltd.txt`.
- **Supplemental source briefs:** `data/new_data.txt`, `data/new_data_25_12_2026.txt` (Event Management & Corporate Services profile), `data/new_data_27_12_2026.txt` (Green Heaven Land Keeping profile). *(Note: the two December 2026 briefs contain a typo in the email address, `info@greenheavenserciceltd.com`; keep the confirmed `info@greenheavenserviceltd.com`.)*
- **Confirmed portrait & project assets:** `client/public/assets/md_rabiul_karim.jpg` (MD portrait), `client/public/assets/rafi-shwapno-kutir.png` (Rafi Shwapno Kutir project), `client/public/assets/greenheavenservice_logo.svg` (official logo).
- **Decorative stock imagery:** Locally stored hero images in `client/public/assets/` (e.g., `security-hero.jpg`, `cleaning-hero.jpg`, `facility-hero.jpg`, `landscaping-hero.jpg`, `dairy-hero.jpg`) — decorative stock only, not depictions of actual Green Heaven Service staff, customers, or projects.
- **Absences / not approved (do NOT fabricate or present as verified):**
  - The 8 entries currently in `client/src/data/testimonials.ts` are **unconfirmed placeholders** and must **not** be treated as verified client testimonials.
  - No approved client logos, case studies, performance metrics, certifications beyond trade license `TRAD/DNCC/020668/2023`, or awards are on hand.

## Product Principles
1. **Truth over polish:** Never imply capabilities, submissions, approvals, or testimonials that are not actually verified or connected.
2. **Lead with substance:** Surface the four well-documented divisions (Security, Pest Control, Cleaning, Rafi Real Estate) clearly while keeping unconfirmed divisions honest and concise.
3. **Frictionless direct contact:** Keep verified phone numbers (`tel:`), email (`mailto:`), and physical address immediately accessible across desktop and mobile.
4. **Operational specificity:** Ground credibility in documented screening, training, scheduling, site checks, and safety practices rather than vague marketing claims.
5. **Progressive readiness:** Keep the client portal and future bilingual support cleanly bounded without overpromising unfinished backend features.

## Accessibility & Inclusion
- Keyboard navigation with visible focus indicators across all interactive elements.
- Semantic HTML landmarks, descriptive labels, and accessible error states on forms.
- Full respect for `prefers-reduced-motion` across parallax, reveals, transitions, and intro animations.
- Accessible mobile navigation with Escape-key dismissal, focus management, and `aria-expanded` / `aria-controls`.
- Verified text contrast against actual rendered backgrounds, especially over hero photography.
