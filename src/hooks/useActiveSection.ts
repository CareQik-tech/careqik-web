import { useCallback, useEffect, useRef, useState } from "react";
import type { NavLinkItem } from "../types/navigation";

export interface UseActiveSectionResult {
  activeSection: string;
  isScrolled: boolean;
  setActiveSection: (sectionId: string) => void;
  lockProgrammaticScroll: () => void;
  releaseProgrammaticLock: () => void;
}

/**
 * Single `requestAnimationFrame`-throttled scroll-spy hook for the sticky Navbar.
 *
 * Why a single scroll listener + programmatic scroll lock:
 * - Prevents the active underline from flickering across intermediate sections
 *   during click-triggered smooth scrolls (e.g., jumping from Home to About Us).
 * - Evaluates sections bottom-to-top against a viewport reading line below the header
 *   so tall catalogs like Care Options and end-of-page Contact activate deterministically.
 */
export function useActiveSection(
  links: readonly NavLinkItem[],
  headerRef: React.RefObject<HTMLElement | null>
): UseActiveSectionResult {
  const [activeSection, setActiveSection] = useState<string>("top");
  const [isScrolled, setIsScrolled] = useState(false);

  const isProgrammaticScrollRef = useRef(false);
  const scrollRafRef = useRef<number | null>(null);
  const scrollIdleTimerRef = useRef<number | null>(null);
  const scrollFallbackTimerRef = useRef<number | null>(null);

  const clearProgrammaticTimers = useCallback(() => {
    if (scrollIdleTimerRef.current !== null) {
      window.clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = null;
    }
    if (scrollFallbackTimerRef.current !== null) {
      window.clearTimeout(scrollFallbackTimerRef.current);
      scrollFallbackTimerRef.current = null;
    }
  }, []);

  const releaseProgrammaticLock = useCallback(() => {
    clearProgrammaticTimers();
    isProgrammaticScrollRef.current = false;
    setIsScrolled(window.scrollY > 12);
  }, [clearProgrammaticTimers]);

  const lockProgrammaticScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
    clearProgrammaticTimers();
    isProgrammaticScrollRef.current = true;
    scrollFallbackTimerRef.current = window.setTimeout(
      releaseProgrammaticLock,
      1200
    );
  }, [clearProgrammaticTimers, releaseProgrammaticLock]);

  useEffect(() => {
    const syncScrollState = () => {
      scrollRafRef.current = null;

      if (isProgrammaticScrollRef.current) {
        return;
      }

      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 12);

      if (scrollY < 100) {
        setActiveSection("top");
        return;
      }

      const nearBottom =
        window.innerHeight + Math.ceil(scrollY) >=
        document.documentElement.scrollHeight - 140;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const headerHeight = headerRef.current?.offsetHeight ?? 76;
      const activationLine = headerHeight + window.innerHeight * 0.35;

      let current = "top";
      for (let i = links.length - 1; i >= 0; i--) {
        const { sectionId } = links[i];
        const rawEl = document.getElementById(sectionId);
        const targetEl =
          sectionId === "contact"
            ? (rawEl?.closest("section") ?? rawEl)
            : rawEl;

        if (targetEl && targetEl.getBoundingClientRect().top <= activationLine) {
          current = sectionId;
          break;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (isProgrammaticScrollRef.current) {
        setIsScrolled(window.scrollY > 12);
        if (scrollIdleTimerRef.current !== null) {
          window.clearTimeout(scrollIdleTimerRef.current);
        }
        scrollIdleTimerRef.current = window.setTimeout(
          releaseProgrammaticLock,
          150
        );
        return;
      }

      if (scrollRafRef.current === null) {
        scrollRafRef.current = window.requestAnimationFrame(syncScrollState);
      }
    };

    const handleScrollEnd = () => {
      if (isProgrammaticScrollRef.current) {
        releaseProgrammaticLock();
      }
    };

    syncScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      clearProgrammaticTimers();
    };
  }, [clearProgrammaticTimers, headerRef, links, releaseProgrammaticLock]);

  return {
    activeSection,
    isScrolled,
    setActiveSection,
    lockProgrammaticScroll,
    releaseProgrammaticLock,
  };
}
