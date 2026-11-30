import { useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { KineticButton } from "../ui/KineticButton";
import { Container } from "../ui/Container";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { HERO_DATA } from "../../data/hero";
import { scrollToSection } from "../../utils/scrollToSection";
import { siteConfig } from "../../config/siteConfig";

/**
 * Hero Section
 * Balanced 55:45 above-the-fold composition with borderless editorial kicker,
 * all-navy headline with baseline mint sweep, CTAs, and clean companion photography.
 */
export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const whatsAppUrl = siteConfig.getWhatsAppUrl();

  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-gradient-to-b from-[#F8FAFC]/70 via-white to-white pt-10 pb-10 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-14"
    >
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] gap-9 lg:gap-12 xl:gap-16 items-center">
        {/* Left Copy & CTAs (~55%) */}
        <div className="min-w-0">
          <FadeIn>
            {/* Borderless Editorial Kicker + Mint Hairline */}
            <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-5 shrink-0 rounded-full bg-[#14C38E]"
              />
              <span className="text-[13px] font-semibold leading-none text-[#0F172A]">
                {HERO_DATA.eyebrowPrimary}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3 w-px shrink-0 bg-slate-300/90 sm:inline-block"
              />
              <span className="text-[13px] font-medium leading-none text-[#475569]">
                {HERO_DATA.eyebrowLocation}
              </span>
            </div>

            <h1 className="text-[clamp(2rem,3.4vw,3.125rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A] [text-wrap:balance]">
              {HERO_DATA.headlineLead}{" "}
              <span className="bg-[linear-gradient(to_top,rgba(20,195,142,0.20)_0%,rgba(20,195,142,0.20)_22%,transparent_22%)] px-[0.06em] [box-decoration-break:clone]">
                {HERO_DATA.headlineHighlight}
              </span>
            </h1>

            <div className="mt-5 max-w-[54ch] space-y-3.5 text-[15.5px] sm:text-[16px] leading-[1.68] font-normal text-[#475569]">
              {HERO_DATA.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <KineticButton
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                leadingIcon={
                  <WhatsAppIcon className="w-[18px] h-[18px] block shrink-0 text-[#0F172A] group-hover:scale-105 transition-transform duration-200 ease-out" />
                }
                className="min-h-[48px] px-6 py-3 rounded-xl text-[15px] ease-out [&>span]:gap-2.5"
              >
                {HERO_DATA.primaryCtaLabel}
              </KineticButton>

              <a
                href="#care-options"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("care-options", {
                    reducedMotion: Boolean(shouldReduceMotion),
                  });
                }}
                className="group bg-white hover:bg-surface-subtle hover:border-slate-300 active:scale-[0.98] text-[#0F172A] border border-[#E2E8F0] min-h-[48px] px-6 py-3 rounded-xl text-[15px] font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 ease-out shadow-2xs motion-reduce:hover:transform-none motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
              >
                <span>{HERO_DATA.secondaryCtaLabel}</span>
                <ArrowRight
                  className="w-[18px] h-[18px] shrink-0 text-slate-500 group-hover:text-[#0F172A] group-hover:translate-x-0.5 transition-all duration-200 ease-out"
                  aria-hidden="true"
                />
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right Photo Frame (~45%) */}
        <div className="min-w-0">
          <FadeIn delay={0.15}>
            <div className="relative">
              <div
                className="absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(circle_at_55%_45%,rgba(20,195,142,0.10),transparent_68%)] blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/3.6] sm:aspect-[16/11] lg:aspect-[4/4.35] w-full max-h-[520px] rounded-[22px] sm:rounded-[26px] overflow-hidden ring-1 ring-slate-900/[0.07] shadow-[0_18px_42px_-16px_rgba(15,23,42,0.12)] bg-surface-subtle">
                <img
                  src={HERO_DATA.imageSrc}
                  alt={HERO_DATA.imageAlt}
                  className="w-full h-full object-cover object-[50%_20%] select-none"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
