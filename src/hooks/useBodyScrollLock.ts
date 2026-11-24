import { useEffect } from "react";

let activeLockCount = 0;

/**
 * Global Reference-Counted Body Scroll Lock Hook
 *
 * Ensures that whenever any modal or overlay is open, body scroll is locked.
 * As soon as all active locks are released (activeLockCount <= 0), it reliably
 * resets document.body.style.overflow and document.documentElement.style.overflow to "".
 *
 * Never captures stale previousOverflow states, eliminating the bug where "hidden"
 * becomes permanently locked across modal handoffs or React Strict Mode double-effects.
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

/**
 * Emergency scroll unlock reset for edge cases.
 */
export const clearBodyScrollLock = (): void => {
  if (typeof document === "undefined") return;
  activeLockCount = 0;
  document.body.style.overflow = "";
  document.documentElement.style.overflow = "";
};
