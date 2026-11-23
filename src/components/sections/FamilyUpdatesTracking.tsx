import { Check, FileDown, Info } from "lucide-react";
import { FadeIn } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

/**
 * Family Updates & Digital Visit Report Showcase
 * Demonstrates the milestone timeline and post-visit report format (illustrative previews).
 */
export const FamilyUpdatesTracking = () => {
  const timeline = siteConfig.demoTimeline;
  const report = siteConfig.sampleReportPreview;

  // Extract report fields for clean presentation
  const visitDate =
    report.fields.find((f) => f.label.toLowerCase().includes("date"))?.value ||
    "14 October 2026";
  const service =
    report.fields.find((f) => f.label.toLowerCase().includes("service"))
      ?.value || "5-Hour Standard Hospital Visit";
  const coordinator =
    report.fields.find((f) => f.label.toLowerCase().includes("coordinator"))
      ?.value || "Sample Coordinator";
  const completionStatus =
    report.fields.find((f) => f.label.toLowerCase().includes("completion"))
      ?.value || "Visit Completed";
  const assistance =
    report.fields.find((f) => f.label.toLowerCase().includes("assistance"))
      ?.value ||
    "OPD registration, ECG queue coordination, billing assistance and pharmacy collection.";
  const doctorInstructions =
    report.fields.find(
      (f) =>
        f.label.toLowerCase().includes("instruction") ||
        f.label.toLowerCase().includes("document") ||
        f.label.toLowerCase().includes("advice"),
    )?.value ||
    "Follow-up information and relevant documents shared during the visit, subject to patient/family authorization and hospital policy.";
  const nextFollowUp =
    report.fields.find((f) => f.label.toLowerCase().includes("follow"))
      ?.value || "As advised by the treating doctor, where applicable.";

  return (
    <section id="family-updates" className="bg-white py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        {/* Section Header */}
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span
              className="w-2 h-2 rounded-full bg-brand-green shrink-0"
              aria-hidden="true"
            />
            FAMILY UPDATES &amp; DIGITAL VISIT REPORT
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Stay connected, even when you can&apos;t be there.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            CareQik keeps designated family members informed about important
            stages of the hospital visit. Once the service is completed,
            families receive a digital visit report summarizing the assistance
            provided and relevant visit details.
          </p>
        </FadeIn>

        {/* Two-Column Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Card: Illustrative Visit Timeline */}
          <FadeIn className="lg:col-span-6 w-full h-full flex flex-col">
            <div className="bg-white rounded-2xl border border-border-hairline overflow-hidden h-full flex flex-col">
              {/* Header */}
              <div className="bg-surface-subtle px-5 sm:px-6 py-4 border-b border-border-hairline flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-navy">
                  Illustrative Visit Timeline
                </h3>
                <span className="text-xs font-semibold text-slate-600 bg-white border border-border-hairline px-3 py-1 rounded-full">
                  Illustrative Preview
                </span>
              </div>

              {/* Timeline Body */}
              <div className="p-5 sm:p-6 xl:p-7 flex-1">
                <div className="space-y-0">
                  {timeline.steps.map((step, idx) => {
                    const isLast = idx === timeline.steps.length - 1;
                    const isCompleted = step.status === "completed";
                    const isActive = step.status === "active";
                    const isUpcoming = step.status === "upcoming";

                    return (
                      <div
                        key={step.stepNumber}
                        className="relative flex items-start gap-4"
                      >
                        {/* Indicator Column with connector line */}
                        <div className="flex flex-col items-center shrink-0 self-stretch">
                          {/* Circle Marker */}
                          <div className="relative z-10 flex items-center justify-center">
                            {isCompleted && (
                              <span className="w-6 h-6 rounded-full bg-brand-green flex items-center justify-center text-navy shrink-0 shadow-xs">
                                <Check
                                  className="w-3.5 h-3.5 stroke-[2.5]"
                                  aria-hidden="true"
                                />
                              </span>
                            )}
                            {isActive && (
                              <span className="w-6 h-6 rounded-full border-2 border-brand-green bg-white flex items-center justify-center shrink-0 shadow-xs">
                                <span className="w-2 h-2 rounded-full bg-brand-green" />
                              </span>
                            )}
                            {isUpcoming && (
                              <span className="w-6 h-6 rounded-full border-2 border-slate-300 bg-white shrink-0" />
                            )}
                          </div>

                          {/* Vertical Connector Line */}
                          {!isLast && (
                            <div
                              className={`w-[2px] flex-1 my-1.5 ${
                                isCompleted
                                  ? "bg-brand-green/35"
                                  : "bg-border-hairline"
                              }`}
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        {/* Step Content */}
                        <div
                          className={`flex-1 pb-4 ${
                            isActive
                              ? "bg-brand-green/10 border border-brand-green/30 rounded-xl p-3.5 -mx-1 sm:-mx-2 mb-2"
                              : "pt-0.5"
                          }`}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                            <h4
                              className={`text-base leading-snug ${
                                isActive
                                  ? "font-bold text-navy"
                                  : isUpcoming
                                    ? "font-medium text-slate-500"
                                    : "font-semibold text-navy"
                              }`}
                            >
                              {step.title}
                            </h4>
                            <span
                              className={`shrink-0 text-xs ${
                                isActive
                                  ? 'inline-flex items-center gap-1.5 font-semibold text-navy bg-white/95 border border-brand-orange/40 px-2 py-0.5 rounded-md shadow-2xs'
                                  : isUpcoming
                                    ? "text-slate-400 font-medium"
                                    : "text-slate-500 font-medium"
                              }`}
                            >
                              {isActive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
                              )}
                              {step.timestamp}
                            </span>
                          </div>
                          <p
                            className={`text-sm mt-1 leading-relaxed ${
                              isUpcoming ? "text-slate-400" : "text-slate-600"
                            }`}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Card Footer Disclaimer */}
              <div className="bg-surface-subtle px-5 sm:px-6 py-3.5 border-t border-border-hairline flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-500 leading-relaxed mt-auto">
                <Info
                  className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  Example milestones and timestamps are illustrative. CareQik
                  provides updates at agreed stages of the visit; this is not
                  live GPS tracking.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right Card: Your Digital Visit Report */}
          <FadeIn
            delay={0.08}
            className="lg:col-span-6 w-full h-full flex flex-col"
          >
            <div className="bg-white rounded-2xl border border-border-hairline overflow-hidden h-full flex flex-col">
              {/* Header */}
              <div className="bg-surface-subtle px-5 sm:px-6 py-4 border-b border-border-hairline flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <FileDown
                    className="w-5 h-5 text-brand-green shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold text-navy">
                    Your Digital Visit Report
                  </h3>
                  <span className="text-xs font-medium text-slate-600 bg-white border border-border-hairline px-2.5 py-0.5 rounded-md">
                    PDF Report
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy bg-brand-orange/15 border border-brand-orange/30 px-3 py-1 rounded-full">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-orange"
                    aria-hidden="true"
                  />
                  Sample Report Preview
                </span>
              </div>

              {/* Document-style Body */}
              <div className="p-5 sm:p-6 xl:p-7 space-y-5 flex-1">
                {/* 2-Column Top Summary Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-border-hairline">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Visit Date
                    </span>
                    <p className="text-sm sm:text-[15px] font-medium text-navy mt-1">
                      {visitDate}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Service Selected
                    </span>
                    <p className="text-sm sm:text-[15px] font-medium text-navy mt-1">
                      {service}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Care Coordinator
                    </span>
                    <p className="text-sm sm:text-[15px] font-medium text-navy mt-1">
                      {coordinator}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Completion Status
                    </span>
                    <div className="mt-1 flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-green/15 text-navy border border-brand-green/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        {completionStatus}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stacked Details Rows */}
                <div className="divide-y divide-border-hairline space-y-4 pt-1">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Assistance Provided
                    </span>
                    <p className="text-sm sm:text-[15px] text-navy mt-1 leading-relaxed">
                      {assistance}
                    </p>
                  </div>

                  <div className="pt-4">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Doctor&apos;s Instructions &amp; Documents
                    </span>
                    <p className="text-sm sm:text-[15px] text-navy mt-1 leading-relaxed">
                      {doctorInstructions}
                    </p>
                  </div>

                  <div className="pt-4">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Next Follow-Up
                    </span>
                    <p className="text-sm sm:text-[15px] font-medium text-navy mt-1">
                      {nextFollowUp}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer Disclaimer */}
              <div className="bg-surface-subtle px-5 sm:px-6 py-3.5 border-t border-border-hairline flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-500 leading-relaxed mt-auto">
                <Info
                  className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  Sample report preview. Actual reports contain details based on
                  the selected service and information available and authorized
                  for sharing.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
