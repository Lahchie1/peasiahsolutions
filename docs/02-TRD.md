# 2. Technical Requirements Document (TRD)
**Peasiah Solutions Website**

## Platforms
Responsive web only (mobile-first). No native iOS/Android apps in version one.

## Frontend and hosting
- **Framework:** Next.js (latest stable, App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (Peasiah-controlled account)
- **Domain:** peasiahsolutions.com.ng

## Backend and database
- No custom backend or database required for version one.
- Forms will use serverless functions (Vercel) or a lightweight form service that sends notifications to the support email.
- No user accounts or persistent customer data store in v1.

## Authentication and roles
None. Public website only. No login, no client portal.

## External services and APIs
- WhatsApp click-to-chat (official number: 08066726631)
- Email notifications to info@peasiahsolutions.com.ng
- Google Analytics 4
- Meta Pixel (for paid campaign tracking)
- Optional form backend (Formspree, Basin, or Vercel serverless) – credentials owned by Peasiah.

## Architecture
Static + serverless. All pages pre-rendered or server-rendered via Next.js. Form submissions trigger email notification. No complex state management or real-time features.

## Security and privacy
- HTTPS only
- Form spam protection
- Privacy notice explaining what data is collected (name, contact, enquiry details) and that it is used solely to respond to enquiries
- No storage of payment or highly sensitive data
- Peasiah owns all accounts and the Git repository

## Performance and reliability targets
- Mobile Largest Contentful Paint under 2.5s on average Nigerian mobile connections where possible
- Forms must show clear success/error states
- Site must remain usable on mid-range Android devices

## Environments and delivery
- Development → Preview (Vercel) → Production
- Git-based workflow with Peasiah ownership of the repository

## Key technical decisions and tradeoffs
- No CMS at launch → faster delivery and lower cost; content changes require developer. Acceptable for v1.
- No e-commerce or payment integration → keeps scope tight and avoids complexity.
- Serverless forms only → sufficient for enquiry volume expected in the first 6–12 months.
