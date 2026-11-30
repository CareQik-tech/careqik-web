import type { LegalPolicyId } from "./legal";

/**
 * Navigation & Footer Link Types
 */
export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface FooterLegalLinkItem {
  id: LegalPolicyId;
  label: string;
}
