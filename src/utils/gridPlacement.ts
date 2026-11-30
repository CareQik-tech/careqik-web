/**
 * Computes static Tailwind column span/start classes to symmetrically center incomplete
 * trailing rows inside a responsive 4-track tablet / 6-track desktop CSS Grid.
 *
 * Why 4 tracks (`md:grid-cols-4`) and 6 tracks (`lg:grid-cols-6`) with `col-span-2`:
 * - Using 2-track cards gives exact parity with a standard 2-col tablet / 3-col desktop grid
 *   while letting us center 1 trailing card (`col-start-2` on tablet, `col-start-3` on desktop)
 *   or 2 trailing cards (`col-start-2` + `col-start-4` on desktop) using static Tailwind classes.
 * - Full-row trailing cards on desktop explicitly reset `lg:col-start-auto` so tablet lone-card
 *   centering (`md:col-start-2`) never leaks into complete 3-card desktop rows.
 */
export function getCenteredRowPlacement(index: number, total: number): string {
  const classes: string[] = ["md:col-span-2", "lg:col-span-2"];

  const isTabletLoneLast = total % 2 === 1 && index === total - 1;
  if (isTabletLoneLast) {
    classes.push("md:col-start-2");
  }

  const desktopRemainder = total % 3;
  if (desktopRemainder === 1 && index === total - 1) {
    classes.push("lg:col-start-3");
  } else if (desktopRemainder === 2 && index === total - 2) {
    classes.push("lg:col-start-2");
  } else if (desktopRemainder === 2 && index === total - 1) {
    classes.push("lg:col-start-4");
  } else if (isTabletLoneLast) {
    classes.push("lg:col-start-auto");
  }

  return classes.join(" ");
}
