import type { CarePackage } from "../types/careqik";

export const packagesMock: CarePackage[] = [
  {
    id: "pkg-elder-vitals-1d",
    title: "Senior Wellness & Vitals Check",
    category: "Preventive Care",
    price: 1299,
    durationDays: 1,
    includesNurseVisit: true,
    summary:
      "Single doorstep nursing visit for elderly parents covering vital checks, medication review, and family summary.",
    features: [
      "Blood pressure, pulse, SpO2, and temperature screening",
      "Blood glucose (glucometer) random check",
      "Weekly pillbox organization & prescription verification",
      "Digital visit report shared on family dashboard",
    ],
  },
  {
    id: "pkg-post-op-7d",
    title: "Post-Surgery Home Recovery (7 Days)",
    category: "Post-Surgical Care",
    price: 8999,
    durationDays: 7,
    includesNurseVisit: true,
    summary:
      "Daily scheduled home nurse visits for wound dressing, vitals monitoring, and post-discharge recovery tracking.",
    features: [
      "Daily 60-minute qualified nurse visit at home",
      "Sterile surgical wound inspection and dressing change",
      "Daily vitals log and mobility progression check",
      "Escalation summary shared directly with family members",
    ],
  },
  {
    id: "pkg-diabetic-30d",
    title: "Chronic Diabetes & BP Care Plan",
    category: "Chronic Care",
    price: 5499,
    durationDays: 30,
    includesNurseVisit: true,
    summary:
      "Monthly guided monitoring with four bi-weekly nursing check-ins and structured digital vitals reports.",
    features: [
      "4 scheduled home nursing visits per month",
      "Fasting & post-prandial sugar and BP trend tracking",
      "Foot care inspection and hydration checklist",
      "Consolidated 30-day health summary before doctor follow-up",
    ],
  },
  {
    id: "pkg-hospital-escort-1d",
    title: "Full-Day OPD & Diagnostic Companion",
    category: "Hospital Companion",
    price: 1799,
    durationDays: 1,
    includesNurseVisit: false,
    summary:
      "Dedicated CareQik coordinator assisting elderly patients from hospital arrival through billing and pharmacy pickup.",
    features: [
      "OPD registration, token handling, and wheelchair assistance",
      "Escort across pathology, radiology, and consultation rooms",
      "Pharmacy medicine verification & structured visit notes",
      "Stage-wise milestone notifications sent to family",
    ],
  },
  {
    id: "pkg-physio-rehab-14d",
    title: "Ortho Mobility & Rehab Support (14 Days)",
    category: "Rehabilitation",
    price: 14999,
    durationDays: 14,
    includesNurseVisit: true,
    summary:
      "Structured two-week home recovery package after knee/hip replacement or fracture management.",
    features: [
      "Alternate-day nursing & mobility supervision visits",
      "Pain score, swelling, and vitals documentation",
      "Walker/crutch safety coaching around home rooms",
      "Detailed digital progress report after every session",
    ],
  },
];
