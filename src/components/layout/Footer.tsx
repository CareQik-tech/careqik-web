import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Mail, Phone, MapPin, Compass, Clock, Info } from "lucide-react";
import { CareQikLogo } from "../ui/CareQikLogo";
import { Container } from "../ui/Container";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import {
  FOOTER_LEGAL_LINKS,
  PRIMARY_NAV_LINKS,
  resolveLegalPolicyFromLocation,
} from "../../data/navigation";
import { FOOTER_DATA } from "../../data/footer";
import { scrollToSection } from "../../utils/scrollToSection";
import { siteConfig } from "../../config/siteConfig";
import type { LegalPolicyId } from "../../types/legal";

// Lazy-load LegalPolicyModal + full v2.0 policy texts on demand to keep initial entry lean
const LegalPolicyModal = lazy(() => import("../modals/LegalPolicyModal"));

const renderSocialIcon = (platform: string) => {
  switch (platform) {
    case "instagram":
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "twitter":
      return (
        <svg
          className="w-4 h-4 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
    default:
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
  }
};

/**
 * Application Footer
 * Balanced 4-column desktop grid, Quick Links smooth scrolling, verified contact links,
 * v2.0 Legal Policy modal wiring with URL synchronization, neutral-grey disclaimer, and copyright bar.
 */
export const Footer: React.FC = () => {
  const contact = siteConfig.brand.contact;
  const configuredSocials = siteConfig.socials.filter((s) => s.isConfigured);
  const whatsappUrl = siteConfig.getWhatsAppUrl();
  const shouldReduceMotion = useReducedMotion();

  const [activePolicyId, setActivePolicyId] = useState<LegalPolicyId | null>(
    () => resolveLegalPolicyFromLocation()
  );
  const [hasLoadedPolicyModal, setHasLoadedPolicyModal] = useState(
    () => resolveLegalPolicyFromLocation() !== null
  );
  const previousUrlRef = useRef<string>("/");

  useEffect(() => {
    const syncPolicyFromUrl = () => {
      const resolved = resolveLegalPolicyFromLocation();
      if (resolved !== null) {
        setHasLoadedPolicyModal(true);
      }
      setActivePolicyId(resolved);
    };

    window.addEventListener("popstate", syncPolicyFromUrl);
    window.addEventListener("hashchange", syncPolicyFromUrl);
    return () => {
      window.removeEventListener("popstate", syncPolicyFromUrl);
      window.removeEventListener("hashchange", syncPolicyFromUrl);
    };
  }, []);

  const handleOpenPolicy = useCallback((policyId: LegalPolicyId) => {
    if (resolveLegalPolicyFromLocation() === null) {
      previousUrlRef.current =
        window.location.pathname +
        window.location.search +
        window.location.hash;
    }
    setHasLoadedPolicyModal(true);
    setActivePolicyId(policyId);
    const targetUrl = `/${policyId}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({ legalPolicy: policyId }, "", targetUrl);
    }
  }, []);

  const handleSelectPolicy = useCallback((policyId: LegalPolicyId) => {
    setHasLoadedPolicyModal(true);
    setActivePolicyId(policyId);
    const targetUrl = `/${policyId}`;
    if (window.location.pathname !== targetUrl) {
      window.history.replaceState({ legalPolicy: policyId }, "", targetUrl);
    }
  }, []);

  const handleClosePolicy = useCallback(() => {
    setActivePolicyId(null);
    if (resolveLegalPolicyFromLocation() !== null) {
      window.history.replaceState(null, "", previousUrlRef.current || "/");
    }
  }, []);

  return (
    <footer className="bg-white border-t border-slate-200/80 pt-12 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-10">
      <Container>
        {/* Content-proportioned 4-Column Grid (~31.25% / 18% / 25% / 25.75%) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.72fr)_minmax(0,1fr)_minmax(0,1.03fr)] gap-x-8 lg:gap-x-10 gap-y-8 sm:gap-y-10">
          {/* Column 1: Brand */}
          <div className="min-w-0 flex flex-col">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("top", {
                  reducedMotion: Boolean(shouldReduceMotion),
                });
              }}
              aria-label="CareQik Home"
              className="inline-flex items-center self-start rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
            >
              <CareQikLogo size="md" />
            </a>

            <p className="mt-4 text-[14px] leading-[1.6] text-[#475569] max-w-[30ch]">
              {FOOTER_DATA.brandDescription}
            </p>

            {configuredSocials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {configuredSocials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`CareQik on ${social.label}`}
                    title={`CareQik on ${social.label}`}
                    className="w-10 h-10 rounded-xl border border-slate-200/80 bg-white hover:bg-[#14C38E]/10 hover:border-[#14C38E] text-[#475569] hover:text-[#0F172A] flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
                  >
                    {renderSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="min-w-0">
            <h3 className="text-[13.5px] font-semibold tracking-[0.01em] text-[#0F172A] mb-3.5 sm:mb-4">
              {FOOTER_DATA.headings.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-[14px] leading-[1.55] font-normal text-[#475569]">
              {PRIMARY_NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.sectionId, {
                        reducedMotion: Boolean(shouldReduceMotion),
                      });
                    }}
                    className="inline-flex items-center py-0.5 text-[#475569] hover:text-[#0B7A58] transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div className="min-w-0">
            <h3 className="text-[13.5px] font-semibold tracking-[0.01em] text-[#0F172A] mb-3.5 sm:mb-4">
              {FOOTER_DATA.headings.contact}
            </h3>
            <ul className="space-y-2.5 text-[14px] leading-[1.55] font-normal text-[#475569]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 py-0.5 text-[#0F172A] hover:text-[#0B7A58] font-medium transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-[15px] h-[15px] block shrink-0 text-[#0B7A58]" />
                  <span>{FOOTER_DATA.whatsappLabel}</span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-center gap-2.5 py-0.5 text-[#475569] hover:text-[#0B7A58] transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <Mail
                    className="w-4 h-4 shrink-0 text-[#64748B] group-hover:text-[#0B7A58] transition-colors duration-150"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>{contact.email}</span>
                </a>
              </li>

              {contact.isPhoneConfigured && contact.phone && (
                <li>
                  <a
                    href={contact.phoneHref}
                    className="group inline-flex items-center gap-2.5 py-0.5 text-[#475569] hover:text-[#0B7A58] transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 whitespace-nowrap tabular-nums"
                  >
                    <Phone
                      className="w-4 h-4 shrink-0 text-[#64748B] group-hover:text-[#0B7A58] transition-colors duration-150"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span>{contact.phone}</span>
                  </a>
                </li>
              )}

              {contact.isAddressConfigured && contact.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 shrink-0 mt-[3px] text-[#64748B]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>Address: {contact.address}</span>
                </li>
              )}

              {contact.isServiceLocationsConfigured &&
                contact.serviceLocations && (
                  <li className="flex items-start gap-2.5">
                    <Compass
                      className="w-4 h-4 shrink-0 mt-[3px] text-[#64748B]"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span>Locations: {contact.serviceLocations}</span>
                  </li>
                )}

              {contact.isBusinessHoursConfigured && contact.businessHours && (
                <li className="inline-flex items-center gap-2.5">
                  <Clock
                    className="w-4 h-4 shrink-0 text-[#64748B]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>Hours: {contact.businessHours}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Legal Links */}
          <div className="min-w-0">
            <h3 className="text-[13.5px] font-semibold tracking-[0.01em] text-[#0F172A] mb-3.5 sm:mb-4">
              {FOOTER_DATA.headings.legal}
            </h3>
            <ul className="space-y-2.5 text-[14px] leading-[1.55] font-normal text-[#475569]">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenPolicy(item.id);
                    }}
                    className="inline-flex items-center py-0.5 text-[#475569] hover:text-[#0B7A58] transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Neutral-Grey Service Disclaimer */}
        <div className="mt-8 sm:mt-10 rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-2.5">
          <Info
            className="w-4 h-4 shrink-0 mt-[3px] text-[#64748B] stroke-[1.85]"
            aria-hidden="true"
          />
          <p className="text-[12.5px] sm:text-[13px] leading-[1.6] text-[#475569]">
            <strong className="font-semibold text-[#0F172A]">
              {FOOTER_DATA.serviceDisclaimerTitle}
            </strong>{" "}
            {FOOTER_DATA.serviceDisclaimer}
          </p>
        </div>

        {/* Bottom Copyright & Service Tagline Row */}
        <div className="mt-6 sm:mt-7 pt-5 sm:pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 text-[12.5px] sm:text-[13px] leading-[1.5] text-[#64748B]">
          <p>{FOOTER_DATA.copyright}</p>
          <p>{FOOTER_DATA.serviceTagline}</p>
        </div>
      </Container>

      {hasLoadedPolicyModal && (
        <Suspense fallback={null}>
          <LegalPolicyModal
            activePolicyId={activePolicyId}
            onSelectPolicy={handleSelectPolicy}
            onClose={handleClosePolicy}
          />
        </Suspense>
      )}
    </footer>
  );
};

export default Footer;
