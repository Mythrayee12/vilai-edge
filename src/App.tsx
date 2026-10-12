import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { HomePage } from './pages/HomePage';
import { TechnologyPage } from './pages/TechnologyPage';
import { ConfigurationsPage } from './pages/ConfigurationsPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const AppContent: React.FC = () => {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [formConfigPrefill, setFormConfigPrefill] = useState<{
    birdCount?: string;
    shedCount?: string;
    cageTiers?: string;
    version?: string;
  }>({});

  const navigate = useNavigate();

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
    } else {
      navigate('/contact');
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
    } else {
      navigate('/contact');
    }
  };

  const handleExploreClick = () => {
    const featElem = document.getElementById('feather-vision');
    if (featElem) {
      featElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/technology');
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
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onDiscussFarm={handleDiscussFarm}
                onExploreClick={handleExploreClick}
                onDiscussFarmRequirements={handleDiscussFarmRequirements}
                formConfigPrefill={formConfigPrefill}
                onOpenPrivacy={() => setLegalModalType('privacy')}
              />
            }
          />
          <Route
            path="/technology"
            element={<TechnologyPage onDiscussFarm={() => handleDiscussFarm('Technology Review')} />}
          />
          <Route
            path="/configurations"
            element={
              <ConfigurationsPage
                onDiscussFarm={handleDiscussFarm}
                onDiscussFarmRequirements={handleDiscussFarmRequirements}
              />
            }
          />
          <Route
            path="/services"
            element={<ServicesPage onDiscussFarm={() => handleDiscussFarm('Services Review')} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/contact"
            element={
              <ContactPage
                initialConfig={formConfigPrefill}
                onOpenPrivacy={() => setLegalModalType('privacy')}
              />
            }
          />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
      />

      {/* Legal Information Modal */}
      {legalModalType && (
        <LegalModal
          type={legalModalType}
          onClose={() => setLegalModalType(null)}
        />
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
