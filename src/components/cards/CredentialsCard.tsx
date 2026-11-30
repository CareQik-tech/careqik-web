import React from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { ABOUT_SECTION_DATA } from "../../data/about";
import { scrollToSection } from "../../utils/scrollToSection";

/**
 * CareQik Credentials & Service Standards Card
 * Displays CareQik's legal accountability, verification discipline, and non-clinical scope.
 */
export const CredentialsCard: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { credentialsCard } = ABOUT_SECTION_DATA;

  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)]">
      {/* Card Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#14C38E]/12 text-[#0B7A58] flex items-center justify-center shrink-0">
          <ShieldCheck
            className="w-5 h-5 shrink-0"
            strokeWidth={1.85}
            aria-hidden="true"
          />
        </div>
        <h3 className="text-[17px] sm:text-[18px] font-bold tracking-[-0.015em] text-[#0F172A] leading-snug">
          {credentialsCard.title}
        </h3>
      </div>

      {/* Credential Rows with Symmetric Divider Rhythm */}
      <div className="mt-5 divide-y divide-slate-100">
        {credentialsCard.items.map((item, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === credentialsCard.items.length - 1;
          const spacingClass = isFirst
            ? "pb-3.5 sm:pb-4"
            : isLast
              ? "pt-3.5 sm:pt-4"
              : "py-3.5 sm:py-4";

          return (
            <div key={item.title} className={spacingClass}>
              {item.badge ? (
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[14.5px] font-semibold leading-snug text-[#0F172A]">
                    {item.title}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14C38E]/12 border border-[#14C38E]/25 px-2.5 py-0.5 text-[12px] font-semibold text-[#0B7A58] shrink-0">
                    <ShieldCheck
                      className="w-3.5 h-3.5 shrink-0 stroke-[2.2]"
                      aria-hidden="true"
                    />
                    <span>{item.badge}</span>
                  </span>
                </div>
              ) : (
                <h4 className="text-[14.5px] font-semibold leading-snug text-[#0F172A]">
                  {item.title}
                </h4>
              )}
              <p className="mt-1 text-[13.5px] sm:text-[14px] font-normal leading-[1.6] text-[#475569]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Card Footer Contact Anchor Link */}
      <div className="mt-5 pt-4 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]">
          <span className="text-[#475569]">
            {credentialsCard.footerPrompt}
          </span>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact", {
                reducedMotion: Boolean(shouldReduceMotion),
              });
            }}
            className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B7A58] hover:text-[#085E44] transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 shrink-0"
          >
            <span>{credentialsCard.footerLinkLabel}</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default CredentialsCard;
