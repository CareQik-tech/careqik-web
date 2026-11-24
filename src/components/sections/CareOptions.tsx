import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Clock,
  HeartHandshake,
  Info,
  MessageCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";
import type { ServicePackage } from "../../types/careqik";

export interface CareOptionsProps {
  onSelectPackage: (pkg: ServicePackage) => void;
}

/**
 * Care Options Section
 * Unified grid of 8 care packages (6 initial + 2 expandable). Triggers package details modal on select.
 */
export const CareOptions = ({ onSelectPackage }: CareOptionsProps) => {
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const allPackages = siteConfig.carePackages;

  const visiblePackages = showAll
    ? allPackages
    : allPackages.filter((pkg) => pkg.initiallyVisible);

  return (
    <section id="care-options" className="bg-white py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span
              className="w-2 h-2 rounded-full bg-brand-green shrink-0"
              aria-hidden="true"
            />
            CARE OPTIONS
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Find the right support for your loved ones.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            Choose from hospital assistance packages designed around different
            visit lengths and needs.
          </p>
        </FadeIn>

        {/* Unified 8-Package Grid (6 initial + 2 expandable; 7th & 8th centered on desktop) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {visiblePackages.map((pkg, index) => {
            const isNewlyRevealed = index >= 6;
            const colSpanClasses =
              index === 6
                ? "lg:col-span-2 lg:col-start-2"
                : index === 7
                  ? "lg:col-span-2 lg:col-start-4"
                  : "lg:col-span-2";

            const cardContent = (
              <div className="bg-white rounded-2xl border border-border-hairline p-6 lg:p-5 xl:p-7 flex flex-col h-full transition-colors hover:border-slate-300">
                {/* Top Metadata Row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
                    {pkg.category === "hourly" ? (
                      <Clock
                        className="w-3.5 h-3.5 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <HeartHandshake
                        className="w-3.5 h-3.5 text-brand-orange shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{pkg.durationOrScope}</span>
                  </span>

                  {index === 1 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-orange/15 border border-brand-orange/30 text-navy">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
                      Most Requested
                    </span>
                  )}
                </div>

                {/* Card Title */}
                <h3 className="mt-3 text-[20px] sm:text-[21px] font-semibold text-navy leading-snug">
                  {pkg.name}
                </h3>

                {/* Short Description */}
                <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed flex-1">
                  {pkg.description || pkg.tagline}
                </p>

                {/* Footer Actions */}
                <div className="mt-6 pt-5 border-t border-border-hairline flex items-center gap-2 xl:gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className="group flex-1 bg-white hover:bg-surface-subtle hover:border-slate-400 active:scale-[0.98] text-navy border border-slate-300 text-sm font-semibold px-3 sm:px-3.5 xl:px-4 py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                  >
                    <Info
                      className="w-4 h-4 text-slate-500 group-hover:text-navy group-hover:scale-110 transition-all duration-200 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Know More</span>
                  </button>

                  <a
                    href={siteConfig.getWhatsAppUrl(
                      `Hi CareQik, I'd like to book the ${pkg.name} package. Please share the availability and booking details.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-1.5 bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy text-sm font-semibold px-3.5 sm:px-4 xl:px-4 py-2.5 rounded-lg transition-all duration-200 shrink-0 cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-navy group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
                    <span>Book Now</span>
                  </a>
                </div>
              </div>
            );

            if (isNewlyRevealed) {
              return (
                <motion.div
                  key={pkg.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                  }
                  animate={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={colSpanClasses}
                >
                  {cardContent}
                </motion.div>
              );
            }

            return (
              <div key={pkg.id} className={colSpanClasses}>
                {cardContent}
              </div>
            );
          })}
        </div>

        {/* View All / Show Less Toggle Button */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="bg-white hover:bg-surface-subtle active:scale-[0.98] text-navy border border-slate-300 text-base font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-all duration-200 cursor-pointer shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
          >
            <span>{showAll ? "Show Less" : "View All Care Options"}</span>
            {showAll ? (
              <ChevronUp
                className="w-4 h-4 text-slate-500"
                aria-hidden="true"
              />
            ) : (
              <ChevronDown
                className="w-4 h-4 text-slate-500"
                aria-hidden="true"
              />
            )}
          </button>
        </div>

        {/* Bottom Guidance CTA Band */}
        <FadeIn className="mt-14 rounded-2xl bg-surface-subtle border border-border-hairline p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-[20px] sm:text-[22px] font-semibold text-navy">
              Not sure which care option is right for you?
            </h3>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              Tell us what assistance you need. Our team will help you
              understand the available options and package details.
            </p>
          </div>

          <a
            href={siteConfig.getWhatsAppUrl(
              "Hello CareQik Team, I would like help choosing the right CareQik hospital assistance option for our visit.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white hover:bg-brand-green/10 active:scale-[0.98] text-navy border-2 border-brand-green text-base font-semibold px-6 py-3.5 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
          >
            <MessageCircle className="w-5 h-5 shrink-0 text-brand-green group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
            <span>Discuss Your Care Needs</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
};
