import type { PackageCategory, ServicePackage } from "../types/care";

/**
 * Care Options Catalog Data
 * Holds the 3 category tabs, all 21 service packages, launch offer notice,
 * guidance banner copy, and Important Service Note.
 *
 * TODO (Supabase): Replace static CARE_PACKAGES array with async packageService fetch
 * once the Supabase catalog schema is connected to the public landing catalog.
 */

export interface CareTabMeta {
  id: PackageCategory;
  label: string;
  subheading: string;
}

export const CARE_OPTIONS_INTRO = {
  eyebrow: "THOUGHTFUL CARE OPTIONS",
  heading: "Comforting hospital & home support, shaped around every journey.",
  description:
    "Whether it is a brief routine check-up, a day-care procedure, or weeks of ongoing recovery, choose flexible assistance designed to take the weight off your family’s shoulders.",
  launchOfferText:
    "AWHO Founding 500 Launch Offers active—save 30% to 60% off standard rates.",
  guidanceBanner: {
    heading: "Need help choosing the right care plan?",
    description:
      "Not sure which package fits your loved one’s needs? You don’t have to figure it out alone—message us, and we’ll gently help you choose.",
    ctaLabel: "Discuss Your Care Needs",
    whatsappMessage:
      "Hello CareQik Team, I'm not sure which care package fits our needs. Could you please help us choose the right option?",
  },
  importantNoteTitle: "Important Service Note:",
  importantNoteText:
    "CareQik provides dedicated non-clinical hospital companionship, doorstep navigation, and administrative support. All medical diagnoses, prescriptions, and clinical treatments remain strictly with qualified doctors and hospital staff.",
} as const;

export const CARE_TABS: readonly CareTabMeta[] = [
  {
    id: "hourly",
    label: "Hourly & Doorstep Deals",
    subheading: "Hourly & Doorstep Assistance Deals (1 Hr – 8 Hrs)",
  },
  {
    id: "admission",
    label: "Admission & 31-Day Live-In Care",
    subheading: "Hospital Admission & 31-Day Live-In Care",
  },
  {
    id: "condition",
    label: "Disease / Condition-Wise Packages",
    subheading: "Disease & Condition-Wise Care Packages",
  },
] as const;

