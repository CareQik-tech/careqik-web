import {
  ClipboardList,
  UserCheck,
  Building2,
  FileCheck2,
  ArrowRight,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

const getStepIcon = (step: string) => {
  switch (step) {
    case "01":
      return (
        <ClipboardList className="w-5 h-5 text-slate-400" aria-hidden="true" />
      );
    case "02":
      return (
        <UserCheck className="w-5 h-5 text-slate-400" aria-hidden="true" />
      );
    case "03":
      return (
        <Building2 className="w-5 h-5 text-slate-400" aria-hidden="true" />
      );
    case "04":
    default:
      return (
        <FileCheck2 className="w-5 h-5 text-slate-400" aria-hidden="true" />
      );
  }
};

/**
 * How CareQik Works Section
 * Step-by-step walkthrough of the 4-stage accompaniment process from intake to safe return.
 */
export const HowCareQikWorks = () => {
  const steps = siteConfig.howItWorks;
  const whatsappUrl = siteConfig.getWhatsAppUrl(
    "Hello CareQik Team, I would like to share our hospital visit requirements and understand how CareQik works.",
  );

  return (
    <section
      id="how-it-works"
      className="bg-surface-subtle border-y border-border-hairline py-20 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        {/* Section Header */}
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span
              className="w-2 h-2 rounded-full bg-brand-green shrink-0"
              aria-hidden="true"
            />
            HOW CAREQIK WORKS
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Getting hospital assistance is simple.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            Share your requirements, get a Care Coordinator confirmed, and
            receive support throughout the agreed hospital visit.
          </p>
        </FadeIn>

        {/* 4-Step Process Grid */}
        <StaggerContainer className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {steps.map((item) => {
            const isOrangeStep = item.step === '02' || item.step === '04';

            return (
              <StaggerItem key={item.step}>
                <div className="bg-white rounded-2xl border border-border-hairline p-6 flex flex-col h-full">
                  {/* Top Row: Step Number Badge & Muted Icon */}
                  <div className="flex items-center justify-between pb-4 border-b border-border-hairline">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-lg font-bold text-sm tracking-wide ${
                        isOrangeStep
                          ? 'bg-brand-orange/15 border border-brand-orange/25 text-navy'
                          : 'bg-brand-green/15 text-navy'
                      }`}
                    >
                      {item.step}
                    </span>
                    {getStepIcon(item.step)}
                  </div>

                  {/* Step Title */}
                  <h3 className="mt-5 text-[20px] font-semibold text-navy leading-snug">
                    {item.title}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Subtle Bottom Helper Line */}
        <FadeIn className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 border-t border-border-hairline">
          <p className="text-base text-slate-600">
            Have specific mobility, language, or hospital requirements?
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-brand-green/10 hover:bg-brand-green/20 text-base font-semibold text-navy transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60"
          >
            <span className="relative z-10">Discuss on WhatsApp</span>
            <ArrowRight
              className="relative z-10 w-4 h-4 shrink-0 text-brand-green group-hover:translate-x-0.5 transition-transform duration-200 ease-out"
              aria-hidden="true"
            />
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

export default HowCareQikWorks;
