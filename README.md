# CareQik Web — Door-to-Door Hospital Companion Platform

Official web application for **CareQik Private Limited** (`careqik.com`), a dedicated non-clinical hospital companion, door-to-door navigation, and administrative assistance platform serving families, senior citizens, working professionals, and NRI households across **Delhi NCR**.

> **Service Boundary:** CareQik provides dedicated non-clinical hospital companionship, doorstep navigation, and administrative support. Medical diagnoses, prescriptions, and clinical treatments remain strictly with qualified doctors and hospital staff.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (`verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- **Routing:** [React Router v7](https://reactrouter.com/) (`react-router-dom`)
- **Animations:** [Motion](https://motion.dev/) (`motion/react` with `prefers-reduced-motion` support and `viewport={{ once: true }}`)
- **Icons:** [Lucide React](https://lucide.dev/) + shared `WhatsAppIcon` SVG component
- **Linting:** [Oxlint](https://oxc.rs/)

---

## Repository Structure

```text
careqik-web/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── care-journey-illustration.png       # 2:3 7-vignette care journey illustration
│       ├── careqik-logo-art.svg                # Primary CareQik emblem & wordmark SVG
│       └── hero-companion.jpg                  # Hero companion photography
├── src/
│   ├── components/
│   │   ├── cards/
│   │   │   ├── CareCategoryTabs.tsx            # Sticky category tabs for tablet and desktop
│   │   │   ├── CarePackageCard.tsx             # Shared package card with pricing and booking actions
│   │   │   ├── CredentialsCard.tsx             # Credentials & Service Standards card
│   │   │   └── JourneyTimelineCard.tsx         # 8-step vertical care milestone card
│   │   ├── layout/
│   │   │   ├── Footer.tsx                      # 4-column footer + lazy Legal Policy reader
│   │   │   └── Navbar.tsx                      # Fixed mobile header and drawer, sticky desktop header
│   │   ├── modals/
│   │   │   ├── BookingModal.tsx                # Consolidated WhatsApp / Call booking modal
│   │   │   ├── CarePackageDetailsModal.tsx     # Package overview modal & booking handoff
│   │   │   ├── LegalPolicyModal.tsx            # Tabbed reader for v2.0 Legal Policies
│   │   │   └── VerificationModal.tsx           # Certifications & privacy safeguards dialog
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx                # About CareQik, verification CTA & notice
│   │   │   ├── CareJourneySection.tsx          # 8-step timeline + 2:3 journey illustration
│   │   │   ├── CareOptionsSection.tsx          # 21 packages in mobile carousels and tabbed grids
│   │   │   ├── CarePromiseSection.tsx          # 4 value pillars with mobile carousel
│   │   │   ├── ContactSection.tsx              # WhatsApp card and responsive call and email links
│   │   │   ├── FaqSection.tsx                  # Sticky intro + 10-item ARIA FAQ accordion
│   │   │   ├── HelpfulGuides.tsx               # Gated Health Guides section placeholder
│   │   │   ├── HeroSection.tsx                 # Above-the-fold Hero copy, CTAs & visual
│   │   │   ├── HowCareQikWorksSection.tsx      # 4-step carousel and desktop grid with gap arrows
│   │   │   ├── MeetCoordinators.tsx            # Gated Coordinators section placeholder
│   │   │   ├── QuickTrustHighlights.tsx        # 4-pillar trust highlights strip
│   │   │   ├── Testimonials.tsx                # Gated Testimonials section placeholder
│   │   │   └── WhoCareQikHelps.tsx             # Audience carousel on mobile and grid on larger screens
│   │   └── ui/
│   │       ├── CareQikLogo.tsx                 # Brand logo SVG image with geometric fallback
│   │       ├── Container.tsx                   # Shared responsive container with a 1240px maximum
│   │       ├── KineticButton.tsx               # Primary #14C38E CTA button component
│   │       ├── MotionPrimitives.tsx            # FadeIn, StaggerContainer, StaggerItem
│   │       ├── SectionEyebrow.tsx              # Editorial green bar + uppercase kicker
│   │       ├── ServiceNotice.tsx               # Shared non-clinical scope reminder callout
│   │       └── WhatsAppIcon.tsx                # Shared WhatsApp brand SVG mark
│   ├── config/
│   │   └── siteConfig.ts                       # Brand metadata, channels, social & modal config
│   ├── data/
│   │   ├── about.ts                            # About copy, credentials items & notice
│   │   ├── careJourney.ts                      # 8-step journey milestones & disclaimer
│   │   ├── carePackages.ts                     # 3 categories & all 21 CareQik packages
│   │   ├── carePromise.ts                      # 4 CareQik Promise value pillars
│   │   ├── contact.ts                          # Get in Touch channels & copy
│   │   ├── faq.ts                              # FAQ intro copy & 10 Q&As
│   │   ├── footer.ts                           # Footer summary, disclaimer & copyright
│   │   ├── hero.ts                             # Hero copy, CTAs & 4 Quick Trust items
│   │   ├── howItWorks.ts                       # 4-step workflow data & WhatsApp helper
│   │   ├── legalPolicies.ts                    # Verbatim v2.0 Privacy, Terms & Refund texts
│   │   ├── navigation.ts                       # Navbar/Footer links & legal URL resolver
│   │   └── whoWeHelp.ts                        # Audience copy & categories
│   ├── hooks/
│   │   ├── useActiveSection.ts                 # rAF-throttled passive scroll-spy hook
│   │   └── useBodyScrollLock.ts                # Reference-counted body scroll lock hook
│   ├── mocks/
│   │   ├── bookingsMock.ts                     # Mock bookings for portal views
│   │   ├── packagesMock.ts                     # Mock portal packages
│   │   └── reportsMock.ts                      # Mock visit reports & vitals
│   ├── pages/
│   │   ├── DashboardPage.tsx                   # Customer dashboard route shell
│   │   ├── LoginPage.tsx                       # Phone/OTP login route shell
│   │   ├── PackageDetailPage.tsx               # Portal package detail route shell
│   │   ├── PackagesPage.tsx                    # Portal package catalog route shell
│   │   └── ReportDetailPage.tsx                # Digital visit report route shell
│   ├── services/
│   │   ├── authService.ts                      # Async OTP auth service
│   │   ├── bookingService.ts                   # Async booking queries & creation
│   │   ├── packageService.ts                   # Async package queries
│   │   └── reportService.ts                    # Async visit report fetcher
│   ├── types/
│   │   ├── care.ts                             # Core landing & portal domain types
│   │   ├── careqik.ts                          # Barrel re-export for domain types
│   │   ├── legal.ts                            # Legal Policy Reader document schemas
│   │   └── navigation.ts                       # Navbar & Footer link types
│   ├── utils/
│   │   ├── gridPlacement.ts                    # 4/6-track incomplete grid row-centering
│   │   ├── scrollToSection.ts                  # Live header-height smooth scroll utility
│   │   └── whatsapp.ts                         # Normalized wa.me deep-link builder
│   ├── App.tsx                                 # Router, landing composition & lazy modals
│   ├── index.css                               # Tailwind v4 @theme design tokens & base CSS
│   └── main.tsx                                # React 19 entry mount point
├── index.html                                  # Document metadata, fonts & root element
├── package.json                                # Dependencies & workspace scripts
└── vite.config.ts                              # Vite + React + Tailwind v4 configuration
```

---

## Key Features & Architecture

- **Consolidated Booking Experience (`BookingModal`)** uses one modal for general **Book a Visit** requests and package-specific **Book Now** requests. The modal offers a prefilled WhatsApp message and a direct call option, with focus trapping and restoration. **Know More** opens `CarePackageDetailsModal`, whose **Book Now** action opens booking for the same package after the details modal exits.
- **21-Package Service Catalog (`CareOptionsSection`)** uses three categories from `src/data/carePackages.ts` (**Hourly & Doorstep Deals**, **Admission & 31-Day Live-In Care**, and **Disease / Condition-Wise Packages**). Below 768px, the categories stack vertically, each with its own horizontal snap carousel and pagination when cards overflow. At 768px and up, sticky category tabs switch a CSS Grid `subgrid` layout with centered incomplete rows. Both layouts use `CarePackageCard` and the same package actions.
- **Mobile Navigation (`Navbar`)** keeps the header fixed below 768px and opens a scrollable drawer directly beneath it. The drawer shows its own **Book a Visit** button while the header button is hidden. Dismissing the drawer or resizing to tablet or desktop releases the page scroll lock. Section links use the measured header height to align their destinations.
- **Responsive Landing Sections** use horizontal snap carousels with selectable pagination for **Who We Stand Beside**, **How CareQik Works**, and **The CareQik Promise** below 768px. **Contact** keeps its WhatsApp card and shows compact Call and Email rows on mobile, with full cards at 768px and up.
- **v2.0 Legal Policy Reader (`LegalPolicyModal`):** Verbatim **Privacy Policy**, **Terms & Conditions**, and **Cancellation & Refund Policy** reader synchronized with `/privacy-policy`, `/terms-and-conditions`, and `/cancellation-refund-policy` routes.
- **Performance & Code Splitting:**
  - `LegalPolicyModal` (+ `src/data/legalPolicies.ts`), `BookingModal`, `CarePackageDetailsModal`, `VerificationModal`, and secondary portal routes such as `/packages` and `/dashboard` are lazy-loaded via `React.lazy` and `Suspense`.
  - Scroll-spy (`useActiveSection`) and sticky tab tracking use `{ passive: true }` listeners throttled with `requestAnimationFrame`.
  - Above-the-fold Hero photography sets `fetchPriority="high"` + `decoding="async"`, while below-the-fold artwork uses `loading="lazy"` + `decoding="async"` inside fixed aspect containers.
  - Landing-page section copy and catalog data are maintained in typed `src/data/*` modules. The portal routes are placeholders. Async mock services for future integration live in `src/services/`.

---

## Design System Tokens

Global tokens are defined in `src/index.css`. Components also use the dark green and orange accents.

- **Typography:** `Plus Jakarta Sans` (`--font-sans`)
- **Brand Green:** `#14C38E` (`--color-brand-green`) & accessible dark green `#0B7A58`
- **Brand Orange:** `#FF7F3F` (`--color-brand-orange`) & accessible dark orange `#B84A14`
- **Neutral Surfaces & Ink:** Navy `#0F172A`, Slate `#475569` / `#64748B`, White `#FFFFFF`, Subtle `#F8FAFC`, Hairline `#E2E8F0`

---

## Scripts

Use Node.js 20.19 or later on the 20.x line, or Node.js 22.12 or later.

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Type-check the app and Vite configuration
npx tsc -b

# Run Oxlint checks
npm run lint

# Type-check and build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

© 2026 CareQik Private Limited. All rights reserved.
