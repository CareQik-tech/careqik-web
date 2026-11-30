import { Info } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { JourneyTimelineCard } from "../cards/JourneyTimelineCard";
import { CARE_JOURNEY_INTRO } from "../../data/careJourney";

/**
 * Stay Connected From Anywhere Section
 * Pairs the 8-step timeline card alongside the full 2:3 care journey illustration
 * and a single shared WhatsApp-updates disclaimer beneath both columns.
 */
export const CareJourneySection = () => {
  return (
    <section id="family-updates" className="bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        <FadeIn className="max-w-3xl">
          <SectionEyebrow>{CARE_JOURNEY_INTRO.eyebrow}</SectionEyebrow>

          <h2 className="max-w-[24ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
            {CARE_JOURNEY_INTRO.heading}
          </h2>

          {/* Keep the em dash bound to "journey" so lines wrap cleanly after the dash */}
          <p className="mt-3.5 max-w-[62ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65] [text-wrap:pretty]">
            {CARE_JOURNEY_INTRO.descriptionBeforeDash}{" "}
            <span className="whitespace-nowrap">
              {CARE_JOURNEY_INTRO.descriptionDashWord}
            </span>
            {CARE_JOURNEY_INTRO.descriptionAfterDash}
          </p>
        </FadeIn>

        {/* 53.5:46.5 desktop ratio naturally aligns the 2:3 image bottom with the 8-step card without cropping */}
        <div className="mt-9 sm:mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,53.5fr)_minmax(0,46.5fr)] gap-8 lg:gap-7 xl:gap-8 items-start">
          <FadeIn className="min-w-0 w-full">
            <JourneyTimelineCard />
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="min-w-0 w-full max-w-[460px] mx-auto lg:max-w-none lg:mx-0"
          >
            <figure className="m-0 w-full">
              {/* Preserve natural 2:3 artwork via object-contain so text and step vignettes stay uncropped */}
              <div className="w-full aspect-[2/3] rounded-2xl border border-slate-200/70 bg-white overflow-hidden">
                <img
                  src={CARE_JOURNEY_INTRO.illustrationSrc}
                  alt={CARE_JOURNEY_INTRO.illustrationAlt}
                  className="w-full h-full object-contain select-none"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          </FadeIn>
        </div>

        <FadeIn className="mt-5 sm:mt-6 border-t border-slate-200/75 pt-4 flex items-start gap-2.5">
          <Info
            className="w-4 h-4 shrink-0 mt-[3px] text-[#64748B] stroke-[1.85]"
            aria-hidden="true"
          />
          <p className="text-[13px] leading-[1.55] text-[#475569]">
            {CARE_JOURNEY_INTRO.sharedDisclaimer}
          </p>
        </FadeIn>
      </Container>
    </section>
  );
};

export default CareJourneySection;
