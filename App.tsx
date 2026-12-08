import { useState } from 'react';
import { TreatmentItem } from './config/siteConfig';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Treatments } from './components/Treatments';
import { StudioAbout } from './components/StudioAbout';
import { Technology } from './components/Technology';
import { WhyChoose } from './components/WhyChoose';
import { TeamSection } from './components/TeamSection';
import { Testimonials } from './components/Testimonials';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { TreatmentModal } from './components/TreatmentModal';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [activeTreatment, setActiveTreatment] = useState<TreatmentItem | null>(null);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);
  const [preselectedTreatment, setPreselectedTreatment] = useState<string | undefined>(
    undefined
  );

  const scrollToSection = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookTreatment = (treatmentTitle: string) => {
    setPreselectedTreatment(treatmentTitle);
    setActiveTreatment(null);
    setTimeout(() => {
      scrollToSection('#contact');
    }, 120);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#202927]">
      <Header onBookVisit={() => scrollToSection('#contact')} />

      <main className="flex-1">
        <Hero
          onBookVisit={() => scrollToSection('#contact')}
          onExploreStudio={() => scrollToSection('#studio')}
        />

        <Treatments onSelectTreatment={setActiveTreatment} />

        <StudioAbout onPlanVisit={() => scrollToSection('#contact')} />

        <Technology />

        <WhyChoose />

        <TeamSection />

        <Testimonials />

        <BookingSection preselectedTreatment={preselectedTreatment} />

        <FaqSection />

        <FinalCta
          onBookVisit={() => scrollToSection('#contact')}
          onContact={() => scrollToSection('#contact')}
        />
      </main>

      <Footer
        onOpenLegal={setLegalType}
        onSelectTreatment={setActiveTreatment}
      />

      <TreatmentModal
        treatment={activeTreatment}
        onClose={() => setActiveTreatment(null)}
        onBookTreatment={handleBookTreatment}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
