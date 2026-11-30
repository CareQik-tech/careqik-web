import type { AudienceItem } from "../types/care";

/**
 * Who We Stand Beside Section Copy & Audience Cards
 */
export const WHO_WE_HELP_INTRO = {
  eyebrow: "WHO WE STAND BESIDE",
  heading: "Loving hospital support for your family, wherever life holds you.",
  description:
    "We know the quiet ache of wanting to hold your parent’s hand during a doctor’s visit—and feeling helpless when distance, work, or life stands in the way. CareQik bridges that gap with dignity, gentleness, and dependable presence.",
} as const;

export const AUDIENCE_ITEMS: readonly AudienceItem[] = [
  {
    id: "nri-families",
    title: "NRI Families",
    subtitle: "Living Abroad",
    description:
      "Living miles away from ageing parents carries a constant, unspoken worry. Let us become your trusted eyes, ears, and gentle hands in Delhi NCR—caring for your parents with the same warmth and respect you would give them yourself.",
    badge: "Remote Family Support",
  },
  {
    id: "working-professionals",
    title: "Working Professionals",
    subtitle: "Demanding Schedules",
    description:
      "You should never have to choose between an unmissable workday and your family’s peace of mind. While you focus on your responsibilities, our coordinators take care of the morning rush, hospital queues, lab tests, and medicines—keeping you updated throughout.",
    badge: "Caregiver Support",
  },
  {
    id: "outstation-patients",
    title: "Outstation Patients & Families",
    subtitle: "New to the City",
    description:
      "Travelling to Delhi NCR for treatment is stressful enough without trying to navigate massive, unfamiliar hospital corridors alone. We welcome you warmly and guide you calmly through every department, counter, and consultation.",
    badge: "City Navigation Assistance",
  },
] as const;
