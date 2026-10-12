import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-agrid-deep text-white border-t border-agrid-forest relative overflow-hidden">
      
      {/* Subtle organic watermark */}
      <div className="absolute right-0 bottom-0 opacity-[0.03] pointer-events-none translate-x-12 translate-y-12">
        <img src="/vilai-edge-icon.png" alt="" className="w-80 h-80 object-contain filter invert" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/vilai-edge-icon.png"
                alt="Vilai Edge Leaf Emblem"
                className="h-10 w-auto object-contain bg-white rounded-lg p-1"
              />
              <div>
                <span className="font-serif text-2xl font-normal text-white block">
                  Vilai Edge
                </span>
                <span className="text-[10px] uppercase tracking-wider text-agrid-sage font-sans block">
                  Cultivating Sustainable Solutions
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-white/70 max-w-sm leading-relaxed">
              Developing autonomous monitoring platforms for modern poultry farming. Feather Vision delivers continuous cage-aisle observation and verified environmental evidence to commercial growers.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3 font-sans text-xs">
            <span className="uppercase tracking-widest text-agrid-sage font-semibold block text-[11px]">
              Navigation
            </span>
            <ul className="space-y-2 text-white/70">
              <li><a href="#about" className="hover:text-white transition-colors">About Vilai Edge</a></li>
              <li><a href="#feather-vision" className="hover:text-white transition-colors">Feather Vision</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#configurations" className="hover:text-white transition-colors">Configurations & Pricing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Deployment Context */}
          <div className="lg:col-span-4 space-y-3 font-sans text-xs">
            <span className="uppercase tracking-widest text-agrid-sage font-semibold block text-[11px]">
              Deployment Outreach
            </span>
            <p className="text-white/70 leading-relaxed">
              Targeting commercial layer belts and high-density poultry operations across India. Inquiries are handled directly through our verified deployment team.
            </p>
            <div className="pt-2 text-[11px] text-agrid-sage">
              Vilai Edge Technical Division
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-white/60">
          <div className="flex flex-wrap items-center gap-6">
            <span>© {new Date().getFullYear()} Vilai Edge. All rights reserved.</span>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Privacy Information
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Terms of Service
            </button>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="w-8 h-8 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
