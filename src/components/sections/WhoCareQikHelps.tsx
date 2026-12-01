import { useRef, useState } from "react";
import { Globe, Briefcase, MapPin } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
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
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const stepWidth = firstCard.offsetWidth + 16; // card width + gap-4 (16px)

    const nextIndex = Math.round(container.scrollLeft / stepWidth);
    const clampedIndex = Math.max(
      0,
      Math.min(AUDIENCE_ITEMS.length - 1, nextIndex)
    );
    setActiveIndex(clampedIndex);
  };

  const scrollToCard = (index: number) => {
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
      id="who-we-help"
      className="overflow-x-clip bg-white py-14 sm:py-16 lg:py-20"
    >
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

        {/* Mobile: Normal horizontal scroll | Desktop: 3-column grid */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="mt-8 sm:mt-10 flex md:grid md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 xl:gap-7 items-stretch overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {AUDIENCE_ITEMS.map((audience) => {
            const theme =
              AUDIENCE_ICON_THEMES[audience.id] ??
              AUDIENCE_ICON_THEMES["outstation-patients"];

            return (
              <div
                key={audience.id}
                className="w-[86%] md:w-auto shrink-0 snap-start h-auto min-w-0"
              >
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
              </div>
            );
          })}
        </div>

        {/* Mobile Pagination Dots */}
        <div
          role="tablist"
          aria-label="Who we stand beside slides"
          className="mt-3 flex items-center justify-center gap-2 md:hidden"
        >
          {AUDIENCE_ITEMS.map((audience, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={audience.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${audience.title}`}
                onClick={() => scrollToCard(index)}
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

export default WhoCareQikHelps;