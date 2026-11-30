import { ShieldCheck, HeartHandshake, BellRing, MapPin } from "lucide-react";
import { StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { QUICK_TRUST_HIGHLIGHTS } from "../../data/hero";

const renderIcon = (iconName?: string) => {
  const sharedProps = {
    className: "w-5 h-5 shrink-0",
    strokeWidth: 1.85,
    "aria-hidden": true as const,
  };

  switch (iconName) {
    case "ShieldCheck":
      return <ShieldCheck {...sharedProps} />;
    case "HeartHandshake":
      return <HeartHandshake {...sharedProps} />;
    case "MapPin":
      return <MapPin {...sharedProps} />;
    case "BellRing":
    default:
      return <BellRing {...sharedProps} />;
  }
};

/**
 * Quick Trust Highlights Section
 * 4-pillar credibility strip displayed immediately beneath the hero section.
 */
export const QuickTrustHighlights = () => {
  return (
    <section
      aria-label="CareQik Core Service Highlights"
      className="bg-surface-subtle border-y border-border-hairline py-12 sm:py-14"
    >
      <Container>
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {QUICK_TRUST_HIGHLIGHTS.map((item, index) => {
            const isOrangeAccent = index % 2 === 1;

            return (
              <StaggerItem key={item.id} className="flex flex-col items-start">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0 shadow-none ${
                    isOrangeAccent
                      ? "bg-[#FF7F3F]/12 text-[#B84A14]"
                      : "bg-brand-green/15 text-navy"
                  }`}
                >
                  {renderIcon(item.iconName)}
                </div>

                <h2 className="text-lg sm:text-[20px] font-semibold text-navy leading-snug">
                  {item.title}
                </h2>

                <p className="mt-2 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
};

export default QuickTrustHighlights;
