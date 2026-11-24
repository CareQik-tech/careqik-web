import { ShieldCheck, ArrowRight } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

export interface AboutAndVerificationProps {
  onOpenVerification: () => void;
}

/**
 * About CareQik & Verification Section
 * Explains CareQik's core philosophy and multi-tier verification process, with trigger for credentials modal.
 */
export const AboutAndVerification = ({
  onOpenVerification,
}: AboutAndVerificationProps) => {
  const credentialsInquiryUrl = siteConfig.getWhatsAppUrl(
    siteConfig.verificationModal?.whatsAppCtaMessage ||
      "Hello CareQik Team, I have a question about CareQik's certifications, registrations, and verification details.",
  );

  return (
    <section
      id="about"
      className="bg-surface-subtle border-y border-border-hairline py-20 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* Left Column: About CareQik */}
          <FadeIn className="lg:col-span-6 xl:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
              <span
                className="w-2 h-2 rounded-full bg-brand-green shrink-0"
                aria-hidden="true"
              />
              ABOUT CAREQIK
            </span>
            <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
              Care built on trust, comfort and companionship.
            </h2>

            <div className="mt-5 space-y-4 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
              <p>
                CareQik helps patients and families manage the practical side of
                hospital visits, especially when loved ones cannot always be
                there to accompany them.
              </p>
              <p>
                Our Care Coordinators provide non-clinical companionship and
                assistance with agreed hospital tasks, from hospital navigation
                and queues to paperwork and pharmacy visits. Our aim is to make
                every hospital visit more organized and less stressful.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenVerification}
                className="group bg-white hover:bg-brand-green/10 active:scale-[0.98] text-navy border-2 border-brand-green text-base font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
              >
                <span>View Certifications &amp; Approvals</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-brand-green group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
              </button>
            </div>
          </FadeIn>

          {/* Right Column: CareQik Credentials & Service Standards Card */}
          <FadeIn delay={0.08} className="lg:col-span-6 xl:col-span-5 w-full">
            <div className="bg-white rounded-2xl border border-border-hairline p-6 sm:p-7 xl:p-8">
              {/* Header */}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-brand-green/15 text-navy flex items-center justify-center shrink-0">
                  <ShieldCheck
                    className="w-6 h-6 text-navy"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-[20px] font-semibold text-navy leading-snug">
                  CareQik Credentials &amp; Service Standards
                </h3>
              </div>

              {/* 3 Information Blocks */}
              <div className="mt-6 space-y-5 divide-y divide-border-hairline text-[15px] sm:text-base text-slate-600 leading-relaxed">
                <div>
                  <p className="font-semibold text-navy">
                    Certifications &amp; Approvals
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    CareQik&apos;s business credentials, certifications and
                    applicable approvals reflect its commitment to responsible
                    service delivery.
                  </p>
                </div>

                <div className="pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-navy">
                      Care Coordinator Verification
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy bg-brand-orange/15 border border-brand-orange/30 px-2 py-0.5 rounded-full">
                      <span className="w-1 h-1 rounded-full bg-brand-orange" aria-hidden="true" />
                      Verified
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    Care Coordinators follow CareQik&apos;s applicable
                    verification and onboarding process before being assigned to
                    a visit.
                  </p>
                </div>

                <div className="pt-5">
                  <p className="font-semibold text-navy">
                    Personal, Non-Clinical Support
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Coordinators assist with companionship, hospital navigation
                    and permitted administrative tasks. Medical decisions remain
                    with qualified healthcare professionals.
                  </p>
                </div>
              </div>

              {/* Card Footer External Link */}
              <div className="mt-6 pt-5 border-t border-border-hairline">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-slate-600">
                    Questions about our credentials?
                  </span>
                  <a
                    href={credentialsInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative isolate inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 bg-brand-green/10 hover:bg-brand-green/20 text-navy font-semibold transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60"
                  >
                    <span className="relative z-10">Contact us</span>
                    <ArrowRight
                      className="relative z-10 w-3.5 h-3.5 shrink-0 text-brand-green group-hover:translate-x-0.5 transition-transform duration-200 ease-out"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
