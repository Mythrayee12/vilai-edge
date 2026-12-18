import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onDiscussFarm?: () => void;
  onExploreClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onDiscussFarm }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Technology', path: '/technology' },
    { label: 'Configurations', path: '/configurations' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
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
          <Link to="/" className="flex items-center gap-3.5 group focus:outline-none">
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
          </Link>

          {/* Desktop Multi-Page Navigation */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs sm:text-sm font-sans font-medium text-agrid-text">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `transition-all py-1 border-b-2 ${
                    isActive
                      ? 'text-[#2E8B32] font-bold border-[#2E8B32]'
                      : 'text-[#172B1E] hover:text-[#2E8B32] border-transparent hover:border-[#2E8B32]/40'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => {
                if (onDiscussFarm) {
                  onDiscussFarm();
                } else if (location.pathname === '/') {
                  const contactElem = document.getElementById('contact');
                  if (contactElem) contactElem.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate('/contact');
                }
              }}
              className="px-4 py-2 rounded-xl bg-[#103D20] hover:bg-[#1E5631] text-white text-xs font-sans font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
            >
              <span>Discuss Your Farm</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8BC34A]" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-agrid-forest hover:bg-agrid-warm transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
          </button>

        </div>
      </div>

      {/* Mobile Multi-Page Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b-2 border-agrid-border px-6 py-6 space-y-4 shadow-elevated">
          <nav className="flex flex-col space-y-3 font-sans text-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-2 px-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#E8F5E9] text-[#103D20] font-bold'
                      : 'text-agrid-text hover:bg-agrid-warm'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-4 border-t border-agrid-border">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/farm-layout');
              }}
              className="btn-primary-green w-full py-3 rounded-full text-xs font-sans font-bold flex items-center justify-center gap-2"
            >
              <span>Discuss Your Farm</span>
              <ArrowUpRight className="w-4 h-4 text-[#8BC34A]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
