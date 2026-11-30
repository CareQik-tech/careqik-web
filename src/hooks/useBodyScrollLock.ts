import { useEffect } from "react";

let activeLockCount = 0;

/**
 * Reference-counted body scroll lock hook for overlays, modals, and drawers.
 *
 * Why reference counting instead of capturing `previousOverflow`:
 * - Prevents stale `"hidden"` locks across sequential modal transitions (e.g., Details -> Booking)
 *   and React Strict Mode double-mount cycles.
 */
export const useBodyScrollLock = (isLocked: boolean): void => {
  useEffect(() => {
    if (typeof document === "undefined" || !isLocked) return;

    activeLockCount++;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      activeLockCount = Math.max(0, activeLockCount - 1);
      if (activeLockCount === 0) {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
      }
    };
  }, [isLocked]);
};
