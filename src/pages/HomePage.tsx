import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowRight } from 'lucide-react';

interface HomePageProps {
  onDiscussFarm: (tier?: string) => void;
  onExploreClick: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onDiscussFarm, onExploreClick }) => {
  const tickerItems = [
    'Autonomous Ground Patrol',
    'Offline Edge AI Screening',
    'Real-time Temperature & RH Sensors',
    'Chicken Gate Wire Filtration',
    'Instant Location-Aware Alerts',
    'Multi-Tier Battery Inspection',
    'Flock Welfare Monitoring',
    'Commercial Farm Commissioning',
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <Hero onExploreClick={onExploreClick} onDiscussFarm={() => onDiscussFarm('Farm Consultation')} />

      {/* 2. Dynamic Scrolling Marquee Ticker */}
      <div className="bg-[#103D20] text-white py-3 border-y border-[#2E8B32] overflow-hidden whitespace-nowrap shadow-inner">
        <div className="animate-marquee flex items-center gap-8">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-[#E8F5E9]">
              <span className="w-2 h-2 rounded-full bg-[#8BC34A] shrink-0"></span>
              <span className="font-semibold">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Statement Section */}
      <section className="py-14 lg:py-16 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-5 relative z-10">
          <ScrollReveal direction="up">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#103D20] font-normal leading-tight max-w-3xl mx-auto">
              Vilai Edge builds and supports critical agricultural systems engineered for{' '}
              <span className="text-[#2E8B32] italic font-serif">flock welfare</span>,{' '}
              <span className="text-[#2E8B32] italic font-serif">precision telemetry</span>, and{' '}
              <span className="text-[#2E8B32] italic font-serif">continuous operational vigilance</span>.
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100}>
            <p className="font-sans text-sm sm:text-base text-[#556B5A] max-w-2xl mx-auto leading-relaxed">
              Designed specifically for commercial poultry layer houses where dense multi-tier cages and extreme summer heat require reliable, on-device observation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Core Divisions Grid - Compact Cards Without Icons */}
      <section className="py-12 lg:py-16 bg-[#F4F8F4] border-t border-[#CFE6D4] relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#103D20]">
                Explore Platform Capabilities
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#556B5A]">
                Navigate our dedicated pages for hardware engineering, deployment tiers, lifecycle services, and company background.
              </p>
            </div>
          </ScrollReveal>

          {/* 4 Compact Division Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            <ScrollReveal direction="up" delay={100}>
              <Link
                to="/technology"
                className="group block p-5 rounded-2xl bg-white border border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    Robotics & Edge AI
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Autonomous rover mechanics, onboard Chicken Gate wire filtering, and 100% offline edge screening.
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>Explore Technology</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <Link
                to="/configurations"
                className="group block p-5 rounded-2xl bg-white border border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    Deployment Tiers
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Compare the ₹50,000 Basic single-shed patrol versus the ₹80,000 Advanced multi-tier commercial package.
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>View Configurations</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <Link
                to="/services"
                className="group block p-5 rounded-2xl bg-white border border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    Commercial Services
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Complete lifecycle coverage: physical shed commissioning, continuous microclimate analytics, and farm servicing.
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>Explore Services</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <Link
                to="/about"
                className="group block p-5 rounded-2xl bg-white border border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    About Vilai Edge
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Our founding mission in agricultural robotics, team background, and research across Indian poultry belts.
                  </p>
                </div>
                <div className="pt-4 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>Learn About Us</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </Link>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* 5. Compact Commercial Integration Banner */}
      <section className="py-10 bg-white border-t border-[#CFE6D4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="bg-[#103D20] rounded-2xl px-6 py-5 sm:px-8 sm:py-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-elevated">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-serif text-xl sm:text-2xl text-white">
                Deploying Across South India’s Key Poultry Belts
              </h3>
              <p className="font-sans text-xs text-white/80 max-w-xl">
                Targeted deployments across Namakkal, Palladam, Hyderabad, and major commercial layer clusters.
              </p>
            </div>

            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-[#8BC34A] text-[#103D20] font-sans font-bold text-xs hover:bg-white transition-all shadow-md shrink-0 flex items-center gap-2"
            >
              <span>Connect with Engineering</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
