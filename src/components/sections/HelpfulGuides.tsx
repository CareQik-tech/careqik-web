import { Clock } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

export const HelpfulGuides = () => {
  const publishedGuides = siteConfig.healthGuides.filter(
    (g) => g.status === "approved",
  );

  // Gated: Return null if no approved/published guides exist
  if (publishedGuides.length === 0) {
    return null;
  }

  return (
    <section id="guides" className="bg-white py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span className="w-2 h-2 rounded-full bg-brand-green shrink-0" aria-hidden="true" />
            HELPFUL GUIDES
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Helpful Guides
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            Practical articles and guides on hospital OPD navigation, family
            care, and accompaniment.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedGuides.map((guide) => (
            <StaggerItem key={guide.id}>
              <div className="bg-white rounded-2xl border border-border-hairline p-6 sm:p-7 flex flex-col h-full">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green" aria-hidden="true" />
                  {guide.category}
                </span>
                <h3 className="mt-2 text-[20px] font-semibold text-navy leading-snug">
                  {guide.title}
                </h3>
                <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed flex-1">
                  {guide.excerpt}
                </p>
                <div className="mt-6 pt-4 border-t border-border-hairline flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock
                    className="w-3.5 h-3.5 text-slate-400"
                    aria-hidden="true"
                  />
                  <span>{guide.readTime}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
