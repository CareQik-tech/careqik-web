import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Clock, CheckCircle2, ShieldCheck, Tag } from "lucide-react";
import { KineticButton } from "../ui/KineticButton";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import type { ServicePackage } from "../../types/careqik";

export interface CarePackageDetailsModalProps {
  selectedPackage: ServicePackage | null;
  onClose: () => void;
  onBook: (packageName: string) => void;
  onExitComplete?: () => void;
}

/**
 * Care Package Details Modal
 *
 * Detailed breakdown of approved care package highlights, scope, and coverage.
 * Features an anchored kinetic 'Book Now →' footer that cleanly closes this modal
 * and opens the reusable BookingModal with package context.
 */
export const CarePackageDetailsModal: React.FC<CarePackageDetailsModalProps> = ({
  selectedPackage,
  onClose,
  onBook,
  onExitComplete,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Manage reference-counted scroll locking
  useBodyScrollLock(Boolean(selectedPackage));

  // Manage Escape key dismiss, accessible focus trap, and focus restoration
  useEffect(() => {
    if (!selectedPackage) return;

    triggerRef.current = document.activeElement as HTMLElement;

    // Focus the first interactive element on mount
    const timer = setTimeout(() => {
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable && focusable.length > 0) {
        focusable[0]?.focus({ preventScroll: true });
      }
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
      if (triggerRef.current) {
        triggerRef.current.focus({ preventScroll: true });
      }
    };
  }, [selectedPackage, onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence onExitComplete={onExitComplete}>
      {selectedPackage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop Overlay */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-navy/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="care-package-modal-title"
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
            className="w-full max-w-xl sm:max-w-2xl max-h-[88vh] bg-white rounded-2xl border border-border-hairline flex flex-col overflow-hidden shadow-2xl relative my-auto z-10"
          >
            {/* Anchored Header */}
            <div className="p-5 sm:p-6 pb-4 border-b border-border-hairline flex items-start justify-between gap-4 sticky top-0 bg-white z-10">
              <div className="flex-1">
                {/* Package Badges & Scope */}
                <div className="flex items-center gap-2 flex-wrap mb-2.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-surface-subtle text-slate-700 border border-border-hairline">
                    <Clock
                      className="w-3.5 h-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>{selectedPackage.durationOrScope}</span>
                  </span>

                  {selectedPackage.priceLabel && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-surface-subtle text-slate-700 border border-border-hairline">
                      <Tag
                        className="w-3.5 h-3.5 text-slate-400"
                        aria-hidden="true"
                      />
                      <span>{selectedPackage.priceLabel}</span>
                    </span>
                  )}

                  {selectedPackage.badge && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-orange/15 text-brand-orange border border-brand-orange/30">
                      {selectedPackage.badge}
                    </span>
                  )}

                  {selectedPackage.popular && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-green/15 text-brand-green border border-brand-green/30">
                      Popular Choice
                    </span>
                  )}
                </div>

                <h2
                  id="care-package-modal-title"
                  className="text-2xl sm:text-[26px] font-bold text-navy leading-tight"
                >
                  {selectedPackage.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close package details"
                className="p-2 -mr-2 -mt-2 rounded-lg text-slate-400 hover:text-navy hover:bg-surface-subtle transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto overflow-x-hidden space-y-6 flex-1 text-slate-600">
              {/* Overview Description */}
              <div>
                <p className="text-base text-slate-700 leading-relaxed">
                  {selectedPackage.description || selectedPackage.tagline}
                </p>
              </div>

              {/* What's Included */}
              {selectedPackage.highlights && selectedPackage.highlights.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy mb-3">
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
              )}

              {/* Applicable Coverage Options */}
              {selectedPackage.coverageOptions && selectedPackage.coverageOptions.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy mb-3">
                    Applicable Coverage Options
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedPackage.coverageOptions.includes("hospital-only") && (
                      <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/70">
                        <h4 className="text-sm font-semibold text-navy">
                          Hospital-Only Assistance
                        </h4>
                        <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          The Care Coordinator meets the patient at the hospital entrance/lobby, provides dedicated navigation throughout the visit, and ensures a safe handover back at the exit gate.
                        </p>
                      </div>
                    )}

                    {selectedPackage.coverageOptions.includes("full") && (
                      <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/70">
                        <h4 className="text-sm font-semibold text-navy">
                          Doorstep-to-Doorstep Assistance
                        </h4>
                        <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          The Care Coordinator arrives at the patient&apos;s residence, accompanies them safely to the hospital, assists through all clinical queues and formalities, and escorts them safely back to their home doorstep.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Special Note (e.g. 24-Hour Shift package) */}
              {selectedPackage.additionalNotes && (
                <div className="p-4 rounded-xl border border-brand-orange/30 bg-brand-orange/10 text-xs sm:text-sm text-navy leading-relaxed">
                  <p className="font-semibold text-navy">Special Staffing Notice</p>
                  <p className="mt-1 text-slate-700">
                    {selectedPackage.additionalNotes}
                  </p>
                </div>
              )}

              {/* Important Service Boundary Notice */}
              <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/60 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2">
                <div className="flex items-center gap-2 text-navy font-semibold">
                  <ShieldCheck className="w-4 h-4 text-brand-green" aria-hidden="true" />
                  <span>CareQik Service Boundary</span>
                </div>
                <p>
                  CareQik provides non-clinical companionship, mobility assistance, and hospital navigation. Assistance with hospital formalities is conducted with patient and family consent.
                </p>
                <p className="text-xs text-slate-500 pt-1.5 border-t border-border-hairline">
                  Medical diagnosis, prescriptions, and clinical treatment decisions remain strictly the responsibility of qualified healthcare professionals.
                </p>
              </div>
            </div>

            {/* Anchored Footer Bar */}
            <div className="p-4 sm:p-5 sm:px-6 border-t border-border-hairline bg-white sticky bottom-0 z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <p className="text-xs sm:text-sm text-slate-500 leading-normal">
                Booking request subject to coordinator availability and confirmation.
              </p>

              <KineticButton
                type="button"
                onClick={() => onBook(selectedPackage.name)}
                className="w-full sm:w-auto px-6 py-2.5 text-sm sm:text-base font-semibold shadow-2xs"
              >
                Book Now
              </KineticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default CarePackageDetailsModal;
