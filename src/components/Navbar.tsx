import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onDiscussFarm: () => void;
  onExploreClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onDiscussFarm }) => {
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
    { label: 'About Us', href: '#about' },
    { label: 'Feather Vision', href: '#feather-vision' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Configurations', href: '#configurations' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b-2 border-agrid-border py-3.5 shadow-subtle'
          : 'bg-white/90 backdrop-blur-sm border-b-2 border-agrid-border/60 py-4.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Vilai Edge Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3.5 group focus:outline-none">
            <img
              src="/vilai-edge-icon.png"
              alt="Vilai Edge Leaf Emblem"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-tight text-agrid-forest font-normal">
                Vilai Edge
              </span>
              <span className="text-[10px] tracking-wider uppercase text-agrid-secondary font-sans -mt-0.5">
                Cultivating Sustainable Solutions
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 text-[13px] font-sans font-medium text-agrid-text">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-agrid-text/80 hover:text-agrid-forest transition-colors relative py-1 hover:underline underline-offset-4 decoration-agrid-leaf/50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Single Prominent Enquiry Action */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="#contact"
              onClick={onDiscussFarm}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-sans font-semibold text-white bg-agrid-forest hover:bg-agrid-leaf border border-agrid-border-strong transition-all duration-200 shadow-subtle group"
            >
              <span>Discuss Your Farm</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-agrid-sage transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
              className="p-2 text-agrid-forest hover:bg-agrid-warm rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-agrid-border bg-white px-6 pt-4 pb-6 shadow-elevated">
          <nav className="flex flex-col space-y-3 font-sans text-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-agrid-text hover:text-agrid-forest border-b border-agrid-border/30"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDiscussFarm();
                }}
                className="w-full py-3 px-4 rounded-full text-xs font-sans font-medium text-white bg-agrid-forest hover:bg-agrid-deep text-center block"
              >
                Discuss Your Farm
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
