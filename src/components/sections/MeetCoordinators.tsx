import { ShieldCheck } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

export const MeetCoordinators = () => {
  const approvedCoordinators = siteConfig.coordinators.filter(
    (c) => c.approvedForPublicDisplay,
  );

  // Gated: Return null if no approved coordinator profiles exist
  if (approvedCoordinators.length === 0) {
    return null;
  }

  return (
    <section id="coordinators" className="bg-white py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span className="w-2 h-2 rounded-full bg-brand-green shrink-0" aria-hidden="true" />
            MEET YOUR CARE COORDINATORS
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Meet Your Care Coordinators
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            Our Care Coordinators are there to provide personal assistance
            throughout the agreed hospital visit.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {approvedCoordinators.map((coordinator) => (
            <StaggerItem key={coordinator.id}>
              <div className="bg-white rounded-2xl border border-border-hairline p-6 flex flex-col h-full">
                {coordinator.photoUrl && (
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border border-border-hairline">
                    <img
                      src={coordinator.photoUrl}
                      alt={coordinator.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <h3 className="text-[20px] font-semibold text-navy">
                  {coordinator.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {coordinator.experience}
                </p>
                {coordinator.languages && coordinator.languages.length > 0 && (
                  <p className="text-xs text-slate-500 mt-2">
                    Languages: {coordinator.languages.join(", ")}
                  </p>
                )}
                {coordinator.verificationStatus && (
                  <div className="mt-4 pt-3 border-t border-border-hairline flex items-center gap-1.5 text-xs font-semibold text-navy">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{coordinator.verificationStatus}</span>
                  </div>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
