import type { QuickTrustItem } from "../types/care";

/**
 * Hero Section Copy & Core Trust Highlights
 * Supplies the above-the-fold copy, primary CTAs, hero photography metadata,
 * and the 4 trust highlights displayed immediately beneath the hero.
 */
export const HERO_DATA = {
  eyebrowPrimary: "Door-to-Door Hospital Companion Services",
  eyebrowLocation: "All Delhi NCR Hospitals",
  headlineLead: "When you can’t be there, we stand",
  headlineHighlight: "right beside them.",
  paragraphs: [
    "Hospitals can feel cold, exhausting, and overwhelming, especially for aging parents or anyone recovering alone. From the moment they step out their front door to the moment they’re safely back home, our verified Care Coordinators stay right beside them.",
    "We take over the running around across Delhi NCR’s top hospitals—queues, paperwork, lab tests, billing, and medicines—while keeping you reassured with real-time family updates. Because peace of mind shouldn’t depend on how far away you are.",
  ],
  primaryCtaLabel: "Book on WhatsApp",
  secondaryCtaLabel: "Explore Care Options",
  imageSrc: "/images/hero-companion.jpg",
  imageAlt:
    "CareQik Care Coordinator accompanying an elderly patient outside a hospital OPD entrance",
} as const;

export const QUICK_TRUST_HIGHLIGHTS: readonly QuickTrustItem[] = [
  {
    id: "verified-coordinators",
    title: "Verified, Compassionate Coordinators",
    description:
      "Every companion is thoroughly background-checked, trained in senior empathy, and personally verified before meeting your family.",
    iconName: "ShieldCheck",
  },
  {
    id: "personal-assistance",
    title: "Door-to-Door Personal Hospital Assistance",
    description:
      "Gentle, unhurried help from your doorstep to the hospital corridor—covering queues, paperwork, wheelchairs, and pharmacy visits.",
    iconName: "HeartHandshake",
  },
  {
    id: "family-updates",
    title: "Live Family Updates & Clear Communication",
    description:
      "Timely WhatsApp check-ins at every milestone so you never sit by your phone wondering how your loved ones are doing.",
    iconName: "BellRing",
  },
  {
    id: "delhi-ncr-coverage",
    title: "Covering All Hospitals in Delhi NCR",
    description:
      "Seamless support across Greater Noida, Noida, Delhi, Gurugram, Ghaziabad, and Faridabad—with flexible doorstep or hospital-gate options.",
    iconName: "MapPin",
  },
] as const;
