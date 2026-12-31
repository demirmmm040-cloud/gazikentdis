import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { TreatmentJourneySection } from './components/TreatmentJourneySection';
import { AboutSection } from './components/AboutSection';
import { DoctorSection } from './components/DoctorSection';
import { WhyUsSection } from './components/WhyUsSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileWhatsAppBar } from './components/MobileWhatsAppBar';

export default function App() {
  const [preselectedTreatment, setPreselectedTreatment] = useState<string | undefined>(
    undefined
  );
  const [externalTreatmentId, setExternalTreatmentId] = useState<string | null>(null);

  const scrollToAppointment = useCallback(() => {
    const el = document.getElementById('randevu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectTreatmentForAppointment = useCallback(
    (treatmentTitle: string) => {
      setPreselectedTreatment(treatmentTitle);
      scrollToAppointment();
    },
    [scrollToAppointment]
  );

  const handleFooterTreatmentClick = useCallback((treatmentId: string) => {
    const section = document.getElementById('tedavilerimiz');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setExternalTreatmentId(treatmentId);
  }, []);

  const clearExternalSelection = useCallback(() => {
    setExternalTreatmentId(null);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#142B45] flex flex-col">
      <Header onBookClick={scrollToAppointment} />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToAppointment} />
        <VideoShowcaseSection />
        <TreatmentsSection
          onSelectTreatmentForAppointment={handleSelectTreatmentForAppointment}
          externalSelectedTreatmentId={externalTreatmentId}
          onClearExternalSelection={clearExternalSelection}
        />
        <TreatmentJourneySection onBookClick={scrollToAppointment} />
        <AboutSection />
        <DoctorSection onBookClick={scrollToAppointment} />
        <WhyUsSection />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
        <AppointmentSection preselectedTreatment={preselectedTreatment} />
        <ContactSection />
      </main>

      <Footer onSelectTreatmentLink={handleFooterTreatmentClick} />
      <MobileWhatsAppBar />
    </div>
  );
}
