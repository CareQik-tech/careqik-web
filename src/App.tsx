import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { QuickTrustHighlights } from './components/sections/QuickTrustHighlights';
import { WhoCareQikHelps } from './components/sections/WhoCareQikHelps';
import { HowCareQikWorks } from './components/sections/HowCareQikWorks';
import { CareOptions } from './components/sections/CareOptions';
import { WhyChooseCareQik } from './components/sections/WhyChooseCareQik';
import { FamilyUpdatesTracking } from './components/sections/FamilyUpdatesTracking';
import { AboutAndVerification } from './components/sections/AboutAndVerification';
import { MeetCoordinators } from './components/sections/MeetCoordinators';
import { Testimonials } from './components/sections/Testimonials';
import { HelpfulGuides } from './components/sections/HelpfulGuides';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { PackageDetailsModal } from './components/modals/PackageDetailsModal';
import { VerificationModal } from './components/modals/VerificationModal';
import { BookingModal } from './components/modals/BookingModal';
import type { ServicePackage } from './types/careqik';

/**
 * Root Application Component
 * Coordinates the single-page landing layout and manages modal visibility.
 */
function App() {
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-navy flex flex-col font-sans selection:bg-brand-green/20 selection:text-navy">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      <main className="flex-1">
        <Hero />
        <QuickTrustHighlights />
        <WhoCareQikHelps />
        <HowCareQikWorks />
        <CareOptions onSelectPackage={setSelectedPackage} />
        <WhyChooseCareQik />
        <FamilyUpdatesTracking />
        <AboutAndVerification onOpenVerification={() => setIsVerificationOpen(true)} />
        {/* Gated sections return null until approved data exists in siteConfig */}
        <MeetCoordinators />
        <Testimonials />
        <HelpfulGuides />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      <PackageDetailsModal
        selectedPackage={selectedPackage}
        onClose={() => setSelectedPackage(null)}
      />

      <VerificationModal
        isOpen={isVerificationOpen}
        onClose={() => setIsVerificationOpen(false)}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}

export default App;
