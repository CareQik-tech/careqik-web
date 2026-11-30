import React from "react";

export interface SectionEyebrowProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Borderless Editorial Eyebrow
 * Short #14C38E horizontal bar paired with uppercase tracking label.
 */
export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`mb-3 flex items-center gap-2.5 ${className}`.trim()}>
      <span
        aria-hidden="true"
        className="h-[2px] w-5 shrink-0 rounded-full bg-[#14C38E]"
      />
      <span className="text-xs sm:text-[13px] font-bold tracking-[0.09em] uppercase leading-none text-[#0F172A]">
        {children}
      </span>
    </div>
  );
};

export default SectionEyebrow;
