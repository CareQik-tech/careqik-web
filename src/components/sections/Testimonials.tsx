import { FadeIn, StaggerContainer, StaggerItem } from "../ui/MotionPrimitives";
import { siteConfig } from "../../config/siteConfig";

export const Testimonials = () => {
  const approvedTestimonials = siteConfig.testimonials.filter(
    (t) => t.approvedForPublicDisplay,
  );

  // Gated: Return null if no approved customer testimonials exist
  if (approvedTestimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="bg-surface-subtle border-y border-border-hairline py-20 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span className="w-2 h-2 rounded-full bg-brand-green shrink-0" aria-hidden="true" />
            CUSTOMER TESTIMONIALS
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Experiences shared by families.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            We value the experiences and feedback shared by families who have
            used CareQik&apos;s assistance.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {approvedTestimonials.map((item) => (
            <StaggerItem key={item.id}>
              <div className="bg-white rounded-2xl border border-border-hairline p-6 sm:p-7 flex flex-col h-full">
                <blockquote className="text-base text-slate-700 leading-relaxed flex-1 italic">
                  &ldquo;{item.feedback}&rdquo;
                </blockquote>
                <div className="mt-6 pt-4 border-t border-border-hairline flex items-center gap-3">
                  {item.photoUrl && (
                    <img
                      src={item.photoUrl}
                      alt={item.customerName}
                      className="w-10 h-10 rounded-full object-cover border border-border-hairline"
                    />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-navy">
                      {item.customerName}
                    </p>
                    <p className="text-xs text-slate-500">{item.serviceUsed}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
