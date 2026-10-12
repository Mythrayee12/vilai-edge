import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProblemsSolved } from './components/ProblemsSolved';
import { ProductDetails } from './components/ProductDetails';
import { HowItWorks } from './components/HowItWorks';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { FarmConfigurator } from './components/FarmConfigurator';
import { FaqSection } from './components/FaqSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';

export const App: React.FC = () => {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [formConfigPrefill, setFormConfigPrefill] = useState<{
    birdCount?: string;
    shedCount?: string;
    cageTiers?: string;
    version?: string;
  }>({});

  const handleDiscussFarm = (tier?: string) => {
    if (tier) {
      setFormConfigPrefill((prev) => ({
        ...prev,
        version: tier,
      }));
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDiscussFarmRequirements = (configSummary: {
    birdCount: string;
    shedCount: string;
    cageTiers: string;
    version: string;
  }) => {
    setFormConfigPrefill(configSummary);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const featElem = document.getElementById('feather-vision');
    if (featElem) {
      featElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-agrid-text flex flex-col font-sans selection:bg-agrid-sage selection:text-agrid-forest">
      
      {/* Navigation */}
      <Navbar
        onDiscussFarm={() => handleDiscussFarm('Farm Consultation')}
        onExploreClick={handleExploreClick}
      />

      <main className="flex-grow">
        {/* Hero Section: A closer look at every aisle (with 3D Chicken & Rover Placeholder) */}
        <Hero
          onExploreClick={handleExploreClick}
          onDiscussFarm={() => handleDiscussFarm('Farm Consultation')}
        />

        {/* Section C: About Vilai Edge */}
        <AboutSection />

        {/* Section D: Poultry-Monitoring Challenges */}
        <ProblemsSolved />

        {/* Section E & G: Meet Feather Vision & Confirmed Capabilities */}
        <ProductDetails />

        {/* Section F: How It Works */}
        <HowItWorks />

        {/* Section H: Configurations and Pricing */}
        <PricingSection onRequestQuote={handleDiscussFarm} />

        {/* Section I: Services */}
        <ServicesSection onRequestService={handleDiscussFarm} />

        {/* Section J1: Configure Feather Vision for Your Farm */}
        <FarmConfigurator onDiscussRequirements={handleDiscussFarmRequirements} />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Section J2: Discuss Your Farm / Contact Form */}
        <ContactForm
          initialConfig={formConfigPrefill}
          onOpenPrivacy={() => setLegalModalType('privacy')}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
      />

      {/* Legal Modals */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

    </div>
  );
};

export default App;
