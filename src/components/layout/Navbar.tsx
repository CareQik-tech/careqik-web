import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { CareQikLogo } from "../ui/CareQikLogo";

export interface NavbarProps {
  onOpenBooking?: () => void;
}

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Care Options", href: "#care-options" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/**
 * Primary Navigation Bar
 * Sticky top header providing desktop anchor links, booking trigger, and animated mobile drawer.
 */
export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Closes the mobile drawer smoothly when navigating to an anchor section
  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8 h-20 flex items-center justify-between gap-6">
        <div className="flex items-center shrink-0">
          <a
            href="#top"
            aria-label="CareQik Home"
            className="inline-flex items-center"
          >
            <CareQikLogo size="md" />
          </a>
        </div>

        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main Navigation"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => setHoveredNav(link.label)}
              onFocus={() => setHoveredNav(link.label)}
              onBlur={() => setHoveredNav(null)}
              className="relative isolate px-3.5 py-2 rounded-full text-[15px] font-medium text-navy transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60"
            >
              {hoveredNav === link.label && (
                <motion.span
                  layoutId="nav-hover-pill"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 34 }
                  }
                  className="absolute inset-0 rounded-full bg-brand-green/12 z-0 pointer-events-none"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 pointer-events-none">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="relative isolate overflow-hidden group hidden sm:inline-flex items-center gap-2 bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy text-[15px] font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
          >
            <span
              className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
              aria-hidden="true"
            />
            <span className="relative z-10">Book a Visit</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="md:hidden p-2.5 rounded-lg text-navy hover:bg-brand-green/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, height: "auto" }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-b border-border-hairline bg-white/98 backdrop-blur-md overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col gap-3">
              <nav
                className="flex flex-col gap-1"
                aria-label="Mobile Navigation"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="px-3 py-2.5 rounded-lg text-[16px] font-medium text-navy hover:bg-brand-green/10 active:bg-brand-green/15 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="pt-3 border-t border-border-hairline">
                <button
                  type="button"
                  onClick={() => {
                    handleLinkClick();
                    onOpenBooking?.();
                  }}
                  className="relative isolate overflow-hidden group w-full inline-flex items-center justify-center gap-2 bg-brand-green hover:shadow-md hover:shadow-brand-green/25 hover:-translate-y-0.5 active:scale-[0.98] text-navy text-[15px] font-semibold px-5 py-3 rounded-lg transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 motion-reduce:hover:transform-none motion-reduce:transition-none"
                >
                  <span
                    className="absolute inset-0 z-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none motion-reduce:hidden"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">Book a Visit</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
