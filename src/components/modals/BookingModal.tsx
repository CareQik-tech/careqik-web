import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";
import { KineticButton } from "../ui/KineticButton";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";

export interface BookingModalProps {
  isOpen: boolean;
  selectedPackage?: string | null;
  onClose: () => void;
}

/**
 * Reusable Booking Choice Modal
 *
 * Provides a clean two-option booking selection (WhatsApp or Voice Call)
 * with contextual package messaging and dynamic package heading when opened
 * from a package card or details modal, or general intake when opened from the navbar.
 */
export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  selectedPackage,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Manage reference-counted scroll locking
  useBodyScrollLock(isOpen);

  // Manage Escape key dismiss, accessible focus trap, and focus restoration
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  const whatsappMessage = selectedPackage
    ? `Hi CareQik, I'm interested in booking the ${selectedPackage} package. Could you please help me with the booking process?`
    : `Hi CareQik, I'm interested in booking your hospital companion services. I'd like to know more about the available care options and booking process.`;

  const whatsappUrl = siteConfig.getWhatsAppUrl(whatsappMessage);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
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
            aria-labelledby="booking-modal-title"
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
            className="w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl border border-border-hairline flex flex-col overflow-y-auto shadow-2xl relative my-auto z-10 p-6 sm:p-8"
          >
            {/* Header with Close Button */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                {selectedPackage && (
                  <div className="mb-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#14C38E]/12 text-navy border border-brand-green/20">
                      Selected package: {selectedPackage}
                    </span>
                  </div>
                )}
                <h2
                  id="booking-modal-title"
                  className="text-2xl sm:text-[26px] font-bold text-navy leading-tight"
                >
                  {selectedPackage
                    ? `Book ${selectedPackage}`
                    : "How would you like to book?"}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedPackage
                    ? "Choose your preferred way to connect with our team and book this package."
                    : "Choose your preferred way to get in touch with our team and book your care service."}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="p-2 -mr-2 -mt-2 rounded-lg text-slate-400 hover:text-navy hover:bg-surface-subtle transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Two Option Cards Grid */}
            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Option 1: WhatsApp */}
              <div className="rounded-2xl p-5 sm:p-6 border border-border-hairline bg-surface-subtle/50 flex flex-col justify-between hover:border-brand-green/40 transition-colors">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#14C38E]/12 flex items-center justify-center text-brand-green shrink-0 mb-4">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy">Book on WhatsApp</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Chat with our team to discuss your requirements and get help with your booking.
                  </p>
                </div>

                <div className="mt-6">
                  <KineticButton
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    leadingIcon={
                      <MessageCircle
                        className="w-4 h-4 shrink-0 text-navy group-hover:scale-110 transition-transform duration-200"
                        aria-hidden="true"
                      />
                    }
                    className="w-full justify-center px-4 py-3 text-sm font-semibold shadow-2xs"
                  >
                    Book on WhatsApp
                  </KineticButton>
                </div>
              </div>

              {/* Option 2: Call */}
              <div className="rounded-2xl p-5 sm:p-6 border border-border-hairline bg-surface-subtle/50 flex flex-col justify-between hover:border-brand-orange/40 transition-colors">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FF7F3F]/12 flex items-center justify-center text-brand-orange shrink-0 mb-4">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy">Book on Call</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Speak directly with our team to discuss your care requirements and booking.
                  </p>
                  <div className="mt-3 text-navy font-semibold text-sm sm:text-base">
                    {siteConfig.brand.contact.phone}
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href={siteConfig.brand.contact.phoneHref}
                    className="group w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-navy bg-[#FFF1E9] border border-brand-orange hover:bg-[#FFE5D6] active:scale-[0.98] transition-all duration-200 shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                  >
                    <Phone
                      className="w-4 h-4 text-brand-orange group-hover:scale-110 transition-transform duration-200 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Book on Call</span>
                    <ArrowRight
                      className="w-4 h-4 text-brand-orange group-hover:translate-x-1 transition-transform duration-200 shrink-0 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default BookingModal;
