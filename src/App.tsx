import { Suspense, lazy, useCallback, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { QuickTrustHighlights } from "./components/sections/QuickTrustHighlights";
import { WhoCareQikHelps } from "./components/sections/WhoCareQikHelps";
import { HowCareQikWorksSection } from "./components/sections/HowCareQikWorksSection";
import { CareOptionsSection } from "./components/sections/CareOptionsSection";
import { CarePromiseSection } from "./components/sections/CarePromiseSection";
import { CareJourneySection } from "./components/sections/CareJourneySection";
import { AboutSection } from "./components/sections/AboutSection";
import { MeetCoordinators } from "./components/sections/MeetCoordinators";
import { Testimonials } from "./components/sections/Testimonials";
import { HelpfulGuides } from "./components/sections/HelpfulGuides";
import { FaqSection } from "./components/sections/FaqSection";
import { ContactSection } from "./components/sections/ContactSection";
import { useBodyScrollLock } from "./hooks/useBodyScrollLock";
import type { ServicePackage } from "./types/careqik";

// Code-split interaction-only modals and secondary portal routes so the initial landing bundle stays lean
const CarePackageDetailsModal = lazy(
  () => import("./components/modals/CarePackageDetailsModal")
);
const VerificationModal = lazy(
  () => import("./components/modals/VerificationModal")
);
const BookingModal = lazy(() => import("./components/modals/BookingModal"));
const PackagesPage = lazy(() => import("./pages/PackagesPage"));
const PackageDetailPage = lazy(() => import("./pages/PackageDetailPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ReportDetailPage = lazy(() => import("./pages/ReportDetailPage"));

/**
 * Landing Page Composition
 * Coordinates page sections, lazy-loaded modal visibility, Details -> Booking handoff,
 * and shared reference-counted body scroll locking.
 */
function LandingPage() {
  const [detailsPackage, setDetailsPackage] = useState<ServicePackage | null>(
    null
  );
  const [pendingBookingPackage, setPendingBookingPackage] =
    useState<ServicePackage | null>(null);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [bookingModalState, setBookingModalState] = useState<{
    isOpen: boolean;
    selectedPackage: ServicePackage | null;
  }>({
    isOpen: false,
    selectedPackage: null,
  });

  // One-way mount latches preserve exit animations once a modal has been loaded on demand
  const [hasLoadedDetailsModal, setHasLoadedDetailsModal] = useState(false);
  const [hasLoadedVerificationModal, setHasLoadedVerificationModal] =
    useState(false);
  const [hasLoadedBookingModal, setHasLoadedBookingModal] = useState(false);

  const handleSelectPackage = useCallback((pkg: ServicePackage) => {
    setHasLoadedDetailsModal(true);
    setDetailsPackage(pkg);
  }, []);

  const handleCloseDetails = useCallback(() => {
    setDetailsPackage(null);
  }, []);

  // Always overwrite selectedPackage explicitly (null clears prior package context for general booking)
  const handleOpenBooking = useCallback((pkg?: ServicePackage | null) => {
    setHasLoadedBookingModal(true);
    setBookingModalState({
      isOpen: true,
      selectedPackage: pkg ?? null,
    });
  }, []);

  const handleOpenGeneralBooking = useCallback(() => {
    handleOpenBooking(null);
  }, [handleOpenBooking]);

  // Close the dialog without immediately clearing selectedPackage so the exit transition avoids title flash
  const handleCloseBooking = useCallback(() => {
    setBookingModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  // Clear selectedPackage once the exit transition finishes (unless already reopened)
  const handleBookingExitComplete = useCallback(() => {
    setBookingModalState((prev) =>
      prev.isOpen ? prev : { isOpen: false, selectedPackage: null }
    );
  }, []);

  // Defer BookingModal open until CarePackageDetailsModal finishes its exit animation
  const handleBookFromDetails = useCallback((pkg: ServicePackage) => {
    setHasLoadedBookingModal(true);
    setPendingBookingPackage(pkg);
    setDetailsPackage(null);
  }, []);

  const handleDetailsExitComplete = useCallback(() => {
    setPendingBookingPackage((pending) => {
      if (pending) {
        setBookingModalState({
          isOpen: true,
          selectedPackage: pending,
        });
      }
      return null;
    });
  }, []);

  const handleOpenVerification = useCallback(() => {
    setHasLoadedVerificationModal(true);
    setIsVerificationOpen(true);
  }, []);

  const handleCloseVerification = useCallback(() => {
    setIsVerificationOpen(false);
  }, []);

  const hasOpenModal = Boolean(
    detailsPackage ||
    isVerificationOpen ||
    bookingModalState.isOpen ||
    pendingBookingPackage
  );

  useBodyScrollLock(hasOpenModal);

  return (
    <div className="min-h-screen bg-white text-navy flex flex-col font-sans selection:bg-brand-green/20 selection:text-navy">
      <Navbar onOpenBooking={handleOpenGeneralBooking} />

      <main className="flex-1">
        <HeroSection />
        <QuickTrustHighlights />
        <WhoCareQikHelps />
        <HowCareQikWorksSection />
        <CareOptionsSection
          onSelectPackage={handleSelectPackage}
          onBookPackage={handleOpenBooking}
        />
        <CarePromiseSection />
        <CareJourneySection />
        <AboutSection onOpenVerification={handleOpenVerification} />
        {/* Gated until approved coordinator, testimonial, and guide entries are published */}
        <MeetCoordinators />
        <Testimonials />
        <HelpfulGuides />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      <Suspense fallback={null}>
        {hasLoadedDetailsModal && (
          <CarePackageDetailsModal
            selectedPackage={detailsPackage}
            onClose={handleCloseDetails}
            onBook={handleBookFromDetails}
            onExitComplete={handleDetailsExitComplete}
          />
        )}

        {hasLoadedVerificationModal && (
          <VerificationModal
            isOpen={isVerificationOpen}
            onClose={handleCloseVerification}
          />
        )}

        {hasLoadedBookingModal && (
          <BookingModal
            isOpen={bookingModalState.isOpen}
            selectedPackage={bookingModalState.selectedPackage}
            onClose={handleCloseBooking}
            onExitComplete={handleBookingExitComplete}
          />
        )}
      </Suspense>
    </div>
  );
}

/**
 * Root Application Router
 * Supports landing anchor/legal URLs alongside lazily loaded portal routes.
 */
function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<LandingPage />} />
          <Route path="/terms-and-conditions" element={<LandingPage />} />
          <Route path="/cancellation-refund-policy" element={<LandingPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/packages/:id" element={<PackageDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/reports/:id" element={<ReportDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
