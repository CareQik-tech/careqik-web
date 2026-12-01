import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { CareQikLogo } from "../ui/CareQikLogo";
import { KineticButton } from "../ui/KineticButton";
import { Container } from "../ui/Container";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useActiveSection } from "../../hooks/useActiveSection";
import { scrollToSection } from "../../utils/scrollToSection";
import {
  NAVBAR_BOOK_CTA_LABEL,
  PRIMARY_NAV_LINKS,
} from "../../data/navigation";

export interface NavbarProps {
  onOpenBooking?: () => void;
}

/**
 * Sticky Primary Navigation Bar
 * Pairs unified desktop editorial underlines with a scroll-locked mobile drawer
 * and single-source-of-truth smooth section scrolling.
 */
export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const drawerScrollTimerRef = useRef<number | null>(null);

  const { activeSection, isScrolled, setActiveSection, lockProgrammaticScroll } =
    useActiveSection(PRIMARY_NAV_LINKS, headerRef);

  // Lock background page scroll while mobile drawer is open
  useBodyScrollLock(mobileMenuOpen);

  useEffect(() => {
    return () => {
      if (drawerScrollTimerRef.current !== null) {
        window.clearTimeout(drawerScrollTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const tablet = window.matchMedia("(min-width: 48rem)");
    const closeDrawerOnTablet = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };

    tablet.addEventListener("change", closeDrawerOnTablet);
    return () => tablet.removeEventListener("change", closeDrawerOnTablet);
  }, []);

  // Dismiss mobile drawer on Escape key and restore focus to the menu button
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToTarget = (sectionId: string) => {
    scrollToSection(sectionId, {
      headerEl: headerRef.current,
      reducedMotion: Boolean(shouldReduceMotion),
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();

    // Arm scroll-spy lock before scrolling so the active underline glides directly to the target
    lockProgrammaticScroll();

    const wasDrawerOpen = mobileMenuOpen;
    setMobileMenuOpen(false);
    setActiveSection(sectionId);

    if (wasDrawerOpen) {
      // Allow useBodyScrollLock cleanup to restore document overflow before smooth scroll begins
      if (drawerScrollTimerRef.current !== null) {
        window.clearTimeout(drawerScrollTimerRef.current);
      }
      drawerScrollTimerRef.current = window.setTimeout(() => {
        scrollToTarget(sectionId);
      }, 30);
      return;
    }

    scrollToTarget(sectionId);
  };

  return (
    <>
      {/* Preserve the mobile top bar's in-flow height, including its border. */}
      <div aria-hidden="true" className="h-[73px] sm:h-[77px] md:hidden" />
      <header
        id="site-topbar"
        ref={headerRef}
        data-menu-open={mobileMenuOpen}
        className={`group/topbar sticky top-0 z-40 w-full transition-[background-color,box-shadow,border-color] duration-200 max-md:fixed max-md:inset-x-0 max-md:bg-white ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)]"
            : "bg-white/90 backdrop-blur-md border-b border-slate-200/60"
        }`}
      >
        <Container className="h-[72px] sm:h-[76px] flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "top")}
              aria-label="CareQik Home"
              className="inline-flex items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
            >
              <CareQikLogo size="md" />
            </a>
          </div>

          {/* Desktop Editorial Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-8"
          >
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive = activeSection === link.sectionId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.sectionId)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 px-1 rounded-md text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2 ${
                    isActive
                      ? "text-[#0F172A]"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion
                          ? undefined
                          : "careqik-nav-active-underline"
                      }
                      initial={shouldReduceMotion ? { opacity: 0 } : false}
                      animate={shouldReduceMotion ? { opacity: 1 } : undefined}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.15 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="pointer-events-none absolute inset-x-1 -bottom-1 h-[2px] rounded-full bg-[#14C38E]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <KineticButton
              onClick={onOpenBooking}
              inert={mobileMenuOpen}
              className={`hidden sm:inline-flex min-h-[44px] px-5 py-2.5 rounded-xl text-[15px] ease-out motion-safe:max-md:[transition-property:all,visibility] motion-safe:max-md:[transition-duration:200ms,0s] ${
                mobileMenuOpen ? "max-md:invisible" : ""
              }`}
            >
              {NAVBAR_BOOK_CTA_LABEL}
            </KineticButton>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl text-[#0F172A] hover:bg-slate-100 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-2"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              key="mobile-drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
              className="absolute inset-x-0 top-full mt-px h-[calc(100dvh-100%-1px)] overflow-hidden group-data-[menu-open=false]/topbar:pointer-events-none md:hidden"
            >
              <div
                onClick={() => setMobileMenuOpen(false)}
                className="absolute inset-0 bg-[#0F172A]/25 backdrop-blur-[1px]"
                aria-hidden="true"
              />

              <motion.div
                id="mobile-nav-menu"
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                animate={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-h-full overflow-y-auto overscroll-contain border-b border-slate-200 bg-white shadow-[0_16px_40px_-16px_rgba(15,23,42,0.16)]"
              >
                <Container className="py-4 flex flex-col gap-3">
                  <nav
                    className="flex flex-col gap-1"
                    aria-label="Mobile Navigation"
                  >
                    {PRIMARY_NAV_LINKS.map((link) => {
                      const isActive = activeSection === link.sectionId;

                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.sectionId)}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex items-center gap-3 py-3 px-4 rounded-xl text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] ${
                            isActive
                              ? "bg-[#14C38E]/[0.08] text-[#0F172A]"
                              : "text-[#475569] hover:text-[#0F172A] hover:bg-slate-50 active:bg-slate-100"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-4 rounded-full shrink-0 transition-opacity duration-200 ${
                              isActive
                                ? "bg-[#14C38E] opacity-100"
                                : "bg-transparent opacity-0"
                            }`}
                          />
                          <span>{link.label}</span>
                        </a>
                      );
                    })}
                  </nav>

                  <div className="pt-3 border-t border-slate-200/80">
                    <KineticButton
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenBooking?.();
                      }}
                      className="w-full min-h-[46px] px-5 py-3 rounded-xl text-[15px] ease-out group-data-[menu-open=false]/topbar:invisible group-data-[menu-open=false]/topbar:transition-none"
                    >
                      {NAVBAR_BOOK_CTA_LABEL}
                    </KineticButton>
                  </div>
                </Container>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
