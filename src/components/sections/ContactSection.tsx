import React from "react";
import { Mail, Phone } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { KineticButton } from "../ui/KineticButton";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { CONTACT_SECTION_DATA } from "../../data/contact";
import { siteConfig } from "../../config/siteConfig";

/**
 * Contact Section ("Get in Touch")
 * Three direct communication cards (WhatsApp, Voice Call, Email) with
 * baseline-aligned standalone contact links and separated channel numbers via siteConfig.
 */
export const ContactSection: React.FC = () => {
  const contact = siteConfig.contact;

  const email = contact.email;
  const emailHref = `mailto:${email}`;
  const phoneHref = contact.phoneHref;
  const whatsappUrl = siteConfig.getWhatsAppUrl(
    CONTACT_SECTION_DATA.whatsappMessage
  );

  return (
    <section
      id="contact"
      className="bg-surface-subtle border-t border-border-hairline py-12 sm:py-14 lg:pt-12 lg:pb-16 scroll-mt-[73px] sm:scroll-mt-[77px]"
    >
      <Container>
        <FadeIn className="max-w-2xl">
          <SectionEyebrow>{CONTACT_SECTION_DATA.eyebrow}</SectionEyebrow>

          <h2 className="max-w-[26ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
            {CONTACT_SECTION_DATA.heading}
          </h2>

          <p className="mt-3.5 max-w-[58ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65] [text-wrap:balance]">
            {CONTACT_SECTION_DATA.description}
          </p>
        </FadeIn>

        <StaggerContainer className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {/* Card 1: WhatsApp Us */}
          <StaggerItem className="h-full">
            <div className="flex flex-col h-full rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-slate-300 hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]">
              <div className="w-11 h-11 rounded-xl bg-[#14C38E]/12 text-[#0B7A58] flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-[19px] h-[19px] block shrink-0" />
              </div>

              <h3 className="mt-4 text-[19px] sm:text-[20px] font-semibold text-[#0F172A] leading-snug">
                {CONTACT_SECTION_DATA.whatsappCard.title}
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                {CONTACT_SECTION_DATA.whatsappCard.description}
              </p>

              <div className="mt-auto pt-4 border-t border-slate-100">
                <KineticButton
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  leadingIcon={
                    <WhatsAppIcon className="w-[18px] h-[18px] block shrink-0 text-[#0F172A]" />
                  }
                  className="w-full min-h-[46px] px-5 rounded-xl text-[14.5px] font-semibold [&>span]:gap-2.5 hover:bg-[#14C38E]/90 shadow-2xs"
                >
                  {CONTACT_SECTION_DATA.whatsappCard.ctaLabel}
                </KineticButton>
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: Call Us */}
          <StaggerItem className="h-full">
            <div className="flex flex-col h-full rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-slate-300 hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]">
              <div className="w-11 h-11 rounded-xl bg-[#FF7F3F]/12 text-[#B84A14] flex items-center justify-center shrink-0">
                <Phone
                  className="w-5 h-5 shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 text-[19px] sm:text-[20px] font-semibold text-[#0F172A] leading-snug">
                {CONTACT_SECTION_DATA.callCard.title}
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                {CONTACT_SECTION_DATA.callCard.descriptionPrefix}
                {contact.phone}
                {CONTACT_SECTION_DATA.callCard.descriptionSuffix}
              </p>

              {contact.isPhoneConfigured && contact.phone && (
                <div className="mt-auto pt-3.5">
                  <a
                    href={phoneHref}
                    className="inline-flex items-center text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] underline-offset-4 hover:text-[#FF7F3F] hover:underline transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
                  >
                    {contact.phone}
                  </a>
                </div>
              )}

              <div
                className={`${
                  contact.isPhoneConfigured && contact.phone
                    ? "mt-4"
                    : "mt-auto"
                } pt-4 border-t border-slate-100`}
              >
                <a
                  href={phoneHref}
                  className="w-full min-h-[46px] px-5 rounded-xl bg-white border border-[#FF7F3F]/60 text-[#0F172A] hover:bg-[#FFF1E9]/75 hover:border-[#FF7F3F] active:scale-[0.98] text-[14.5px] font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                >
                  <Phone
                    className="w-[18px] h-[18px] shrink-0 text-[#FF7F3F]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>{CONTACT_SECTION_DATA.callCard.ctaLabel}</span>
                </a>
              </div>
            </div>
          </StaggerItem>

          {/* Card 3: Email Us */}
          <StaggerItem className="h-full">
            <div className="flex flex-col h-full rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-slate-300 hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]">
              <div className="w-11 h-11 rounded-xl bg-[#0F172A]/[0.06] text-[#0F172A] flex items-center justify-center shrink-0">
                <Mail
                  className="w-5 h-5 shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 text-[19px] sm:text-[20px] font-semibold text-[#0F172A] leading-snug">
                {CONTACT_SECTION_DATA.emailCard.title}
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                {CONTACT_SECTION_DATA.emailCard.descriptionPrefix}
                {email}
                {CONTACT_SECTION_DATA.emailCard.descriptionSuffix}
              </p>

              {email && (
                <div className="mt-auto pt-3.5">
                  <a
                    href={emailHref}
                    className="inline-flex items-center text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] underline-offset-4 hover:text-[#14C38E] hover:underline transition-colors duration-150 rounded break-all sm:break-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
                  >
                    {email}
                  </a>
                </div>
              )}

              <div
                className={`${
                  email ? "mt-4" : "mt-auto"
                } pt-4 border-t border-slate-100`}
              >
                <a
                  href={emailHref}
                  className="w-full min-h-[46px] px-5 rounded-xl bg-white border border-slate-300 text-[#0F172A] hover:bg-slate-50 hover:border-slate-400 active:scale-[0.98] text-[14.5px] font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                >
                  <Mail
                    className="w-[18px] h-[18px] shrink-0 text-[#0F172A]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>{CONTACT_SECTION_DATA.emailCard.ctaLabel}</span>
                </a>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-6 sm:mt-8 text-center">
          <p className="text-sm sm:text-[15px] text-slate-500">
            {CONTACT_SECTION_DATA.bottomHelperText}
          </p>
        </FadeIn>
      </Container>
    </section>
  );
};

export default ContactSection;
