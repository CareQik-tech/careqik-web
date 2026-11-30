import { Globe, Briefcase, MapPin } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { AUDIENCE_ITEMS, WHO_WE_HELP_INTRO } from "../../data/whoWeHelp";

const AUDIENCE_ICON_THEMES: Record<
  string,
  { containerClass: string; iconClass: string }
> = {
  "nri-families": {
    containerClass: "bg-[#14C38E]/12",
    iconClass: "text-[#0B7A58]",
  },
  "working-professionals": {
    containerClass: "bg-[#FF7F3F]/12",
    iconClass: "text-[#B84A14]",
  },
  "outstation-patients": {
    containerClass: "bg-[#14C38E]/12",
    iconClass: "text-[#0B7A58]",
  },
};

const getAudienceIcon = (id: string, iconClass: string) => {
  const sharedProps = {
    className: `w-5 h-5 shrink-0 ${iconClass}`,
    strokeWidth: 1.85,
    "aria-hidden": true as const,
  };

  switch (id) {
    case "nri-families":
      return <Globe {...sharedProps} />;
    case "working-professionals":
      return <Briefcase {...sharedProps} />;
    case "outstation-patients":
    default:
      return <MapPin {...sharedProps} />;
  }
};

/**
 * Who We Stand Beside Section
 * Highlights key audiences served: NRI families, working professionals, and outstation patients.
 */
export const WhoCareQikHelps = () => {
  return (
    <section id="who-we-help" className="bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        <FadeIn className="max-w-3xl">
          <SectionEyebrow>{WHO_WE_HELP_INTRO.eyebrow}</SectionEyebrow>

          <h2 className="max-w-[26ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
            {WHO_WE_HELP_INTRO.heading}
          </h2>

          <p className="mt-3.5 max-w-[60ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65] [text-wrap:balance]">
            {WHO_WE_HELP_INTRO.description}
          </p>
        </FadeIn>

        <StaggerContainer className="mt-9 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 xl:gap-7 items-stretch">
          {AUDIENCE_ITEMS.map((audience) => {
            const theme =
              AUDIENCE_ICON_THEMES[audience.id] ??
              AUDIENCE_ICON_THEMES["outstation-patients"];

            return (
              <StaggerItem key={audience.id} className="h-full min-w-0">
                <div className="flex flex-col h-full rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-slate-300 hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]">
                  <div
                    className={`w-11 h-11 rounded-xl ${theme.containerClass} flex items-center justify-center shrink-0`}
                  >
                    {getAudienceIcon(audience.id, theme.iconClass)}
                  </div>

                  <h3 className="mt-4 text-[19px] sm:text-[20px] font-semibold text-[#0F172A] leading-snug">
                    {audience.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#475569]">
                    {audience.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
};

export default WhoCareQikHelps;
