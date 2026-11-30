import type { FaqItem } from "../types/care";

/**
 * FAQ Section Data
 * Holds intro copy, WhatsApp inquiry prompt, and all 10 approved FAQ items.
 *
 * TODO (Supabase): Sync FAQ_ITEMS from a CMS/Supabase table if FAQ content becomes dynamic.
 */
export const FAQ_SECTION_INTRO = {
  eyebrowLineOne: "COMMON QUESTIONS,",
  eyebrowLineTwo: "ANSWERED\u00A0GENTLY",
  heading: "Everything you need to know for complete peace of mind.",
  description:
    "Have a specific concern about your parent’s upcoming appointment? We are always happy to listen.",
  ctaLabel: "Ask Us on WhatsApp",
  whatsappMessage:
    "Hello CareQik Team, I have a question about booking a Care Coordinator.",
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-1",
    question: "How can I book a Care Coordinator?",
    answer:
      "You can book in under two minutes through our website form or by messaging us directly on WhatsApp. Simply share the hospital name, appointment date, and any mobility or comfort needs—our team will promptly confirm your dedicated Care Coordinator.",
    category: "Booking & Process",
  },
  {
    id: "faq-2",
    question:
      "Can I book hospital assistance for my parents if I live abroad or in another city?",
    answer:
      "Yes—many of the families we serve live overseas or in different cities. You can book from anywhere in the world, complete payment online, and receive live WhatsApp updates and a Digital Visit Report as though you were right there in Delhi NCR.",
    category: "Family Care",
  },
  {
    id: "faq-3",
    question: "Are CareQik Care Coordinators police-verified?",
    answer:
      "Absolutely. Your loved one’s safety comes before everything else. Every Care Coordinator undergoes thorough identity (KYC), address, and police verification, along with sensitivity and hospital-etiquette training before being assigned to any visit.",
    category: "Trust & Safety",
  },
  {
    id: "faq-4",
    question: "Can you arrange wheelchair or other mobility assistance?",
    answer:
      "Yes. Simply let us know while booking. Your coordinator will ensure wheelchair support at the hospital entrance, unhurried movement across floors, and steady, careful support throughout the visit.",
    category: "Mobility & Support",
  },
  {
    id: "faq-5",
    question:
      "Can CareQik assist elderly patients or those who need extra patience and attention?",
    answer:
      "Yes—that is at the very heart of what we do. Our coordinators are trained to support seniors, post-surgery patients, and individuals undergoing taxing treatments like dialysis or chemotherapy with deep warmth, calm pacing, and respect.",
    category: "Special Assistance",
  },
  {
    id: "faq-6",
    question: "Will my family receive live updates during the hospital visit?",
    answer:
      "Yes. Designated family members receive timely WhatsApp updates across every key milestone—from doorstep pickup and hospital arrival to consultation wrap-up and safe return home—followed by a clean Digital Visit Summary.",
    category: "Communication",
  },
  {
    id: "faq-7",
    question:
      "Can a Care Coordinator handle hospital registration, billing, and paperwork?",
    answer:
      "Yes. We manage OPD registrations, token queues, diagnostic lab slips, billing counters, ECHS/CGHS/TPA document running, and hospital pharmacy pickups so your loved one stays seated and stress-free.",
    category: "Hospital Procedures",
  },
  {
    id: "faq-8",
    question: "What happens if the hospital visit takes longer than expected?",
    answer:
      "We will never leave your loved one midway through an appointment. If doctors’ queues or tests run longer than planned, your coordinator stays right by their side until everything concludes safely, with transparent hourly extension billing.",
    category: "Visit Duration",
  },
  {
    id: "faq-9",
    question: "Can I reschedule or cancel a booking if plans change?",
    answer:
      "Of course—we understand that medical schedules can shift unexpectedly. Simply inform our care desk ahead of time for a smooth reschedule or refund in line with our fair Cancellation & Refund Policy.",
    category: "Booking Policies",
  },
  {
    id: "faq-10",
    question: "Does CareQik provide medical treatment or nursing?",
    answer:
      "No. CareQik provides compassionate non-clinical hospital companionship, doorstep escort, and administrative assistance. All clinical diagnosis, prescriptions, and medical treatments remain strictly with qualified doctors and nurses.",
    category: "Service Scope",
  },
] as const;
