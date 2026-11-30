import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Phone } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { KineticButton } from "../ui/KineticButton";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import type { ServicePackage } from "../../types/care";

export interface BookingModalProps {
  isOpen: boolean;
  selectedPackage?: ServicePackage | { name: string } | string | null;
  onClose: () => void;
  onExitComplete?: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Consolidated Booking Modal
 *
 * Handles both general intake ("Book a Visit" -> selectedPackage = null) and
 * package-specific intake (package cards / Details modal -> ServicePackage).
 * Coordinates reference-counted scroll locking, accessible focus trapping,
 * focus restoration without scroll jumps, and clean exit cleanup.
 */
export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  selectedPackage,
  onClose,
  onExitComplete,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);

  // Keep latest close callback without restarting focus/escape effects on parent renders
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Prevent background page scrolling while preserving the user's exact scrollY on close
  useBodyScrollLock(isOpen);

  // Capture triggering element on open transitions only and restore focus without scrolling on close
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      wasOpenRef.current = true;

      const focusTimer = window.setTimeout(() => {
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

      return () => window.clearTimeout(focusTimer);
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      if (triggerRef.current?.isConnected) {
        triggerRef.current.focus({ preventScroll: true });
      }
      triggerRef.current = null;
    }
  }, [isOpen]);

  // Dismiss on Escape and trap Tab / Shift+Tab focus strictly within the open dialog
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

  const contact = siteConfig.brand.contact;
  const packageName =
    typeof selectedPackage === "string"
      ? selectedPackage
      : (selectedPackage?.name ?? null);

  const whatsappMessage = packageName
    ? `Hi CareQik, I'm interested in booking the ${packageName} package. Could you please help me with the booking process?`
    : "Hi CareQik, I'm interested in booking your hospital companion services. I'd like to know more about the available care options and booking process.";

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    whatsappMessage
  );

  return createPortal(
    <AnimatePresence onExitComplete={onExitComplete}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          {/* Subtle Backdrop Overlay */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Compact Dialog Surface */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            aria-describedby="booking-modal-description"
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
            className="w-full max-w-xl sm:max-w-[640px] max-h-[90vh] rounded-2xl bg-white border border-slate-200/80 shadow-2xl overflow-y-auto relative my-auto z-10 p-5 sm:p-6 flex flex-col"
          >
            {/* Dynamic Header with High-Contrast Close Button */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                {packageName && (
                  <SectionEyebrow className="mb-2 [&>span:last-child]:text-[11.5px]">
                    Selected Care Package
                  </SectionEyebrow>
                )}
                <h2
                  id="booking-modal-title"
                  className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] leading-[1.3] text-[#0F172A] [text-wrap:balance]"
                >
                  {packageName
                    ? `Book ${packageName}`
                    : "How would you like to book?"}
                </h2>
                <p
                  id="booking-modal-description"
                  className="mt-1.5 text-[14px] sm:text-[15px] text-[#475569] leading-[1.55]"
                >
                  {packageName
                    ? "Choose your preferred way to connect with our team and book this package."
                    : "Choose your preferred way to get in touch with our team and book your care service."}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1.5 rounded-xl shrink-0 inline-flex items-center justify-center text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Equal Neutral Option Cards Grid */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {/* Option 1: WhatsApp */}
              <div className="h-full rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-4 sm:p-5 flex flex-col">
                <div className="min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#14C38E]/12 text-[#0B7A58] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-[19px] h-[19px] block shrink-0" />
                  </div>
                  <h3 className="mt-3.5 text-[16.5px] sm:text-[17px] font-semibold text-[#0F172A] leading-snug">
                    Book on WhatsApp
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] leading-[1.58] text-[#475569]">
                    Chat with our team to discuss your requirements and get help
                    with your booking.
                  </p>
                </div>

                <div className="mt-auto pt-4">
                  <KineticButton
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    leadingIcon={
                      <WhatsAppIcon className="w-[18px] h-[18px] block shrink-0 text-[#0F172A]" />
                    }
                    className="w-full min-h-[46px] px-4 rounded-xl text-[14.5px] font-semibold [&>span]:gap-2 hover:bg-[#14C38E]/90 shadow-2xs"
                  >
                    Book on WhatsApp
                  </KineticButton>
                </div>
              </div>

              {/* Option 2: Call */}
              <div className="h-full rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-4 sm:p-5 flex flex-col">
                <div className="min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#FF7F3F]/12 text-[#B84A14] flex items-center justify-center shrink-0">
                    <Phone
                      className="w-5 h-5 shrink-0"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3.5 text-[16.5px] sm:text-[17px] font-semibold text-[#0F172A] leading-snug">
                    Book on Call
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] leading-[1.58] text-[#475569]">
                    Speak directly with our team to discuss your care
                    requirements and booking.
                  </p>
                  {contact.phone && (
                    <div className="mt-2.5">
                      <a
                        href={contact.phoneHref}
                        className="inline-flex items-center text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] underline-offset-4 hover:text-[#FF7F3F] hover:underline transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-4">
                  <a
                    href={contact.phoneHref}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-white border border-[#FF7F3F]/60 text-[#0F172A] hover:bg-[#FFF1E9]/75 hover:border-[#FF7F3F] active:scale-[0.98] text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                  >
                    <Phone
                      className="w-[18px] h-[18px] shrink-0 text-[#FF7F3F]"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span>Book on Call</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default BookingModal;
