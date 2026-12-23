---
name: green-heaven-design-system
description: Enforces Green Heaven Service's corporate brand identity, design tokens, UI/UX conventions, accessibility, responsive behavior, motion standards, and React implementation rules. Use whenever designing, reviewing, modifying, or implementing website interfaces for Green Heaven Service.
---

# Green Heaven Service — Design Engineering Rules

## 1. Project Identity

Green Heaven Service is a corporate service company established in May 2019 in Dhaka, Bangladesh.

The website represents a professional company offering security, pest control, cleaning, real estate, outsourcing, and other business services.

The visual identity must communicate:

- Trust and reliability.
- Professionalism.
- Safety and responsibility.
- Established corporate credibility.
- Modern service excellence.

## 2. Mandatory Project Context

Before changing UI:

- Read docs/PRD.md.
- Read docs/Design.md.
- Read docs/Architecture.md.
- Read docs/Rules.md.
- Read docs/Memory.md.
- Read .agent/rules/green-heaven-agent.md.
- Inspect the relevant React components and globals.css.

The actual implementation and approved project decisions must be reconciled before changing the design.

Never silently overwrite documented brand decisions.

## 3. Technology Constraints

Preserve:

- React 18.
- TypeScript strict mode.
- Vite.
- Tailwind CSS v4.
- React Router v7.
- lucide-react.
- Existing component architecture.

Avoid unnecessary dependencies and architectural changes.

## 4. Brand and Design Tokens

Use the approved brand palette and existing design tokens.

Do not arbitrarily introduce new colors or replace the company's brand identity.

Investigate discrepancies between Design.md and globals.css before deciding which tokens are authoritative.

Maintain:

- Consistent typography.
- Intentional spacing.
- Clear visual hierarchy.
- Consistent border radii.
- Appropriate contrast.
- Restrained shadows.
- Consistent interaction states.

## 5. Visual Design Standards

Avoid:

- Generic AI-generated layouts.
- Excessive gradients.
- Unnecessary glassmorphism.
- Random decorative shapes.
- Excessive rounded cards.
- Repetitive animations.
- Inconsistent typography.
- Overcrowded sections.

Prefer:

- Strong editorial hierarchy.
- Professional corporate layouts.
- Intentional whitespace.
- High-quality imagery.
- Consistent component patterns.
- Clear calls to action.
- Accessible navigation.

## 6. Animation Standards

Use motion only when it improves understanding or interaction.

Preserve:

- prefers-reduced-motion support.
- Existing scroll-reveal architecture.
- Keyboard accessibility.
- Smooth route transitions.
- Mobile performance.

Prefer transform and opacity animations when appropriate.

Avoid unnecessary layout-triggering animations.

All animations must be interruptible where appropriate and should not interfere with user interaction.

## 7. Content Accuracy

Never fabricate:

- Company statistics.
- Client names.
- Certifications.
- Testimonials or approvals.
- Service capabilities.
- Leadership details.
- Company achievements.

Use company.ts and services.ts as the primary data sources.

Do not present unverified testimonials as approved real customer endorsements.

## 8. Responsive and Accessibility Standards

Test:

- Mobile.
- Tablet.
- Desktop.
- Large screens.

Preserve:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Escape-key mobile menu handling.
- Appropriate ARIA attributes.
- Accessible color contrast.
- Reduced-motion support.

## 9. Implementation Workflow

For substantial design changes:

1. Inspect the existing implementation.
2. Identify the actual design problem.
3. Research relevant design patterns.
4. Propose the visual solution.
5. Wait for approval for major redesigns.
6. Implement in controlled stages.
7. Test responsive behavior.
8. Run lint and production build.
9. Update docs/Tasks.md.

## 10. Definition of Done

A design change is complete only when:

- It respects the brand identity.
- It works across screen sizes.
- It preserves existing functionality.
- It meets accessibility expectations.
- It introduces no unnecessary dependencies.
- npm run lint passes.
- npm run build passes.
- Relevant documentation is updated.
