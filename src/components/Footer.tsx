import React from 'react';
import { Link } from 'react-router-dom';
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
            <Link to="/" className="flex items-center gap-3">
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
            </Link>

            <p className="font-sans text-xs text-white/70 max-w-sm leading-relaxed">
              Developing autonomous monitoring platforms for modern poultry farming. Feather Vision delivers continuous cage-aisle observation and verified environmental evidence to commercial growers.
            </p>
          </div>

          {/* Multi-Page Navigation Links (AryaServ Style) */}
          <div className="lg:col-span-3 space-y-3 font-sans text-xs">
            <span className="uppercase tracking-widest text-agrid-sage font-semibold block text-[11px]">
              Platform Pages
            </span>
            <ul className="space-y-2 text-white/70">
              <li><Link to="/" className="hover:text-white transition-colors">Home Overview</Link></li>
              <li><Link to="/technology" className="hover:text-white transition-colors">Technology & Edge AI</Link></li>
              <li><Link to="/configurations" className="hover:text-white transition-colors">Configurations & Pricing</Link></li>
              <li><Link to="/farm-layout" className="hover:text-white transition-colors">Discuss Your Farm Layout</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Commercial Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Vilai Edge</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ & Support</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Inquiry & Contact</Link></li>
            </ul>
          </div>

          {/* Deployment Context */}
          <div className="lg:col-span-4 space-y-3 font-sans text-xs">
            <span className="uppercase tracking-widest text-agrid-sage font-semibold block text-[11px]">
              Deployment Outreach
            </span>
            <p className="text-white/70 leading-relaxed">
              Targeting commercial layer belts and high-density poultry operations across South India and pan-India poultry integrators.
            </p>
            <div className="pt-2 text-[11px] text-agrid-sage space-y-1">
              <div>Vilai Edge Technical Division • Coimbatore & Namakkal Poultry Belts</div>
              <div>
                <a
                  href="mailto:vilaiedge@gmail.com"
                  className="text-white hover:text-agrid-sage transition-colors underline underline-offset-2 font-mono"
                >
                  vilaiedge@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-white/60">
          <div className="flex flex-wrap items-center gap-6">
            <span>© {new Date().getFullYear()} Vilai Edge. All rights reserved.</span>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-white transition-colors group cursor-pointer"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};
