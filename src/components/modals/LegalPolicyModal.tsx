import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, ExternalLink } from "lucide-react";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { siteConfig } from "../../config/siteConfig";
import {
  LEGAL_POLICIES,
  getLegalPolicyById,
  type LegalContentBlock,
  type LegalPolicyId,
} from "../../data/legalPolicies";

export interface LegalPolicyModalProps {
  activePolicyId: LegalPolicyId | null;
  onSelectPolicy: (policyId: LegalPolicyId) => void;
  onClose: () => void;
}

const INLINE_TOKEN_REGEX =
  /(\+91 91961 16651|contact@careqik\.com|https:\/\/careqik\.com|careqik\.com\/privacy-policy|careqik\.com|Privacy Policy \(v2\.0\)|Privacy Policy|Cancellation & Refund Policy)/g;

const linkClassName =
  "font-medium text-[#0B7A58] underline decoration-[#14C38E]/40 underline-offset-2 hover:text-[#085E44] hover:decoration-[#0B7A58] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-1";

function renderFormattedLegalText(
  text: string,
  currentPolicyId: LegalPolicyId,
  onSelectPolicy: (policyId: LegalPolicyId) => void
): React.ReactNode {
  const parts = text.split(INLINE_TOKEN_REGEX);
  if (parts.length === 1) return text;

  return parts.map((part, index) => {
    if (!part) return null;

    if (part === "+91 91961 16651") {
      return (
        <a key={index} href="tel:+919196116651" className={linkClassName}>
          {part}
        </a>
      );
    }

    if (part === "contact@careqik.com") {
      return (
        <a
          key={index}
          href="mailto:contact@careqik.com"
          className={linkClassName}
        >
          {part}
        </a>
      );
    }

    if (part === "https://careqik.com" || part === "careqik.com") {
      return (
        <a
          key={index}
          href="https://careqik.com"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {part}
        </a>
      );
    }

    if (part === "careqik.com/privacy-policy") {
      return (
        <button
          key={index}
          type="button"
          onClick={() => onSelectPolicy("privacy-policy")}
          className={`${linkClassName} cursor-pointer inline`}
        >
          {part}
        </button>
      );
    }

    if (
      (part === "Privacy Policy (v2.0)" || part === "Privacy Policy") &&
      currentPolicyId !== "privacy-policy"
    ) {
      return (
        <button
          key={index}
          type="button"
          onClick={() => onSelectPolicy("privacy-policy")}
          className={`${linkClassName} cursor-pointer inline`}
        >
          {part}
        </button>
      );
    }

    if (
      part === "Cancellation & Refund Policy" &&
      currentPolicyId !== "cancellation-refund-policy"
    ) {
      return (
        <button
          key={index}
          type="button"
          onClick={() => onSelectPolicy("cancellation-refund-policy")}
          className={`${linkClassName} cursor-pointer inline`}
        >
          {part}
        </button>
      );
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function renderContentBlock(
  block: LegalContentBlock,
  blockIdx: number,
  currentPolicyId: LegalPolicyId,
  onSelectPolicy: (policyId: LegalPolicyId) => void
): React.ReactNode {
  switch (block.type) {
    case "paragraph":
      return (
        <p
          key={blockIdx}
          className="text-[14.5px] leading-[1.68] text-[#475569]"
        >
          {renderFormattedLegalText(
            block.text,
            currentPolicyId,
            onSelectPolicy
          )}
        </p>
      );

    case "subheading":
      return (
        <h4
          key={blockIdx}
          className="pt-1 text-[14.5px] font-semibold text-[#0F172A]"
        >
          {block.text}
        </h4>
      );

    case "bullets":
      return (
        <ul
          key={blockIdx}
          className="space-y-2.5 pl-5 list-disc marker:text-[#14C38E] text-[14.5px] leading-[1.68] text-[#475569]"
        >
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>
              {item.label && (
                <strong className="font-semibold text-[#0F172A]">
                  {item.label}
                  {item.text ? " " : ""}
                </strong>
              )}
              {item.text &&
                renderFormattedLegalText(
                  item.text,
                  currentPolicyId,
                  onSelectPolicy
                )}
              {item.subItems && item.subItems.length > 0 && (
                <ul className="mt-2 space-y-1.5 pl-5 list-[circle] marker:text-slate-400">
                  {item.subItems.map((sub, subIdx) => (
                    <li key={subIdx}>
                      {sub.label && (
                        <strong className="font-semibold text-[#0F172A]">
                          {sub.label}{" "}
                        </strong>
                      )}
                      {renderFormattedLegalText(
                        sub.text,
                        currentPolicyId,
                        onSelectPolicy
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      );

    case "table": {
      const colCount = block.table.headers.length;
      const minWidthClass =
        colCount >= 4
          ? "min-w-[680px]"
          : colCount === 3
            ? "min-w-[580px]"
            : "min-w-[460px]";

      return (
        <div
          key={blockIdx}
          className="overflow-x-auto rounded-xl border border-slate-200/80 bg-white"
        >
          <table
            className={`w-full ${minWidthClass} border-collapse text-left`}
          >
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-slate-200/80">
                {block.table.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    scope="col"
                    className="px-3.5 py-3 text-[12.5px] font-semibold text-[#0F172A] align-top"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {block.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="bg-white">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3.5 py-3 text-[13.5px] leading-[1.55] align-top ${
                        cIdx === 0
                          ? "font-medium text-[#0F172A]"
                          : "text-[#475569]"
                      }`}
                    >
                      {renderFormattedLegalText(
                        cell,
                        currentPolicyId,
                        onSelectPolicy
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

/**
 * Editorial Legal Policy Reader Modal
 * Renders CareQik v2.0 Privacy Policy, Terms & Conditions, and Cancellation & Refund Policy
 * verbatim with accessible policy switching, responsive tables, and Plain English summaries.
 */
export const LegalPolicyModal: React.FC<LegalPolicyModalProps> = ({
  activePolicyId,
  onSelectPolicy,
  onClose,
}) => {
  const isOpen = activePolicyId !== null;
  const policy = activePolicyId ? getLegalPolicyById(activePolicyId) : undefined;
  const shouldReduceMotion = useReducedMotion();

  const modalRef = useRef<HTMLDivElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const tabRefs = useRef<Record<LegalPolicyId, HTMLButtonElement | null>>({
    "privacy-policy": null,
    "terms-and-conditions": null,
    "cancellation-refund-policy": null,
  });

  useBodyScrollLock(isOpen);

  // Capture trigger focus once upon open and restore upon close
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      wasOpenRef.current = true;

      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
      }, 40);

      return () => window.clearTimeout(focusTimer);
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus({ preventScroll: true });
      triggerRef.current = null;
    }
  }, [isOpen]);

  // Reset modal scroll position cleanly when switching between policies
  useEffect(() => {
    if (activePolicyId) {
      bodyScrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [activePolicyId]);

  // Escape dismissal & focus trap while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % LEGAL_POLICIES.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + LEGAL_POLICIES.length) % LEGAL_POLICIES.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = LEGAL_POLICIES.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextPolicy = LEGAL_POLICIES[nextIndex];
      onSelectPolicy(nextPolicy.id);
      tabRefs.current[nextPolicy.id]?.focus({ preventScroll: true });
    }
  };

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {policy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-policy-modal-title"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.985, y: 10 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.985, y: 10 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 my-auto w-full max-w-4xl max-h-[88vh] sm:max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200/80 shadow-2xl overflow-hidden"
          >
            {/* Sticky Reader Header */}
            <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-slate-200/80 bg-white shrink-0 space-y-3.5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2
                    id="legal-policy-modal-title"
                    className="text-[18px] sm:text-[21px] font-bold tracking-[-0.015em] text-[#0F172A] leading-snug"
                  >
                    {policy.title}
                  </h2>

                  {/* Metadata Badges */}
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#14C38E]/12 border border-[#14C38E]/25 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0B7A58]">
                      {policy.versionBadge}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#F8FAFC] border border-slate-200/80 px-2.5 py-0.5 text-[11.5px] font-medium text-[#475569]">
                      Effective Date: {policy.effectiveDate}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#F8FAFC] border border-slate-200/80 px-2.5 py-0.5 text-[11.5px] font-medium text-[#475569]">
                      CareQik Private Limited
                    </span>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close legal policy"
                  className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1.5 rounded-xl inline-flex items-center justify-center text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Policy Switcher Tabs */}
              <div
                role="tablist"
                aria-label="CareQik legal policies"
                className="flex items-center flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:overflow-visible gap-1.5 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80"
              >
                {LEGAL_POLICIES.map((tabPolicy, idx) => {
                  const isSelected = tabPolicy.id === policy.id;
                  return (
                    <button
                      key={tabPolicy.id}
                      ref={(el) => {
                        tabRefs.current[tabPolicy.id] = el;
                      }}
                      type="button"
                      role="tab"
                      tabIndex={isSelected ? 0 : -1}
                      aria-selected={isSelected}
                      onClick={() => onSelectPolicy(tabPolicy.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`shrink-0 whitespace-nowrap sm:whitespace-normal text-center px-3 py-2 rounded-lg text-[12.5px] sm:text-[13px] font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-1 ${
                        isSelected
                          ? "bg-white text-[#0F172A] shadow-xs ring-1 ring-[#14C38E]/35"
                          : "text-[#475569] hover:text-[#0F172A] hover:bg-white/60"
                      }`}
                    >
                      {tabPolicy.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Policy Body */}
            <div
              ref={bodyScrollRef}
              className="flex-1 overflow-y-auto overflow-x-hidden p-5 sm:p-6 lg:p-7 space-y-6 sm:space-y-7"
            >
              {/* Document Details Card */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4 sm:p-5 text-[13.5px] leading-[1.6] text-[#475569] space-y-1.5">
                <p>
                  <strong className="font-semibold text-[#0F172A]">
                    Effective Date:
                  </strong>{" "}
                  {policy.effectiveDate}
                </p>
                <p>
                  <strong className="font-semibold text-[#0F172A]">
                    Version:
                  </strong>{" "}
                  {policy.version}
                </p>
                <p>
                  <strong className="font-semibold text-[#0F172A]">
                    Company:
                  </strong>{" "}
                  {policy.company}
                </p>
                <p>
                  <strong className="font-semibold text-[#0F172A]">
                    {policy.addressLabel}:
                  </strong>{" "}
                  {policy.registeredAddress}
                </p>
                <p>
                  <strong className="font-semibold text-[#0F172A]">
                    Website:
                  </strong>{" "}
                  <a
                    href={policy.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClassName} inline-flex items-center gap-1`}
                  >
                    <span>{policy.website}</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </p>
                <p>
                  <strong className="font-semibold text-[#0F172A]">
                    {policy.contactLabel}:
                  </strong>{" "}
                  {policy.officialContact
                    .split(/(WhatsApp Business|\+91 91961 16651|contact@careqik\.com|Website)/g)
                    .map((segment, segIdx) => {
                      if (segment === "WhatsApp Business") {
                        return (
                          <a
                            key={segIdx}
                            href={siteConfig.getWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClassName}
                          >
                            {segment}
                          </a>
                        );
                      }
                      if (segment === "+91 91961 16651") {
                        return (
                          <a
                            key={segIdx}
                            href="tel:+919196116651"
                            className={linkClassName}
                          >
                            {segment}
                          </a>
                        );
                      }
                      if (segment === "contact@careqik.com") {
                        return (
                          <a
                            key={segIdx}
                            href="mailto:contact@careqik.com"
                            className={linkClassName}
                          >
                            {segment}
                          </a>
                        );
                      }
                      if (segment === "Website") {
                        return (
                          <a
                            key={segIdx}
                            href={policy.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClassName}
                          >
                            {segment}
                          </a>
                        );
                      }
                      return (
                        <React.Fragment key={segIdx}>{segment}</React.Fragment>
                      );
                    })}
                </p>
              </div>

              {/* Numbered Policy Sections */}
              <div className="space-y-6 sm:space-y-7">
                {policy.sections.map((section, idx) => (
                  <section
                    key={section.id}
                    aria-labelledby={`legal-sec-${section.id}`}
                    className={
                      idx === 0
                        ? "space-y-3"
                        : "pt-6 border-t border-slate-100 space-y-3"
                    }
                  >
                    <h3
                      id={`legal-sec-${section.id}`}
                      className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.01em] text-[#0F172A]"
                    >
                      {section.heading}
                    </h3>

                    <div className="space-y-3">
                      {section.blocks.map((block, blockIdx) =>
                        renderContentBlock(
                          block,
                          blockIdx,
                          policy.id,
                          onSelectPolicy
                        )
                      )}
                    </div>

                    {/* Plain English Summary Callout */}
                    <div className="mt-3.5 rounded-xl bg-[#14C38E]/[0.06] border border-[#14C38E]/20 px-4 py-3 text-[13.5px] leading-[1.6] text-[#334155]">
                      <strong className="font-semibold text-[#0B7A58]">
                        Plain English Summary:
                      </strong>{" "}
                      {renderFormattedLegalText(
                        section.plainEnglishSummary,
                        policy.id,
                        onSelectPolicy
                      )}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            {/* Sticky Minimal Footer Bar */}
            <div className="border-t border-slate-200/80 bg-[#F8FAFC] px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <span className="text-[12.5px] sm:text-[13px] font-medium text-[#64748B]">
                CareQik Private Limited &bull; v2.0
              </span>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-4 rounded-xl border border-slate-300 bg-white text-[13.5px] font-semibold text-[#0F172A] hover:bg-slate-50 hover:border-slate-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default LegalPolicyModal;
