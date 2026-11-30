/**
 * Legal Policy Reader Types
 * Structured TypeScript definitions backing CareQik v2.0 Legal Policies.
 */

export type LegalPolicyId =
  | "privacy-policy"
  | "terms-and-conditions"
  | "cancellation-refund-policy";

export interface LegalBulletItem {
  label?: string;
  text: string;
  subItems?: readonly { label?: string; text: string }[];
}

export interface LegalTable {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

export type LegalContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "bullets"; items: readonly LegalBulletItem[] }
  | { type: "table"; table: LegalTable };

export interface LegalPolicySection {
  id: string;
  heading: string;
  blocks: readonly LegalContentBlock[];
  plainEnglishSummary: string;
}

export interface LegalPolicyDocument {
  id: LegalPolicyId;
  slug: string;
  shortLabel: string;
  title: string;
  effectiveDate: string;
  version: string;
  versionBadge: string;
  company: string;
  addressLabel: string;
  registeredAddress: string;
  website: string;
  contactLabel: string;
  officialContact: string;
  sections: readonly LegalPolicySection[];
}
