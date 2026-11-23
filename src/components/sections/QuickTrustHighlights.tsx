import { ShieldCheck, HeartHandshake, BellRing } from "lucide-react";
import { StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

const renderIcon = (iconName?: string) => {
  switch (iconName) {
    case "ShieldCheck":
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case "HeartHandshake":
      return <HeartHandshake className="w-5 h-5" aria-hidden="true" />;
    case "BellRing":
    default:
      return <BellRing className="w-5 h-5" aria-hidden="true" />;
  }
};

/**
 * Quick Trust Highlights Section
 * High-level service badges displayed immediately below the hero for fast credibility.
 */
export const QuickTrustHighlights = () => {
  const highlights = siteConfig.quickTrustHighlights;

  return (
    <section
      aria-label="CareQik Core Service Highlights"
      className="bg-surface-subtle border-y border-border-hairline py-12 sm:py-14"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {highlights.map((item, index) => {
            const isOrangeAccent = index === 1;

            return (
              <StaggerItem key={item.id} className="flex flex-col items-start">
                {/* Compact Unboxed Icon Container */}
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0 shadow-none ${
                    isOrangeAccent
                      ? "bg-brand-orange/15 border border-brand-orange/20 text-brand-orange"
                      : "bg-brand-green/15 text-navy"
                  }`}
                >
                  {renderIcon(item.iconName)}
                </div>

                {/* Title */}
                <h2 className="text-lg sm:text-[20px] font-semibold text-navy leading-snug">
                  {item.title}
                </h2>

                {/* Description */}
                <p className="mt-2 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default QuickTrustHighlights;
