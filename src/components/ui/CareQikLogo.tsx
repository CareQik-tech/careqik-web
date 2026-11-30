import { useState } from "react";

export interface CareQikLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

const sizeConfig = {
  sm: {
    heightClass: "h-8",
    iconSize: 28,
    textSize: "text-lg",
    gap: "gap-2",
  },
  md: {
    heightClass: "h-10",
    iconSize: 36,
    textSize: "text-xl",
    gap: "gap-2.5",
  },
  lg: {
    heightClass: "h-12",
    iconSize: 44,
    textSize: "text-2xl",
    gap: "gap-3",
  },
};

/**
 * CareQik Logo Component
 *
 * Prioritizes the client's original CareQik SVG artwork in `public/images/careqik-logo-art.svg`
 * preserving original brand colors (#14C38E, #FF7F3F, #0F172A, #DEDFE0).
 *
 * If the image is missing or cannot load, gracefully falls back to a clean geometric
 * Q/shield emblem SVG with Plus Jakarta Sans semibold wordmark.
 */
export const CareQikLogo = ({
  size = "md",
  showWordmark = true,
  className = "",
}: CareQikLogoProps) => {
  const currentSize = sizeConfig[size];
  const [imageError, setImageError] = useState(false);

  // When wordmark is requested and client SVG asset is available:
  // careqik-logo-art.svg contains the complete logo mark, full wordmark, and tagline.
  // We do NOT render duplicate text next to it.
  if (showWordmark && !imageError) {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src="/images/careqik-logo-art.svg"
          alt="CareQik — Caring for Them, Just Like You"
          decoding="async"
          className={`${currentSize.heightClass} w-auto object-contain select-none`}
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  // Fallback: minimal geometric Q / shield SVG icon (+ wordmark if requested and image failed)
  return (
    <div
      className={`inline-flex items-center ${currentSize.gap} font-sans ${className}`}
    >
      {/* Fallback Clean Geometric Emblem */}
      <svg
        width={currentSize.iconSize}
        height={currentSize.iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        role="img"
        aria-label="CareQik Emblem"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill="#14C38E"
          fillOpacity="0.12"
          stroke="#14C38E"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />
        {/* Healthcare cross in official brand green */}
        <path
          d="M18 10V26M10 18H26"
          stroke="#14C38E"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle Q-tail sweep */}
        <path
          d="M21 21L25 25"
          stroke="#14C38E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Subtle accent dot in official brand orange */}
        <circle cx="26" cy="26" r="2.5" fill="#FF7F3F" />
      </svg>

      {/* Render text only in fallback mode if image failed and showWordmark is true */}
      {showWordmark && (
        <span
          className={`font-semibold tracking-tight text-[#0F172A] select-none ${currentSize.textSize}`}
        >
          Care<span className="text-[#14C38E]">Qik</span>
        </span>
      )}
    </div>
  );
};

export default CareQikLogo;
