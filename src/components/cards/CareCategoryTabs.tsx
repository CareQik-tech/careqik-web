import React from "react";
import type { CareTabMeta } from "../../data/carePackages";
import type { PackageCategory } from "../../types/care";

export interface CareCategoryTabsProps {
  tabs: readonly CareTabMeta[];
  activeTab: PackageCategory;
  categoryCounts: Record<PackageCategory, number>;
  isTabsStuck: boolean;
  stickyBarRef: React.RefObject<HTMLDivElement | null>;
  tabListRef: React.RefObject<HTMLDivElement | null>;
  tabRefs: React.MutableRefObject<
    Record<PackageCategory, HTMLButtonElement | null>
  >;
  onSelectTab: (tabId: PackageCategory) => void;
  onTabKeyDown: (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => void;
}

/**
 * Full-width opaque sticky category navigation for Care Options.
 *
 * Docked directly below the z-40 sticky Navbar (`top-[72px] sm:top-[76px] z-20`)
 * with zero backdrop transparency bleed and keyboard roving-tabindex navigation.
 */
export const CareCategoryTabs: React.FC<CareCategoryTabsProps> = ({
  tabs,
  activeTab,
  categoryCounts,
  isTabsStuck,
  stickyBarRef,
  tabListRef,
  tabRefs,
  onSelectTab,
  onTabKeyDown,
}) => {
  return (
    <div
      ref={stickyBarRef}
      className={`sticky top-[72px] sm:top-[76px] z-20 bg-white py-3 -mx-5 px-5 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 border-b transition-[border-color,box-shadow] duration-150 ${
        isTabsStuck
          ? "border-slate-200/80 shadow-[0_6px_18px_-14px_rgba(15,23,42,0.12)]"
          : "border-transparent"
      }`}
    >
      <div
        ref={tabListRef}
        role="tablist"
        aria-label="Care package categories"
        className="flex items-center flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:overflow-visible gap-1.5 w-full bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80"
      >
        {tabs.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          const count = categoryCounts[tab.id];

          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`care-tab-${tab.id}`}
              type="button"
              role="tab"
              tabIndex={isSelected ? 0 : -1}
              aria-selected={isSelected}
              aria-controls={`care-panel-${tab.id}`}
              onClick={() => onSelectTab(tab.id)}
              onKeyDown={(e) => onTabKeyDown(e, index)}
              className={`inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap md:whitespace-normal lg:whitespace-nowrap text-center leading-snug px-3.5 sm:px-4 py-2.5 rounded-xl text-[13.5px] sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14C38E] focus-visible:ring-offset-1 ${
                isSelected
                  ? "bg-white text-[#0F172A] shadow-xs ring-1 ring-[#14C38E]/40"
                  : "text-[#475569] hover:text-[#0F172A] hover:bg-white/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-200 ${
                  isSelected ? "bg-[#14C38E]" : "bg-transparent"
                }`}
              />
              <span>{tab.label}</span>
              <span
                className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[11.5px] font-semibold tabular-nums leading-none shrink-0 transition-colors duration-200 ${
                  isSelected
                    ? "bg-[#14C38E]/15 text-[#0F172A]"
                    : "bg-slate-200/70 text-[#475569]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CareCategoryTabs;
