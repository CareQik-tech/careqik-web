/**
 * CareQik Domain Types
 * Shared TypeScript definitions for service packages, booking state, credentials, and guides.
 */

export type PackageCategory = "hourly" | "condition";

export type CoverageType = "full" | "hospital-only";

export type PublishStatus = "draft" | "approved";

export interface ServicePackage {
  id: string;
  name: string;
  category: PackageCategory;
  durationOrScope: string;
  tagline: string;
  description: string;
  highlights: string[];
  coverageOptions: CoverageType[];
  additionalNotes?: string;
  popular?: boolean;
  badge?: string;
  priceLabel: string;
  initiallyVisible: boolean;
}

export interface BookingFormState {
  bookingFor: "self" | "family";
  patientName: string;
  patientAge: string;
  patientGender: string;
  patientPhone: string;
  packageId: string;
  coverage: CoverageType;
  medicalReason: string;
  medicationsAndAllergies: string;
  mobilityNeeds: string[];
  behavioralNotes: string[];
  genderPreference: "Any" | "Female" | "Male";
  legalConsentAccepted: boolean;
}

export interface QuickTrustItem {
  id: string;
  title: string;
  description: string;
  iconName?: string;
}

export interface AudienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  detail?: string;
  iconName?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName?: string;
}

export interface MilestoneStep {
  stepNumber: number;
  title: string;
  description: string;
  status: "completed" | "active" | "upcoming";
  timestamp: string;
}

export interface DemoTimelineConfig {
  isDemo: true;
  demoLabel: string;
  disclaimer: string;
  steps: MilestoneStep[];
}

export interface SampleReportPreviewConfig {
  isDemo: true;
  label: string;
  disclaimer: string;
  fields: { label: string; value: string }[];
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  icon?: string;
  approvedForPublicDisplay: boolean;
}

export interface BusinessCredential {
  id: string;
  name: string; // Certificate or registration name
  issuingAuthority: string; // Issuing organization or authority
  referenceNumber?: string; // Optional — only if appropriate to disclose
  validityOrStatus?: string; // Optional — where applicable
  categoryNote?: string; // Optional — factual classification strictly matching the document, never overstated
  approvedForPublicDisplay: boolean;
}

export interface VerificationModalConfig {
  title: string;
  subtitle: string;
  credentials: BusinessCredential[];
  additionalVerificationNote: string;
  privacyNote: string;
  whatsAppCtaMessage: string;
}

export interface VerificationModalContent {
  title: string;
  businessCredentials: {
    label: string;
    statusText: string;
    note: string;
  };
  coordinatorVerification: {
    title: string;
    points: string[];
  };
  privacyStatement: string;
  whatsAppCtaMessage: string;
}

export interface CoordinatorProfile {
  id: string;
  name: string;
  experience: string;
  languages: string[];
  photoUrl?: string;
  verificationStatus?: string;
  approvedForPublicDisplay: boolean;
}

export interface Testimonial {
  id: string;
  customerName: string;
  serviceUsed: string;
  feedback: string;
  photoUrl?: string;
  approvedForPublicDisplay: boolean;
}

export interface HealthGuide {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  status: PublishStatus;
  slug?: string;
  publishedDate?: string;
}

export interface SocialLink {
  platform: 'instagram' | 'twitter' | 'linkedin';
  label: string;
  url: string;
  isConfigured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}
