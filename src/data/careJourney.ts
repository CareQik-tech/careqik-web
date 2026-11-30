import type { DemoTimelineConfig } from "../types/care";

/**
 * Stay Connected From Anywhere (Care Journey) Section Data
 * Holds the illustrative 8-step timeline, renamed illustration metadata, and shared footnote.
 *
 * TODO (Supabase): Replace demo steps with live visit milestone stream when authenticated
 * family tracking views are connected.
 */
export const CARE_JOURNEY_INTRO = {
  eyebrow: "STAY CONNECTED FROM ANYWHERE",
  heading: "Close to their side, even when you are miles away.",
  descriptionBeforeDash:
    "The hardest part of not being at the hospital is waiting for news. With CareQik, designated family members receive calm, timely updates at every stage of the",
  descriptionDashWord: "journey—",
  descriptionAfterDash:
    "followed by a structured Digital Visit Report once your loved one is safely back home.",
  cardTitle: "Your Loved One’s 8-Step Care Journey",
  previewBadgeLabel: "Illustrative Preview",
  illustrationSrc: "/images/care-journey-illustration.png",
  illustrationAlt:
    "Illustrative CareQik companion journey showing a family member booking support, a Care Coordinator welcoming the senior at their home doorstep, accompanying them by cab, staying beside them calmly during the hospital visit, picking up medicines at the pharmacy, escorting them safely home, and parting warmly with the family.",
  sharedDisclaimer:
    "The care journey, imagery and timestamps are illustrative. Families receive stage-by-stage updates via WhatsApp, not automated GPS tracking.",
} as const;

export const CARE_JOURNEY_TIMELINE: DemoTimelineConfig = {
  isDemo: true,
  steps: [
    {
      stepNumber: 1,
      title: "01 — Booking Confirmed",
      description:
        "Your hospital visit details, timing, and comfort preferences are safely registered with our care desk.",
      status: "completed",
      timestamp: "08:15 AM",
    },
    {
      stepNumber: 2,
      title: "02 — Care Coordinator Confirmed as per Requirement",
      description:
        "We match your loved one with the right verified coordinator based on language, mobility, and hospital needs.",
      status: "completed",
      timestamp: "08:30 AM",
    },
    {
      stepNumber: 3,
      title: "03 — Arrived at Doorstep & Warm Handover",
      description:
        "Your coordinator reaches home on time, greets your loved one warmly, checks their medical file, and takes a gentle handover.",
      status: "completed",
      timestamp: "09:00 AM",
    },
    {
      stepNumber: 4,
      title: "04 — Patient In-Transit to Hospital",
      description:
        "Comfortably on the way to the hospital together, with calm conversation and zero rush.",
      status: "completed",
      timestamp: "09:20 AM",
    },
    {
      stepNumber: 5,
      title: "05 — Dedicated Hospital Maneuvering",
      description:
        "Smoothly handling OPD registration, wheelchair assistance, consultation queues, and diagnostic department navigation.",
      status: "active",
      timestamp: "Current Stage — Illustrative",
    },
    {
      stepNumber: 6,
      title: "06 — Pharmacy & Lab Run",
      description:
        "Completing billing counters, collecting prescribed medicines, and coordinating lab samples or reports so your loved one can stay seated and rest.",
      status: "upcoming",
      timestamp: "Est. 11:45 AM",
    },
    {
      stepNumber: 7,
      title: "07 — Patient In-Transit to Home",
      description:
        "Heading comfortably back home once all consultations and formalities are peacefully wrapped up.",
      status: "upcoming",
      timestamp: "Est. 12:30 PM",
    },
    {
      stepNumber: 8,
      title: "08 — Safe Drop at Home & Report Shared",
      description:
        "Your loved one is settled safely back inside their home, and a complete Digital Visit Report is shared with the designated family member.",
      status: "upcoming",
      timestamp: "Est. 01:00 PM",
    },
  ],
};
