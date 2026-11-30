import { ArrowRight } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { ServiceNotice } from "../ui/ServiceNotice";
import { CredentialsCard } from "../cards/CredentialsCard";
import { ABOUT_SECTION_DATA } from "../../data/about";

export interface AboutSectionProps {
  onOpenVerification: () => void;
}

/**
 * About CareQik & Verification Section
 * Presents CareQik's mission, Credentials & Service Standards card,
 * Certifications modal trigger, and non-clinical Service Scope Reminder.
 */
export const AboutSection = ({ onOpenVerification }: AboutSectionProps) => {
  return (
    <section
      id="about"
      className="bg-surface-subtle border-y border-border-hairline py-12 sm:py-14 lg:pt-12 lg:pb-14 scroll-mt-[73px] sm:scroll-mt-[77px]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-8 lg:gap-10 xl:gap-12 items-start">
          {/* Left Column: About CareQik (~56%) */}
          <FadeIn className="min-w-0">
            <SectionEyebrow>{ABOUT_SECTION_DATA.eyebrow}</SectionEyebrow>

            <h2 className="max-w-[26ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
              {ABOUT_SECTION_DATA.heading}
            </h2>

            <div className="mt-4 max-w-[60ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65]">
              <p>{ABOUT_SECTION_DATA.paragraph}</p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenVerification}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl border-2 border-[#14C38E] bg-white text-[14.5px] font-semibold text-[#0F172A] hover:bg-[#14C38E]/10 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
              >
                <span>{ABOUT_SECTION_DATA.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-[#0B7A58] group-hover:translate-x-0.5 transition-transform duration-200"
                  aria-hidden="true"
                />
              </button>
            </div>

            <ServiceNotice
              title={ABOUT_SECTION_DATA.serviceScopeNotice.title}
              className="mt-7 sm:mt-8 max-w-2xl"
            >
              {ABOUT_SECTION_DATA.serviceScopeNotice.text}
            </ServiceNotice>
          </FadeIn>

          {/* Right Column: Credentials & Service Standards Card (~44%) */}
          <FadeIn delay={0.08} className="min-w-0 w-full">
            <CredentialsCard />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
