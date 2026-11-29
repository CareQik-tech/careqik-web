# CareQik Web — Multi-Agent Engineering Guide

This repository (`careqik-web`) is developed collaboratively by multiple AI coding agents (Antigravity and OpenAI Codex) and human engineers. Follow every convention below strictly to prevent merge conflicts, build failures, and data-schema drift.

---

## 1. Tech Stack & Codebase Conventions

- **Framework & Language:** React 19 + **TypeScript** (`tsconfig.app.json` with `strict`, `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`, and `erasableSyntaxOnly`).
  - Always use `.ts` / `.tsx` extensions. Never introduce `.js` / `.jsx` source files.
  - Always use `import type { ... }` for type-only imports.
  - Never use TypeScript `enum` or constructor parameter properties (`erasableSyntaxOnly`); prefer string union types and `as const` objects.
- **Bundler & Styling:** Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`).
- **Routing:** `react-router-dom` (`BrowserRouter`, `Routes`, `Route`) configured in `src/App.tsx`.
- **Linting & Formatting:** Oxlint (`npm run lint`) and Prettier (`.prettierrc`: `semi: true`, `singleQuote: false`, `tabWidth: 2`, `trailingComma: "es5"`).
  - Do not export non-component constants/helpers from `.tsx` component files (`react/only-export-components`). Put shared types in `src/types/`, data in `src/mocks/`, and helpers/API calls in `src/services/`.

---

## 2. Frontend-First Data & Service Rule

- **Zero hardcoded dummy arrays or mock objects inside `src/components/` or `src/pages/`.**
- All mock/sample application data MUST live inside `src/mocks/`:
  - `src/mocks/packagesMock.ts`
  - `src/mocks/bookingsMock.ts`
  - `src/mocks/reportsMock.ts`
- All data fetching and mutations MUST go exclusively through async Promise functions in `src/services/` with a simulated `400ms` network delay (`setTimeout`):
  - `src/services/packageService.ts` (`getCarePackages`, `getPackageById`)
  - `src/services/bookingService.ts` (`getUserBookings`, `createBooking`)
  - `src/services/reportService.ts` (`getVisitReportById`)
  - `src/services/authService.ts` (`sendOtp`, `verifyOtp`)
- *Scope note:* Existing public marketing landing page sections under `src/components/sections/` remain wired to `src/config/siteConfig.ts` and must not be altered unless explicitly requested.

---

## 3. Canonical JSON / TypeScript Schemas

All domain models are defined in `src/types/careqik.ts`. Never rename or omit required fields.

### `CarePackage` (`package`)
```ts
{
  id: string;
  title: string;
  category: string;
  price: number;              // Numeric INR amount (format with ₹)
  durationDays: number;
  includesNurseVisit: boolean;
  summary: string;
  features: string[];
}
```

### `CareBooking` (`booking`)
```ts
{
  id: string;
  packageId: string;
  packageTitle: string;
  patientName: string;
  patientAge: number;
  phone: string;
  address: string;
  scheduledDate: string;      // YYYY-MM-DD
  timeSlot: string;
  status: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";
  totalAmount: number;        // Numeric INR amount (format with ₹)
}
```

### `VisitReport` (`visitReport`)
```ts
{
  id: string;
  bookingId: string;
  patientName: string;
  nurseName: string;
  visitDate: string;          // YYYY-MM-DD
  vitals: {
    bloodPressure: string;    // e.g., "122/78 mmHg"
    heartRate: number;        // bpm
    spo2: number;             // percentage
    temperature: string;      // e.g., "98.4 °F"
  };
  notes: string;
  nextVisitDate: string | null;
}
```

---

## 4. Styling, Currency & UI States

- **Tailwind CSS Utility Classes Only:** Never create new `.css` files. Use existing `@theme` tokens defined in `src/index.css`:
  - Brand Green: `brand-green` (`#14C38E`)
  - Brand Orange: `brand-orange` (`#FF7F3F`)
  - Navy Text: `navy` (`#0F172A`)
  - Subtle Surface: `surface-subtle` (`#F8FAFC`)
  - Border: `border-hairline` (`#E2E8F0`)
- **Mobile-First Responsive Design:** Every view must render cleanly from `360px` viewport widths upward with zero horizontal overflow.
- **Currency Formatting:** Format all monetary amounts in Indian Rupees (`₹`), e.g. `new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount)` -> `₹2,499`.
- **Mandatory Async UI States:** Every data-driven component or page calling `src/services/` MUST render explicit, accessible:
  1. `isLoading` state (skeleton or loading indicator)
  2. `error` state (actionable message + retry option)
  3. Empty / not-found state

---

## 5. Git, Routing & Package Hygiene

- **Never run `npm install` (or modify `package.json` / `package-lock.json`)** without explicit user confirmation.
- **Never reformat untouched lines** in existing files. Only format files you are actively editing.
- **Do NOT modify `src/App.tsx` or shared layout files** (`src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/index.css`) while working on feature branches.
- All feature routes are pre-registered in `src/App.tsx`:
  - `/` — Landing page
  - `/packages` — `PackagesPage`
  - `/packages/:id` — `PackageDetailPage`
  - `/login` — `LoginPage`
  - `/dashboard` — `DashboardPage`
  - `/reports/:id` — `ReportDetailPage`
- **Verification before commit/PR:** Always verify `npx tsc --noEmit && npm run build && npm run lint` passes with zero errors and zero warnings.
