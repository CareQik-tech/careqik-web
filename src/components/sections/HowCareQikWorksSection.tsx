import { useRef, useState } from "react";
import {
  ClipboardList,
  UserCheck,
  Building2,
  FileCheck2,
} from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import {
  HOW_IT_WORKS_INTRO,
  HOW_IT_WORKS_STEPS,
} from "../../data/howItWorks";
import { siteConfig } from "../../config/siteConfig";

const getStepTheme = (step: string) => {
  const isOrangeStep = step === "02" || step === "04";
  return isOrangeStep
    ? {
        containerClass: "bg-[#FF7F3F]/12",
        iconClass: "text-[#B84A14]",
      }
    : {
        containerClass: "bg-[#14C38E]/12",
        iconClass: "text-[#0B7A58]",
      };
};

const getStepIcon = (step: string, iconClass: string) => {
  const sharedProps = {
    className: `w-5 h-5 shrink-0 ${iconClass}`,
    strokeWidth: 1.85,
    "aria-hidden": true as const,
  };

  switch (step) {
    case "01":
      return <ClipboardList {...sharedProps} />;
    case "02":
      return <UserCheck {...sharedProps} />;
    case "03":
      return <Building2 {...sharedProps} />;
    case "04":
    default:
      return <FileCheck2 {...sharedProps} />;
  }
};

/**
 * How CareQik Works Section
 * Walks families through the 4-stage booking and accompaniment workflow
 * with mobile horizontal scroll and desktop CSS Grid subgrid alignment.
 */
export const HowCareQikWorksSection = () => {
  const whatsappUrl = siteConfig.getWhatsAppUrl(
    HOW_IT_WORKS_INTRO.helperWhatsAppMessage
  );
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const stepWidth = firstCard.offsetWidth + 20; // card width + gap-5 (20px)

    const nextIndex = Math.round(container.scrollLeft / stepWidth);
    const clampedIndex = Math.max(
      0,
      Math.min(HOW_IT_WORKS_STEPS.length - 1, nextIndex)
    );
    setActiveIndex(clampedIndex);
  };

  const scrollToStep = (index: number) => {
    const container = trackRef.current;
    if (!container) return;

    const targetCard = container.children[index] as HTMLElement | undefined;
    if (!targetCard) return;

    container.scrollTo({
      left: targetCard.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section
      id="how-it-works"
      className="bg-surface-subtle border-y border-border-hairline py-14 sm:py-16 lg:py-20 scroll-mt-[84px] sm:scroll-mt-[92px] overflow-x-clip"
    >
      <Container>
        <FadeIn className="max-w-3xl">
          <SectionEyebrow>{HOW_IT_WORKS_INTRO.eyebrow}</SectionEyebrow>

          <h2 className="max-w-[26ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
            {HOW_IT_WORKS_INTRO.heading}
          </h2>

          <p className="mt-3.5 max-w-[60ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65] [text-wrap:balance]">
            {HOW_IT_WORKS_INTRO.description}
          </p>
        </FadeIn>

        {/* Mobile: Normal horizontal scroll | Desktop: 4-column subgrid */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="mt-9 sm:mt-10 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {HOW_IT_WORKS_STEPS.map((item, index) => {
            const theme = getStepTheme(item.step);
            const hasNextStep = index < HOW_IT_WORKS_STEPS.length - 1;

            return (
              <div
                key={item.step}
                className="relative flex flex-col h-auto md:h-full w-[86%] md:w-auto shrink-0 snap-start min-w-0 md:grid md:grid-rows-[subgrid] md:row-span-3 md:gap-y-0 rounded-2xl bg-white border border-slate-200/80 p-5 xl:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-slate-300 hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]"
              >
                <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
                  <div
                    className={`w-11 h-11 rounded-xl ${theme.containerClass} flex items-center justify-center shrink-0`}
                  >
                    {getStepIcon(item.step, theme.iconClass)}
                  </div>

                  <span className="inline-flex items-center justify-center rounded-full bg-slate-100 border border-slate-200/80 px-3 py-1 text-[14.5px] sm:text-[15px] font-bold tracking-[0.02em] text-[#0F172A]/80 tabular-nums shrink-0">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-4 text-[16.5px] sm:text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0F172A]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-[1.6] text-[#475569]">
                  {item.description}
                </p>

                {/* Positioned strictly within the 24px (lg:gap-6) grid gap so arrows never touch card borders */}
                {hasNextStep && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center pointer-events-none absolute top-[42px] xl:top-[46px] left-full w-6 -translate-y-1/2 z-0 text-slate-400"
                  >
                    <svg
                      viewBox="0 0 20 12"
                      fill="none"
                      className="w-5 h-3 shrink-0"
                    >
                      <path
                        d="M1 6H17M13 2.5L17 6L13 9.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Pagination Dots */}
        <div
          role="tablist"
          aria-label="How CareQik works steps"
          className="mt-3 flex items-center justify-center gap-2 md:hidden"
        >
          {HOW_IT_WORKS_STEPS.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View step ${item.step}: ${item.title}`}
                onClick={() => scrollToStep(index)}
                className={`h-2 rounded-full transition-all ${
                  isActive
                    ? "w-6 bg-[#14C38E]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>

        <FadeIn className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 sm:pt-7 border-t border-slate-200/80">
          <p className="text-[15px] sm:text-base text-[#475569]">
            {HOW_IT_WORKS_INTRO.helperPrompt}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md text-[15px] sm:text-base font-semibold text-[#0B7A58] hover:text-[#085E44] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 self-start sm:self-center"
          >
            <WhatsAppIcon className="w-[17px] h-[17px] block shrink-0 text-[#14C38E] group-hover:scale-105 transition-transform duration-150" />
            <span>{HOW_IT_WORKS_INTRO.helperCtaLabel}</span>
          </a>
        </FadeIn>
      </Container>
    </section>
  );
};

export default HowCareQikWorksSection;
