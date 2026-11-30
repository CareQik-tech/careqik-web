import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  X,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Home,
} from "lucide-react";
import { KineticButton } from "../ui/KineticButton";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import type { ServicePackage } from "../../types/careqik";

export interface CarePackageDetailsModalProps {
  selectedPackage: ServicePackage | null;
  onClose: () => void;
  onBook: (pkg: ServicePackage) => void;
  onExitComplete?: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Care Package Details Modal
 *
 * Renders approved package pricing, duration/session scope, description,
 * and customer responsibility notes (when present), with an anchored kinetic
 * 'Book Now' footer handing off cleanly to BookingModal.
 */
export const CarePackageDetailsModal: React.FC<CarePackageDetailsModalProps> = ({
  selectedPackage,
  onClose,
  onBook,
  onExitComplete,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = Boolean(selectedPackage);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Manage reference-counted scroll locking
  useBodyScrollLock(isOpen);

  // Capture triggering element once on open and restore without scrolling on close
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      wasOpenRef.current = true;

      const timer = window.setTimeout(() => {
        if (closeButtonRef.current) {
          closeButtonRef.current.focus({ preventScroll: true });
          return;
        }
        const focusable =
          modalRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusable && focusable.length > 0) {
          focusable[0]?.focus({ preventScroll: true });
        }
      }, 40);

      return () => window.clearTimeout(timer);
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      if (triggerRef.current?.isConnected) {
        triggerRef.current.focus({ preventScroll: true });
      }
      triggerRef.current = null;
    }
  }, [isOpen]);

  // Escape dismissal and keyboard focus trap while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable =
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const activeElement = document.activeElement;

        if (!modalRef.current.contains(activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }

        if (e.shiftKey) {
          if (activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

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
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop Overlay */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-[2px]"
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
            className="w-full max-w-xl sm:max-w-2xl max-h-[88vh] bg-white rounded-2xl border border-slate-200/80 flex flex-col overflow-hidden shadow-2xl relative my-auto z-10"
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

                  {selectedPackage.includesDoorstep && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#14C38E]/12 text-navy border border-brand-green/25">
                      <Home
                        className="w-3 h-3 text-[#0B7A58]"
                        aria-hidden="true"
                      />
                      <span>Doorstep Assistance</span>
                    </span>
                  )}

                  {selectedPackage.badge && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-orange/15 text-navy border border-brand-orange/35">
                      <Sparkles
                        className="w-3 h-3 text-[#B84A14]"
                        aria-hidden="true"
                      />
                      <span>{selectedPackage.badge}</span>
                    </span>
                  )}
                </div>

                <h2
                  id="care-package-modal-title"
                  className="text-2xl sm:text-[26px] font-bold text-navy leading-tight"
                >
                  {selectedPackage.name}
                </h2>

                {/* Launch Offer Pricing */}
                <div className="mt-3 flex items-baseline gap-2.5 flex-wrap">
                  <span className="text-2xl sm:text-[28px] font-bold text-navy tracking-tight">
                    {selectedPackage.discountedPrice}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-slate-400 line-through">
                    {selectedPackage.originalPrice}
                  </span>
                  {selectedPackage.discountBadge && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#14C38E]/15 text-navy border border-brand-green/30">
                      {selectedPackage.discountBadge}
                    </span>
                  )}
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close package details"
                className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1.5 rounded-xl inline-flex items-center justify-center text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto overflow-x-hidden space-y-5 flex-1 text-slate-600">
              {/* Approved Description */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Package Overview
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  {selectedPackage.description || selectedPackage.tagline}
                </p>
              </div>

              {/* Conditional Highlights (only rendered when present on package) */}
              {selectedPackage.highlights &&
                selectedPackage.highlights.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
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

              {/* Customer Responsibility / Special Note (e.g., 31-Day Live-In Caretaker Plan) */}
              {selectedPackage.additionalNotes && (
                <div className="p-4 rounded-xl border border-brand-orange/45 bg-[#FFF1E9] text-xs sm:text-sm text-navy leading-relaxed">
                  <p>{selectedPackage.additionalNotes}</p>
                </div>
              )}

              {/* Non-Clinical Service Boundary Notice */}
              <div className="p-4 rounded-xl border border-border-hairline bg-surface-subtle/60 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-1.5">
                <div className="flex items-center gap-2 text-navy font-semibold">
                  <ShieldCheck
                    className="w-4 h-4 text-brand-green"
                    aria-hidden="true"
                  />
                  <span>CareQik Service Boundary</span>
                </div>
                <p>
                  CareQik provides dedicated non-clinical hospital
                  companionship, doorstep navigation, and administrative support.
                  All medical diagnoses, prescriptions, and clinical treatments
                  remain strictly with qualified doctors and hospital staff.
                </p>
              </div>
            </div>

            {/* Anchored Footer Bar */}
            <div className="p-4 sm:p-5 sm:px-6 border-t border-border-hairline bg-white sticky bottom-0 z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <p className="text-xs sm:text-sm text-slate-500 leading-normal">
                AWHO Founding 500 Launch Offer &bull; Subject to coordinator
                availability.
              </p>

              <KineticButton
                type="button"
                onClick={() => onBook(selectedPackage)}
                className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl text-[14.5px] font-semibold shadow-2xs hover:bg-[#14C38E]/90"
              >
                Book Now
              </KineticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default CarePackageDetailsModal;
