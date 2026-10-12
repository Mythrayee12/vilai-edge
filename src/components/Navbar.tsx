import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal: () => void;
  onRequestQuote: (tier?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoModal, onRequestQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Feather Vision', href: '#feather-vision' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Services', href: '#services' },
    { label: 'Customise', href: '#customise' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-brand-mint py-3'
          : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="/vilai-edge-icon.png"
              alt="Vilai Edge Leaf Icon"
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-brand-forest">
                VILAI EDGE
              </span>
              <span className="text-[10px] tracking-wider uppercase text-brand-leaf font-semibold -mt-1">
                Cultivating Sustainable Solutions
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-charcoal-700 hover:text-brand-forest hover:bg-brand-mint/60 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenDemoModal}
              className="px-3.5 py-2 text-xs font-semibold text-brand-forest border border-brand-leaf/30 hover:border-brand-leaf hover:bg-brand-mint rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-brand-fresh animate-pulse"></span>
              Live Alert Sim
            </button>
            <a
              href="#contact"
              onClick={() => onRequestQuote('Demo')}
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-brand-forest hover:bg-brand-dark rounded-lg shadow-sm hover:shadow transition-all group"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-lg text-brand-forest hover:bg-brand-mint focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-brand-mint bg-white px-4 pt-3 pb-6 shadow-lg animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-base font-medium text-charcoal-800 hover:text-brand-forest hover:bg-brand-mint rounded-lg"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemoModal();
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold text-brand-forest border border-brand-leaf/40 hover:bg-brand-mint rounded-lg text-center flex items-center justify-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-brand-fresh"></span>
                View Live Alert Simulation
              </button>
              <a
                href="#contact"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote('Demo');
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-brand-forest hover:bg-brand-dark rounded-lg text-center shadow-sm"
              >
                Request a Demo
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
