import React from "react";
import {
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Compass,
  Clock,
} from "lucide-react";
import { CareQikLogo } from "../ui/CareQikLogo";
import { siteConfig } from "../../config/siteConfig";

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
 * Multi-column navigation, verified contact information, and mandatory non-clinical service disclaimer.
 */
export const Footer: React.FC = () => {
  const contact = siteConfig.brand.contact;
  const socials = siteConfig.socials;
  const configuredSocials = socials.filter((s) => s.isConfigured);
  const whatsappUrl = siteConfig.getWhatsAppUrl();

  const legalLinks = [
    {
      label: "Privacy Policy",
      url: contact.privacyPolicyUrl,
      isConfigured: contact.isLegalConfigured,
    },
    {
      label: "Terms & Conditions",
      url: contact.termsUrl,
      isConfigured: contact.isLegalConfigured,
    },
    {
      label: "Cancellation & Refund Policy",
      url: contact.refundPolicyUrl,
      isConfigured: contact.isLegalConfigured,
    },
  ];

  return (
    <footer className="bg-white border-t border-border-hairline pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        {/* Top Multi-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-border-hairline">
          {/* Column 1: Brand & Socials (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col">
            <a
              href="#top"
              aria-label="CareQik Home"
              className="inline-flex items-center"
            >
              <CareQikLogo size="md" />
            </a>

            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed max-w-xs">
              Making hospital visits easier for you and your loved ones.
            </p>

            {/* Social Icons Row (Rendered ONLY when live social profiles are configured) */}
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
                    className="w-10 h-10 rounded-lg border border-border-hairline bg-white hover:bg-brand-green/10 hover:border-brand-green text-slate-600 hover:text-navy flex items-center justify-center transition-colors"
                  >
                    {renderSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-[15px] text-slate-600">
              {[
                { label: "Home", href: "#top" },
                { label: "Care Options", href: "#care-options" },
                { label: "About Us", href: "#about" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-slate-600 hover:text-navy transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60 rounded py-0.5"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-brand-green opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-out shrink-0"
                      aria-hidden="true"
                    />
                    <span className="group-hover:translate-x-1 transition-transform duration-200 ease-out">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Information (lg:col-span-4) */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] text-slate-600">
              {/* WhatsApp */}
              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-brand-green shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center text-navy font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60 rounded"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform duration-200 ease-out">
                    Chat on WhatsApp
                  </span>
                </a>
              </li>

              {/* Email */}
              <li className="group/item flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-slate-400 group-hover/item:text-brand-green shrink-0 transition-colors duration-200"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-center hover:text-navy transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60 rounded"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform duration-200 ease-out">
                    {contact.email}
                  </span>
                </a>
              </li>

              {/* Phone */}
              {contact.isPhoneConfigured && contact.phone && (
                <li className="group/item flex items-center gap-2.5">
                  <Phone
                    className="w-4 h-4 text-slate-400 group-hover/item:text-brand-green shrink-0 transition-colors duration-200"
                    aria-hidden="true"
                  />
                  <a
                    href={contact.phoneHref}
                    className="group inline-flex items-center hover:text-navy transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60 rounded"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200 ease-out">
                      {contact.phone}
                    </span>
                  </a>
                </li>
              )}

              {/* Address (Rendered ONLY if confirmed) */}
              {contact.isAddressConfigured && contact.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Address: {contact.address}</span>
                </li>
              )}

              {/* Service Locations (Rendered ONLY if confirmed) */}
              {contact.isServiceLocationsConfigured && contact.serviceLocations && (
                <li className="flex items-start gap-2.5">
                  <Compass
                    className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Locations: {contact.serviceLocations}</span>
                </li>
              )}

              {/* Business Hours (Rendered ONLY if confirmed) */}
              {contact.isBusinessHoursConfigured && contact.businessHours && (
                <li className="flex items-center gap-2.5">
                  <Clock
                    className="w-4 h-4 text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Hours: {contact.businessHours}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Legal Links (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy">
              Legal
            </h3>
            <ul className="mt-4 space-y-2 text-[15px] text-slate-600">
              {legalLinks.map((item) => (
                <li key={item.label}>
                  {item.isConfigured ? (
                    <a
                      href={item.url}
                      className="group inline-flex items-center gap-2 text-slate-600 hover:text-navy transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60 rounded py-0.5"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-brand-green opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-out shrink-0"
                        aria-hidden="true"
                      />
                      <span className="group-hover:translate-x-1 transition-transform duration-200 ease-out">
                        {item.label}
                      </span>
                    </a>
                  ) : (
                    <span
                      title="Policy document pending official publication"
                      className="text-slate-500 hover:text-slate-700 cursor-default"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Disclaimer Strip */}
        <div className="py-6 border-b border-border-hairline">
          <p className="text-sm text-slate-600 leading-relaxed">
            <span className="font-semibold text-navy">
              Service Disclaimer:{" "}
            </span>
            {siteConfig.serviceDisclaimer}
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© 2026 CareQik. All rights reserved.</p>
          <p>Hospital Companion &amp; Navigation Support</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
