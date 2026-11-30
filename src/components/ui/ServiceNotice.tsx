import React from "react";
import { ShieldAlert } from "lucide-react";

export interface ServiceNoticeProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Standardized Non-Clinical Service Boundary Notice
 * Shares consistent visual treatment across Care Options and About CareQik sections.
 */
export const ServiceNotice: React.FC<ServiceNoticeProps> = ({
  title,
  children,
  className = "",
}) => {
  return (
    <div
      className={`rounded-2xl bg-[#FFF1E9] border border-[#FF7F3F]/45 p-5 sm:p-6 flex items-start gap-3.5 text-[#0F172A] ${className}`.trim()}
    >
      <ShieldAlert
        className="w-5 h-5 text-[#B84A14] shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <p className="text-xs sm:text-sm leading-relaxed text-[#0F172A]">
        <strong className="font-semibold">{title}</strong> {children}
      </p>
    </div>
  );
};

export default ServiceNotice;
