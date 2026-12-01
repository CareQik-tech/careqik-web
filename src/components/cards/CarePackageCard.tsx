import React from "react";
import { Clock } from "lucide-react";
import { KineticButton } from "../ui/KineticButton";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import type { ServicePackage } from "../../types/care";

export interface PackagePricingProps {
  discountedPrice: string;
  originalPrice: string;
  discountBadge?: string;
}

/**
 * Standardized Care Package Pricing Row
 * Displays launch-offer price, original price with readable contrast, and optional discount badge.
 */
export const PackagePricing: React.FC<PackagePricingProps> = ({
  discountedPrice,
  originalPrice,
  discountBadge,
}) => {
  return (
    <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5">
      <span className="text-[24px] sm:text-[26px] font-bold leading-none tracking-[-0.02em] text-[#0F172A] tabular-nums">
        {discountedPrice}
      </span>
      <span className="text-[14px] font-medium text-slate-500 line-through tabular-nums">
        {originalPrice}
      </span>
      {discountBadge && (
        <span className="inline-flex items-center rounded-md bg-[#14C38E]/12 px-2 py-0.5 text-[11.5px] font-semibold text-[#0F172A] tabular-nums">
          {discountBadge}
        </span>
      )}
    </div>
  );
};

export interface CarePackageCardProps {
  pkg: ServicePackage;
  onSelect: (pkg: ServicePackage) => void;
  onBook?: (pkg: ServicePackage) => void;
  className?: string;
}

/**
 * Reusable Care Package Card
 * Enforces row-aligned horizontal tracks via CSS Grid subgrid on multi-column breakpoints
 * while adapting top metadata cleanly for condition-wise packages with longer durations.
 */
export const CarePackageCard: React.FC<CarePackageCardProps> = ({
  pkg,
  onSelect,
  onBook,
  className = "",
}) => {
  const isHighlighted = pkg.badge === "Most Requested";
  const isConditionCategory = pkg.category === "condition";
  const hasBadges = Boolean(pkg.badge || pkg.includesDoorstep);

  const badgePills = hasBadges ? (
    <>
      {pkg.badge && (
        <span className="inline-flex items-center shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold bg-[#14C38E]/15 border border-[#14C38E]/30 text-[#0F172A]">
          {pkg.badge}
        </span>
      )}
      {pkg.includesDoorstep && (
        <span className="inline-flex items-center shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold bg-slate-100 border border-slate-200/80 text-[#0F172A]">
          Doorstep Assistance
        </span>
      )}
    </>
  ) : null;

  return (
    <article
      className={`flex flex-col h-full md:grid md:grid-rows-[subgrid] md:row-span-5 md:gap-y-0 rounded-2xl p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 ease-out hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)] ${
        isHighlighted
          ? "bg-white border border-[#14C38E]/65 ring-1 ring-[#14C38E]/20"
          : "bg-white border border-slate-200/85 hover:border-slate-300"
      } ${className}`.trim()}
    >
      {/* 1. Top Metadata & Badge Region */}
      {isConditionCategory ? (
        <div className="flex flex-col gap-2">
          {pkg.durationOrScope && (
            <div className="inline-flex items-start gap-1.5 w-full text-[12.5px] font-medium leading-snug text-[#475569]">
              <Clock
                className="w-4 h-4 stroke-[1.85] text-[#475569] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{pkg.durationOrScope}</span>
            </div>
          )}
          {hasBadges && (
            <div className="flex flex-wrap items-center gap-1.5">
              {badgePills}
            </div>
          )}
        </div>
      ) : (
        <div className="min-h-[26px] flex items-start justify-between gap-2">
          {pkg.durationOrScope ? (
            <span className="inline-flex items-start gap-1.5 min-w-0 text-[12.5px] font-medium leading-snug text-[#475569] max-md:items-center max-md:shrink-0 max-md:whitespace-nowrap max-md:[&>svg]:mt-0">
              <Clock
                className="w-4 h-4 stroke-[1.85] text-[#475569] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{pkg.durationOrScope}</span>
            </span>
          ) : (
            <span aria-hidden="true" />
          )}

          {hasBadges && (
            <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0 max-w-[76%] max-md:shrink">
              {badgePills}
            </div>
          )}
        </div>
      )}

      {/* 2. Package Title */}
      <h3 className="mt-3 text-[17px] sm:text-[18px] font-bold leading-[1.3] tracking-[-0.015em] text-[#0F172A]">
        {pkg.name}
      </h3>

      {/* 3. Standardized Pricing Row */}
      <PackagePricing
        discountedPrice={pkg.discountedPrice}
        originalPrice={pkg.originalPrice}
        discountBadge={pkg.discountBadge}
      />

      {/* 4. Approved Description */}
      <p className="mt-3 text-[14px] leading-[1.62] text-[#475569]">
        {pkg.description || pkg.tagline}
      </p>

      {/* 5. Aligned Card Footer */}
      <div className="mt-auto pt-4">
        <div className="border-t border-slate-100 pt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(pkg)}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-[13.5px] font-semibold text-[#0F172A] whitespace-nowrap hover:bg-slate-50 hover:border-slate-400 active:scale-[0.98] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Know More
          </button>

          <KineticButton
            type="button"
            onClick={() => onBook?.(pkg)}
            leadingIcon={
              <WhatsAppIcon className="w-[17px] h-[17px] block shrink-0 text-[#0F172A]" />
            }
            className="min-h-[44px] w-full rounded-xl px-3 text-[13.5px] font-semibold whitespace-nowrap [&>span]:gap-2 shadow-2xs hover:bg-[#14C38E]/90"
          >
            Book Now
          </KineticButton>
        </div>
      </div>
    </article>
  );
};

export default CarePackageCard;
