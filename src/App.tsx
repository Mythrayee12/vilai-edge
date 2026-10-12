import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductHighlights } from './components/ProductHighlights';
import { AboutSection } from './components/AboutSection';
import { ProblemsSolved } from './components/ProblemsSolved';
import { HowItWorks } from './components/HowItWorks';
import { ProductDetails } from './components/ProductDetails';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { SubscriptionSection } from './components/SubscriptionSection';
import { BenefitsSection } from './components/BenefitsSection';
import { TargetCustomers } from './components/TargetCustomers';
import { FarmConfigurator } from './components/FarmConfigurator';
import { FaqSection } from './components/FaqSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { LiveAlertDemoModal } from './components/LiveAlertDemoModal';
import { LegalModal } from './components/LegalModal';

export const App: React.FC = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [formConfigPrefill, setFormConfigPrefill] = useState<{
    birdCount?: string;
    shedCount?: string;
    cageTiers?: string;
    version?: string;
  }>({});

  const handleRequestQuote = (tier?: string) => {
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
    <div className="min-h-screen bg-white text-charcoal-800 flex flex-col font-sans selection:bg-brand-fresh/20 selection:text-brand-forest">
      
      {/* 1. Navigation */}
      <Navbar
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
        onRequestQuote={handleRequestQuote}
      />

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <Hero
          onExploreClick={handleExploreClick}
          onRequestDemo={() => handleRequestQuote('Feather Vision Demo')}
          onOpenLiveSim={() => setIsDemoModalOpen(true)}
        />

        {/* 3. Product Highlights */}
        <ProductHighlights />

        {/* 4. About Vilai Edge */}
        <AboutSection />

        {/* 5. Problems Solved */}
        <ProblemsSolved />

        {/* 6. How It Works */}
        <HowItWorks onOpenLiveSim={() => setIsDemoModalOpen(true)} />

        {/* 7. Product Details */}
        <ProductDetails />

        {/* 8. Product Pricing */}
        <PricingSection onRequestQuote={handleRequestQuote} />

        {/* 9. Deployment & Lifecycle Services */}
        <ServicesSection onRequestService={handleRequestQuote} />

        {/* 10. Subscription Pricing */}
        <SubscriptionSection onEnquireSubscription={() => handleRequestQuote('Subscription Inquiry (₹2,499 - ₹8,299)')} />

        {/* 11. Benefits */}
        <BenefitsSection />

        {/* 12. Target Customers */}
        <TargetCustomers />

        {/* 13. Future Farm Customisation ("Configure Feather Vision for Your Farm") */}
        <FarmConfigurator onDiscussRequirements={handleDiscussFarmRequirements} />

        {/* 14. Frequently Asked Questions */}
        <FaqSection />

        {/* 15. Contact & Enquiry Form */}
        <ContactForm
          initialConfig={formConfigPrefill}
          onOpenPrivacy={() => setLegalModalType('privacy')}
        />
      </main>

      {/* 16. Footer */}
      <Footer
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
      />

      {/* Live Alert Simulator Interactive Modal */}
      <LiveAlertDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        onGoToContact={() => handleRequestQuote('Demo')}
      />

      {/* Privacy Policy & Terms Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

    </div>
  );
};

export default App;
