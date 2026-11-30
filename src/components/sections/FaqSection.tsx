import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { FAQ_ITEMS, FAQ_SECTION_INTRO } from "../../data/faq";
import { siteConfig } from "../../config/siteConfig";

/**
 * Frequently Asked Questions Section
 * Sticky desktop intro paired with a keyboard-accessible divider accordion
 * covering all 10 approved questions and answers.
 */
export const FaqSection = () => {
  const [openId, setOpenId] = useState<string | null>(
    FAQ_ITEMS[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappInquiryUrl = siteConfig.getWhatsAppUrl(
    FAQ_SECTION_INTRO.whatsappMessage
  );

  return (
    <section
      id="faqs"
      className="bg-white py-14 sm:py-16 lg:py-20 scroll-mt-[84px] sm:scroll-mt-[92px]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,39fr)_minmax(0,61fr)] gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* Desktop sticky intro remains unpinned below lg */}
          <FadeIn className="min-w-0 lg:sticky lg:top-[104px] self-start">
            <SectionEyebrow className="[&>span:last-child]:leading-snug [&>span:last-child]:[text-wrap:balance]">
              {FAQ_SECTION_INTRO.eyebrowLineOne}{" "}
              {FAQ_SECTION_INTRO.eyebrowLineTwo}
            </SectionEyebrow>

            <h2 className="max-w-[22ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
              {FAQ_SECTION_INTRO.heading}
            </h2>

            <p className="mt-3.5 max-w-[42ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65] [text-wrap:balance]">
              {FAQ_SECTION_INTRO.description}
            </p>

            <div className="mt-6">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] px-5 rounded-xl border-2 border-[#14C38E] bg-white text-[14.5px] font-semibold text-[#0F172A] hover:bg-[#14C38E]/10 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] block shrink-0 text-[#14C38E] group-hover:scale-105 transition-transform duration-150" />
                <span>{FAQ_SECTION_INTRO.ctaLabel}</span>
              </a>
            </div>
          </FadeIn>

          <div className="min-w-0 w-full">
            <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
              {FAQ_ITEMS.map((faq, index) => {
                const isOpen = openId === faq.id;
                const buttonId = `faq-btn-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <div key={faq.id}>
                    <h3 className="m-0">
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(faq.id)}
                        className={`w-full min-h-[52px] flex items-center justify-between gap-4 text-left group cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 rounded-lg ${
                          index === 0 ? "pt-0 pb-4 sm:pb-5" : "py-4 sm:py-5"
                        }`}
                      >
                        <span
                          className={`flex-1 font-semibold text-[15.5px] sm:text-[16.5px] leading-[1.45] transition-colors duration-150 ${
                            isOpen
                              ? "text-[#0B7A58]"
                              : "text-[#0F172A] group-hover:text-[#0B7A58]"
                          }`}
                        >
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 stroke-[2] transition-transform duration-200 ease-out motion-reduce:transition-none ${
                            isOpen
                              ? "rotate-180 text-[#0B7A58]"
                              : "text-slate-500 group-hover:text-[#0B7A58]"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {/* CSS grid-row collapse prevents height-measurement scroll jumps and respects reduced motion */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 visible"
                          : "grid-rows-[0fr] opacity-0 invisible pointer-events-none"
                      }`}
                    >
                      <div className="overflow-hidden min-h-0">
                        <p className="pb-5 pr-6 sm:pr-8 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#475569]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FaqSection;
