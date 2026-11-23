# CareQik Web — Hospital Companion & Navigation Service

Official landing page and booking intake application for **CareQik**, a trusted medical companion, hospital navigation, and administrative support service across India.

---

## Overview

CareQik provides dedicated, doorstep-to-doorstep hospital assistance for patients and elderly parents. Experienced Care Coordinators assist with OPD registration, token queues, diagnostic tests, wheelchair mobility, pharmacy collection, and post-visit documentation while keeping remote family members informed with structured updates.

> **Service Boundary:** CareQik provides companionship, hospital navigation, and administrative assistance. CareQik does **not** provide medical diagnosis, prescriptions, or clinical treatment.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite`
- **Animations:** [Motion](https://motion.dev/) (`motion/react`)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linter:** [Oxlint](https://oxc.rs/)

---

## Official Brand Design System

CareQik adheres strictly to official client-approved brand tokens defined in `src/index.css`:

- **Brand Green:** `#14C38E` (`--color-brand-green`) — Primary brand identity & interactive accents
- **Brand Orange:** `#FF7F3F` (`--color-brand-orange`) — Secondary human warmth & focus badges
- **Primary Navy Text:** `#0F172A` (`--color-navy` / `--color-text-primary`)
- **Neutral Surface:** `#F8FAFC` (`--color-surface-subtle`) / `#FFFFFF` (`--color-surface-white`)
- **Neutral Border:** `#E2E8F0` (`--color-border-hairline`)

---

## Project Structure

```text
careqik-web/
├── public/
│   ├── favicon.svg             # Canonical CareQik SVG favicon
│   └── images/
│       ├── careqik-logo-art.svg # Official CareQik logo artwork with wordmark
│       └── hero-companion.jpg  # Hero companion photography
├── src/
│   ├── components/
│   │   ├── layout/             # Sticky Navbar, Footer
│   │   ├── modals/             # BookingModal, PackageDetailsModal, VerificationModal
│   │   ├── sections/           # Modular landing page sections 02-14
│   │   └── ui/                 # CareQikLogo, MotionPrimitives (FadeIn, StaggerContainer)
│   ├── config/
│   │   └── siteConfig.ts       # Centralized business, pricing, contact & FAQ config
│   ├── types/
│   │   └── careqik.ts          # TypeScript interfaces and domain types
│   ├── App.tsx                 # Root application component
│   ├── index.css               # Tailwind CSS v4 design tokens and base styles
│   └── main.tsx                # Application entry point
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/careqik-web.git
cd careqik-web

# Install dependencies
npm install
```

### Development

```bash
# Start local development server with Hot Module Replacement (HMR)
npm run dev
```

### Production Build & Verification

```bash
# Type check and build optimized static assets
npm run build

# Preview production build locally
npm run preview

# Run fast linter checks
npm run lint
```

---

## Contact & Support

- **Email:** [contact@careqik.com](mailto:contact@careqik.com)
- **Phone & WhatsApp:** [+91 93150 21919](https://wa.me/919315021919)
- **Website:** [careqik.com](https://careqik.com)

---

## License

Private repository. © 2026 CareQik. All rights reserved.
