import { Globe, Briefcase, MapPin } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../ui/MotionPrimitives';
import { siteConfig } from '../../config/siteConfig';

const getAudienceIcon = (id: string) => {
  switch (id) {
    case 'nri-families':
      return <Globe className="w-6 h-6" aria-hidden="true" />;
    case 'working-professionals':
      return <Briefcase className="w-6 h-6" aria-hidden="true" />;
    case 'outstation-patients':
    default:
      return <MapPin className="w-6 h-6" aria-hidden="true" />;
  }
};

/**
 * Who CareQik Helps Section
 * Highlights key audiences: NRI families, busy working professionals, and outstation patients.
 */
export const WhoCareQikHelps = () => {
  const audiences = siteConfig.audiences;

  return (
    <section id="who-we-help" className="bg-white py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-8">
        <FadeIn className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-navy">
            <span className="w-2 h-2 rounded-full bg-brand-green shrink-0" aria-hidden="true" />
            WHO CAREQIK HELPS
          </span>
          <h2 className="mt-3 text-[32px] sm:text-[36px] font-bold tracking-tight text-navy leading-tight">
            Hospital support for families, wherever life takes them.
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed">
            Whether you live abroad, have a busy work schedule or are visiting an
            unfamiliar hospital, CareQik helps make hospital visits easier to manage.
          </p>
        </FadeIn>

        {/* 3-Column Audience Cards Grid */}
        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {audiences.map((audience) => (
            <StaggerItem key={audience.id}>
              <div className="bg-white rounded-2xl border border-border-hairline p-7 sm:p-8 flex flex-col h-full transition-colors hover:border-slate-300">
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-brand-green/15 text-navy flex items-center justify-center mb-6 shrink-0">
                  {getAudienceIcon(audience.id)}
                </div>

                {/* Card Title */}
                <h3 className="text-[20px] sm:text-[21px] font-semibold text-navy leading-snug">
                  {audience.title}
                </h3>

                {/* Card Description */}
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {audience.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default WhoCareQikHelps;
