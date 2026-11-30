/**
 * Contact Section Data
 * Holds Get in Touch copy and the three communication channel cards (WhatsApp, Phone, Email).
 */
export const CONTACT_SECTION_DATA = {
  eyebrow: "WE ARE HERE FOR YOU",
  heading: "Need a helping hand, or simply want to talk it through?",
  description:
    "Whether you are planning an appointment next week or need gentle support tomorrow morning, a warm human voice is always ready to help you choose the right care.",
  whatsappMessage:
    "Hi CareQik, I would like to know more about your hospital companion services. Could you please help me with the available care options?",
  whatsappCard: {
    title: "WhatsApp Us",
    description:
      "The quickest way to share your loved one’s visit details and receive caring guidance.",
    ctaLabel: "Chat on WhatsApp",
  },
  callCard: {
    title: "Call Us",
    descriptionPrefix:
      "Prefer speaking directly with someone? Our care desk is ready to listen at ",
    descriptionSuffix: ".",
    ctaLabel: "Call Now",
  },
  emailCard: {
    title: "Email Us",
    descriptionPrefix:
      "Write to us anytime with special care requirements or corporate/hospital inquiries at ",
    descriptionSuffix: ".",
    ctaLabel: "Send Email",
  },
  bottomHelperText:
    "Have a question about a booking? Our team is available to help.",
} as const;
