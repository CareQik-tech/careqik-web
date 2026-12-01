import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FadeIn } from "../ui/MotionPrimitives";
import { Container } from "../ui/Container";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { ServiceNotice } from "../ui/ServiceNotice";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { CarePackageCard } from "../cards/CarePackageCard";
import { CareCategoryTabs } from "../cards/CareCategoryTabs";
import {
  CARE_OPTIONS_INTRO,
  CARE_PACKAGES,
  CARE_TABS,
} from "../../data/carePackages";
import { getCenteredRowPlacement } from "../../utils/gridPlacement";
import { siteConfig } from "../../config/siteConfig";
import type { PackageCategory, ServicePackage } from "../../types/care";

export interface CareOptionsSectionProps {
  onSelectPackage: (pkg: ServicePackage) => void;
  onBookPackage?: (pkg: ServicePackage) => void;
}

const CareGuidanceBanner: React.FC = () => {
  const { guidanceBanner } = CARE_OPTIONS_INTRO;
  const whatsAppHref = siteConfig.getWhatsAppUrl(guidanceBanner.whatsappMessage);

  return (
    <div className="mt-8 sm:mt-10 rounded-2xl bg-[#F8FAFC] border border-[#14C38E]/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div className="max-w-xl">
        <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#0F172A] leading-snug">
          {guidanceBanner.heading}
        </h3>
        <p className="mt-2 text-[15px] sm:text-base text-[#475569] leading-relaxed">
          {guidanceBanner.description}
        </p>
      </div>

      <a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group min-h-[46px] bg-white hover:bg-[#14C38E]/10 active:scale-[0.98] text-[#0F172A] border-2 border-[#14C38E] text-[15px] font-semibold px-5 sm:px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2.5 transition-all duration-200 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none self-start lg:self-center"
      >
        <WhatsAppIcon className="w-[18px] h-[18px] block shrink-0 text-[#14C38E] group-hover:scale-110 transition-transform duration-200" />
        <span>{guidanceBanner.ctaLabel}</span>
      </a>
    </div>
  );
};

function getActivePackageIndex(grid: HTMLDivElement): number {
  const firstCard = grid.children[0] as HTMLElement | undefined;
  const secondCard = grid.children[1] as HTMLElement | undefined;
  if (!firstCard || !secondCard) return 0;

  const cardStep = secondCard.offsetLeft - firstCard.offsetLeft;
  if (cardStep <= 0) return 0;

  return Math.min(
    grid.children.length - 1,
    Math.max(0, Math.round(grid.scrollLeft / cardStep))
  );
}

const mobileCategories = CARE_TABS.map(({ id, subheading }) => ({
  id,
  subheading,
  packages: CARE_PACKAGES.filter((pkg) => pkg.category === id),
}));

interface CarePackageCarouselProps extends CareOptionsSectionProps {
  heading: string;
  packages: readonly ServicePackage[];
}

const CarePackageCarousel = ({
  heading,
  packages,
  onSelectPackage,
  onBookPackage,
}: CarePackageCarouselProps) => {
  const headingId = React.useId();
  const gridRef = useRef<HTMLDivElement>(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const measure = () => {
      setHasOverflow(grid.scrollWidth - grid.clientWidth > 1);
      setActiveIndex(getActivePackageIndex(grid));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby={headingId}>
      <div className="flex items-baseline">
        <h3 id={headingId} className="text-lg sm:text-xl font-bold text-[#0F172A]">
          {heading}
        </h3>
      </div>

      <div
        ref={gridRef}
        onScroll={(event) =>
          setActiveIndex(getActivePackageIndex(event.currentTarget))
        }
        className={`mt-4 grid items-stretch ${
          packages.length > 1
            ? "-mr-5 grid-flow-col auto-cols-[max(17.875rem,89%)] gap-3 overflow-x-auto overscroll-x-contain snap-x snap-mandatory pr-5 pt-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>article]:snap-start sm:-mr-6 sm:pr-6"
            : "grid-cols-1"
        }`}
      >
        {packages.map((pkg) => (
          <CarePackageCard
            key={pkg.id}
            pkg={pkg}
            onSelect={onSelectPackage}
            onBook={onBookPackage}
          />
        ))}
      </div>

      {hasOverflow && (
        <div aria-hidden="true" className="mt-2 flex justify-center gap-1.5">
          {packages.map((pkg, index) => (
            <span
              key={pkg.id}
              className={`h-1.5 rounded-full ${
                index === activeIndex
                  ? "w-5 bg-brand-green"
                  : "w-1.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

/**
 * Care Options Section
 * 3-category service catalog displaying all 21 packages with full-width opaque
 * sticky category tabs, symmetrically centered incomplete rows, and Important Service Note.
 */
export const CareOptionsSection = ({
  onSelectPackage,
  onBookPackage,
}: CareOptionsSectionProps) => {
  const [activeTab, setActiveTab] = useState<PackageCategory>("hourly");
  const [isTabsStuck, setIsTabsStuck] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const stickyBarRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const subheadingRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<PackageCategory, HTMLButtonElement | null>>({
    hourly: null,
    admission: null,
    condition: null,
  });

  const categoryCounts = useMemo<Record<PackageCategory, number>>(() => {
    const counts: Record<PackageCategory, number> = {
      hourly: 0,
      admission: 0,
      condition: 0,
    };
    for (const pkg of CARE_PACKAGES) {
      counts[pkg.category] += 1;
    }
    return counts;
  }, []);

  const currentTabMeta =
    CARE_TABS.find((tab) => tab.id === activeTab) ?? CARE_TABS[0];

  const displayedPackages = useMemo(
    () => CARE_PACKAGES.filter((pkg) => pkg.category === activeTab),
    [activeTab]
  );

  // Track whether sticky tabs are docked beneath the Navbar so the bottom hairline appears only when stuck
  useEffect(() => {
    let rafId: number | null = null;

    const updateStickyState = () => {
      rafId = null;
      const stickyEl = stickyBarRef.current;
      if (!stickyEl) return;

      const headerHeight =
        document.getElementById("site-topbar")?.getBoundingClientRect().height ??
        (window.innerWidth >= 640 ? 77 : 73);
      setIsTabsStuck(stickyEl.getBoundingClientRect().top <= headerHeight + 2);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateStickyState);
    };

    updateStickyState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const centerTabHorizontally = (tabId: PackageCategory) => {
    const listEl = tabListRef.current;
    const btnEl = tabRefs.current[tabId];
    if (!listEl || !btnEl || listEl.scrollWidth <= listEl.clientWidth) return;

    const targetLeft =
      btnEl.offsetLeft - (listEl.clientWidth - btnEl.clientWidth) / 2;
    listEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  // Only adjust vertical scroll if switching tabs mid-section would otherwise leave the heading above/under the sticky bar
  const alignHeadingBelowStickyIfHidden = () => {
    const headingEl = subheadingRef.current;
    const stickyEl = stickyBarRef.current;
    if (!headingEl || !stickyEl) return;

    const stickyBottom = stickyEl.getBoundingClientRect().bottom;
    const headingTop = headingEl.getBoundingClientRect().top;

    if (headingTop < stickyBottom + 8) {
      const navbarHeight =
        document.getElementById("site-topbar")?.getBoundingClientRect().height ??
        (window.innerWidth >= 640 ? 77 : 73);
      const stickyHeight = stickyEl.getBoundingClientRect().height;
      const absoluteHeadingTop = headingTop + window.scrollY;
      const targetY = Math.max(
        0,
        absoluteHeadingTop - (navbarHeight + stickyHeight + 16)
      );

      window.scrollTo({
        top: targetY,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  const selectTab = (tabId: PackageCategory) => {
    setActiveTab(tabId);
    centerTabHorizontally(tabId);
    alignHeadingBelowStickyIfHidden();
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % CARE_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + CARE_TABS.length) % CARE_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = CARE_TABS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = CARE_TABS[nextIndex];
      setActiveTab(nextTab.id);
      tabRefs.current[nextTab.id]?.focus({ preventScroll: true });
      centerTabHorizontally(nextTab.id);
      alignHeadingBelowStickyIfHidden();
    }
  };

  return (
    <section
      id="care-options"
      className="bg-white py-12 sm:py-14 lg:pt-12 lg:pb-16 scroll-mt-[73px] sm:scroll-mt-[77px]"
    >
      <Container>
        <FadeIn className="max-w-3xl">
          <SectionEyebrow>{CARE_OPTIONS_INTRO.eyebrow}</SectionEyebrow>

          <h2 className="max-w-[30ch] text-[30px] sm:text-[36px] font-bold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]">
            {CARE_OPTIONS_INTRO.heading}
          </h2>

          <p className="mt-3.5 max-w-[64ch] text-[15.5px] sm:text-[16.5px] text-[#475569] leading-[1.65] [text-wrap:balance]">
            {CARE_OPTIONS_INTRO.description}
          </p>

          <div className="mt-3.5">
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#14C38E]/25 bg-[#14C38E]/[0.07] px-3.5 py-2 text-[13px] font-medium text-[#0F172A]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#14C38E] shrink-0"
              />
              <span>{CARE_OPTIONS_INTRO.launchOfferText}</span>
            </div>
          </div>
        </FadeIn>

        <div className="mt-7 space-y-8 sm:mt-8 md:hidden">
          {mobileCategories.map(({ id, subheading, packages }) => (
            <CarePackageCarousel
              key={id}
              heading={subheading}
              packages={packages}
              onSelectPackage={onSelectPackage}
              onBookPackage={onBookPackage}
            />
          ))}
        </div>

        <div className="mt-7 hidden sm:mt-8 md:block">
          <CareCategoryTabs
            tabs={CARE_TABS}
            activeTab={activeTab}
            categoryCounts={categoryCounts}
            isTabsStuck={isTabsStuck}
            stickyBarRef={stickyBarRef}
            tabListRef={tabListRef}
            tabRefs={tabRefs}
            onSelectTab={selectTab}
            onTabKeyDown={handleTabKeyDown}
          />

          <div
            ref={subheadingRef}
            className="mt-3 pb-3.5 border-b border-slate-200/80"
          >
            <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">
              {currentTabMeta.subheading}
            </h3>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={`care-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`care-tab-${activeTab}`}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              exit={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              {/* 4-track tablet / 6-track desktop grid enables symmetric centered incomplete rows */}
              <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-5 lg:gap-6 items-stretch">
                {displayedPackages.map((pkg, index) => (
                  <CarePackageCard
                    key={pkg.id}
                    pkg={pkg}
                    onSelect={onSelectPackage}
                    onBook={onBookPackage}
                    className={getCenteredRowPlacement(
                      index,
                      displayedPackages.length
                    )}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <CareGuidanceBanner />

        <FadeIn className="mt-6">
          <ServiceNotice title={CARE_OPTIONS_INTRO.importantNoteTitle}>
            {CARE_OPTIONS_INTRO.importantNoteText}
          </ServiceNotice>
        </FadeIn>
      </Container>
    </section>
  );
};

export default CareOptionsSection;
