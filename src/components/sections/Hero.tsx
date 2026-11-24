import { MessageCircle, ArrowRight } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

/**
 * Hero Section
 * Primary headline, narrative overview of companion assistance, and direct WhatsApp booking CTA.
 */
export const Hero = () => {
  const whatsAppUrl = siteConfig.getWhatsAppUrl();

  return (
    <section
      id="top"
      className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <FadeIn>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-navy">
              <span
                className="w-2 h-2 rounded-full bg-brand-green shrink-0"
                aria-hidden="true"
              />
              HOSPITAL COMPANION SERVICES
            </span>

            <h1 className="mt-4 text-[36px] sm:text-[40px] lg:text-[54px] font-bold tracking-tight text-navy leading-[1.12]">
              A trusted companion for every hospital visit.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              CareQik makes hospital visits easier for you and your loved ones.
              Our Care Coordinators accompany patients, assist with hospital
              registration, queues, paperwork and pharmacy visits, and keep your
              family updated throughout the visit.
            </p>

            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              From hospital-only assistance to doorstep pickup and drop-off,
              we&apos;re here to make every hospital visit simpler and more
              comfortable.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative isolate overflow-hidden group bg-brand-green hover:shadow-lg hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy text-base font-semibold px-6 py-3.5 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
              >
                <span
                  className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
                  aria-hidden="true"
                />
                <span className="relative z-10 inline-flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 shrink-0 text-navy group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </span>
              </a>

              <a
                href="#care-options"
                className="group bg-white hover:bg-surface-subtle hover:border-slate-400 active:scale-[0.98] text-navy border border-slate-300 text-base font-semibold px-6 py-3.5 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-2xs motion-reduce:hover:transform-none motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
              >
                <span>Explore Care Options</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-navy group-hover:translate-x-1 transition-all duration-200"
                  aria-hidden="true"
                />
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-5">
          <FadeIn delay={0.15}>
            <div className="rounded-2xl overflow-hidden border border-border-hairline bg-surface-subtle aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/4.6]">
              <img
                src="/images/hero-companion.jpg"
                alt="CareQik Care Coordinator accompanying an elderly patient outside a hospital OPD entrance"
                className="w-full h-full object-cover object-[50%_20%] lg:object-top select-none"
                loading="eager"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Hero;
