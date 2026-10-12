import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowRight, Cpu, Gauge, Shield, Sparkles } from 'lucide-react';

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

      {/* 2. AryaServ-Style Dynamic Scrolling Marquee Ticker */}
      <div className="bg-[#103D20] text-white py-3.5 border-y-2 border-[#2E8B32] overflow-hidden whitespace-nowrap shadow-inner">
        <div className="animate-marquee flex items-center gap-8">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-[#E8F5E9]">
              <span className="w-2 h-2 rounded-full bg-[#8BC34A] shrink-0"></span>
              <span className="font-semibold">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. AryaServ "Our Approach" Statement Section */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
        {/* Subtle Watermark emblem in background */}
        <div className="absolute right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
          <img src="/vilai-edge-icon.png" alt="" className="w-[500px] h-[500px] object-contain" />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center space-y-8 relative z-10">
          
          <ScrollReveal direction="up">
            <div className="inline-block relative">
              <span className="font-sans text-xs uppercase tracking-widest text-[#2E8B32] font-bold block mb-1">
                Our Approach
              </span>
              <div className="w-16 h-1 bg-[#2E8B32] mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100}>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#103D20] font-normal leading-[1.2] max-w-4xl mx-auto">
              Vilai Edge builds and supports critical agricultural systems engineered for{' '}
              <span className="text-[#2E8B32] italic font-serif">flock welfare</span>,{' '}
              <span className="text-[#2E8B32] italic font-serif">precision telemetry</span>, and{' '}
              <span className="text-[#2E8B32] italic font-serif">continuous operational vigilance</span>.
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <p className="font-sans text-base sm:text-lg text-[#556B5A] max-w-2xl mx-auto leading-relaxed">
              Designed specifically for commercial poultry layer houses where dense multi-tier cages and extreme summer heat require reliable, on-device observation.
            </p>
          </ScrollReveal>

        </div>
      </section>

      {/* 4. AryaServ "Core Divisions" Grid */}
      <section className="py-24 bg-[#F4F8F4] border-t-2 border-[#CFE6D4] relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <ScrollReveal direction="up">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-block relative">
                <span className="font-sans text-xs uppercase tracking-widest text-[#2E8B32] font-bold block mb-1">
                  Core Divisions
                </span>
                <div className="w-16 h-1 bg-[#2E8B32] mx-auto rounded-full"></div>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#103D20]">
                Explore Dedicated Platform Capabilities
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#556B5A]">
                Navigate our dedicated pages for hardware engineering, deployment tiers, lifecycle services, and company background.
              </p>
            </div>
          </ScrollReveal>

          {/* 4 Dedicated Division Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Division 1 */}
            <ScrollReveal direction="up" delay={100}>
              <Link
                to="/technology"
                className="group block p-8 rounded-3xl bg-white border-2 border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Cpu className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    Robotics & Edge AI
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    High-performance autonomous rover mechanics, onboard Chicken Gate wire filtering, and 100% offline edge screening.
                  </p>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1.5 transition-transform">
                  <span>Explore Technology</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

            {/* Division 2 */}
            <ScrollReveal direction="up" delay={150}>
              <Link
                to="/configurations"
                className="group block p-8 rounded-3xl bg-white border-2 border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Gauge className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    Deployment Tiers
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Compare the ₹50,000 Basic single-shed patrol versus the ₹80,000 Advanced multi-tier commercial package.
                  </p>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1.5 transition-transform">
                  <span>View Configurations</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

            {/* Division 3 */}
            <ScrollReveal direction="up" delay={200}>
              <Link
                to="/services"
                className="group block p-8 rounded-3xl bg-white border-2 border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Shield className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    Commercial Services
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Complete lifecycle coverage: physical shed commissioning, continuous microclimate analytics, and farm servicing SLAs.
                  </p>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1.5 transition-transform">
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

            {/* Division 4 */}
            <ScrollReveal direction="up" delay={250}>
              <Link
                to="/about"
                className="group block p-8 rounded-3xl bg-white border-2 border-[#CFE6D4] hover:border-[#2E8B32] shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Sparkles className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                    About Vilai Edge
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Our founding mission in agricultural robotics, team background, and research across Indian poultry belts.
                  </p>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1.5 transition-transform">
                  <span>Learn About Us</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* 5. AryaServ-Style High-Impact Statement & Global/Belt Network Strip */}
      <section className="py-20 bg-white border-t-2 border-[#CFE6D4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="bg-[#103D20] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-elevated">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#8BC34A] font-bold">
                  COMMERCIAL INTEGRATION
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight">
                  Deploying Across South India’s Key Poultry Belts.
                </h3>
                <p className="font-sans text-sm text-white/80 max-w-xl leading-relaxed">
                  Targeted deployments across Namakkal, Palladam, Hyderabad, and major commercial layer clusters. Engineered for operational continuity where bird welfare cannot be compromised.
                </p>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-full bg-[#8BC34A] text-[#103D20] font-sans font-bold text-xs hover:bg-white transition-all shadow-md shrink-0 flex items-center gap-2"
                >
                  <span>Connect with Engineering</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
