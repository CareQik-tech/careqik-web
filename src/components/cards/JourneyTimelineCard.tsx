import React from "react";
import { Check } from "lucide-react";
import {
  CARE_JOURNEY_INTRO,
  CARE_JOURNEY_TIMELINE,
} from "../../data/careJourney";

/**
 * 8-Step Illustrative Care Journey Timeline Card
 * Renders completed, active, and upcoming milestones along one invariant vertical marker axis
 * with non-shrinking right-aligned timestamps and high-contrast elderly-friendly text.
 */
export const JourneyTimelineCard: React.FC = () => {
  const steps = CARE_JOURNEY_TIMELINE.steps;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)] overflow-hidden">
      {/* Timeline Header */}
      <div className="bg-surface-subtle px-5 sm:px-6 py-3.5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#0F172A] leading-snug">
          {CARE_JOURNEY_INTRO.cardTitle}
        </h3>
        <span className="inline-flex items-center rounded-full bg-white border border-slate-200/80 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#475569] shrink-0">
          {CARE_JOURNEY_INTRO.previewBadgeLabel}
        </span>
      </div>

      {/* 8-Step Timeline Body */}
      <div className="p-3 sm:p-3.5">
        <ol className="m-0 list-none p-0">
          {steps.map((step, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === steps.length - 1;
            const isCompleted = step.status === "completed";
            const isActive = step.status === "active";
            const isUpcoming = step.status === "upcoming";
            const prevStep = !isFirst ? steps[idx - 1] : null;
            const topLineCompleted = prevStep?.status === "completed";
            const verticalEdgeOffset = isActive ? "-top-[11px]" : "-top-[9px]";
            const verticalBottomOffset = isActive
              ? "-bottom-[11px]"
              : "-bottom-[9px]";
            const topLineHeight = isActive ? "h-[11px]" : "h-[9px]";

            return (
              <li
                key={step.stepNumber}
                className={`relative grid grid-cols-[24px_minmax(0,1fr)] gap-x-3.5 sm:gap-x-4 px-3.5 sm:px-4 border ${
                  isActive
                    ? "rounded-xl bg-[#14C38E]/[0.07] border-[#14C38E]/25 py-2.5"
                    : "border-transparent py-2"
                }`}
              >
                {/* Marker Column (Every row shares px-3.5 sm:px-4 + 1px border for invariant axis) */}
                <div className="relative flex flex-col items-center self-stretch">
                  {!isFirst && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 -translate-x-1/2 ${verticalEdgeOffset} ${topLineHeight} w-[2px] ${
                        topLineCompleted ? "bg-[#14C38E]/35" : "bg-slate-200"
                      }`}
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-center">
                    {isCompleted && (
                      <span className="w-6 h-6 rounded-full bg-[#14C38E] flex items-center justify-center text-white shrink-0">
                        <Check
                          className="w-3.5 h-3.5 stroke-[2.5]"
                          aria-hidden="true"
                        />
                      </span>
                    )}
                    {isActive && (
                      <span className="w-6 h-6 rounded-full border-2 border-[#14C38E] bg-white flex items-center justify-center shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#14C38E]" />
                      </span>
                    )}
                    {isUpcoming && (
                      <span className="w-6 h-6 rounded-full border-2 border-slate-300 bg-white flex items-center justify-center shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                      </span>
                    )}
                  </div>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 -translate-x-1/2 top-[24px] ${verticalBottomOffset} w-[2px] ${
                        isCompleted ? "bg-[#14C38E]/35" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>

                {/* Stage Content */}
                <div className="min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4">
                    <h4
                      className={`min-w-0 flex-1 font-semibold text-[15px] sm:text-[15.5px] leading-[1.4] ${
                        isUpcoming ? "text-[#475569]" : "text-[#0F172A]"
                      }`}
                    >
                      {step.title}
                    </h4>

                    {isActive ? (
                      <span className="inline-flex items-center rounded-full bg-[#14C38E]/15 border border-[#14C38E]/25 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0B7A58] shrink-0 whitespace-nowrap self-start sm:self-baseline">
                        {step.timestamp}
                      </span>
                    ) : (
                      <span className="shrink-0 whitespace-nowrap tabular-nums text-[12.5px] font-medium text-[#475569] sm:text-right">
                        {step.timestamp}
                      </span>
                    )}
                  </div>

                  <p className="mt-0.5 text-[13.5px] sm:text-[14px] leading-[1.58] text-[#475569]">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default JourneyTimelineCard;
