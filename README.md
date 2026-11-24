# CareQik Web — Hospital Companion & Navigation Service

Official landing page and booking intake application for **CareQik**, a trusted medical companion, hospital navigation, and administrative support service across India.

---

## Overview

CareQik provides dedicated, doorstep-to-doorstep hospital assistance for patients and elderly parents. Experienced Care Coordinators assist with OPD registration, token queues, diagnostic tests, wheelchair mobility, pharmacy collection, and post-visit documentation while keeping remote family members informed with structured updates.

> **Service Boundary:** CareQik provides companionship, hospital navigation, and administrative assistance. CareQik does **not** provide medical diagnosis, prescriptions, or clinical treatment.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) (`^19.3.1`) + [TypeScript](https://www.typescriptlang.org/) (`~7.0.2`)
- **Bundler:** [Vite 8](https://vite.dev/) (`^8.3.6`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`^4.3.5`) with `@tailwindcss/vite`
- **Animations:** [Motion](https://motion.dev/) (`^14.14.0`) via `motion/react`
- **Icons:** [Lucide React](https://lucide.dev/) (`^1.77.0`)
- **Linter:** [Oxlint](https://oxc.rs/) (`^1.90.0`)

---

## Official Brand Design System

CareQik adheres strictly to official client-approved brand tokens defined in `src/index.css`:

- **Brand Green:** `#14C38E` (`--color-brand-green`) — Primary brand identity & interactive accents
- **Brand Orange:** `#FF7F3F` (`--color-brand-orange`) — Human warmth & focus badges
- **Primary Navy Text:** `#0F172A` (`--color-navy` / `--color-text-primary`) — High-contrast readable typography
- **Neutral Surface:** `#F8FAFC` (`--color-surface-subtle`) / `#FFFFFF` (`--color-surface-white`) — Clean medical backgrounds
- **Neutral Border:** `#E2E8F0` (`--color-border-hairline`) — Subtle structural dividers

---

## Current Folder Structure

```text
careqik-web/
├── public/
│   ├── favicon.svg                   # Canonical CareQik SVG favicon
│   └── images/
│       ├── careqik-logo-art.svg      # Official CareQik logo artwork with wordmark & tagline
│       └── hero-companion.jpg        # Hero companion photography
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx            # Site footer with brand info, contact details & legal notes
│   │   │   └── Navbar.tsx            # Sticky navigation bar with desktop anchors & mobile drawer
│   │   ├── modals/
│   │   │   ├── BookingModal.tsx      # Reusable 2-option booking modal (WhatsApp / Voice Call)
│   │   │   ├── CarePackageDetailsModal.tsx # "Know More" breakdown for all 8 care packages
│   │   │   └── VerificationModal.tsx # Business credentials, ID checks & privacy modal
│   │   ├── sections/                 # Modular landing page sections
│   │   │   ├── AboutAndVerification.tsx
│   │   │   ├── CareOptions.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── FamilyUpdatesTracking.tsx
│   │   │   ├── FaqSection.tsx
│   │   │   ├── HelpfulGuides.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── HowCareQikWorks.tsx
│   │   │   ├── MeetCoordinators.tsx
│   │   │   ├── QuickTrustHighlights.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── WhoCareQikHelps.tsx
│   │   │   └── WhyChooseCareQik.tsx
│   │   └── ui/
│   │       ├── CareQikLogo.tsx       # Brand logo component rendering official SVG artwork
│   │       ├── KineticButton.tsx     # Tactile button with cursor spotlight & slide interactions
│   │       └── MotionPrimitives.tsx  # FadeIn, StaggerContainer & StaggerItem animations
│   ├── config/
│   │   └── siteConfig.ts             # Centralized source of truth for packages, copy & contacts
│   ├── hooks/
│   │   └── useBodyScrollLock.ts      # Reference-counted body scroll lock hook
│   ├── types/
│   │   └── careqik.ts                # TypeScript domain models and interfaces
│   ├── App.tsx                       # Root application coordinator with modal state management
│   ├── index.css                     # Tailwind CSS v4 design tokens and base styles
│   └── main.tsx                      # React DOM mounting entry point
├── index.html                        # HTML shell with viewport, SEO meta & favicon links
├── package.json                      # Project dependencies, engines & scripts
├── tsconfig.json                     # TypeScript compiler configuration
├── tsconfig.app.json                 # TypeScript application configuration
├── tsconfig.node.json                # TypeScript Vite build configuration
└── vite.config.ts                    # Vite build configuration with Tailwind CSS v4 & React
```

---

## Key Features & Architecture

### 1. Unified Booking & Modal Architecture
- **Reusable `BookingModal`:** Provides two direct avenues to book:
  - **Option 1 — Book on WhatsApp:** Opens WhatsApp (`https://wa.me/919196116651`) with dynamic pre-filled context (package-specific when triggered from a card/modal, general intake when opened from Navbar).
  - **Option 2 — Book on Call:** Resolves directly to `tel:+919315021919`.
- **`CarePackageDetailsModal`:** Renders approved package highlights, duration, coverage scopes (`hospital-only` / `full`), and special staffing notices for all 8 packages. Includes an anchored **`Book Now →`** button with a seamless sequential exit-to-enter handoff to `BookingModal`.
- **Centralized Reference-Counted Scroll Lock (`useBodyScrollLock`):**
  - Manages active lock counts across modal transitions.
  - Automatically resets `overflow = ""` when all modals close.
  - Completely immune to stale previous-overflow captures and React Strict Mode double-effects.

### 2. Dedicated 3-Card Contact Section
- Located at `#contact` with clean scroll-offset anchoring below the sticky header.
- Three direct communication cards:
  1. **Email Us:** `contact@careqik.com` with quick `mailto:` link.
  2. **Call Us:** Direct voice helpline `+91 93150 21919` (`tel:+919315021919`).
  3. **WhatsApp:** Instant booking chat `+91 91961 16651` (`https://wa.me/919196116651`).

### 3. Accessible Micro-Interactions & Motion
- Tactile [KineticButton](src/components/ui/KineticButton.tsx) with CSS variable cursor-following spotlight and text slot roll.
- All animations respect user OS accessibility settings (`prefers-reduced-motion`).
- Accessible modal focus traps (`Tab` / `Shift+Tab`) and scroll-safe focus restoration (`{ preventScroll: true }`).

---

## Centralized Configuration (`siteConfig.ts`)

All business information, service packages, copy, and contact channels are centralized in `src/config/siteConfig.ts`.

> **Important Contact Channel Separation:**
> CareQik intentionally separates direct phone calls from WhatsApp booking helplines:
> - **Voice Call Number ONLY:** `+91 93150 21919` (`tel:+919315021919`)
> - **WhatsApp Helpline ONLY:** `+91 91961 16651` (`wa.me/919196116651`)
> - **Primary Support Email:** `contact@careqik.com` (`mailto:contact@careqik.com`)

---

## Local Development & Build Commands

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Type Checking & Production Build
```bash
# Type check without emitting files
npx tsc --noEmit

# Compile production bundle to /dist
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Run Linter
```bash
npm run lint
```

---

## License

Private repository. © 2026 CareQik. All rights reserved.
