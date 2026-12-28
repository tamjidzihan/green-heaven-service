# Green Heaven Service website

Responsive corporate website built with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Setup

```sh
cd client
npm install
npm run dev
```

The frontend app uses Node.js and npm inside `client/`. The Vite development server supports direct route access while developing.

## Scripts (run inside `client/`)

- `npm run dev` — start the local development server.
- `npm run build` — type-check the application and create a production build in `client/dist/`.
- `npm run preview` — locally preview the production build.
- `npm run lint` — lint the project with ESLint.

## Routes

- `/` — Home
- `/about` — About Green Heaven Service
- `/services` — Service directory
- `/services/rafi-real-estate`
- `/services/green-heaven-security-service`
- `/services/green-heaven-pest-control-service`
- `/services/green-heaven-cleaning-service`
- `/services/green-heaven-events-management-service`
- `/services/rs-trading-corporation`
- `/services/green-heaven-dairy-farm-1`
- `/services/green-heaven-land-keeping`
- `/services/green-heaven-outsourcing`
- `/services/green-heaven-export-import`
- `/services/first-class-contractor`
- `/quality-safety` — Quality and safety practices
- `/contact` — Contact details and quotation request submission
- `/privacy-policy` — Website privacy information
- `/login`, `/register` — Planned client portal routes (pending backend API via `VITE_AUTH_API_URL`)

Production deployment is configured for Netlify at `https://greenheavenserviceltd.com/` (see `client/netlify.toml` for SPA fallback routing).

## Content, assets, and integrations

Company and service details are centralized in `client/src/data/`. Security, cleaning, and pest-control details are based on the supplied company profile; Rafi Real Estate details are based on its supplied text profile. Other listed activities are described conservatively where the reference materials do not document their scope. The homepage features Rafi Real Estate, security, and pest control.

Hero backgrounds use locally stored Unsplash photographs with a subtle scroll-linked parallax effect. The motion is disabled when reduced motion is requested. Assets are decorative stock imagery—not depictions of Green Heaven Service staff, customers, or projects—and are subject to the [Unsplash License](https://unsplash.com/license):

- `client/public/assets/security-hero.jpg` — commercial buildings; [source](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab)
- `client/public/assets/cleaning-hero.jpg` — person cleaning a window; [source](https://images.unsplash.com/photo-1581578731548-c64695cc6952)
- `client/public/assets/facility-hero.jpg` — office interior; [source](https://images.unsplash.com/photo-1497366811353-6870744d04b2)
- `client/public/assets/landscaping-hero.jpg` — person tending plants; [source](https://images.unsplash.com/photo-1589923188900-85dae523342b)
- `client/public/assets/dairy-hero.jpg` — agricultural landscape; [source](https://images.unsplash.com/photo-1500382017468-9049fed747ef)

The office image is used as a neutral fallback where a suitable service-specific image is unavailable. Replace stock assets with approved company imagery if supplied.

The quotation form submits to the separate Express API in `server/`. In local development, start the backend on port `5000` and the Vite development server proxies `/api` requests. For production, configure `VITE_API_URL` in the frontend build environment to the API origin if it is hosted on a different origin; configure the backend `CORS_ORIGIN` to allow the public website origin. Successful submissions are stored and return a quotation reference. Email delivery depends on the backend SMTP configuration and is handled separately from saving the request.

The form accepts up to five optional attachments, with a 5 MB per-file limit. Submitted contact details, service location, requirements, and attachments are stored by the quotation backend; see the privacy policy and `server/README.md`.

Bangla localization and detailed current scope remain to be confirmed for Events Management, R.S Trading Corporation, Dairy Farm-1, Land Keeping, Export & Import, and First Class Contractor. The source profile additionally lists Green Heaven Trading and Green Heaven All Kinds of Supplier without detailed descriptions; outsourcing information is limited to a manpower-provision statement.
