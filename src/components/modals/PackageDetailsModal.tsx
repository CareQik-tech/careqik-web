import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";
import type { ServicePackage } from "../../types/careqik";

export interface PackageDetailsModalProps {
  selectedPackage: ServicePackage | null;
  onClose: () => void;
}

/**
 * Package Details Modal
 * Detailed breakdown of selected service package highlights, coverage scope, and WhatsApp booking trigger.
 * Handles body scroll locking and Escape key navigation.
 */
export const PackageDetailsModal = ({
  selectedPackage,
  onClose,
}: PackageDetailsModalProps) => {
  const shouldReduceMotion = useReducedMotion();

  // Accessibility: Handle Escape key & body scroll lock
  useEffect(() => {
    if (!selectedPackage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedPackage, onClose]);

  return (
    <AnimatePresence>
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="package-modal-title"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.98, y: 12 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: 12 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] bg-white rounded-2xl border border-border-hairline flex flex-col overflow-hidden shadow-2xl relative my-auto z-10"
          >
            {/* Modal Header */}
            <div className="p-6 pb-5 border-b border-border-hairline flex items-start justify-between gap-4 sticky top-0 bg-white z-10">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-surface-subtle text-slate-600 border border-border-hairline">
                    <Clock
                      className="w-3.5 h-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>{selectedPackage.durationOrScope}</span>
                  </span>
                </div>

                <h2
                  id="package-modal-title"
                  className="text-2xl font-bold text-navy leading-tight"
                >
                  {selectedPackage.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close package details"
                className="p-2 rounded-lg text-slate-400 hover:text-navy hover:bg-surface-subtle transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-600">
              {/* Overview Description */}
              <div>
                <p className="text-base text-slate-600 leading-relaxed">
                  {selectedPackage.description || selectedPackage.tagline}
                </p>
              </div>

              {/* What's Included */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-navy mb-3">
                  What&apos;s Included
                </h3>
                <ul className="space-y-2.5">
                  {selectedPackage.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[15px] sm:text-base text-slate-700"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-brand-green shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Applicable Coverage Options */}
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-navy mb-3">
                  Applicable Coverage Options
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedPackage.coverageOptions.includes(
                    "hospital-only",
                  ) && (
                    <div className="p-3.5 rounded-xl border border-border-hairline bg-surface-subtle">
                      <h4 className="text-sm font-semibold text-navy">
                        Hospital-Only Assistance
                      </h4>
                      <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        The patient meets the assigned Care Coordinator directly
                        at the hospital.
                      </p>
                    </div>
                  )}

                  {selectedPackage.coverageOptions.includes("full") && (
                    <div className="p-3.5 rounded-xl border border-border-hairline bg-surface-subtle">
                      <h4 className="text-sm font-semibold text-navy">
                        Doorstep-to-Doorstep Assistance
                      </h4>
                      <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        The Care Coordinator accompanies the patient from home
                        to the hospital and supports the return journey home,
                        subject to the selected package.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Requirements & Important Service Note */}
              <div className="space-y-3">
                {selectedPackage.additionalNotes && (
                  <div className="p-3.5 rounded-xl border border-brand-orange/30 bg-brand-orange/10 text-xs sm:text-sm text-navy leading-relaxed">
                    <p className="font-medium">
                      {selectedPackage.additionalNotes}
                    </p>
                  </div>
                )}

                <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle text-xs sm:text-sm text-slate-600 leading-relaxed space-y-1.5">
                  <p className="font-semibold text-navy">
                    Important Service Notice
                  </p>
                  <p>
                    CareQik provides non-clinical companionship, mobility
                    assistance and hospital navigation. Assistance with hospital
                    paperwork is subject to patient/family consent and hospital
                    regulations.
                  </p>
                  <p>
                    All bookings are treated as requests until the CareQik team
                    confirms coordinator availability and visit details.
                  </p>
                  <p className="text-xs text-slate-500 pt-1.5 border-t border-border-hairline">
                    Medical diagnosis, prescriptions and clinical treatment
                    decisions remain strictly the responsibility of qualified
                    healthcare professionals.
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Footer Bar */}
            <div className="p-5 sm:px-6 border-t border-border-hairline bg-white sticky bottom-0 z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-500 max-w-xs leading-normal">
                Booking request subject to coordinator availability and
                confirmation.
              </p>

              <a
                href={siteConfig.getWhatsAppUrl(
                  `Hi CareQik, I'd like to book the ${selectedPackage.name} package. Please share the availability and booking details.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="relative isolate overflow-hidden group bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy text-base font-semibold px-5 py-3 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 shrink-0 cursor-pointer motion-reduce:hover:transform-none motion-reduce:transition-none"
              >
                <span
                  className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
                  aria-hidden="true"
                />
                <span className="relative z-10 inline-flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 shrink-0 text-navy group-hover:scale-105 transition-transform duration-200" aria-hidden="true" />
                  <span>Book Now</span>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PackageDetailsModal;
