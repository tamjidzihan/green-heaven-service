# Project Memory

## Green Heaven Service Website

This file is the durable project context for developers and AI coding
assistants. Update it when an approved decision changes.

## 1. Project Identity

-   **Project:** Green Heaven Service corporate website
-   **Company established:** May 2019
-   **Slogan:** "Security is Stronger than the Threat"
-   **Service philosophy:** Quality service at minimum cost
-   **Primary conversion:** Service enquiry / quotation request
-   **Primary market:** Bangladesh
-   **Content language:** English for initial release; Bangla support is
    an open question.

## 2. Confirmed Company Details

-   Company: Green Heaven Service
-   Managing Director: Md. Rabiul Karim
-   Director: Sabina Yesmin
-   Address: House- 2/1, Block-A, Lalmatia, Mohammadpur, Dhaka-1209, Bangladesh
-   Hotline: 09697228400
-   T&T: +8802223314766
-   Mobile: +88 01711348400
-   Email: info@greenheavenserviceltd.com
-   Trade license: TRAD/DNCC/020668/2023

Use these details exactly unless the client provides updated
information.

## 3. Service Categories

### Services & Business Divisions (in exact sequence)

1. Rafi Real Estate
2. Green Heaven Security Service
3. Green Heaven Pest Control Service
4. Green Heaven Cleaning Service
5. Green Heaven Events Management Service
6. R.S Trading Corporation
7. Green Heaven Dairy Farm-1
8. Green Heaven Land Keeping
9. Green Heaven Outsourcing
10. Green Heaven Export & Import
11. First Class Contractor

## 4. Supported Operational Details

Use when relevant and accurate to the page: - Background checks and
police verification for security recruitment. - Security induction and
training. - Cleaning staff training, including a stated seven-day
training period. - Work schedules and attendance. - Project coordinators
and quality checks. - Standby cleaning staff and worker replacement. -
Site evaluations and quality-control sheets. - Risk assessment and
health/safety training. - Security equipment installation, maintenance,
and rental. - Mobile escort services and cash-in-transit security are
listed offerings.

Do not turn these practices into unsupported quantitative guarantees.

## 5. Technology Direction

Target stack: - React with Vite - TypeScript with strict checking -
Tailwind CSS - React Router - lucide-react - Framer Motion for
restrained motion where needed - React Hook Form + Zod for enquiry form
validation - Axios / TanStack Query only if an API integration requires
them - ESLint and project-appropriate formatting/type checks

Inspect the existing repository before installing dependencies or
changing configuration. Preserve existing conventions where practical.

## 6. Visual Direction

Use the supplied GLOAM cinematic design brief as a reference: - Dark
slate, bone white, frost blue, restrained forest green. - Geist or
similar sans-serif. - Cinematic dark hero, readable scrim, premium glass
navigation where suitable. - Subtle animation and reduced-motion
support. - Responsive mobile menu. - Clear contrast and accessible
interactions.

The corporate website may use lighter layouts for long service details.
The GLOAM source's prohibition on React/Tailwind does not apply to this
project; the requested project stack is React, TypeScript, and Tailwind.

## 7. Required Routes

-   `/`
-   `/about`
-   `/services`
-   `/services/security-services`
-   `/services/cleaning-housekeeping`
-   `/services/pest-control`
-   `/services/manpower-outsourcing`
-   `/services/gardening-landscaping`
-   `/services/event-management`
-   `/services/contracting-supply`
-   `/services/trading-import-export`
-   `/services/dairy-farm`
-   `/quality-safety`
-   `/contact`
-   `/privacy-policy`

## 8. Content Integrity Rules

Never invent: - Client names or logos - Testimonials or reviews - Number
of customers, staff, projects, or years of experience beyond the
confirmed establishment date - Awards, certificates, accreditations, or
regulatory approvals - Exact service guarantees, response times,
pricing, or coverage areas - Specific products/services under the
additional activity categories unless confirmed

If information is missing, write a neutral description or add a TODO for
client confirmation.

## 9. Contact Form Truthfulness

A client-side form is not a functioning enquiry channel by itself. Do
not display a false "sent successfully" message unless the request was
actually accepted by a configured service. If there is no backend, use a
clearly identified integration point or an intentional mailto fallback.

## 10. Current Assumptions and Open Questions

-   Official logo (`client/public/assets/greenheavenservice_logo.svg`) is confirmed; brand palette in `globals.css` uses the brand-green ramp.
-   Website: https://greenheavenserviceltd.com/
-   Hosting: Netlify
-   No backend/form provider has been specified (enquiry stays `mailto:`; `/login` & `/register` client portal returns `BACKEND_UNAVAILABLE` until `VITE_AUTH_API_URL` is configured).
-   Bangla localization decision is pending.
-   Additional service details require client validation.
-   Testimonial entries in `client/src/data/testimonials.ts` are **unconfirmed placeholders** and have been removed from public routes (`/` and `/about`) until approved by the client.

## 11. Update Policy

When a decision changes: 1. Update this file. 2. Update the relevant
PRD, Design, Rules, Architecture, or Tasks document. 3. Keep
implementation and documentation aligned.
