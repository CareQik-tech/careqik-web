import React, { useState, useEffect, useCallback, useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  X,
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Calendar,
  MapPin,
  User,
  Phone,
} from "lucide-react";
import { siteConfig } from "../../config/siteConfig";

export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type BookingStep = "phone" | "details" | "confirmation";

const getTodayIso = (): string => new Date().toISOString().split("T")[0];

/**
 * Booking Intake Modal
 *
 * 3-step intake workflow:
 *  1. 'phone': Captures Indian 10-digit mobile number with real-time validation.
 *  2. 'details': Collects patient name, package choice, hospital location, and preferred date.
 *  3. 'confirmation': Presents request summary and gives one-click WhatsApp handoff.
 *
 * Submissions are explicitly presented as booking requests awaiting coordinator
 * confirmation, rather than instant automated dispatches or simulated OTP checks.
 * Manages body scroll locking and Escape key cleanup for accessibility.
 */
export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState<BookingStep>("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState(
    siteConfig.carePackages[0]?.name || "Not sure yet — help me choose",
  );
  const [hospitalAndCity, setHospitalAndCity] = useState("");
  const [preferredDate, setPreferredDate] = useState("");

  const resetForm = useCallback(() => {
    setStep("phone");
    setPhoneNumber("");
    setPhoneError(null);
    setName("");
    setNameError(null);
    setSelectedPackage(
      siteConfig.carePackages[0]?.name || "Not sure yet — help me choose",
    );
    setHospitalAndCity("");
    setPreferredDate("");
  }, []);

  const handleClose = useCallback(() => {
    onClose();
    // Delay form reset until exit transition finishes
    setTimeout(() => {
      resetForm();
    }, 250);
  }, [onClose, resetForm]);

  // Lock body scroll and register Escape listener while modal is active
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, handleClose]);

  // Handle Step 1 Phone Continue
  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneNumber.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      setPhoneError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setPhoneError(
        "Please enter a valid mobile number starting with 6, 7, 8, or 9.",
      );
      return;
    }
    setPhoneError(null);
    setStep("details");
  };

  // Handle Step 2 Details Submit
  // TODO: Replace Step 2 with OTP verification or connect directly to CareQik booking API once backend is ready.
  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError("Please enter your full name.");
      return;
    }
    setNameError(null);
    setStep("confirmation");
  };

  const todayIso = useMemo(() => getTodayIso(), []);

  const whatsAppDirectUrl = siteConfig.getWhatsAppUrl(
    "Hello CareQik Team, I would like to book a Care Coordinator for a hospital visit. Please share availability and booking details.",
  );

  const whatsAppConfirmationUrl = siteConfig.getWhatsAppUrl(
    `Hello CareQik Team, I submitted a booking request for ${name.trim()} (${selectedPackage}${
      hospitalAndCity.trim() ? ", " + hospitalAndCity.trim() : ""
    }). Please confirm coordinator availability.`,
  );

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
            onClick={handleClose}
            className="fixed inset-0 bg-navy/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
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
            className="w-full max-w-lg bg-white rounded-2xl border border-border-hairline flex flex-col overflow-hidden shadow-2xl relative my-auto z-10"
          >
            {/* Modal Header */}
            <div className="p-6 pb-4 border-b border-border-hairline flex items-start justify-between gap-4 bg-white">
              <div className="flex-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-green"
                    aria-hidden="true"
                  />
                  CareQik Hospital Companionship
                </span>
                <h2
                  id="booking-modal-title"
                  className="text-xl sm:text-2xl font-bold text-navy mt-1 tracking-tight"
                >
                  {step === "confirmation"
                    ? "Booking Request Submitted"
                    : "Book a Visit"}
                </h2>
                {step === "phone" && (
                  <p className="text-sm text-navy/70 mt-1 leading-relaxed">
                    Enter your mobile number to get started, or connect directly
                    on WhatsApp.
                  </p>
                )}
                {step === "details" && (
                  <p className="text-sm text-navy/70 mt-1 leading-relaxed">
                    Share a few visit details so we can assign the right
                    coordinator.
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close booking dialog"
                className="p-2 rounded-lg text-navy/60 hover:text-navy hover:bg-surface-subtle transition-colors shrink-0 -mr-2 -mt-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* STEP 1: Phone Entry */}
              {step === "phone" && (
                <div className="space-y-5">
                  <form
                    onSubmit={handlePhoneSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                      >
                        Mobile Number <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex rounded-lg shadow-none">
                        <span className="inline-flex items-center px-3.5 rounded-l-lg border border-r-0 border-border-hairline bg-surface-subtle text-navy/80 text-[15px] font-medium select-none">
                          <Phone
                            className="w-4 h-4 mr-1.5 text-navy/40 shrink-0"
                            aria-hidden="true"
                          />
                          +91
                        </span>
                        <input
                          id="booking-phone"
                          type="tel"
                          inputMode="numeric"
                          value={phoneNumber}
                          onChange={(e) => {
                            const val = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10);
                            setPhoneNumber(val);
                            if (phoneError) setPhoneError(null);
                          }}
                          placeholder="98765 43210"
                          maxLength={10}
                          autoFocus
                          aria-invalid={Boolean(phoneError)}
                          aria-describedby={
                            phoneError ? "phone-error" : undefined
                          }
                          className="flex-1 min-w-0 block w-full px-3.5 py-2.5 rounded-none rounded-r-lg border border-border-hairline text-navy placeholder:text-navy/35 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green bg-white transition-colors"
                        />
                      </div>
                      {phoneError && (
                        <p
                          id="phone-error"
                          className="text-xs text-rose-600 mt-1.5 font-medium"
                        >
                          {phoneError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="relative isolate overflow-hidden group w-full bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 cursor-pointer flex items-center justify-center text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                    >
                      <span
                        className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
                        aria-hidden="true"
                      />
                      <span className="relative z-10">Continue</span>
                    </button>
                  </form>

                  {/* OR Divider */}
                  <div className="relative flex items-center justify-center">
                    <div
                      className="absolute inset-0 flex items-center"
                      aria-hidden="true"
                    >
                      <div className="w-full border-t border-border-hairline" />
                    </div>
                    <span className="relative bg-white px-3 text-xs uppercase tracking-wider text-navy/40 font-semibold">
                      or
                    </span>
                  </div>

                  {/* Book via WhatsApp Button */}
                  <a
                    href={whatsAppDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-brand-green/10 active:scale-[0.98] text-navy border-2 border-brand-green font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 text-[15px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-brand-green group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
                    <span>Book via WhatsApp</span>
                  </a>

                  {/* Privacy Assurance */}
                  <div className="flex items-center gap-2 pt-1 text-xs text-navy/60">
                    <ShieldCheck
                      className="w-4 h-4 text-brand-green shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Your number is only used to coordinate your booking
                      request.
                    </span>
                  </div>
                </div>
              )}

              {/* STEP 2: Quick Visit Details */}
              {step === "details" && (
                <form
                  onSubmit={handleDetailsSubmit}
                  noValidate
                  className="space-y-4"
                >
                  {/* Change Number Link */}
                  <div className="flex items-center justify-between pb-1 border-b border-border-hairline">
                    <button
                      type="button"
                      onClick={() => setStep("phone")}
                      className="group relative isolate inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-green/10 hover:bg-brand-green/20 text-xs font-semibold text-navy transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60"
                    >
                      <ArrowLeft
                        className="relative z-10 w-3.5 h-3.5 text-brand-green group-hover:-translate-x-0.5 transition-transform duration-200 ease-out"
                        aria-hidden="true"
                      />
                      <span className="relative z-10">Change number (+91 {phoneNumber})</span>
                    </button>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-orange/15 border border-brand-orange/30 text-navy">
                      <span className="w-1 h-1 rounded-full bg-brand-orange" aria-hidden="true" />
                      Step 2 of 2
                    </span>
                  </div>

                  {/* Your Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                    >
                      Your Name <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-navy/40">
                        <User className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (nameError) setNameError(null);
                        }}
                        placeholder="e.g. Rahul Sharma"
                        autoFocus
                        aria-invalid={Boolean(nameError)}
                        aria-describedby={nameError ? "name-error" : undefined}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border-hairline text-navy placeholder:text-navy/35 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green bg-white transition-colors"
                      />
                    </div>
                    {nameError && (
                      <p
                        id="name-error"
                        className="text-xs text-rose-600 mt-1.5 font-medium"
                      >
                        {nameError}
                      </p>
                    )}
                  </div>

                  {/* Care Option */}
                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                    >
                      Care Option
                    </label>
                    <select
                      id="booking-package"
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border-hairline text-navy text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green bg-white transition-colors cursor-pointer"
                    >
                      <option value="Not sure yet — help me choose">
                        Not sure yet — help me choose
                      </option>
                      {siteConfig.carePackages.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.name} ({pkg.durationOrScope})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Hospital & City (Optional) */}
                  <div>
                    <label
                      htmlFor="booking-hospital"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                    >
                      Hospital & City{" "}
                      <span className="text-navy/40 font-normal lowercase">
                        (optional)
                      </span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-navy/40">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <input
                        id="booking-hospital"
                        type="text"
                        value={hospitalAndCity}
                        onChange={(e) => setHospitalAndCity(e.target.value)}
                        placeholder="e.g. Apollo Hospital, Mumbai"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border-hairline text-navy placeholder:text-navy/35 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Preferred Date (Optional) */}
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                    >
                      Preferred Visit Date{" "}
                      <span className="text-navy/40 font-normal lowercase">
                        (optional)
                      </span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-navy/40">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border-hairline text-navy text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Non-clinical honesty reminder */}
                  <p className="text-[12px] text-navy/60 leading-relaxed bg-surface-subtle p-3 rounded-lg border border-border-hairline">
                    CareQik confirms coordinator availability before finalizing
                    any booking. No advance payment is charged right now.
                  </p>

                  <button
                    type="submit"
                    className="relative isolate overflow-hidden group w-full bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 cursor-pointer flex items-center justify-center text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                  >
                    <span
                      className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">Submit Booking Request</span>
                  </button>
                </form>
              )}

              {/* STEP 3: Confirmation View */}
              {step === "confirmation" && (
                <div className="text-center py-2 space-y-5">
                  <div className="w-14 h-14 rounded-full bg-brand-green/15 text-navy flex items-center justify-center mx-auto">
                    <CheckCircle2
                      className="w-8 h-8 text-brand-green"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-navy">
                      Booking Request Received
                    </h3>
                    <p className="text-sm text-navy/70 leading-relaxed max-w-sm mx-auto">
                      Thank you{name.trim() ? `, ${name.trim()}` : ""}. Our team
                      will review coordinator availability and reach out to you
                      on{" "}
                      <span className="font-semibold text-navy">
                        +91 {phoneNumber}
                      </span>{" "}
                      shortly.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-surface-subtle border border-border-hairline rounded-xl p-4 text-left space-y-2 text-xs">
                    <div className="flex justify-between items-center py-1 border-b border-border-hairline/60">
                      <span className="text-navy/60 font-medium">
                        Contact Number:
                      </span>
                      <span className="text-navy font-semibold">
                        +91 {phoneNumber}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-border-hairline/60">
                      <span className="text-navy/60 font-medium">
                        Care Option:
                      </span>
                      <span className="text-navy font-semibold text-right truncate max-w-[200px]">
                        {selectedPackage}
                      </span>
                    </div>
                    {hospitalAndCity.trim() && (
                      <div className="flex justify-between items-center py-1 border-b border-border-hairline/60">
                        <span className="text-navy/60 font-medium">
                          Hospital & City:
                        </span>
                        <span className="text-navy font-semibold text-right truncate max-w-[200px]">
                          {hospitalAndCity.trim()}
                        </span>
                      </div>
                    )}
                    {preferredDate && (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-navy/60 font-medium">
                          Preferred Date:
                        </span>
                        <span className="text-navy font-semibold">
                          {preferredDate}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Faster WhatsApp Option */}
                  <div className="pt-1">
                    <a
                      href={whatsAppConfirmationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative isolate inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/10 hover:bg-brand-green/20 text-xs font-semibold text-navy transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60"
                    >
                      <MessageCircle
                        className="relative z-10 w-3.5 h-3.5 shrink-0 text-brand-green group-hover:scale-110 transition-transform duration-200"
                        aria-hidden="true"
                      />
                      <span className="relative z-10">Need faster assistance? Chat on WhatsApp</span>
                    </a>
                  </div>

                  {/* Done Button */}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full bg-navy hover:bg-navy/90 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors cursor-pointer text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
