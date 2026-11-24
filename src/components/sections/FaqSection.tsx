import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

/**
 * Frequently Asked Questions Section
 * Accordion answering top questions about coordinator verification, booking, family updates, and service scope.
 */
export const FaqSection = () => {
  const faqs = siteConfig.faqs;
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappInquiryUrl = siteConfig.getWhatsAppUrl(
    "Hello CareQik Team, I have a question about booking a Care Coordinator.",
  );

  return (
    <section id="faqs" className="bg-white py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Sticky Section Header */}
          <FadeIn className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
              <span className="w-2 h-2 rounded-full bg-brand-green shrink-0" aria-hidden="true" />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
              Common questions, answered clearly.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Have a specific question about a hospital visit or package? Reach
              out to our team directly.
            </p>
            <div className="mt-5">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative isolate inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-brand-green/10 hover:bg-brand-green/20 text-[15px] font-semibold text-navy transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60"
              >
                <span className="relative z-10">Ask us on WhatsApp</span>
                <ArrowRight className="relative z-10 w-4 h-4 shrink-0 text-brand-green group-hover:translate-x-0.5 transition-transform duration-200 ease-out" aria-hidden="true" />
              </a>
            </div>
          </FadeIn>

          {/* Right Column: Accordion List */}
          <div className="lg:col-span-8 w-full">
            <div className="divide-y divide-border-hairline border-y border-border-hairline">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                const buttonId = `faq-btn-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <div key={faq.id} className="transition-colors">
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-[17px] font-semibold text-navy leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-brand-green"
                            : "text-slate-400"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1, height: "auto" }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0, height: "auto" }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
