import type { WhyChooseItem } from "../types/care";

/**
 * The CareQik Promise Section Copy & 4 Core Value Pillars
 */
export const CARE_PROMISE_INTRO = {
  eyebrow: "THE CAREQIK PROMISE",
  heading:
    "Because your loved ones deserve patience and dignity—not just logistics.",
  description:
    "Anyone can stand in a hospital queue. What sets CareQik apart is how your parent feels throughout the day: respected, listened to, unhurried, and genuinely cared for.",
} as const;

export const CARE_PROMISE_PILLARS: readonly WhyChooseItem[] = [
  {
    id: "personal-coordination",
    title: "Door-to-Door Personal Hospital Assistance",
    description:
      "Every visit is tailored around your loved one’s pace, comfort, and mobility—never treated like a rushed checklist.",
    iconName: "ClipboardCheck",
  },
  {
    id: "handpicked-coordinators",
    title: "Handpicked, Verified Companions",
    description:
      "We carefully vet and onboard every Care Coordinator for background safety, emotional warmth, and hospital navigation skills.",
    iconName: "UserCheck",
  },
  {
    id: "clear-communication",
    title: "Live Family Updates & Clear Communication",
    description:
      "You never have to wait in anxious silence. We share reassuring milestone updates directly on WhatsApp throughout the visit.",
    iconName: "MessageSquareText",
  },
  {
    id: "flexible-assistance",
    title: "Flexible Assistance Across All Delhi NCR Hospitals",
    description:
      "Choose seamless doorstep pickup and drop-off or hospital-gate assistance across every hospital, clinic, and diagnostic center in Delhi NCR.",
    iconName: "SlidersHorizontal",
  },
] as const;
