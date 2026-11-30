/**
 * Single-source-of-truth smooth-scroll helper for in-page navigation links.
 *
 * Why live measurement + `history.replaceState`:
 * - Measures only the fixed `<header id="site-topbar">` height (excluding the mobile drawer)
 *   so target sections land pixel-flush below the sticky bar with zero double offsets.
 * - Updates the URL hash via `history.replaceState` after calling `e.preventDefault()`,
 *   preventing the browser's native hash jump from overriding `window.scrollTo`.
 */
export function scrollToSection(
  sectionId: string,
  options?: {
    headerEl?: HTMLElement | null;
    reducedMotion?: boolean;
  }
): void {
  const behavior: ScrollBehavior = options?.reducedMotion ? "auto" : "smooth";

  if (sectionId === "top" || sectionId === "home") {
    window.scrollTo({ top: 0, behavior });
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  const targetSection = target.closest("section") ?? target;
  const header =
    options?.headerEl ??
    document.getElementById("site-topbar") ??
    document.querySelector<HTMLElement>("header");
  const headerHeight =
    header?.getBoundingClientRect().height ??
    (window.innerWidth >= 640 ? 77 : 73);

  const targetTop =
    targetSection.getBoundingClientRect().top + window.scrollY - headerHeight;

  window.scrollTo({
    top: Math.max(0, Math.round(targetTop)),
    behavior,
  });
  window.history.replaceState(null, "", `#${sectionId}`);
}
