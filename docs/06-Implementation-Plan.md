# 6. Implementation Plan
**Peasiah Solutions Website**

## Milestone 1 – Project Setup
- Create Peasiah-owned Git repository
- Initialise Next.js + TypeScript + Tailwind
- Connect to Vercel under Peasiah account
- Configure domain peasiahsolutions.com.ng
- Set up basic CI and preview deployments

**Definition of done:** Empty site deploys successfully on the correct domain.

## Milestone 2 – Global Design System & Layout
- Implement colour tokens from the locked palette
- Typography, buttons, forms, cards, header, footer
- Mobile navigation

**Definition of done:** Design system components render correctly on mobile and desktop.

## Milestone 3 – Core Pages (Content Structure)
- Home (Visibility-primary hierarchy)
- Visibility (locked packages)
- Power (hard service boundary + product categories + guided form)
- Work (dummy case studies in correct pattern)
- About
- Contact

**Definition of done:** All six pages exist, correct hierarchy and boundary language are present, forms validate.

## Milestone 4 – Forms, Tracking & Integrations
- Visibility and Power forms fully working
- Notifications to info@peasiahsolutions.com.ng
- WhatsApp deep links with pre-filled messages (08066726631)
- GA4 + Meta Pixel + basic conversion events
- UTM persistence

**Definition of done:** Test submissions arrive, analytics events fire, WhatsApp opens correctly.

## Milestone 5 – Quality & Content Hardening
- High-quality dummy case studies created by developer (Challenge → Scope → Outcome pattern), clearly labelled as illustrative
- Final copy review against PRD claims control
- Accessibility pass
- Performance pass on mobile
- Privacy notice
- Cross-browser / device testing
- Structure Power page to easily accept product images later

**Definition of done:** Site meets acceptance criteria in the PRD.

## Milestone 6 – Launch & Handover
- Production deployment
- DNS final check
- Account ownership confirmation (Git, Vercel, GA4, Meta)
- Short handover documentation
- Post-launch defect support window begins

**Definition of done:** Site is live, Peasiah owns all access, support process documented.

## Developer Notes
- Create high-quality dummy case studies that demonstrate the ideal pattern. Clearly label them as illustrative.
- Structure the Power page so product images can be added easily after development.
- All colour values are locked and must be used as CSS variables/tokens.
- Real case studies and Power product images will be supplied later and can be swapped in without structural changes.
