import React from 'react';
import { Mail, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../ui/MotionPrimitives';
import { siteConfig } from '../../config/siteConfig';

/**
 * Contact Section
 * Direct contact channels (Email, Phone, WhatsApp).
 * 
 * Note on Scroll Anchoring:
 * id="contact" is placed on the inner heading wrapper with responsive scroll-margin-top
 * (scroll-mt-[96px] md:scroll-mt-[104px]) rather than the outer <section> so navigating here
 * lands right below the sticky navbar with all three cards and CTAs visible in a 900px viewport.
 */
export const ContactSection: React.FC = () => {
  const contact = siteConfig.contact;

  const email = contact.email;
  const emailHref = `mailto:${email}`;

  const phoneHref = contact.phoneHref;

  const whatsappPreFilledMessage =
    'Hi CareQik, I would like to know more about your hospital companion services. Could you please help me with the available care options?';
  const whatsappUrl = siteConfig.getWhatsAppUrl(whatsappPreFilledMessage);

  return (
    <section
      className="bg-surface-subtle border-t border-border-hairline py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        {/* Scroll anchor target positioned on inner heading */}
        <div id="contact" className="scroll-mt-[96px] md:scroll-mt-[104px]">
          <FadeIn className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
              <span
                className="w-2 h-2 rounded-full bg-brand-green shrink-0"
                aria-hidden="true"
              />
              GET IN TOUCH
            </span>
            <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
              We&apos;re here to help.
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
              Have questions about hospital assistance or choosing a care package? Reach out to our
              team. We&apos;ll help you understand your options and next steps.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* Card 1: Email */}
          <StaggerItem className="h-full">
            <div className="bg-white rounded-2xl border border-border-hairline p-7 sm:p-8 flex flex-col h-full transition-colors hover:border-slate-300">
              <div className="w-12 h-12 rounded-xl bg-brand-green/15 text-navy flex items-center justify-center mb-6 shrink-0">
                <Mail className="w-6 h-6 text-navy" aria-hidden="true" />
              </div>

              <h3 className="text-[20px] sm:text-[21px] font-semibold text-navy leading-snug">
                Email Us
              </h3>

              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Send us your questions or requirements. Our team will get back to you.
              </p>

              {email && (
                <p className="mt-4 text-[15px] font-medium text-navy tracking-tight">
                  {email}
                </p>
              )}

              <div className="mt-auto pt-6 border-t border-border-hairline">
                <a
                  href={emailHref}
                  className="group w-full bg-white hover:bg-brand-green/10 active:scale-[0.98] text-navy border-2 border-brand-green text-sm sm:text-[15px] font-semibold px-4 py-2.5 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                >
                  <span>Send Email</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 text-brand-green group-hover:translate-x-1 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: Phone */}
          <StaggerItem className="h-full">
            <div className="bg-white rounded-2xl border border-border-hairline p-7 sm:p-8 flex flex-col h-full transition-colors hover:border-slate-300">
              <div className="w-12 h-12 rounded-xl bg-brand-orange/15 border border-brand-orange/20 text-brand-orange flex items-center justify-center mb-6 shrink-0">
                <Phone className="w-6 h-6 text-brand-orange" aria-hidden="true" />
              </div>

              <h3 className="text-[20px] sm:text-[21px] font-semibold text-navy leading-snug">
                Call Us
              </h3>

              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Speak directly with our team to discuss your hospital visit and care requirements.
              </p>

              {contact.isPhoneConfigured && contact.phone && (
                <p className="mt-4 text-[15px] font-medium text-navy tracking-tight">
                  {contact.phone}
                </p>
              )}

              <div className="mt-auto pt-6 border-t border-border-hairline">
                <a
                  href={phoneHref}
                  className="group w-full bg-[#FFF1E9] hover:bg-[#FFE5D6] active:scale-[0.98] text-navy border-2 border-brand-orange text-sm sm:text-[15px] font-semibold px-4 py-2.5 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                >
                  <span>Call Now</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 text-brand-orange group-hover:translate-x-1 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </StaggerItem>

          {/* Card 3: WhatsApp */}
          <StaggerItem className="h-full">
            <div className="bg-white rounded-2xl border border-border-hairline p-7 sm:p-8 flex flex-col h-full transition-colors hover:border-slate-300">
              <div className="w-12 h-12 rounded-xl bg-brand-green/15 text-navy flex items-center justify-center mb-6 shrink-0">
                <MessageCircle className="w-6 h-6 text-navy" aria-hidden="true" />
              </div>

              <h3 className="text-[20px] sm:text-[21px] font-semibold text-navy leading-snug">
                WhatsApp
              </h3>

              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Chat with our team to discuss your care needs and booking requirements.
              </p>

              <div className="mt-auto pt-6 border-t border-border-hairline">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative isolate overflow-hidden group w-full bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy text-sm sm:text-[15px] font-semibold px-4 py-2.5 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-sm motion-reduce:hover:transform-none motion-reduce:transition-none"
                >
                  <span
                    className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>Chat on WhatsApp</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-navy group-hover:translate-x-1 transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-10 sm:mt-12 text-center">
          <p className="text-sm sm:text-[15px] text-slate-500">
            Have a question about a booking? Our team is available to help.
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

export default ContactSection;
