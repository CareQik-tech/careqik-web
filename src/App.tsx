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
import { CarePackageDetailsModal } from './components/modals/CarePackageDetailsModal';
import { VerificationModal } from './components/modals/VerificationModal';
import { BookingModal } from './components/modals/BookingModal';
import { useBodyScrollLock } from './hooks/useBodyScrollLock';
import type { ServicePackage } from './types/careqik';

/**
 * Root Application Component
 * Coordinates the single-page landing layout and manages modal visibility
 * with seamless modal-to-modal handoff and centralized reference-counted scroll locking.
 */
function App() {
  const [detailsPackage, setDetailsPackage] = useState<ServicePackage | null>(null);
  const [pendingBookingPackage, setPendingBookingPackage] = useState<string | null>(null);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [bookingModalState, setBookingModalState] = useState<{
    isOpen: boolean;
    selectedPackage: string | null;
  }>({
    isOpen: false,
    selectedPackage: null,
  });

  const handleOpenBooking = (packageName?: string | null) => {
    setBookingModalState({
      isOpen: true,
      selectedPackage: packageName ?? null,
    });
  };

  const handleCloseBooking = () => {
    setBookingModalState((prev) => ({ ...prev, isOpen: false }));
  };

  // Seamless transition from Package Details to Booking Modal
  const handleBookFromDetails = (packageName: string) => {
    setPendingBookingPackage(packageName);
    setDetailsPackage(null); // Triggers details modal exit animation cleanly
  };

  const handleDetailsExitComplete = () => {
    if (pendingBookingPackage) {
      handleOpenBooking(pendingBookingPackage);
      setPendingBookingPackage(null);
    }
  };

  // Synchronize body scroll locking across all modals and sequential transitions
  const hasOpenModal = Boolean(
    detailsPackage ||
    isVerificationOpen ||
    bookingModalState.isOpen ||
    pendingBookingPackage
  );

  useBodyScrollLock(hasOpenModal);

  return (
    <div className="min-h-screen bg-white text-navy flex flex-col font-sans selection:bg-brand-green/20 selection:text-navy">
      <Navbar onOpenBooking={() => handleOpenBooking(null)} />

      <main className="flex-1">
        <Hero />
        <QuickTrustHighlights />
        <WhoCareQikHelps />
        <HowCareQikWorks />
        <CareOptions
          onSelectPackage={setDetailsPackage}
          onBookPackage={(pkgName) => handleOpenBooking(pkgName)}
        />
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

      <CarePackageDetailsModal
        selectedPackage={detailsPackage}
        onClose={() => setDetailsPackage(null)}
        onBook={handleBookFromDetails}
        onExitComplete={handleDetailsExitComplete}
      />

      <VerificationModal
        isOpen={isVerificationOpen}
        onClose={() => setIsVerificationOpen(false)}
      />

      <BookingModal
        isOpen={bookingModalState.isOpen}
        selectedPackage={bookingModalState.selectedPackage}
        onClose={handleCloseBooking}
      />
    </div>
  );
}

export default App;
