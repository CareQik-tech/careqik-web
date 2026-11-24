import type {
  QuickTrustItem,
  AudienceItem,
  WorkflowStep,
  ServicePackage,
  WhyChooseItem,
  DemoTimelineConfig,
  SampleReportPreviewConfig,
  TrustPillar,
  BusinessCredential,
  VerificationModalConfig,
  CoordinatorProfile,
  Testimonial,
  HealthGuide,
  SocialLink,
  FaqItem,
} from '../types/careqik';

/**
 * Centralized Site Configuration
 * Single source of truth for business metadata, service packages, copy, and contact info.
 *
 * Core Service Boundary:
 * CareQik provides companionship, hospital navigation, and administrative support.
 * CareQik does NOT provide medical diagnosis, prescriptions, or clinical treatment.
 */
export const siteConfig = {
  brand: {
    name: 'CareQik',
    tagline: 'A trusted companion for every hospital visit.',
    logoTagline: 'Caring for Them, Just Like You',
    contact: {
      // Primary support email; must be a valid email string
      email: 'contact@careqik.com',
      isEmailConfigured: true,

      // Note: CareQik intentionally uses separate numbers for direct phone calls vs. WhatsApp bookings.
      // Voice call number ONLY (for direct voice calls and tel: links; never used for WhatsApp):
      phone: '+91 93150 21919',
      phoneHref: 'tel:+919315021919',
      isPhoneConfigured: true,

      // WhatsApp helpline ONLY (for wa.me direct links and booking flows; never used for voice calls):
      whatsappDisplay: '+91 91961 16651',
      whatsappNumber: '919196116651',
      isWhatsAppConfigured: true,

      // Operational address; conditionally rendered in the UI only when isAddressConfigured is true
      address: '',
      isAddressConfigured: false,

      // Service locations; conditionally rendered in the UI only when isServiceLocationsConfigured is true
      serviceLocations: '',
      isServiceLocationsConfigured: false,

      // Working hours; conditionally rendered in the UI only when isBusinessHoursConfigured is true
      businessHours: '',
      isBusinessHoursConfigured: false,

      // Legal policy links; unconfigured links render as informational text with pending notice
      privacyPolicyUrl: '#',
      termsUrl: '#',
      refundPolicyUrl: '#',
      isLegalConfigured: false,
    },

    /**
     * Helper returning the formatted voice call tel: URL directly.
     */
    getTelUrl: (): string => {
      return siteConfig.brand.contact.phoneHref;
    },

    /**
     * Builds a normalized, URL-encoded WhatsApp direct messaging link.
     */
    getWhatsAppUrl: (customMessage?: string): { url: string; isPlaceholder: boolean } => {
      const rawNumber = siteConfig.brand.contact.whatsappNumber;
      const digits = rawNumber.replace(/\D/g, '');
      const defaultMessage =
        'Hello CareQik Team, I would like to inquire about booking a hospital companion for a family member.';
      const encoded = encodeURIComponent(customMessage || defaultMessage);

      return {
        url: `https://wa.me/${digits}?text=${encoded}`,
        isPlaceholder: !siteConfig.brand.contact.isWhatsAppConfigured,
      };
    },
  },

  /**
   * Helper returning the formatted voice call tel: URL directly.
   */
  getTelUrl: (): string => {
    return siteConfig.brand.contact.phoneHref;
  },

  /**
   * Helper returning the formatted WhatsApp URL string directly.
   */
  getWhatsAppUrl: (customMessage?: string): string => {
    return siteConfig.brand.getWhatsAppUrl(customMessage).url;
  },

  serviceDisclaimer:
    'CareQik provides hospital companionship, navigation and administrative assistance. Medical diagnosis, prescriptions and treatment decisions remain the responsibility of qualified healthcare professionals.',

  // Social profiles; empty/unconfigured entries are hidden from rendering in the Footer
  socials: [
    {
      platform: 'instagram',
      label: 'Instagram',
      url: 'https://instagram.com',
      isConfigured: false,
    },
    {
      platform: 'twitter',
      label: 'Twitter (X)',
      url: 'https://x.com',
      isConfigured: false,
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com',
      isConfigured: false,
    },
  ] as SocialLink[],

  get contact() {
    return this.brand.contact;
  },

  // Quick Trust Highlights (3 items)
  quickTrustHighlights: [
    {
      id: 'verified-coordinators',
      title: 'Verified Care Coordinators',
      description:
        "Coordinators follow CareQik's verification process before being assigned.",
      iconName: 'ShieldCheck',
    },
    {
      id: 'personal-assistance',
      title: 'Personal Hospital Assistance',
      description:
        'Practical support with hospital tasks, based on the selected package.',
      iconName: 'HeartHandshake',
    },
    {
      id: 'family-updates',
      title: 'Family Updates',
      description:
        'Keep designated family members informed throughout the visit.',
      iconName: 'BellRing',
    },
  ] as QuickTrustItem[],

  // Audiences — Who CareQik Helps (3 cards)
  audiences: [
    {
      id: 'nri-families',
      title: 'NRI Families',
      subtitle: 'Living Abroad',
      description:
        'Arrange local hospital assistance for your parents or loved ones in India, even when you are living abroad.',
      badge: 'Remote Family Support',
    },
    {
      id: 'working-professionals',
      title: 'Working Professionals',
      subtitle: 'Demanding Schedules',
      description:
        'Arrange support for your parents or family members when work makes it difficult for you to accompany them.',
      badge: 'Caregiver Support',
    },
    {
      id: 'outstation-patients',
      title: 'Outstation Patients',
      subtitle: 'New to the City',
      description:
        'Get practical assistance navigating hospital visits in an unfamiliar city.',
      badge: 'City Navigation Assistance',
    },
  ] as AudienceItem[],

  // How It Works (4 steps)
  howItWorks: [
    {
      step: '01',
      title: 'Share Care Needs',
      description:
        'Tell us the hospital, visit date and type of assistance you need.',
      detail: 'Quick online booking intake with mobility & preference options.',
    },
    {
      step: '02',
      title: 'Coordinator Confirmed',
      description:
        'We review your request and confirm an available Care Coordinator.',
      detail: 'Coordinator details shared ahead of scheduled visit.',
    },
    {
      step: '03',
      title: 'Hospital Visit Support',
      description:
        'Your coordinator accompanies the patient and helps with the agreed tasks in the selected package.',
      detail: 'Structured communication updates provided to designated family members.',
    },
    {
      step: '04',
      title: 'Return & Wrap-up',
      description:
        'For eligible doorstep bookings, your coordinator accompanies the patient home.',
      detail: 'Organized visit wrap-up and prescription documentation.',
    },
  ] as WorkflowStep[],

  // Coverage Descriptions
  coverageDescriptions: {
    hospitalOnly: {
      title: 'Hospital-Only Assistance',
      description:
        'The Care Coordinator meets the patient at the hospital entrance/lobby, provides dedicated hospital navigation throughout the visit, and ensures a safe handover back at the exit gate.',
    },
    doorstep: {
      title: 'Doorstep-to-Doorstep Assistance',
      description:
        'The Care Coordinator arrives at the patient’s residence, accompanies them safely to the hospital, assists through all clinical queues and procedures, and escorts them safely back to their home doorstep.',
    },
  },

  // Unified Care Options (exact 8 packages in exact order; ALL priceLabel: "Custom / On Request")
  carePackages: [
    {
      id: 'pkg-opd-1h',
      name: '1-Hour Quick OPD Support',
      category: 'hourly',
      durationOrScope: '1 Hour',
      tagline:
        'Short-visit assistance for routine appointments, follow-ups or diagnostic report collection.',
      description:
        'Short-visit assistance for routine appointments, follow-ups or diagnostic report collection.',
      highlights: [
        'OPD registration desk and queue navigation',
        'Assistance during doctor chamber consultation',
        'Prescription handover and pharmacy coordination',
        'Direct family update upon visit completion',
      ],
      coverageOptions: ['hospital-only', 'full'],
      priceLabel: 'Custom / On Request',
      initiallyVisible: true,
    },
    {
      id: 'pkg-standard-5h',
      name: '5-Hour Standard Hospital Visit',
      category: 'hourly',
      durationOrScope: '5 Hours',
      tagline:
        'Support for longer visits involving multiple departments, tests and hospital formalities.',
      description:
        'Support for longer visits involving multiple departments, tests and hospital formalities.',
      highlights: [
        'Dedicated accompaniment across multiple OPD departments and labs',
        'Wheelchair coordination and continuous mobility support',
        'Billing, token management, and pharmacy navigation',
        'Doorstep pickup and return escort (for doorstep coverage)',
        'Post-visit documentation and summary compilation',
      ],
      coverageOptions: ['hospital-only', 'full'],
      // TODO: Re-enable only once backed by real CareQik booking data.
      popular: false,
      priceLabel: 'Custom / On Request',
      initiallyVisible: true,
    },
    {
      id: 'pkg-daycare-8h',
      name: '8-Hour Day Care / Minor Procedure',
      category: 'hourly',
      durationOrScope: '8 Hours',
      tagline:
        'Extended assistance during scheduled day-care procedures, tests or observation visits.',
      description:
        'Extended assistance during scheduled day-care procedures, tests or observation visits.',
      highlights: [
        'Day-care admission formalities and bed allotment support',
        'Attendant presence during pre- and post-procedure recovery',
        'Discharge summary clearance and billing counter coordination',
        'Pharmacy medicine collection and verified family handover',
      ],
      coverageOptions: ['hospital-only', 'full'],
      priceLabel: 'Custom / On Request',
      initiallyVisible: true,
    },
    {
      id: 'pkg-chemo',
      name: 'Chemotherapy Assistance Bundle',
      category: 'condition',
      durationOrScope: 'Condition-Specific',
      tagline:
        'Companion support for patients attending scheduled chemotherapy or radiation therapy visits.',
      description:
        'Companion support for patients attending scheduled chemotherapy or radiation therapy visits.',
      highlights: [
        'Chemotherapy day-care check-in and IV lounge seating support',
        'Assistance with hydration, comfort items, and gentle escort',
        'Liaison with hospital nursing station for attendant needs',
        'Safe doorstep transit and family briefing after infusion',
      ],
      coverageOptions: ['hospital-only', 'full'],
      priceLabel: 'Custom / On Request',
      initiallyVisible: true,
    },
    {
      id: 'pkg-physio',
      name: 'Physiotherapy Session Package',
      category: 'condition',
      durationOrScope: 'Session-Based Package',
      tagline:
        'Assistance with scheduled physiotherapy visits, including mobility support where needed.',
      description:
        'Assistance with scheduled physiotherapy visits, including mobility support where needed.',
      highlights: [
        'Careful support with walking aids, transfers, or wheelchair handling',
        'Punctual accompaniment to rehab clinic and therapy room',
        'Coordination with therapist regarding scheduled frequency',
        'Doorstep-to-doorstep safe return option',
      ],
      coverageOptions: ['hospital-only', 'full'],
      priceLabel: 'Custom / On Request',
      initiallyVisible: true,
    },
    {
      id: 'pkg-maternity',
      name: 'Maternity & Pregnancy Care',
      category: 'condition',
      durationOrScope: 'Condition-Specific',
      tagline:
        'Companion support for antenatal appointments, scans and routine maternity visits.',
      description:
        'Companion support for antenatal appointments, scans and routine maternity visits.',
      highlights: [
        'Assistance with ultrasound queue tokens and comfortable seating',
        'Sample collection line coordination and prescription pickup',
        'Attentive companion presence when family members are unavailable',
        'Gentle transit assistance to and from the hospital',
      ],
      coverageOptions: ['hospital-only', 'full'],
      priceLabel: 'Custom / On Request',
      initiallyVisible: true,
    },
    {
      id: 'pkg-extended-24h',
      name: '24-Hour Shift / Extended Support',
      category: 'hourly',
      durationOrScope: '24 Hours',
      tagline:
        'Extended non-clinical companion assistance during hospital admissions, subject to agreed coverage and availability.',
      description:
        'Extended non-clinical companion assistance during hospital admissions, subject to agreed coverage and availability.',
      highlights: [
        '24-hour companion rotation by verified attendants',
        'Assistance with non-clinical bedside needs and attendant calls',
        'Coordination for emergency medicine procurement from hospital pharmacy',
        'Regular progress briefings sent to designated family members',
      ],
      coverageOptions: ['hospital-only'],
      additionalNotes: 'Subject to agreed staffing and coordinator availability.',
      priceLabel: 'Custom / On Request',
      initiallyVisible: false,
    },
    {
      id: 'pkg-pediatric',
      name: 'Pediatric Vaccination Schedule',
      category: 'condition',
      durationOrScope: 'Schedule-Based Package',
      tagline:
        'Companion support for children attending scheduled vaccination appointments.',
      description:
        'Companion support for children attending scheduled vaccination appointments.',
      highlights: [
        'Clinic token management and pediatrician queue navigation',
        'Support with registration cards and vaccination records',
        'Gentle reassurance and accompaniment for young families',
      ],
      coverageOptions: ['hospital-only', 'full'],
      priceLabel: 'Custom / On Request',
      initiallyVisible: false,
    },
  ] as ServicePackage[],

  get packages(): ServicePackage[] {
    return this.carePackages;
  },

  // Why Choose CareQik (4 pillars)
  whyChooseCareQik: [
    {
      id: 'personal-coordination',
      title: 'Personal Care Coordination',
      description:
        "Support is organized around the patient's visit requirements and selected package.",
      iconName: 'ClipboardCheck',
    },
    {
      id: 'handpicked-coordinators',
      title: 'Handpicked Coordinators',
      description:
        'Our operations team reviews each booking and assigns an appropriate available coordinator.',
      iconName: 'UserCheck',
    },
    {
      id: 'clear-communication',
      title: 'Clear Family Communication',
      description:
        'Families receive updates at important stages of the hospital visit through the available communication channels.',
      iconName: 'MessageSquareText',
    },
    {
      id: 'flexible-assistance',
      title: 'Flexible Assistance',
      description:
        'Choose hospital-only support or doorstep assistance based on the service required.',
      iconName: 'SlidersHorizontal',
    },
  ] as WhyChooseItem[],

  // Illustrative Visit Timeline (isDemo: true — never imply live GPS tracking or live patient data)
  demoTimeline: {
    isDemo: true,
    demoLabel: 'Illustrative Visit Timeline',
    disclaimer:
      'Example milestones and timestamps are illustrative. CareQik provides updates at agreed stages of the visit; this is not live GPS tracking.',
    steps: [
      {
        stepNumber: 1,
        title: '01 — Care Coordinator Assigned',
        description: 'Your Care Coordinator has been confirmed for the scheduled visit.',
        status: 'completed',
        timestamp: '08:45 AM',
      },
      {
        stepNumber: 2,
        title: '02 — Arrived at Pickup Location',
        description: 'Your coordinator has arrived at the agreed pickup location.',
        status: 'completed',
        timestamp: '09:10 AM',
      },
      {
        stepNumber: 3,
        title: '03 — On the Way to Hospital',
        description: 'The patient is on the way to the hospital with the arranged assistance.',
        status: 'completed',
        timestamp: '09:25 AM',
      },
      {
        stepNumber: 4,
        title: '04 — Hospital Assistance in Progress',
        description: 'Your coordinator is helping with the tasks included in the selected package.',
        status: 'active',
        timestamp: 'Current Stage — Illustrative',
      },
      {
        stepNumber: 5,
        title: '05 — Service Completed',
        description:
          'The agreed assistance has been completed. Return assistance is provided for eligible doorstep packages.',
        status: 'upcoming',
        timestamp: 'Est. 01:30 PM',
      },
    ],
  } as DemoTimelineConfig,

  // Sample Report Preview (isDemo: true — illustrative summary preview)
  sampleReportPreview: {
    isDemo: true,
    label: 'Sample Report Preview',
    disclaimer:
      'Sample report preview. Actual reports contain details based on the selected service and information available and authorized for sharing.',
    fields: [
      { label: 'Visit Date', value: '14 October 2026' },
      { label: 'Service Selected', value: '5-Hour Standard Hospital Visit' },
      { label: 'Care Coordinator', value: 'Sample Coordinator' },
      { label: 'Completion Status', value: 'Visit Completed' },
      {
        label: 'Assistance Provided',
        value: 'OPD registration, ECG queue coordination, billing assistance and pharmacy collection.',
      },
      {
        label: "Doctor's Instructions & Documents",
        value:
          'Follow-up information and relevant documents shared during the visit, subject to patient/family authorization and hospital policy.',
      },
      {
        label: 'Next Follow-Up',
        value: 'As advised by the treating doctor, where applicable.',
      },
    ],
  } as SampleReportPreviewConfig,

  // Trust Pillars (4 operational items — approvedForPublicDisplay: false until client confirms wording)
  trustPillars: [
    {
      id: 'pillar-verification',
      title: 'Coordinator Verification',
      description:
        'CareQik implements a defined multi-tier verification process distinguishing business registration, government photo ID validation, and local police verification checks prior to active coordinator dispatch.',
      icon: 'Shield',
      approvedForPublicDisplay: false,
    },
    {
      id: 'pillar-dispatch',
      title: 'Centralized Operations Dispatch',
      description:
        'Our operations desk monitors every assigned visit, assisting coordinators with hospital queue coordination and proactively addressing schedule delays.',
      icon: 'Headset',
      approvedForPublicDisplay: false,
    },
    {
      id: 'pillar-consent',
      title: 'Consent & Hospital Paperwork Support',
      description:
        'Coordinators assist with administrative document submission and non-clinical paperwork strictly under explicit patient and family consent and subject to individual hospital regulations.',
      icon: 'FileCheck',
      approvedForPublicDisplay: false,
    },
    {
      id: 'pillar-summary',
      title: 'Post-Visit Summary',
      description:
        'A consolidated summary of appointment notes, diagnostic receipts, and doctor-advised follow-up dates is provided to help families keep records organized.',
      icon: 'ClipboardList',
      approvedForPublicDisplay: false,
    },
  ] as TrustPillar[],

  // Verification Modal & Business Credentials Config
  verificationModal: {
    title: 'CareQik Certifications & Approvals',
    subtitle: 'Explore the certifications, registrations and approvals held by CareQik.',
    // Official business registrations and certificates (empty until client supplies approved documents)
    credentials: [] as BusinessCredential[],
    additionalVerificationNote: 'For additional verification details, please contact the CareQik team.',
    privacyNote:
      'To protect confidentiality and prevent unauthorized reproduction, certificate scans and staff identity documents are not publicly displayed on the website.',
    whatsAppCtaMessage:
      "Hello CareQik Team, I have a question about CareQik's certifications, registrations, and verification details.",
  } as VerificationModalConfig,

  // Backward-compatible alias
  get verificationModalContent(): VerificationModalConfig {
    return this.verificationModal;
  },

  // Gated / Optional Collections:
  // Must remain empty until genuine approved items are supplied by CareQik.
  coordinators: [] as CoordinatorProfile[],
  testimonials: [] as Testimonial[],

  // Health Guides (3 editorial previews, all marked status: "draft")
  healthGuides: [
    {
      id: 'guide-opd-checklist',
      title: 'Preparing for a Hospital OPD Visit: A Simple Checklist',
      category: 'Hospital Visit Guide',
      readTime: '4 min read',
      excerpt:
        'Key documents to organize, fasting lab test considerations, medication schedules, and tips for comfortable transit before heading to a multi-specialty hospital.',
      status: 'draft',
      slug: 'preparing-hospital-opd-visit-checklist',
      publishedDate: 'Draft Preview',
    },
    {
      id: 'guide-parents-long-distance',
      title: 'Arranging Hospital Visits for Parents When You Live Away',
      category: 'Family Care',
      readTime: '5 min read',
      excerpt:
        'Practical approaches for remote children and NRI families to ensure elderly parents receive dependable hospital accompaniment without feeling overwhelmed.',
      status: 'draft',
      slug: 'arranging-hospital-visits-parents-living-away',
      publishedDate: 'Draft Preview',
    },
    {
      id: 'guide-companion-service',
      title: 'What to Expect from a Hospital Companion Service',
      category: 'CareQik Guide',
      readTime: '4 min read',
      excerpt:
        'How professional hospital coordinators assist with queues, mobility support, and documentation while maintaining clear boundaries regarding clinical care.',
      status: 'draft',
      slug: 'what-to-expect-hospital-companion-service',
      publishedDate: 'Draft Preview',
    },
  ] as HealthGuide[],

  // FAQs (all 10 approved questions with clear, accurate, non-clinical answers)
  faqs: [
    {
      id: 'faq-1',
      question: 'How can I book a Care Coordinator?',
      answer:
        'You can submit a booking request through our online care form or by contacting our team via WhatsApp. Share the patient’s appointment details, hospital destination, date, and any mobility needs. Our operations team will review your request and confirm coordinator availability.',
      category: 'Booking & Process',
    },
    {
      id: 'faq-2',
      question: 'Can I book assistance for my parents or another family member?',
      answer:
        'Yes. Many of our bookings are made by children living in different cities or abroad for their elderly parents. You can coordinate all booking arrangements, provide special instructions, and receive milestone updates directly on your phone.',
      category: 'Family Care',
    },
    {
      id: 'faq-3',
      question: 'Are Care Coordinators police-verified?',
      answer:
        'CareQik follows a defined verification process including government identity validation and background checks for coordinators prior to deployment. Specific verified credential documentation can be confirmed through our operations desk.',
      category: 'Trust & Safety',
    },
    {
      id: 'faq-4',
      question: 'Can you arrange wheelchair or other mobility assistance?',
      answer:
        'Yes, subject to package selection and hospital facility availability. When booking, please indicate whether wheelchair or transfer assistance is required so we can pair your family with a coordinator experienced in mobility support.',
      category: 'Mobility & Support',
    },
    {
      id: 'faq-5',
      question: 'Can CareQik assist patients who need special attention?',
      answer:
        'Coordinators can provide attentive accompaniment, gentle patience, and constant supervision for patients experiencing anxiety, mild memory impairment, or sensory difficulties, subject to coordinator suitability. However, please note that CareQik does not provide medical nursing or specialized clinical interventions.',
      category: 'Special Assistance',
    },
    {
      id: 'faq-6',
      question: 'Will my family receive updates during the visit?',
      answer:
        'Yes. Families stay informed at key stages of the visit through designated communication channels such as WhatsApp. Please note that the website timeline is an illustrative preview of the milestone communication experience, not a live satellite GPS tracker.',
      category: 'Communication',
    },
    {
      id: 'faq-7',
      question: 'Can a Care Coordinator handle hospital registration and paperwork?',
      answer:
        'Coordinators assist with administrative steps such as standing in registration lines, taking tokens, moving between diagnostic counters, and collecting pharmacy receipts, with the patient’s or family’s consent and subject to hospital rules. Coordinators do not make medical decisions or sign legal consent on your behalf.',
      category: 'Hospital Procedures',
    },
    {
      id: 'faq-8',
      question: 'What happens if the hospital visit takes longer than expected?',
      answer:
        'Hospital delays are common. If your doctor’s OPD runs late or test queues take extra time, your Care Coordinator remains with the patient whenever feasible, with additional time handled according to the agreed hourly extension terms.',
      category: 'Visit Duration',
    },
    {
      id: 'faq-9',
      question: 'Can I reschedule or cancel a booking?',
      answer:
        'Bookings can be rescheduled or cancelled in accordance with CareQik’s booking and cancellation policy. Please notify our operations desk as early as possible so coordinator schedules can be adjusted.',
      category: 'Booking Policies',
    },
    {
      id: 'faq-10',
      question: 'Does CareQik provide medical treatment?',
      answer:
        'No. CareQik is strictly a non-clinical medical companion, hospital navigation, and administrative support service. All clinical evaluations, prescriptions, diagnoses, and medical decisions remain exclusively the responsibility of licensed healthcare providers.',
      category: 'Service Scope',
    },
  ] as FaqItem[],
};

export default siteConfig;
