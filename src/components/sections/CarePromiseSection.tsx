import {
  ClipboardCheck,
  UserCheck,
  MessageSquareText,
  SlidersHorizontal,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import {
  CARE_PROMISE_INTRO,
  CARE_PROMISE_PILLARS,
} from "../../data/carePromise";

const getPillarTheme = (isOrange: boolean) =>
  isOrange
    ? {
        containerClass: "bg-[#FF7F3F]/12",
        iconClass: "text-[#B84A14]",
      }
    : {
        containerClass: "bg-[#14C38E]/12",
        iconClass: "text-[#0B7A58]",
      };

const getPillarIcon = (iconName: string | undefined, iconClass: string) => {
  const sharedProps = {
    className: `w-5 h-5 shrink-0 ${iconClass}`,
    strokeWidth: 1.85,
    "aria-hidden": true as const,
  };

  switch (iconName) {
    case "ClipboardCheck":
      return <ClipboardCheck {...sharedProps} />;
    case "UserCheck":
      return <UserCheck {...sharedProps} />;
    case "MessageSquareText":
      return <MessageSquareText {...sharedProps} />;
    case "SlidersHorizontal":
    default:
      return <SlidersHorizontal {...sharedProps} />;
  }
};

/**
 * The CareQik Promise Section
 * Highlights the 4 service commitments defining CareQik companionship
 * using CSS Grid subgrid alignment for uniform icon, heading, and description baselines.
 */
export const CarePromiseSection = () => {
  return (
    <section
      id="why-choose-careqik"
      className="bg-surface-subtle border-y border-border-hairline py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <FadeIn className="max-w-3xl">
          <SectionEyebrow>{CARE_PROMISE_INTRO.eyebrow}</SectionEyebrow>

          <h2 className="max-w-[30ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
            {CARE_PROMISE_INTRO.heading}
          </h2>

          <p className="mt-3.5 max-w-[60ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65] [text-wrap:balance]">
            {CARE_PROMISE_INTRO.description}
          </p>
        </FadeIn>

        <StaggerContainer className="mt-9 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {CARE_PROMISE_PILLARS.map((item, index) => {
            const theme = getPillarTheme(index % 2 === 1);

            return (
              <StaggerItem
                key={item.id}
                className="flex flex-col h-full md:grid md:grid-rows-[subgrid] md:row-span-3 md:gap-y-0 rounded-2xl bg-white border border-slate-200/80 p-5 xl:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-slate-300 hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${theme.containerClass} flex items-center justify-center shrink-0`}
                >
                  {getPillarIcon(item.iconName, theme.iconClass)}
                </div>

                <h3 className="mt-4 text-[16.5px] sm:text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0F172A]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-[1.6] text-[#475569]">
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

export default CarePromiseSection;
