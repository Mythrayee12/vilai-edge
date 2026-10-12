import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-forest text-white border-t border-brand-dark relative overflow-hidden">
      {/* Decorative leaf watermark */}
      <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-12 translate-y-12">
        <img src="/vilai-edge-icon.png" alt="" className="w-96 h-96 object-contain filter invert" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/vilai-edge-icon.png"
                alt="Vilai Edge Emblem"
                className="h-12 w-auto object-contain bg-white rounded-xl p-1 shadow-sm"
              />
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-white block">
                  VILAI EDGE
                </span>
                <span className="text-xs uppercase tracking-wider text-brand-lime font-semibold block">
                  Cultivating Sustainable Solutions
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-brand-mint/80 max-w-sm leading-relaxed">
              Pioneering intelligent agricultural robotics for commercial poultry farms. Creator of Feather Vision—autonomous, edge-computed aisle monitoring for enhanced bird welfare and operational resilience.
            </p>

            <div className="pt-2 text-xs text-brand-lime/90 font-mono">
              Next-Gen Precision AgTech • Made for Commercial Poultry
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-lime font-mono">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-brand-mint/80">
              <li>
                <a href="#home" className="hover:text-white hover:underline transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white hover:underline transition-colors">
                  About Vilai Edge
                </a>
              </li>
              <li>
                <a href="#feather-vision" className="hover:text-white hover:underline transition-colors">
                  Feather Vision
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white hover:underline transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white hover:underline transition-colors">
                  Product Pricing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:underline transition-colors">
                  Deployment Services
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions & Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-lime font-mono">
              Solutions
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-brand-mint/80">
              <li>
                <a href="#pricing" className="hover:text-white hover:underline transition-colors">
                  Feather Vision Basic (₹50,000)
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white hover:underline transition-colors">
                  Feather Vision Advanced (₹80,000)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:underline transition-colors">
                  Subscription (₹2,499 - ₹8,299)
                </a>
              </li>
              <li>
                <a href="#customise" className="hover:text-white hover:underline transition-colors">
                  Farm Configurator
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white hover:underline transition-colors">
                  Request a Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details & Headquarters */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-lime font-mono">
              Contact & Outreach
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-mint/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-lime shrink-0 mt-0.5" />
                <span>Commercial Poultry Layer Belts • South India & Pan-India Integrators</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-lime shrink-0" />
                <span>enquiries@vilaiedge.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-lime shrink-0" />
                <span>Mon–Sat • 9:00 AM – 6:00 PM IST</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-mint/70">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} Vilai Edge. All rights reserved.</span>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Terms of Service
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-brand-mint/60">
              “Cultivating Sustainable Solutions”
            </span>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top of page"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
