import { useRef, useState } from "react";
import {
  ClipboardCheck,
  UserCheck,
  MessageSquareText,
  SlidersHorizontal,
} from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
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
 * with mobile horizontal scroll and desktop CSS Grid subgrid alignment.
 */
export const CarePromiseSection = () => {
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
      Math.min(CARE_PROMISE_PILLARS.length - 1, nextIndex)
    );
    setActiveIndex(clampedIndex);
  };

  const scrollToPillar = (index: number) => {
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
      id="why-choose-careqik"
      className="bg-surface-subtle border-y border-border-hairline py-14 sm:py-16 lg:py-20 overflow-x-clip"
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

        {/* Mobile: Normal horizontal scroll | Desktop: 4-column subgrid */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="mt-9 sm:mt-10 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CARE_PROMISE_PILLARS.map((item, index) => {
            const theme = getPillarTheme(index % 2 === 1);

            return (
              <div
                key={item.id}
                className="flex flex-col h-auto md:h-full w-[86%] md:w-auto shrink-0 snap-start min-w-0 md:grid md:grid-rows-[subgrid] md:row-span-3 md:gap-y-0 rounded-2xl bg-white border border-slate-200/80 p-5 xl:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-slate-300 hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]"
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
              </div>
            );
          })}
        </div>

        {/* Mobile Pagination Dots */}
        <div
          role="tablist"
          aria-label="The CareQik promise slides"
          className="mt-3 flex items-center justify-center gap-2 md:hidden"
        >
          {CARE_PROMISE_PILLARS.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${item.title}`}
                onClick={() => scrollToPillar(index)}
                className={`h-2 rounded-full transition-all ${
                  isActive
                    ? "w-6 bg-[#14C38E]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default CarePromiseSection;