/**
 * CareQik Core Domain Types
 * Shared TypeScript models for public service catalog, landing sections, and portal schemas.
 */

export type PackageCategory = "hourly" | "admission" | "condition";

export type PublishStatus = "draft" | "approved";

export interface ServicePackage {
  id: string;
  name: string;
  category: PackageCategory;
  durationOrScope: string;
  tagline: string;
  description: string;
  originalPrice: string;
  discountedPrice: string;
  discountBadge?: string;
  badge?: string;
  includesDoorstep?: boolean;
  highlights?: string[];
  additionalNotes?: string;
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
  steps: MilestoneStep[];
}

export interface BusinessCredential {
  id: string;
  name: string;
  issuingAuthority: string;
  referenceNumber?: string;
  validityOrStatus?: string;
  categoryNote?: string;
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
  platform: "instagram" | "twitter" | "linkedin";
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

/**
 * Canonical Portal / App Domain Schemas
 * Shared across src/mocks/, src/services/, and src/pages/ for future Supabase integration.
 */
export interface CarePackage {
  id: string;
  title: string;
  category: string;
  price: number;
  durationDays: number;
  includesNurseVisit: boolean;
  summary: string;
  features: string[];
}

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface CareBooking {
  id: string;
  packageId: string;
  packageTitle: string;
  patientName: string;
  patientAge: number;
  phone: string;
  address: string;
  scheduledDate: string;
  timeSlot: string;
  status: BookingStatus;
  totalAmount: number;
}

export type CreateBookingInput = Omit<CareBooking, "id" | "status">;

export interface VisitVitals {
  bloodPressure: string;
  heartRate: number;
  spo2: number;
  temperature: string;
}

export interface VisitReport {
  id: string;
  bookingId: string;
  patientName: string;
  nurseName: string;
  visitDate: string;
  vitals: VisitVitals;
  notes: string;
  nextVisitDate: string | null;
}

export interface OtpSendResponse {
  success: boolean;
  message: string;
  phone: string;
}

export interface OtpVerifyResponse {
  success: boolean;
  token: string;
  user: {
    phone: string;
  };
}
