/**
 * About CareQik Section Data
 * Holds narrative copy, Credentials & Service Standards card items, and Service Scope notice.
 */
export interface CredentialRowItem {
  title: string;
  description: string;
  badge?: string;
}

export const ABOUT_SECTION_DATA = {
  eyebrow: "ABOUT CAREQIK",
  heading: "Care built on empathy, trust, and the quiet comfort of family.",
  paragraph:
    "CareQik was born from a deeply personal truth: no ageing parent, recovering patient, or anxious family should ever feel lost inside a hospital corridor. When work, distance, or life prevents you from being physically present, we stand beside your loved ones with patience and grace—taking over the queues, paperwork, and navigation so they can focus purely on healing.",
  ctaLabel: "View Certifications & Approvals",
  serviceScopeNotice: {
    title: "Service Scope Reminder:",
    text: "CareQik coordinators do not perform medical procedures, dispense unprescribed medication, or offer clinical advice. All medical decisions remain solely with qualified healthcare professionals.",
  },
  credentialsCard: {
    title: "CareQik Credentials & Service Standards",
    items: [
      {
        title: "Official Certifications & Approvals",
        description:
          "CareQik Private Limited operates with full legal registrations and recognized startup credentials—reflecting our unwavering commitment to transparent, accountable care.",
      },
      {
        title: "Strict Coordinator Verification",
        description:
          "Every Care Coordinator completes identity, address, police verification, and empathy onboarding before ever being assigned to a family.",
        badge: "Verified",
      },
      {
        title: "Dedicated, Non-Clinical Companionship",
        description:
          "Our coordinators specialize in emotional comfort, hospital navigation, and administrative support—working respectfully alongside your doctors.",
      },
    ] as readonly CredentialRowItem[],
    footerPrompt: "Questions about our credentials or safety standards?",
    footerLinkLabel: "Contact Us",
  },
} as const;
