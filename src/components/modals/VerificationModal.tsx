import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, ShieldCheck, Lock, MessageCircle } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";

export interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * CareQik Verification & Approvals Modal
 * Presents verified business credentials, ID validation processes, and privacy safeguards.
 * Handles body scroll locking and Escape key navigation.
 */
export const VerificationModal = ({
  isOpen,
  onClose,
}: VerificationModalProps) => {
  const shouldReduceMotion = useReducedMotion();
  const config = siteConfig.verificationModal;
  const approvedCredentials = config.credentials.filter(
    (item) => item.approvedForPublicDisplay,
  );

  // Accessibility: Handle Escape key & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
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
            aria-labelledby="verification-modal-title"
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
              <div>
                <h2
                  id="verification-modal-title"
                  className="text-2xl font-bold text-navy leading-tight"
                >
                  {config.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                  {config.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close verification details"
                className="p-2 rounded-lg text-slate-400 hover:text-navy hover:bg-surface-subtle transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-600">
              {/* Credentials List / Structured Panel */}
              {approvedCredentials.length > 0 ? (
                <div className="space-y-4">
                  {approvedCredentials.map((cred) => (
                    <div
                      key={cred.id}
                      className="rounded-xl border border-border-hairline bg-surface-subtle p-5 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base sm:text-lg font-semibold text-navy">
                          {cred.name}
                        </h3>
                        {cred.categoryNote && (
                          <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-white border border-border-hairline text-slate-600 shrink-0">
                            {cred.categoryNote}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Issuing Authority
                          </span>
                          <p className="font-medium text-navy mt-0.5">
                            {cred.issuingAuthority}
                          </p>
                        </div>

                        {cred.referenceNumber && (
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                              Reference Number
                            </span>
                            <p className="font-medium text-navy mt-0.5">
                              {cred.referenceNumber}
                            </p>
                          </div>
                        )}

                        {cred.validityOrStatus && (
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                              Validity / Status
                            </span>
                            <p className="font-medium text-navy mt-0.5">
                              {cred.validityOrStatus}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Unpopulated State: Calm, structured placeholder */
                <div className="rounded-xl border border-border-hairline bg-surface-subtle p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck
                      className="w-5 h-5 text-brand-green shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-base sm:text-lg font-semibold text-navy">
                      Official Credential Details
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    CareQik maintains its business registrations, certifications
                    and applicable credential records internally. Verified
                    credential details will be displayed here once approved for
                    public listing, without publishing confidential certificate
                    scans.
                  </p>
                </div>
              )}

              {/* Privacy & Additional Verification Note Box */}
              <div className="rounded-xl border border-border-hairline bg-white p-4 sm:p-4.5 flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                <Lock
                  className="w-4 h-4 text-brand-green shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p>{config.privacyNote}</p>
                  <p className="font-medium text-navy">
                    {config.additionalVerificationNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Footer Bar */}
            <div className="p-5 sm:px-6 border-t border-border-hairline bg-white sticky bottom-0 z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-500 max-w-xs leading-normal">
                Need official verification details before booking?
              </p>

              <a
                href={siteConfig.getWhatsAppUrl(config.whatsAppCtaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="relative isolate overflow-hidden group bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy text-sm sm:text-base font-semibold px-5 py-3 rounded-lg inline-flex items-center justify-center gap-2 transition-all duration-200 shrink-0 cursor-pointer motion-reduce:hover:transform-none motion-reduce:transition-none"
              >
                <span
                  className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
                  aria-hidden="true"
                />
                <span className="relative z-10 inline-flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 shrink-0 text-navy group-hover:scale-105 transition-transform duration-200" aria-hidden="true" />
                  <span>Contact Our Team</span>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default VerificationModal;
