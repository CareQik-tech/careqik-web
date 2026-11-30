# CareQik Web — Door-to-Door Hospital Companion Platform

Official web application for **CareQik Private Limited** (`careqik.com`), a dedicated non-clinical hospital companion, door-to-door navigation, and administrative assistance platform serving families, senior citizens, working professionals, and NRI households across **Delhi NCR**.

> **Service Boundary:** CareQik provides dedicated non-clinical hospital companionship, doorstep navigation, and administrative support. Medical diagnoses, prescriptions, and clinical treatments remain strictly with qualified doctors and hospital staff.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (`strict`, `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`)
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
│   │   │   ├── CareCategoryTabs.tsx            # Sticky full-width opaque category tabs
│   │   │   ├── CarePackageCard.tsx             # Package card + standardized pricing row
│   │   │   ├── CredentialsCard.tsx             # Credentials & Service Standards card
│   │   │   └── JourneyTimelineCard.tsx         # 8-step vertical care milestone card
│   │   ├── layout/
│   │   │   ├── Footer.tsx                      # 4-column footer + lazy Legal Policy reader
│   │   │   └── Navbar.tsx                      # Sticky header + scroll-locked mobile drawer
│   │   ├── modals/
│   │   │   ├── BookingModal.tsx                # Consolidated WhatsApp / Call booking modal
│   │   │   ├── CarePackageDetailsModal.tsx     # Package overview modal & booking handoff
│   │   │   ├── LegalPolicyModal.tsx            # Tabbed reader for v2.0 Legal Policies
│   │   │   └── VerificationModal.tsx           # Certifications & privacy safeguards dialog
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx                # About CareQik, verification CTA & notice
│   │   │   ├── CareJourneySection.tsx          # 8-step timeline + 2:3 journey illustration
│   │   │   ├── CareOptionsSection.tsx          # 21-package catalog with subgrid & centering
│   │   │   ├── CarePromiseSection.tsx          # 4 CareQik Promise value pillars
│   │   │   ├── ContactSection.tsx              # WhatsApp, Voice Call & Email cards
│   │   │   ├── FaqSection.tsx                  # Sticky intro + 10-item ARIA FAQ accordion
│   │   │   ├── HelpfulGuides.tsx               # Gated Health Guides section placeholder
│   │   │   ├── HeroSection.tsx                 # Above-the-fold Hero copy, CTAs & visual
│   │   │   ├── HowCareQikWorksSection.tsx      # 4-step workflow + desktop gap arrows
│   │   │   ├── MeetCoordinators.tsx            # Gated Coordinators section placeholder
│   │   │   ├── QuickTrustHighlights.tsx        # 4-pillar trust highlights strip
│   │   │   ├── Testimonials.tsx                # Gated Testimonials section placeholder
│   │   │   └── WhoCareQikHelps.tsx             # Audience cards (NRI, working, outstation)
│   │   └── ui/
│   │       ├── CareQikLogo.tsx                 # Brand logo SVG image with geometric fallback
│   │       ├── Container.tsx                   # Shared max-w-7xl responsive container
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
│   │   ├── DashboardPage.tsx                   # Customer dashboard portal view
│   │   ├── LoginPage.tsx                       # Phone/OTP login portal view
│   │   ├── PackageDetailPage.tsx               # Portal package detail view
│   │   ├── PackagesPage.tsx                    # Portal package catalog view
│   │   └── ReportDetailPage.tsx                # Digital visit report view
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

- **Consolidated Booking Experience (`BookingModal`):** Single reusable modal handling both general **Book a Visit** triggers (`selectedPackage = null`) and package-specific **Book Now** flows with dynamic pre-filled WhatsApp messages (`buildWhatsAppUrl`), direct `tel:` voice call action, accessible focus trapping, focus restoration, and clean exit-state cleanup.
- **21-Package Service Catalog (`CareOptionsSection`):** Interactive 3-category showcase (**Hourly & Doorstep Deals**, **Admission & 31-Day Live-In Care**, and **Disease / Condition-Wise Packages**) featuring sticky opaque tabs, CSS Grid `subgrid` card alignment, centered incomplete rows, and package details modal handoff.
- **v2.0 Legal Policy Reader (`LegalPolicyModal`):** Verbatim **Privacy Policy**, **Terms & Conditions**, and **Cancellation & Refund Policy** reader synchronized with `/privacy-policy`, `/terms-and-conditions`, and `/cancellation-refund-policy` routes.
- **Performance & Code Splitting:**
  - `LegalPolicyModal` (+ `src/data/legalPolicies.ts`), `BookingModal`, `CarePackageDetailsModal`, `VerificationModal`, and secondary `/pages/*` portal routes are code-split via `React.lazy` + `Suspense` so initial page loads stay fast without affecting enter/exit transitions.
  - Scroll-spy (`useActiveSection`) and sticky tab tracking use `{ passive: true }` listeners throttled with `requestAnimationFrame`.
  - Above-the-fold Hero photography sets `fetchPriority="high"` + `decoding="async"`, while below-the-fold artwork uses `loading="lazy"` + `decoding="async"` inside fixed aspect containers.
  - All copy is separated into typed `src/data/*` modules with `// TODO (Supabase):` markers aligned to `src/services/*` for backend integration.

---

## Design System Tokens

Defined in `src/index.css`:

- **Typography:** `Plus Jakarta Sans` (`--font-sans`)
- **Brand Green:** `#14C38E` (`--color-brand-green`) & accessible dark green `#0B7A58`
- **Brand Orange:** `#FF7F3F` (`--color-brand-orange`) & accessible dark orange `#B84A14`
- **Neutral Surfaces & Ink:** Navy `#0F172A`, Slate `#475569` / `#64748B`, White `#FFFFFF`, Subtle `#F8FAFC`, Hairline `#E2E8F0`

---

## Scripts

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Type-check without emitting build artifacts
npx tsc --noEmit

# Run Oxlint checks
npm run lint

# Type-check and build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

© 2026 CareQik Private Limited. All rights reserved.