export const CARE_PACKAGES: readonly ServicePackage[] = [
  // Tab 1: Hourly & Doorstep Assistance Deals (1 Hr - 8 Hrs)
  {
    id: "pkg-opd-1h",
    name: "1-Hour Quick OPD & Report Assist",
    category: "hourly",
    durationOrScope: "1 Hour",
    tagline:
      "Gentle help for quick follow-ups, diagnostic report collection, or pharmacy runs so your loved one never has to rush or stand in line alone.",
    description:
      "Gentle help for quick follow-ups, diagnostic report collection, or pharmacy runs so your loved one never has to rush or stand in line alone.",
    originalPrice: "₹499",
    discountedPrice: "₹349",
    discountBadge: "30% OFF",
    includesDoorstep: true,
  },
  {
    id: "pkg-opd-2h",
    name: "2-Hour Standard OPD Visit",
    category: "hourly",
    durationOrScope: "2 Hours",
    tagline:
      "Doorstep escort, OPD registration, wheelchair coordination, pharmacy pickup, and live family updates for routine consultations.",
    description:
      "Doorstep escort, OPD registration, wheelchair coordination, pharmacy pickup, and live family updates for routine consultations.",
    originalPrice: "₹949",
    discountedPrice: "₹649",
    discountBadge: "32% OFF",
    includesDoorstep: true,
  },
  {
    id: "pkg-opd-3h",
    name: "3-Hour Multi-Consult & Lab Visit",
    category: "hourly",
    durationOrScope: "3 Hours",
    tagline:
      "Unhurried support across two hospital departments (such as OPD plus pathology, X-ray, or ECG), file organization, and a Digital Visit Summary.",
    description:
      "Unhurried support across two hospital departments (such as OPD plus pathology, X-ray, or ECG), file organization, and a Digital Visit Summary.",
    originalPrice: "₹1,299",
    discountedPrice: "₹899",
    discountBadge: "31% OFF",
    includesDoorstep: true,
  },
  {
    id: "pkg-opd-4h",
    name: "4-Hour Half-Day Hospital Shield",
    category: "hourly",
    durationOrScope: "4 Hours",
    tagline:
      "Calm accompaniment for fasting bloodwork, scans, and specialist visits—our coordinator holds queues while your parent rests comfortably.",
    description:
      "Calm accompaniment for fasting bloodwork, scans, and specialist visits—our coordinator holds queues while your parent rests comfortably.",
    originalPrice: "₹1,649",
    discountedPrice: "₹1,149",
    discountBadge: "30% OFF",
    includesDoorstep: true,
  },
  {
    id: "pkg-opd-5h",
    name: "5-Hour Comprehensive OPD & Tests",
    category: "hourly",
    durationOrScope: "5 Hours",
    badge: "Most Requested",
    tagline:
      "End-to-end navigation for busy multi-specialty hospitals covering OPD, radiology, labs, billing, and pharmacy—taking the entire day’s exhaustion away.",
    description:
      "End-to-end navigation for busy multi-specialty hospitals covering OPD, radiology, labs, billing, and pharmacy—taking the entire day’s exhaustion away.",
    originalPrice: "₹1,999",
    discountedPrice: "₹1,399",
    discountBadge: "30% OFF",
    includesDoorstep: true,
  },
  {
    id: "pkg-opd-6h",
    name: "6-Hour Extended Procedure Support",
    category: "hourly",
    durationOrScope: "6 Hours",
    tagline:
      "Steady assistance for lengthy diagnostic workups, minor outpatient procedures, and insurance/ECHS/CGHS desk paperwork.",
    description:
      "Steady assistance for lengthy diagnostic workups, minor outpatient procedures, and insurance/ECHS/CGHS desk paperwork.",
    originalPrice: "₹2,349",
    discountedPrice: "₹1,649",
    discountBadge: "30% OFF",
    includesDoorstep: true,
  },
  {
    id: "pkg-opd-8h",
    name: "8-Hour Full Day-Care Shield",
    category: "hourly",
    durationOrScope: "8 Hours",
    tagline:
      "Dedicated full-day companionship for scheduled day-care procedures, infusions, or observation stays until your loved one is comfortably back home.",
    description:
      "Dedicated full-day companionship for scheduled day-care procedures, infusions, or observation stays until your loved one is comfortably back home.",
    originalPrice: "₹2,999",
    discountedPrice: "₹2,099",
    discountBadge: "30% OFF",
    includesDoorstep: true,
  },

  // Tab 2: Hospital Admission & 31-Day Live-In Care
  {
    id: "pkg-ipd-12h",
    name: "12-Hour Hospital Admission Shift (IPD)",
    category: "admission",
    durationOrScope: "12 Hours (IPD)",
    tagline:
      "Continuous daytime or overnight bedside companionship, nurse-station coordination, pharmacy runs, and 3-hourly family check-ins.",
    description:
      "Continuous daytime or overnight bedside companionship, nurse-station coordination, pharmacy runs, and 3-hourly family check-ins.",
    originalPrice: "₹4,188",
    discountedPrice: "₹2,299",
    discountBadge: "45% OFF",
    includesDoorstep: false,
  },
  {
    id: "pkg-ipd-24h",
    name: "24-Hour Hospital Admission Shield (IPD)",
    category: "admission",
    durationOrScope: "24 Hours (IPD)",
    tagline:
      "Round-the-clock rotating care coordinators acting as your trusted family proxy during hospital admission, handling billing, TPA files, and 6-hourly updates.",
    description:
      "Round-the-clock rotating care coordinators acting as your trusted family proxy during hospital admission, handling billing, TPA files, and 6-hourly updates.",
    originalPrice: "₹8,376",
    discountedPrice: "₹3,299",
    discountBadge: "60% OFF",
    includesDoorstep: false,
  },
  {
    id: "pkg-livein-31d",
    name: "24-Hour / 31-Day Live-In Caretaker Plan",
    category: "admission",
    durationOrScope: "24 Hours × 31 Days",
    tagline:
      "Verified, compassionate full-month live-in non-clinical assistance at home for seniors or post-hospital recovery—bringing daily comfort, hygiene support, mobility care, and peace of mind.",
    description:
      "Verified, compassionate full-month live-in non-clinical assistance at home for seniors or post-hospital recovery—bringing daily comfort, hygiene support, mobility care, and peace of mind.",
    originalPrice: "₹49,999",
    discountedPrice: "₹34,999",
    discountBadge: "30% OFF",
    includesDoorstep: false,
    additionalNotes:
      "Accommodation & Meals (Customer Responsibility): The attendant’s daily meals, clean drinking water, and a safe, comfortable living/sleeping space at the residence will be provided by the customer/family at no cost to CareQik.",
  },

  // Tab 3: Disease & Condition-Wise Care Packages
  {
    id: "pkg-dialysis-pass",
    name: "Dialysis Monthly Care Pass",
    category: "condition",
    durationOrScope: "12 Sessions × 4 Hrs | 35 Days",
    tagline:
      "Consistent, reassuring companionship for every weekly dialysis session—handling check-ins, consumables, 4-hour supervision, and gentle post-dialysis escort right back to their bed.",
    description:
      "Consistent, reassuring companionship for every weekly dialysis session—handling check-ins, consumables, 4-hour supervision, and gentle post-dialysis escort right back to their bed.",
    originalPrice: "₹16,499",
    discountedPrice: "₹10,999",
    includesDoorstep: true,
  },
  {
    id: "pkg-heart-surgery",
    name: "Heart Surgery Shield",
    category: "condition",
    durationOrScope: "Pre-Op 4h + 3×24h IPD + 2 Follow-Ups | 30 Days",
    tagline:
      "Calm, zero-exertion support through cardiac pre-op tests, three full days of hospital admission coordination, and post-discharge cardiology reviews.",
    description:
      "Calm, zero-exertion support through cardiac pre-op tests, three full days of hospital admission coordination, and post-discharge cardiology reviews.",
    originalPrice: "₹17,499",
    discountedPrice: "₹11,999",
    includesDoorstep: false,
  },
  {
    id: "pkg-maternity-shield",
    name: "Maternity & Pregnancy Shield",
    category: "condition",
    durationOrScope: "10 Visits × 4 Hrs | 9 Months",
    tagline:
      "Warm, comforting accompaniment for expecting mothers across antenatal check-ups, growth scans, and lab tests—so she never has to stand in tiring queues.",
    description:
      "Warm, comforting accompaniment for expecting mothers across antenatal check-ups, growth scans, and lab tests—so she never has to stand in tiring queues.",
    originalPrice: "₹13,999",
    discountedPrice: "₹9,499",
    includesDoorstep: true,
  },
  {
    id: "pkg-chemo-bundle",
    name: "Chemotherapy Assistance Bundle",
    category: "condition",
    durationOrScope: "6 Cycles × 6 Hrs | 6 Months",
    tagline:
      "Deeply sensitive, quiet companionship through every chemotherapy cycle—managing pre-chemo labs, day-care admission, and oncology pharmacy runs so your loved one can simply rest.",
    description:
      "Deeply sensitive, quiet companionship through every chemotherapy cycle—managing pre-chemo labs, day-care admission, and oncology pharmacy runs so your loved one can simply rest.",
    originalPrice: "₹12,499",
    discountedPrice: "₹8,499",
    includesDoorstep: true,
  },
  {
    id: "pkg-oncology-care",
    name: "Oncology Care Package",
    category: "condition",
    durationOrScope: "10 Sessions × 3 Hrs | 3 Months",
    tagline:
      "Gentle, organized navigation for recurring radiation sessions, PET-CT scans, and oncology consultations without queue fatigue.",
    description:
      "Gentle, organized navigation for recurring radiation sessions, PET-CT scans, and oncology consultations without queue fatigue.",
    originalPrice: "₹10,999",
    discountedPrice: "₹7,499",
    includesDoorstep: true,
  },
  {
    id: "pkg-physio-pack",
    name: "Physiotherapy Recovery Pack",
    category: "condition",
    durationOrScope: "10 Sessions × 2 Hrs | 45 Days",
    tagline:
      "Encouraging, safe mobility assistance (walker or wheelchair support) for recurring physiotherapy visits to keep recovery steady and stress-free.",
    description:
      "Encouraging, safe mobility assistance (walker or wheelchair support) for recurring physiotherapy visits to keep recovery steady and stress-free.",
    originalPrice: "₹7,999",
    discountedPrice: "₹5,499",
    includesDoorstep: true,
  },
  {
    id: "pkg-eye-shield",
    name: "Eye Operation Shield",
    category: "condition",
    durationOrScope: "Pre-Op 3h + Surgery Day 6h + Follow-Up 2h | 15 Days",
    tagline:
      "Unhurried, attentive escort through pre-surgery checks, cataract or retina operation day, and next-day bandage-removal follow-up.",
    description:
      "Unhurried, attentive escort through pre-surgery checks, cataract or retina operation day, and next-day bandage-removal follow-up.",
    originalPrice: "₹4,499",
    discountedPrice: "₹2,999",
    includesDoorstep: true,
  },
  {
    id: "pkg-general-ops",
    name: "General Operations Shield",
    category: "condition",
    durationOrScope: "Pre-Op 4h + 2×24h IPD + Follow-Up 2h | 21 Days",
    tagline:
      "Complete surgical journey support from pre-anesthesia check-up and two full days of IPD hospital assistance to post-op stitch-removal visits.",
    description:
      "Complete surgical journey support from pre-anesthesia check-up and two full days of IPD hospital assistance to post-op stitch-removal visits.",
    originalPrice: "₹11,999",
    discountedPrice: "₹7,999",
    includesDoorstep: false,
  },
  {
    id: "pkg-illness-pass",
    name: "General Illness Recovery Pass",
    category: "condition",
    durationOrScope: "3 Visits × 3 Hrs | 30 Days",
    tagline:
      "Three flexible hospital visits covering initial doctor consultation, diagnostic bloodwork, medicine collection, and recovery follow-up.",
    description:
      "Three flexible hospital visits covering initial doctor consultation, diagnostic bloodwork, medicine collection, and recovery follow-up.",
    originalPrice: "₹3,699",
    discountedPrice: "₹2,499",
    includesDoorstep: true,
  },
  {
    id: "pkg-admission-concierge",
    name: "Admission-to-Discharge Concierge",
    category: "condition",
    durationOrScope: "Admit 6h + Mid-Stay 4h + Discharge 6h | Up to 5-Day Stay",
    tagline:
      "Dedicated administrative relief handling Day-1 admission, TPA/insurance pre-authorization, mid-stay pharmacy runs, and final discharge clearance.",
    description:
      "Dedicated administrative relief handling Day-1 admission, TPA/insurance pre-authorization, mid-stay pharmacy runs, and final discharge clearance.",
    originalPrice: "₹6,499",
    discountedPrice: "₹4,499",
    includesDoorstep: false,
  },
  {
    id: "pkg-neuro-shield",
    name: "Brain Operation & Neuro Care Shield",
    category: "condition",
    durationOrScope: "Admit/CT-MRI 4h + 4×24h IPD + 2×3h Follow-Ups | 45 Days",
    tagline:
      "Steadfast, compassionate family-proxy support through urgent neuro-imaging, four full days of hospital admission coordination, discharge mobility handover, and neurosurgeon follow-ups.",
    description:
      "Steadfast, compassionate family-proxy support through urgent neuro-imaging, four full days of hospital admission coordination, discharge mobility handover, and neurosurgeon follow-ups.",
    originalPrice: "₹22,499",
    discountedPrice: "₹14,999",
    includesDoorstep: false,
  },
] as const;
