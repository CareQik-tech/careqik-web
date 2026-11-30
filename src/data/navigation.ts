import type { LegalPolicyId } from "../types/legal";
import type { FooterLegalLinkItem, NavLinkItem } from "../types/navigation";

/**
 * Primary navigation anchors shared by the sticky Navbar (desktop + mobile drawer)
 * and Footer Quick Links.
 */
export const PRIMARY_NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Home", href: "#top", sectionId: "top" },
  { label: "Care Options", href: "#care-options", sectionId: "care-options" },
  { label: "About Us", href: "#about", sectionId: "about" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

export const NAVBAR_BOOK_CTA_LABEL = "Book a Visit";

/**
 * Footer Legal Policy items wired directly to LegalPolicyModal and direct URLs.
 */
export const FOOTER_LEGAL_LINKS: readonly FooterLegalLinkItem[] = [
  { id: "privacy-policy", label: "Privacy Policy" },
  { id: "terms-and-conditions", label: "Terms & Conditions" },
  { id: "cancellation-refund-policy", label: "Cancellation & Refund Policy" },
] as const;

/**
 * Resolves a legal policy deep-link from the URL path or hash without importing
 * the full policy bodies in the initial bundle.
 */
export const resolveLegalPolicyFromLocation = (): LegalPolicyId | null => {
  if (typeof window === "undefined") return null;

  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, "");
  const cleanHash = window.location.hash.replace(/^#/, "");

  const pathMatch = FOOTER_LEGAL_LINKS.find((link) => link.id === cleanPath);
  if (pathMatch) return pathMatch.id;

  const hashMatch = FOOTER_LEGAL_LINKS.find((link) => link.id === cleanHash);
  return hashMatch ? hashMatch.id : null;
};
