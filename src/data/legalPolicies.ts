import type { LegalPolicyDocument, LegalPolicyId } from "../types/legal";

export type {
  LegalBulletItem,
  LegalContentBlock,
  LegalPolicyDocument,
  LegalPolicyId,
  LegalPolicySection,
  LegalTable,
} from "../types/legal";

export const LEGAL_POLICIES: readonly LegalPolicyDocument[] = [
  {
    id: "privacy-policy",
    slug: "privacy-policy",
    shortLabel: "Privacy Policy",
    title: "Privacy Policy — CareQik Private Limited",
    effectiveDate: "November 29, 2026",
    version:
      "2.0 (Upgraded for full alignment with India’s Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025)",
    versionBadge: "Version 2.0",
    company: "CareQik Private Limited (“CareQik”, “we”, “us”, “our”)",
    addressLabel: "Registered Office",
    registeredAddress:
      "Tower B1 803, AWHO Twin Towers, Omega, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh – 201310",
    website: "https://careqik.com",
    contactLabel: "Primary Channels",
    officialContact:
      "Website, WhatsApp Business (+91 91961 16651), Phone Support, and Email (contact@careqik.com)",
    sections: [
      {
        id: "privacy-1",
        heading: "1. Version History & Updates",
        blocks: [
          {
            type: "paragraph",
            text: "This is Version 2.0 of CareQik’s Privacy Policy, effective November 29, 2026, superseding Version 1.0. Whenever we make a material change to how we collect, use, store, or share personal data, we update the Effective Date and Version Number above and notify affected users in advance as detailed in Section 15.",
          },
        ],
        plainEnglishSummary:
          "This is Version 2.0 (effective November 29, 2026). If we ever make major changes to how we handle your data, we will update this version number and notify you beforehand.",
      },
      {
        id: "privacy-2",
        heading: "2. Introduction",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik Private Limited operates a non-clinical hospital companion, door-to-door navigation, and administrative assistance service across Delhi NCR for families, senior citizens, working professionals, and NRI households. This Privacy Policy explains—clearly and transparently—what personal data we collect, why we collect it, how we protect it, how long we keep it, and how you can control or erase it.",
          },
        ],
        plainEnglishSummary:
          "We are CareQik Private Limited. This policy explains in simple terms what information we collect to help your loved ones at hospitals, how we keep it safe, and how you stay in full control.",
      },
      {
        id: "privacy-3",
        heading: "3. Scope & Governing Law",
        blocks: [
          {
            type: "paragraph",
            text: "This Privacy Policy applies to:",
          },
          {
            type: "bullets",
            items: [
              {
                text: "Our website (careqik.com), including online booking forms, inquiry forms, and support pages.",
              },
              {
                text: "Bookings, milestone updates, and customer support conducted over our official WhatsApp Business number (+91 91961 16651), phone calls, and email (contact@careqik.com).",
              },
              {
                text: "Operational records generated during door-to-door hospital companion visits, including Digital Visit Reports and Pre-Handover Risk & Consent Waivers.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "This Privacy Policy does not apply to:",
          },
          {
            type: "bullets",
            items: [
              {
                text: "Hospital information systems, electronic medical records (EMRs), diagnostic lab portals, pharmacy systems, or doctor notes—hospitals and labs operate as independent data fiduciaries under their own privacy policies.",
              },
              {
                text: "Third-party websites, payment apps, or external links you choose to open outside CareQik.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "CareQik is governed by the laws of India, specifically the Digital Personal Data Protection Act, 2023 (“DPDP Act”), the DPDP Rules, 2025, and the Information Technology Act, 2000. If you book from outside India (for example, as an NRI family member), your data is processed primarily in India under these safeguards.",
          },
        ],
        plainEnglishSummary:
          "This policy covers CareQik’s website, WhatsApp, calls, and visit reports. It does not cover hospitals’ own computer systems or outside links. Indian privacy law governs how we protect your data.",
      },
      {
        id: "privacy-4",
        heading: "4. Itemized DPDP Consent Notice & Information We Collect",
        blocks: [
          {
            type: "paragraph",
            text: "In accordance with Section 5 of the DPDP Act, 2023, we collect only the specific personal data necessary to arrange and safely execute your booked hospital companion visit. By submitting a booking form or confirming a visit over WhatsApp, you provide free, specific, informed, and unconditional consent to the itemized processing below:",
          },
          {
            type: "table",
            table: {
              headers: [
                "Data Category",
                "Specific Information Collected",
                "Exact Purpose of Processing",
                "Required or Optional",
              ],
              rows: [
                [
                  "Booker / Family Contact Details",
                  "Full name, mobile/WhatsApp number, email address, relationship to patient, and emergency contact number.",
                  "Booking confirmation, coordinator dispatch, live WhatsApp milestone updates, invoicing, and emergency escalation.",
                  "Required",
                ],
                [
                  "Patient Logistics & Comfort Profile",
                  "Patient full name, age, gender, pickup/drop-off address, preferred language, and mobility needs (e.g., wheelchair, walker, stretcher).",
                  "Matching the right Care Coordinator, arranging safe doorstep pickup, and ensuring comfortable hospital movement.",
                  "Required",
                ],
                [
                  "Appointment & Hospital Details",
                  "Hospital/clinic name, department, doctor name, OPD/IPD slot, lab/pharmacy instructions, and ECHS/CGHS/TPA desk requirements.",
                  "Navigating hospital registration, queues, billing counters, and administrative formalities accurately.",
                  "Required",
                ],
                [
                  "Voluntary Health Context & Uploads",
                  "Prescriptions, appointment slips, lab reports, discharge summaries, or condition notes you voluntarily share via WhatsApp/email.",
                  "Assisting with hospital counter submissions, pharmacy pickups, and compiling your post-visit Digital Visit Report.",
                  "Optional",
                ],
                [
                  "Pre-Handover Risk & Consent Waiver",
                  "Signed physical or digital consent acknowledgement prior to patient handover.",
                  "Confirming non-clinical scope, authorized family contacts, and legal compliance.",
                  "Required before visit",
                ],
                [
                  "Payment & Billing Records",
                  "UPI transaction reference, bank transfer UTR, payer name, and billing address (we never collect or store UPI PINs, CVVs, or full card numbers).",
                  "Payment reconciliation, refund processing, and statutory GST/tax invoicing.",
                  "Required for paid visits",
                ],
                [
                  "Website Technical & Log Data",
                  "IP address, browser type, device type, pages visited, timestamps, and security/error logs.",
                  "Keeping careqik.com fast, preventing spam/fraud, and troubleshooting technical issues.",
                  "Automatic (essential)",
                ],
                [
                  "Care Coordinator Verification Data (Staff only)",
                  "Government-issued identity proof (such as PAN/Aadhaar verification status), address proof, and police verification clearance.",
                  "Verifying the safety and identity of Care Coordinators before activation.",
                  "Required for staff",
                ],
              ],
            },
          },
        ],
        plainEnglishSummary:
          "We only ask for details needed to safely escort your loved one—like pickup address, hospital name, mobility needs, and any prescriptions you choose to share. We never store your UPI PIN or card numbers.",
      },
      {
        id: "privacy-5",
        heading: "5. How We Use Your Information",
        blocks: [
          {
            type: "paragraph",
            text: "We use personal data strictly for the following purposes:",
          },
          {
            type: "bullets",
            items: [
              {
                label: "Service Delivery & Dispatch:",
                text: "Matching a verified Care Coordinator to the patient’s language, mobility, and hospital requirements, and managing doorstep pickup, hospital navigation, pharmacy runs, and safe return.",
              },
              {
                label: "Live Family Communication:",
                text: "Sending stage-by-stage WhatsApp updates (arrival, hospital check-in, consultation wrap-up, return home) and delivering your post-visit Digital Visit Report.",
              },
              {
                label: "Safety & Verification:",
                text: "Executing Pre-Handover Consent Waivers, responding to medical emergencies by contacting designated family members or hospital staff, and maintaining coordinator background-check standards.",
              },
              {
                label: "Payments, Refunds & Tax Compliance:",
                text: "Processing bookings, issuing refunds per our Cancellation & Refund Policy, and maintaining statutory accounting and GST records.",
              },
              {
                label: "Support & Fraud Prevention:",
                text: "Resolving customer queries, investigating service feedback, and protecting our website and booking channels from misuse.",
              },
              {
                label: "What We Never Do:",
                text: "We never sell, rent, or trade your personal or health data. We never use patient prescriptions, medical conditions, or health notes for targeted advertising, profiling, or third-party marketing.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "We use your details only to run your hospital visit smoothly, send live family updates, handle billing, and keep patients safe—never to sell your data or run ads based on your health.",
      },
      {
        id: "privacy-6",
        heading: "6. How We Share Information & Third-Party Service Providers",
        blocks: [
          {
            type: "paragraph",
            text: "We share personal data strictly on a need-to-know basis with the following operational partners who enable our service:",
          },
          {
            type: "bullets",
            items: [
              {
                label: "Assigned CareQik Care Coordinator:",
                text: "Receives only the logistics required for the specific scheduled visit (patient name, pickup address, hospital/department, mobility/language notes, and designated family contact). Coordinators are bound by strict confidentiality obligations and cannot view unrelated past records.",
              },
              {
                label: "Website Hosting & Edge Infrastructure (Cloudflare Pages & Hostinger):",
                text: "Hosts careqik.com, delivers pages securely over HTTPS, and processes basic network/security logs.",
              },
              {
                label: "Communication Channels (WhatsApp Business / Meta Platforms, Telecom Carriers, and Business Email Infrastructure):",
                text: "Transmits booking confirmations, live milestone updates, Digital Visit Reports, and customer support messages.",
              },
              {
                label: "Banking & Payment Processing Partners (Indian Commercial Banks & PCI-DSS Compliant Payment Gateways):",
                text: "Processes UPI transfers, bank transfers, and online payments securely without exposing raw financial credentials to CareQik.",
              },
              {
                label: "Website Analytics (Google Analytics, where enabled):",
                text: "Measures aggregated website traffic and page performance to improve usability; never linked to patient medical uploads.",
              },
              {
                label: "Background Verification Partners (Police Verification & Authorized KYC Agencies — Coordinators Only):",
                text: "Used solely to verify Care Coordinator identity and criminal-record clearance prior to onboarding.",
              },
              {
                label: "Legal, Regulatory & Emergency Disclosures:",
                text: "Shared only when required by an Indian court order, statutory authority, or in a genuine life-safety emergency to coordinate with hospital doctors or emergency responders.",
              },
              {
                label: "Business Transfers:",
                text: "If CareQik undergoes a merger, acquisition, or restructuring, personal data may transfer to the successor entity strictly under the protections of this Privacy Policy and with prior notice to you.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Only your assigned Care Coordinator and the core infrastructure tools that run our website, WhatsApp updates, and bank payments see the minimum details needed to do their job. No data brokers, ever.",
      },
      {
        id: "privacy-7",
        heading: "7. Cookies & Website Tracking Technologies",
        blocks: [
          {
            type: "paragraph",
            text: "careqik.com uses minimal cookies to keep the website reliable and user-friendly:",
          },
          {
            type: "bullets",
            items: [
              {
                label: "Essential Cookies (Always Active):",
                text: "Required for page security, form submission stability, and spam prevention.",
              },
              {
                label: "Performance & Analytics Cookies (Optional):",
                text: "Used to understand aggregate website load speeds and which service pages visitors find most helpful.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "We do not run cross-app behavioral tracking or sell cookie profiles. You can clear or block optional cookies anytime through your browser settings without affecting your ability to book CareQik via WhatsApp or phone.",
          },
        ],
        plainEnglishSummary:
          "Our website uses basic cookies to work smoothly and measure page speed. You can disable optional cookies in your browser anytime and still book normally.",
      },
      {
        id: "privacy-8",
        heading: "8. Data Security Safeguards",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik implements reasonable technical and organizational security safeguards aligned with the DPDP Rules, 2025:",
          },
          {
            type: "bullets",
            items: [
              {
                label: "Encryption in Transit:",
                text: "All website traffic on careqik.com and business communications use TLS/HTTPS encryption.",
              },
              {
                label: "Role-Based Access Control:",
                text: "Patient booking details and voluntarily uploaded prescriptions are restricted to authorized CareQik operations personnel and the specific assigned coordinator on a least-privilege basis.",
              },
              {
                label: "Data Minimization:",
                text: "Coordinators are instructed not to retain patient medical photos on personal devices after the visit concludes and the Digital Visit Report is delivered.",
              },
              {
                label: "Breach Notification Commitment:",
                text: "In the unlikely event of a personal data breach affecting your information, CareQik will promptly investigate, contain the incident, and notify both the Data Protection Board of India and affected individuals without undue delay as required under Indian law.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "While we follow strict safeguards, no internet transmission or digital storage system is 100% immune to risk. You can help protect your account by never sharing banking OTPs and communicating only with CareQik’s official number (+91 91961 16651) and email (contact@careqik.com).",
          },
        ],
        plainEnglishSummary:
          "We protect your data with HTTPS encryption, strict staff access limits, and zero long-term storage on coordinators’ personal phones. If a breach ever happens, we will inform you and Indian regulators promptly.",
      },
      {
        id: "privacy-9",
        heading: "9. Exact Data Retention Schedule",
        blocks: [
          {
            type: "paragraph",
            text: "We keep personal data only for as long as necessary to fulfill the purpose for which it was collected or to comply with Indian law:",
          },
          {
            type: "table",
            table: {
              headers: [
                "Record Type",
                "Exact Retention Period",
                "Action After Expiry",
              ],
              rows: [
                [
                  "Booking Records & Visit Logistics",
                  "12 months after your last completed visit",
                  "Permanently deleted or irreversibly anonymized",
                ],
                [
                  "Voluntary Prescriptions, Lab Reports & Digital Visit Reports",
                  "12 months from visit date (or immediately upon your written deletion request)",
                  "Permanently erased from active records",
                ],
                [
                  "Pre-Handover Risk & Consent Waivers",
                  "36 months (3 years) from visit date",
                  "Securely purged after statutory limitation period",
                ],
                [
                  "WhatsApp / Email / Phone Support Logs",
                  "24 months for quality review and dispute resolution",
                  "Permanently deleted or anonymized",
                ],
                [
                  "Website Security & Processing Audit Logs",
                  "12 months (statutory minimum under DPDP Rules, 2025)",
                  "Automatically rotated and purged",
                ],
                [
                  "Billing Records & GST Tax Invoices",
                  "8 years (mandatory under Indian GST & Income Tax law)",
                  "Retained solely in statutory accounting archives, then purged",
                ],
              ],
            },
          },
          {
            type: "paragraph",
            text: "Once a deletion request is processed, active records are erased within 7 working days, and encrypted backup copies are purged automatically on our standard rolling backup cycle within 30 to 60 days.",
          },
        ],
        plainEnglishSummary:
          "Bookings and medical uploads are kept up to 12 months (or deleted immediately if you ask), signed waivers for 3 years, support logs for 24 months, and tax invoices for 8 years as required by Indian law.",
      },
      {
        id: "privacy-10",
        heading: "10. Your 5 Rights Under India’s DPDP Act, 2023",
        blocks: [
          {
            type: "paragraph",
            text: "As a Data Principal under Indian law, you have five clear, enforceable rights over your personal data:",
          },
          {
            type: "bullets",
            items: [
              {
                label: "Right to Access Information:",
                text: "Request a clear summary of the personal data CareQik holds about you, the processing activities performed, and the identities of any third-party processors with whom it has been shared.",
              },
              {
                label: "Right to Correction, Completion & Erasure:",
                text: "Request correction of inaccurate details (such as phone numbers, addresses, or patient notes) or full erasure of your personal data (except statutory tax invoices required by law).",
              },
              {
                label: "Right to Withdraw Consent:",
                text: "Withdraw your consent at any time with the same ease with which you gave it, by emailing contact@careqik.com or messaging +91 91961 16651. (Note: Withdrawing consent for an active, upcoming visit may prevent us from executing that visit, which we will explain clearly before cancelling.)",
              },
              {
                label: "Right of Grievance Redressal:",
                text: "Raise any privacy concern or complaint directly with our Grievance Officer (Section 16). If your concern remains unresolved, you have the right to escalate a complaint to the Data Protection Board of India.",
              },
              {
                label: "Right to Nominate:",
                text: "You have the right to nominate another individual (such as a spouse, adult child, or trusted family member) to exercise your privacy rights on your behalf in the event of your death or physical/mental incapacity. To register or update a nominee, email contact@careqik.com with your name, registered phone number, and your nominee’s full name and contact details.",
              },
            ],
          },
          {
            type: "bullets",
            items: [
              {
                label: "How to Exercise Any Right:",
                text: "Email contact@careqik.com from your registered email address or message +91 91961 16651 from your registered WhatsApp number. We verify ownership through your registered contact channel, acknowledge requests within 48 hours, and resolve all requests within 30 days (and within 7 working days for data deletion).",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Under India’s DPDP Act, you can view, fix, or delete your data, withdraw consent anytime, file a complaint, and even nominate a family member to manage your data rights if you are ever unable to. Just email or WhatsApp us.",
      },
      {
        id: "privacy-11",
        heading: "11. How to Request Complete Data Deletion",
        blocks: [
          {
            type: "paragraph",
            text: "You do not need to navigate complicated menus to erase your information:",
          },
          {
            type: "bullets",
            items: [
              {
                label: "By Email:",
                text: "Send an email to contact@careqik.com with the subject line Delete My Data along with your registered mobile number.",
              },
              {
                label: "By WhatsApp:",
                text: "Message DELETE MY DATA to +91 91961 16651 from your registered booking number.",
              },
              {
                label: "What Gets Deleted:",
                text: "Your contact profile, patient details, pickup addresses, uploaded prescriptions/reports, Digital Visit Reports, and WhatsApp operational logs are permanently erased within 7 working days, and you will receive written confirmation once completed.",
              },
              {
                label: "What Remains:",
                text: "Only anonymized or statutory GST/billing invoices required to be preserved for 8 years under Indian tax laws (and signed Pre-Handover Waivers within their 3-year statutory window where legally required). Erasure is permanent and cannot be undone.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Email contact@careqik.com or WhatsApp +91 91961 16651 with “Delete My Data.” We erase your records within 7 working days and send confirmation—keeping only tax invoices required by Indian law.",
      },
      {
        id: "privacy-12",
        heading: "12. Children’s Privacy & Minor Patients (18+ Rule)",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik’s booking services are strictly intended for adults aged 18 years and older. Individuals under 18 may not independently book a visit or submit personal data.",
          },
          {
            type: "paragraph",
            text: "When a hospital visit is booked for a minor patient (under 18 years of age):",
          },
          {
            type: "bullets",
            items: [
              {
                text: "The booking must be placed exclusively by the minor’s parent or lawful guardian, who provides verifiable consent to process the minor’s logistics details (name, age, hospital appointment, and any voluntarily shared care notes) solely to execute the booked visit.",
              },
              {
                text: "CareQik strictly prohibits tracking, behavioral monitoring, profiling, or targeted advertising directed at minors.",
              },
              {
                text: "If we discover that data belonging to an individual under 18 was submitted without verifiable parent or guardian consent, we will delete it promptly upon notice to contact@careqik.com.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "You must be 18+ to book CareQik. If the patient is under 18, a parent or legal guardian must book and give consent—and we never profile or advertise to children.",
      },
      {
        id: "privacy-13",
        heading: "13. Non-Clinical Service Boundary",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik provides non-clinical hospital companionship, door-to-door navigation, and administrative support. Any prescriptions, test reports, or doctor instructions shared with CareQik are handled strictly to assist with logistics, queues, pharmacy pickups, and family updates—not for clinical diagnosis, medical triage, or treatment advice. Always rely on qualified doctors and hospital staff for medical decisions.",
          },
        ],
        plainEnglishSummary:
          "We handle hospital logistics and companionship, not medical treatment. Any reports you share are only used to help with queues, pharmacy runs, and family updates.",
      },
      {
        id: "privacy-14",
        heading: "14. Cross-Border Processing & International Bookings",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik’s primary operations and data storage are located in India. Because we serve NRI families worldwide and rely on global cloud/messaging infrastructure (such as Cloudflare’s edge network and Meta’s WhatsApp servers), limited routing metadata or message transmissions may transit servers outside India. All such cross-border transmissions comply with Section 16 of the DPDP Act, 2023 and are protected by encryption in transit and strict vendor security controls.",
          },
        ],
        plainEnglishSummary:
          "Your data is managed primarily in India. Standard global web and WhatsApp routing may briefly pass through international servers, always encrypted and compliant with Indian law.",
      },
      {
        id: "privacy-15",
        heading: "15. Changes to This Privacy Policy",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                label: "Minor Updates (clarifications, formatting, or updated vendor names):",
                text: "We update the Effective Date and Version Number at the top of careqik.com/privacy-policy.",
              },
              {
                label: "Material Changes (new data categories, new sharing purposes, or extended retention periods):",
                text: "We will publish the updated policy and send a clear notice via email or WhatsApp to active customers at least 7 days before the change takes effect, giving you the opportunity to review or withdraw consent.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Small updates change the date at the top of this page. Big changes get at least 7 days’ advance notice on WhatsApp or email before they apply.",
      },
      {
        id: "privacy-16",
        heading: "16. Contact Us & Grievance Officer",
        blocks: [
          {
            type: "paragraph",
            text: "For any privacy question, data access/deletion request, nominee registration, or complaint, please reach out directly:",
          },
          {
            type: "bullets",
            items: [
              { label: "Data Fiduciary:", text: "CareQik Private Limited" },
              {
                label: "Designated Grievance Officer:",
                text: "Grievance Officer, CareQik Private Limited",
              },
              {
                label: "Registered Office:",
                text: "Tower B1 803, AWHO Twin Towers, Omega, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh – 201310",
              },
              {
                label: "Privacy & Support Email:",
                text: "contact@careqik.com",
              },
              { label: "Phone & WhatsApp:", text: "+91 91961 16651" },
              { label: "Website:", text: "https://careqik.com" },
              {
                label: "Response Timelines:",
                text: "Acknowledgment within 48 hours; full resolution within 30 days (within 7 working days for data deletion requests).",
              },
            ],
          },
          {
            type: "paragraph",
            text: "If you are not satisfied with our resolution, you have the right to escalate your grievance to the Data Protection Board of India in accordance with the DPDP Act, 2023.",
          },
        ],
        plainEnglishSummary:
          "Questions, complaints, or deletion requests? Email contact@careqik.com or call/WhatsApp +91 91961 16651. We acknowledge within 48 hours and resolve within 30 days.",
      },
    ],
  },
  {
    id: "terms-and-conditions",
    slug: "terms-and-conditions",
    shortLabel: "Terms & Conditions",
    title: "Terms & Conditions — CareQik Private Limited",
    effectiveDate: "November 29, 2026",
    version: "2.0",
    versionBadge: "Version 2.0",
    company: "CareQik Private Limited (“CareQik”, “we”, “us”, “our”)",
    addressLabel: "Registered Address",
    registeredAddress:
      "Tower B1 803, AWHO Twin Towers, B-Tower, Omega, Maicha, Gautam Buddha Nagar – 201310, Uttar Pradesh, India",
    website: "https://careqik.com",
    contactLabel: "Official Contact",
    officialContact:
      "+91 91961 16651 (Call & WhatsApp Business) | contact@careqik.com",
    sections: [
      {
        id: "terms-1",
        heading: "1. Version & Acceptance of Terms",
        blocks: [
          {
            type: "paragraph",
            text: "By accessing careqik.com, submitting a booking inquiry, confirming a visit via WhatsApp Business (+91 91961 16651), or availing any CareQik service, you (“User”, “Client”, “Booker”) agree to be legally bound by these Terms & Conditions (“Terms”), our Privacy Policy (v2.0), our Cancellation & Refund Policy, and the Pre-Handover Risk Disclosure & Informed Consent Waiver. If you do not agree with any part of these Terms, please do not book or use our services.",
          },
        ],
        plainEnglishSummary:
          "By booking a CareQik companion via our website, phone, or WhatsApp, you agree to these rules, our Privacy Policy, and our Pre-Handover Consent Form.",
      },
      {
        id: "terms-2",
        heading:
          "2. Nature of Services (Strictly Non-Clinical & Non-Licensed Administrative Support)",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik Private Limited operates exclusively as a non-clinical hospital companion, door-to-door navigation, and administrative concierge service across Delhi NCR.",
          },
          {
            type: "bullets",
            items: [
              {
                label: "What CareQik Provides:",
                text: "Verified Care Coordinators who accompany patients from their doorstep or hospital gate; assist with OPD/IPD registrations, queues, wheelchair/mobility movement, diagnostic lab navigation, billing/TPA/ECHS/CGHS document running, pharmacy pickups, non-clinical bedside companionship, live WhatsApp family updates, and post-visit Digital Visit Reports.",
              },
              {
                label: "What CareQik Is NOT:",
                text: "CareQik is not a hospital, medical clinic, diagnostic laboratory, nursing bureau, paramedical agency, pharmacy, ambulance service, or licensed passenger transport/cab operator.",
              },
              {
                label: "No Clinical or Medical Intervention:",
                text: "Care Coordinators are non-clinical companions. They do not diagnose conditions, prescribe or administer medications/injections/IVs, operate medical equipment (such as oxygen cylinders, suction machines, or ventilators), perform wound dressing, or make medical decisions. All clinical care remains strictly with qualified doctors, nurses, and hospital staff.",
              },
              {
                label: "Third-Party Transport Only:",
                text: "CareQik does not own or operate commercial passenger vehicles or ambulances. Door-to-door travel is conducted using the patient’s/family’s own vehicle or third-party cab/auto services (e.g., Uber, Ola, BluSmart) booked on the client’s behalf and billed at actuals.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "CareQik provides caring, non-clinical hospital companions to handle queues, paperwork, and navigation—not doctors, nurses, ambulances, or cab operators.",
      },
      {
        id: "terms-3",
        heading: "3. Eligibility & Authority to Book",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                text: "You must be at least 18 years old and legally competent under the Indian Contract Act, 1872 to book a service.",
              },
              {
                text: "If you are booking on behalf of an elderly parent, relative, or minor patient (under 18), you represent and warrant that you have the lawful authority—or the patient’s informed consent (or parent/guardian authority for minors)—to arrange non-clinical accompaniment and share their logistics details with CareQik.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "You must be 18+ to book. If you book for a parent or child, you confirm you have their permission (or legal guardian authority) to do so.",
      },
      {
        id: "terms-4",
        heading: "4. Mandatory Pre-Handover Risk & Consent Waiver",
        blocks: [
          {
            type: "paragraph",
            text: "Before a Care Coordinator takes physical handover of any patient (at home or at a hospital), the Booker or Patient must sign or digitally confirm CareQik’s Pre-Handover Risk Disclosure & Informed Consent Waiver (via WhatsApp confirmation or physical clipboard). CareQik reserves the right to decline or pause a visit without penalty if this consent is not provided prior to handover.",
          },
        ],
        plainEnglishSummary:
          "Before every visit starts, the family or patient must confirm our short Pre-Handover Consent Form so everyone is clear on our non-clinical role.",
      },
      {
        id: "terms-5",
        heading: "5. Bookings, Pricing, Extensions & Third-Party Actuals",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                label: "Booking Confirmation:",
                text: "A booking is confirmed only after CareQik reviews your requirements, verifies coordinator availability, and sends an official confirmation message from +91 91961 16651 or contact@careqik.com.",
              },
              {
                label: "Package Pricing & Validity:",
                text: "All hourly deals, IPD shifts, 31-day live-in plans, and condition-wise packages are billed at the rates displayed at the time of booking (including applicable AWHO Founding 500 promotional rates). Multi-visit packages must be utilized within their stated validity window and are non-transferable to other households unless approved in writing by CareQik.",
              },
              {
                label: "Overtime & Extensions:",
                text: "Hospital schedules can be unpredictable. If a visit exceeds the booked package duration, extra active OPD/escort hours are billed at ₹249/hour (rounded to the nearest 30-minute block after a 15-minute grace period), and additional 24-hour IPD hospital days are billed at ₹2,999/day.",
              },
              {
                label: "Third-Party Expenses (Billed at Actuals):",
                text: "CareQik’s service fee covers coordinator time only. All third-party costs—including cabs/autos, hospital parking, OPD/IPD hospital bills, diagnostic charges, wheelchairs (if charged by the hospital), and pharmacy medicines—are paid directly by the patient/family or reimbursed to CareQik at actuals against receipts.",
              },
              {
                label: "Payment Terms:",
                text: "Single visits and packages under ₹6,000 require 100% advance payment prior to dispatch. Multi-visit/condition packages above ₹6,000 and 31-day live-in plans may be split 50% at booking and 50% mid-package as agreed in your booking confirmation.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Your booking is confirmed once we message you. Package fees cover our companion’s time; cabs, parking, hospital bills, and medicines are paid at actuals. Extra hours are billed transparently at ₹249/hr.",
      },
      {
        id: "terms-6",
        heading: "6. Cancellations, Rescheduling & Refunds",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                label: "Free Rescheduling:",
                text: "You may reschedule a confirmed visit once at no extra cost if you notify CareQik at least 4 hours before the scheduled pickup time (subject to coordinator availability).",
              },
              {
                label: "Client Cancellations:",
                text: "",
                subItems: [
                  {
                    label: "More than 12 hours before visit:",
                    text: "100% refund (or free credit toward a future visit).",
                  },
                  {
                    label: "4 to 12 hours before visit:",
                    text: "75% refund (25% dispatch reservation fee applies).",
                  },
                  {
                    label: "Less than 4 hours before visit / No-show after coordinator arrival:",
                    text: "50% refund (or ₹349 minimum dispatch fee, whichever is higher) to compensate the assigned coordinator.",
                  },
                ],
              },
              {
                label: "Multi-Visit & Condition Packages:",
                text: "If cancelled mid-package, completed visits are recalculated at standard single-visit rates, and the remaining balance is refunded within 5–7 working days to the original payment method.",
              },
              {
                label: "CareQik Cancellations:",
                text: "If CareQik must cancel due to an unforeseen emergency and cannot provide a replacement coordinator, you receive a 100% immediate refund.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Cancel 12+ hours ahead for a full refund, or reschedule free 4+ hours ahead. Refunds are processed back to your original payment method within 5–7 working days.",
      },
      {
        id: "terms-7",
        heading: "7. Patient & Family Responsibilities",
        blocks: [
          {
            type: "paragraph",
            text: "To keep every visit safe and smooth, the Booker and Patient agree to:",
          },
          {
            type: "bullets",
            items: [
              {
                label: "Honest Health & Mobility Disclosure:",
                text: "Accurately inform CareQik before booking if the patient has severe mobility limitations, cognitive disorientation (e.g., dementia/Alzheimer’s), contagious/airborne infections, or is medically unstable. CareQik may decline non-clinical escort for critically unstable patients who require an ambulance or paramedic.",
              },
              {
                label: "Reachable Emergency Contact:",
                text: "Keep at least one designated family member reachable by phone/WhatsApp throughout the visit to authorize hospital decisions, payments, or emergencies.",
              },
              {
                label: "Safe & Respectful Environment:",
                text: "Treat Care Coordinators with dignity and respect. CareQik maintains a strict zero-tolerance policy toward verbal abuse, harassment, or unsafe working conditions and may immediately terminate a visit without refund if a coordinator’s safety is threatened.",
              },
              {
                label: "Valuables:",
                text: "Patients and families are advised not to carry unnecessary cash or jewelry during hospital visits. CareQik is not responsible for unattended personal belongings or valuables.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Please share accurate mobility/health needs upfront, keep one family member reachable on phone, treat our companions respectfully, and avoid carrying unnecessary valuables.",
      },
      {
        id: "terms-8",
        heading: "8. Medical Emergencies During a Visit",
        blocks: [
          {
            type: "paragraph",
            text: "If a patient experiences a sudden medical emergency during transit or inside a hospital:",
          },
          {
            type: "bullets",
            items: [
              {
                text: "The Care Coordinator will immediately alert the nearest hospital emergency desk, doctor, or nurse—or call emergency medical services (112 / local ambulance) if in transit.",
              },
              {
                text: "The Care Coordinator will immediately contact your designated emergency family member by phone.",
              },
              {
                text: "Because CareQik personnel are non-clinical, they will not perform clinical interventions or authorize surgical/medical consent forms on behalf of the family; all medical and financial authorizations must be given directly by the patient or designated family member to the hospital.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "In an emergency, our companion immediately gets hospital doctors/112 involved and calls your family right away—they do not perform medical procedures or sign hospital surgery consents for you.",
      },
      {
        id: "terms-9",
        heading: "9. Hospital IPD Shifts & 31-Day Live-In Caretaker Terms",
        blocks: [
          {
            type: "paragraph",
            text: "For 12-Hour / 24-Hour IPD Shifts and 31-Day Live-In Caretaker Plans:",
          },
          {
            type: "bullets",
            items: [
              {
                text: "Coordinators/caretakers provide non-clinical bedside companionship, mobility assistance, hygiene/feeding support (where agreed), and hospital/pharmacy running—never clinical nursing.",
              },
              {
                text: "For 24-hour live-in home plans, the client agrees to provide basic daily meals, clean drinking water, a safe resting/sleeping space, and reasonable rest breaks so the caretaker can remain alert and attentive.",
              },
              {
                text: "CareQik provides a vetted replacement coordinator/caretaker if the assigned person falls ill or requires scheduled leave.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "For 24-hour hospital shifts and 31-day live-in plans, our team handles non-clinical comfort and daily support. For live-in home care, families provide basic meals and a safe place to rest.",
      },
      {
        id: "terms-10",
        heading: "10. Limitation of Liability & Indemnification",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                label: "Hospital & Third-Party Acts:",
                text: "CareQik is not liable for medical outcomes, clinical negligence, misdiagnosis, hospital delays, doctor unavailability, lab errors, pharmacy mistakes, or traffic/cab delays caused by third-party hospitals, doctors, labs, or transport providers.",
              },
              {
                label: "Scope of Liability:",
                text: "CareQik, its directors, founders, employees, and Care Coordinators shall not be liable for any indirect, incidental, consequential, or punitive damages, or for any deterioration in a patient’s underlying medical condition during or after a visit.",
              },
              {
                label: "Liability Cap:",
                text: "To the fullest extent permitted under Indian law, CareQik’s maximum aggregate liability for any claim arising out of or relating to a specific booking shall not exceed the total service fee actually paid by you to CareQik for that specific booking. Nothing in these Terms excludes liability that cannot legally be excluded under Indian law (such as proven willful misconduct or fraud).",
              },
              {
                label: "Indemnification:",
                text: "You agree to indemnify and hold harmless CareQik Private Limited, its directors, and its staff against any third-party claims, hospital dues, or damages arising from inaccurate health disclosures, unauthorized bookings, or unpaid third-party hospital/transport expenses incurred on your behalf.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "CareQik is responsible for delivering dependable non-clinical companionship, not for hospital treatments, doctor outcomes, or cab traffic. Our maximum financial liability for any booking is capped at the service fee you paid for that booking.",
      },
      {
        id: "terms-11",
        heading: "11. Force Majeure",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik shall not be held liable for delays or inability to perform a visit due to events beyond reasonable control, including extreme weather, floods, strikes, curfews, government restrictions, public health emergencies, or sudden hospital lockdowns. In such events, we will proactively reschedule your visit or issue a full refund for unutilized hours.",
          },
        ],
        plainEnglishSummary:
          "If extreme weather, strikes, or sudden lockdowns disrupt a visit, we aren’t penalized—we simply reschedule or refund your unused hours.",
      },
      {
        id: "terms-12",
        heading: "12. Intellectual Property & Acceptable Use",
        blocks: [
          {
            type: "paragraph",
            text: "All text, logos, brand names (CareQik), package structures, graphics, and Digital Visit Report templates on careqik.com are the intellectual property of CareQik Private Limited. You may not copy, scrape, resell, or misuse our brand assets or website content without prior written permission.",
          },
        ],
        plainEnglishSummary:
          "Our brand name, logo, and website content belong to CareQik Private Limited—please don’t copy or reuse them without permission.",
      },
      {
        id: "terms-13",
        heading: "13. Governing Law & Dispute Resolution",
        blocks: [
          {
            type: "paragraph",
            text: "These Terms are governed by the laws of India. In the event of any dispute or concern, both parties agree to first attempt an amicable resolution by contacting CareQik’s Grievance Officer within 15 days. If unresolved, all legal disputes shall be subject to the exclusive jurisdiction of the competent courts in Gautam Buddha Nagar (Greater Noida), Uttar Pradesh, India.",
          },
        ],
        plainEnglishSummary:
          "Indian law applies. If an issue ever comes up, we’ll try to solve it amicably first; otherwise, courts in Gautam Buddha Nagar (Greater Noida), Uttar Pradesh have jurisdiction.",
      },
      {
        id: "terms-14",
        heading: "14. Contact & Grievance Officer",
        blocks: [
          {
            type: "paragraph",
            text: "For questions about these Terms, billing, or service feedback, reach us anytime:",
          },
          {
            type: "bullets",
            items: [
              { label: "Company:", text: "CareQik Private Limited" },
              {
                label: "Registered Address:",
                text: "Tower B1 803, AWHO Twin Towers, B-Tower, Omega, Maicha, Gautam Buddha Nagar – 201310, Uttar Pradesh, India",
              },
              {
                label: "Phone & WhatsApp Business:",
                text: "+91 91961 16651",
              },
              { label: "Email:", text: "contact@careqik.com" },
              { label: "Website:", text: "https://careqik.com" },
            ],
          },
        ],
        plainEnglishSummary:
          "Need help or have a question about these Terms? Call or WhatsApp +91 91961 16651 or email contact@careqik.com.",
      },
    ],
  },
  {
    id: "cancellation-refund-policy",
    slug: "cancellation-refund-policy",
    shortLabel: "Cancellation & Refund Policy",
    title: "Cancellation, Rescheduling & Refund Policy — CareQik Private Limited",
    effectiveDate: "November 29, 2026",
    version: "2.0",
    versionBadge: "Version 2.0",
    company: "CareQik Private Limited (“CareQik”, “we”, “us”, “our”)",
    addressLabel: "Registered Address",
    registeredAddress:
      "Tower B1 803, AWHO Twin Towers, B-Tower, Omega, Maicha, Gautam Buddha Nagar – 201310, Uttar Pradesh, India",
    website: "https://careqik.com",
    contactLabel: "Official Contact",
    officialContact:
      "+91 91961 16651 (Call & WhatsApp Business) | contact@careqik.com",
    sections: [
      {
        id: "refund-1",
        heading: "1. Overview & Empathy Commitment",
        blocks: [
          {
            type: "paragraph",
            text: "At CareQik, we understand that doctor appointments, lab schedules, and health conditions can change unexpectedly. This policy is designed to be fair and reassuring to families while respecting the reserved time and travel commitments of our dedicated Care Coordinators.",
          },
        ],
        plainEnglishSummary:
          "Medical plans change—we get it. This policy keeps rescheduling and refunds simple, transparent, and fair for both your family and our Care Coordinators.",
      },
      {
        id: "refund-2",
        heading: "2. Free Rescheduling Policy",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                label: "Single Visits (1-Hr to 8-Hr OPD & IPD Shifts):",
                text: "You may reschedule a confirmed visit once at no extra cost by notifying our care desk at least 4 hours before the scheduled pickup time (subject to coordinator availability).",
              },
              {
                label: "Condition-Wise Multi-Visit Packages:",
                text: "Individual sessions within packages (such as Dialysis, Chemotherapy, Maternity, Oncology, or Physiotherapy) can be rescheduled smoothly with at least 4 hours’ prior notice within the package’s validity window.",
              },
              {
                label: "Last-Minute Rescheduling (Under 4 Hours):",
                text: "Requests made less than 4 hours before pickup are accommodated wherever possible; if a coordinator has already been dispatched, a nominal dispatch adjustment may apply.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Need to move your appointment? Let us know 4+ hours ahead and we’ll reschedule it free of charge.",
      },
      {
        id: "refund-3",
        heading: "3. Single-Visit & IPD Shift Cancellations",
        blocks: [
          {
            type: "paragraph",
            text: "Applies to all 1-Hour to 8-Hour On-Demand Visits and 12-Hour / 24-Hour IPD Hospital Admission Shifts:",
          },
          {
            type: "table",
            table: {
              headers: [
                "Cancellation Notice Window",
                "Refund / Credit Terms",
              ],
              rows: [
                [
                  "More than 12 hours before scheduled pickup",
                  "100% Full Refund to original payment method (or 100% CareQik Credit for a future visit).",
                ],
                [
                  "Between 4 to 12 hours before scheduled pickup",
                  "75% Refund (25% dispatch reservation fee applies) OR 100% CareQik Credit valid for 60 days.",
                ],
                [
                  "Less than 4 hours before pickup / No-Show after coordinator arrival",
                  "50% Refund (or a minimum ₹349 dispatch fee, whichever is higher) to compensate the assigned coordinator’s reserved slot and travel.",
                ],
              ],
            },
          },
        ],
        plainEnglishSummary:
          "Cancel 12+ hours ahead for a 100% refund, 4–12 hours ahead for a 75% refund (or full credit), and under 4 hours for a 50% refund (minimum ₹349 dispatch fee).",
      },
      {
        id: "refund-4",
        heading: "4. Condition-Wise & Multi-Visit Packages",
        blocks: [
          {
            type: "paragraph",
            text: "Applies to all 11 condition-specific bundles (Dialysis Monthly Pass, Heart Surgery Shield, Brain Stroke/Hemorrhage/Tumor Shield, Maternity & Pregnancy Shield, Chemotherapy Assistance, Oncology Care, Physiotherapy Recovery Pack, Eye Operation Shield, General Operations Shield, General Illness Recovery Pass, and Admission-to-Discharge Concierge):",
          },
          {
            type: "bullets",
            items: [
              {
                label: "Before First Visit (12+ Hours Notice):",
                text: "100% Full Refund.",
              },
              {
                label: "Mid-Package Cancellation:",
                text: "If you need to cancel after using one or more visits, completed visits/IPD days are recalculated at CareQik’s standard single-visit rates, and the entire remaining balance is refunded to your original payment method.",
              },
              {
                label: "Family Transfer Option:",
                text: "Upon written request to contact@careqik.com or +91 91961 16651, unused visits within an active package may be transferred to another immediate family member within the same validity period at no extra charge.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "If you cancel a multi-visit package partway through, we only deduct the visits already completed at single-visit rates and refund the rest—or you can transfer unused visits to another family member.",
      },
      {
        id: "refund-5",
        heading: "5. 31-Day Live-In Home Caretaker Plan",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                label: "Before Deployment (12+ Hours Notice):",
                text: "100% Full Refund of the booking advance.",
              },
              {
                label: "After Deployment:",
                text: "If cancelled mid-month, billing is calculated on a pro-rata daily basis for the days served plus a 3-day notice/mobilization fee, and any remaining balance is refunded.",
              },
              {
                label: "Free Replacement Guarantee:",
                text: "If your family is uncomfortable with the assigned caretaker for any reason, CareQik provides 1 free vetted caretaker replacement within 48 hours at no extra cost.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Cancel before the caretaker starts for a full refund. If you stop mid-month, you only pay for days served plus a 3-day notice fee—and you always get 1 free replacement within 48 hours if needed.",
      },
      {
        id: "refund-6",
        heading: "6. Cancellations by CareQik & Force Majeure",
        blocks: [
          {
            type: "bullets",
            items: [
              {
                label: "Cancellation by CareQik:",
                text: "In the rare event CareQik must cancel a confirmed visit due to an unforeseen operational emergency and cannot arrange a suitable replacement coordinator, you receive an immediate 100% Full Refund (or priority rescheduling, your choice).",
              },
              {
                label: "Force Majeure:",
                text: "If extreme weather, floods, strikes, curfews, or sudden hospital lockdowns prevent a visit from taking place, CareQik will proactively reschedule your booking or issue a 100% refund for all unutilized hours.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "If CareQik ever has to cancel or extreme weather/lockdowns stop a visit, you get a 100% refund for unused hours or a free reschedule.",
      },
      {
        id: "refund-7",
        heading: "7. Non-Refundable Third-Party Actuals",
        blocks: [
          {
            type: "paragraph",
            text: "CareQik’s refund policy applies strictly to CareQik service fees. Any third-party expenses already paid on the client’s behalf—such as hospital registration fees, diagnostic lab charges, pharmacy bills, cab/auto fares, or parking receipts—are governed by the respective hospital, pharmacy, or transport provider’s own refund rules.",
          },
        ],
        plainEnglishSummary:
          "We refund CareQik’s service fees directly; third-party hospital, lab, medicine, or cab charges already paid are subject to those providers’ rules.",
      },
      {
        id: "refund-8",
        heading: "8. How to Request a Cancellation or Refund",
        blocks: [
          {
            type: "paragraph",
            text: "To cancel, reschedule, or request a refund, reach out through either official channel using your registered phone number or email:",
          },
          {
            type: "bullets",
            items: [
              { label: "WhatsApp Business / Call:", text: "+91 91961 16651" },
              {
                label: "Email:",
                text: "contact@careqik.com (Subject: Cancellation / Refund Request — [Your Name & Visit Date])",
              },
            ],
          },
          {
            type: "subheading",
            text: "Refund Processing Timeline",
          },
          {
            type: "bullets",
            items: [
              {
                text: "Approved refunds are initiated by CareQik within 3–5 working days.",
              },
              {
                text: "Depending on your bank, UPI app, or card issuer, the amount reflects in your original payment method within 5–7 working days of initiation.",
              },
            ],
          },
        ],
        plainEnglishSummary:
          "Message +91 91961 16651 or email contact@careqik.com to cancel or request a refund. Approved refunds return to your original payment method within 5–7 working days.",
      },
      {
        id: "refund-9",
        heading: "9. Contact & Grievance Officer",
        blocks: [
          {
            type: "paragraph",
            text: "If you have any questions about a billing adjustment or refund status, please contact us directly:",
          },
          {
            type: "bullets",
            items: [
              { label: "Company:", text: "CareQik Private Limited" },
              {
                label: "Registered Address:",
                text: "Tower B1 803, AWHO Twin Towers, B-Tower, Omega, Maicha, Gautam Buddha Nagar – 201310, Uttar Pradesh, India",
              },
              {
                label: "Phone & WhatsApp Business:",
                text: "+91 91961 16651",
              },
              { label: "Email:", text: "contact@careqik.com" },
              { label: "Website:", text: "https://careqik.com" },
            ],
          },
        ],
        plainEnglishSummary:
          "Questions about a refund? Call or WhatsApp +91 91961 16651 or email contact@careqik.com—we’re always happy to help.",
      },
    ],
  },
] as const;

export const getLegalPolicyById = (
  id: LegalPolicyId
): LegalPolicyDocument | undefined => {
  return LEGAL_POLICIES.find((policy) => policy.id === id);
};
