import type {
  BusinessCredential,
  CoordinatorProfile,
  HealthGuide,
  SocialLink,
  Testimonial,
  VerificationModalConfig,
} from "../types/care";
import { buildWhatsAppUrl } from "../utils/whatsapp";

/**
 * Centralized Site Configuration
 * Single source of truth for CareQik brand metadata, contact channels,
 * social links, and gated optional section state.
 *
 * Core Service Boundary:
 * CareQik provides companionship, hospital navigation, and administrative support.
 * CareQik does NOT provide medical diagnosis, prescriptions, or clinical treatment.
 */
export const siteConfig = {
  brand: {
    name: "CareQik",
    tagline: "A trusted companion for every hospital visit.",
    logoTagline: "Caring for Them, Just Like You",
    contact: {
      email: "contact@careqik.com",
      isEmailConfigured: true,

      // CareQik separates direct voice calls from WhatsApp booking intake.
      phone: "+91 93150 21919",
      phoneHref: "tel:+919315021919",
      isPhoneConfigured: true,

      whatsappDisplay: "+91 91961 16651",
      whatsappNumber: "919196116651",
      isWhatsAppConfigured: true,

      address: "",
      isAddressConfigured: false,

      serviceLocations: "",
      isServiceLocationsConfigured: false,

      businessHours: "",
      isBusinessHoursConfigured: false,
    },
  },

  getWhatsAppUrl: (customMessage?: string): string => {
    return buildWhatsAppUrl(
      siteConfig.brand.contact.whatsappNumber,
      customMessage
    );
  },

  // Social profiles; empty/unconfigured entries remain hidden from the Footer UI.
  socials: [
    {
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com",
      isConfigured: false,
    },
    {
      platform: "twitter",
      label: "Twitter (X)",
      url: "https://x.com",
      isConfigured: false,
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com",
      isConfigured: false,
    },
  ] as SocialLink[],

  get contact() {
    return this.brand.contact;
  },

  verificationModal: {
    title: "CareQik Certifications & Approvals",
    subtitle:
      "Explore the certifications, registrations and approvals held by CareQik.",
    credentials: [] as BusinessCredential[],
    additionalVerificationNote:
      "For additional verification details, please contact the CareQik team.",
    privacyNote:
      "To protect confidentiality and prevent unauthorized reproduction, certificate scans and staff identity documents are not publicly displayed on the website.",
    whatsAppCtaMessage:
      "Hello CareQik Team, I have a question about CareQik's certifications, registrations, and verification details.",
  } as VerificationModalConfig,

  // TODO (Supabase): Populate approved profiles, testimonials, and guides from backend tables.
  coordinators: [] as CoordinatorProfile[],
  testimonials: [] as Testimonial[],

  healthGuides: [
    {
      id: "guide-opd-checklist",
      title: "Preparing for a Hospital OPD Visit: A Simple Checklist",
      category: "Hospital Visit Guide",
      readTime: "4 min read",
      excerpt:
        "Key documents to organize, fasting lab test considerations, medication schedules, and tips for comfortable transit before heading to a multi-specialty hospital.",
      status: "draft",
      slug: "preparing-hospital-opd-visit-checklist",
      publishedDate: "Draft Preview",
    },
    {
      id: "guide-parents-long-distance",
      title: "Arranging Hospital Visits for Parents When You Live Away",
      category: "Family Care",
      readTime: "5 min read",
      excerpt:
        "Practical approaches for remote children and NRI families to ensure elderly parents receive dependable hospital accompaniment without feeling overwhelmed.",
      status: "draft",
      slug: "arranging-hospital-visits-parents-living-away",
      publishedDate: "Draft Preview",
    },
    {
      id: "guide-companion-service",
      title: "What to Expect from a Hospital Companion Service",
      category: "CareQik Guide",
      readTime: "4 min read",
      excerpt:
        "How professional hospital coordinators assist with queues, mobility support, and documentation while maintaining clear boundaries regarding clinical care.",
      status: "draft",
      slug: "what-to-expect-hospital-companion-service",
      publishedDate: "Draft Preview",
    },
  ] as HealthGuide[],
};

export default siteConfig;
