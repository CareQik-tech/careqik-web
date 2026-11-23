import {
  ClipboardCheck,
  UserCheck,
  MessageSquareText,
  SlidersHorizontal,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

const getPillarIcon = (iconName?: string, isOrange?: boolean) => {
  const iconColor = isOrange ? "text-brand-orange" : "text-navy";
  switch (iconName) {
    case 'ClipboardCheck':
      return <ClipboardCheck className={`w-5 h-5 ${iconColor}`} aria-hidden="true" />;
    case 'UserCheck':
      return <UserCheck className={`w-5 h-5 ${iconColor}`} aria-hidden="true" />;
    case 'MessageSquareText':
      return <MessageSquareText className={`w-5 h-5 ${iconColor}`} aria-hidden="true" />;
    case 'SlidersHorizontal':
    default:
      return <SlidersHorizontal className={`w-5 h-5 ${iconColor}`} aria-hidden="true" />;
  }
};

/**
 * Why Choose CareQik Section
 * Core value pillars: personal coordination, verified coordinators, family updates, and flexible coverage.
 */
export const WhyChooseCareQik = () => {
  const pillars = siteConfig.whyChooseCareQik;

  return (
    <section
      id="why-choose-careqik"
      className="bg-surface-subtle border-y border-border-hairline py-20 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span
              className="w-2 h-2 rounded-full bg-brand-green shrink-0"
              aria-hidden="true"
            />
            WHY CHOOSE CAREQIK
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Because your loved ones deserve dependable support.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            A hospital visit involves more than reaching the doctor. CareQik
            aims to make the experience easier through personal assistance,
            thoughtful coordination and clear communication.
          </p>
        </FadeIn>

        {/* 4-Card Grid */}
        <StaggerContainer className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, index) => {
            const isOrange = index % 2 === 1;

            return (
              <StaggerItem key={item.id}>
                <div className="bg-white rounded-2xl border border-border-hairline p-6 sm:p-7 flex flex-col h-full transition-colors hover:border-slate-300">
                  {/* Icon Box */}
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 shrink-0 ${
                      isOrange
                        ? "bg-brand-orange/15 border border-brand-orange/20 text-brand-orange"
                        : "bg-brand-green/15 text-navy"
                    }`}
                  >
                    {getPillarIcon(item.iconName, isOrange)}
                  </div>

                  {/* Heading */}
                  <h3 className="text-[20px] font-semibold text-navy leading-snug">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed flex-1">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
