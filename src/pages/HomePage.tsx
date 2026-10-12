import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { ProblemsSolved } from '../components/ProblemsSolved';
import { ProductDetails } from '../components/ProductDetails';
import { HowItWorks } from '../components/HowItWorks';
import { PricingSection } from '../components/PricingSection';
import { ServicesSection } from '../components/ServicesSection';
import { FarmConfigurator } from '../components/FarmConfigurator';
import { FaqSection } from '../components/FaqSection';
import { ContactForm } from '../components/ContactForm';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowRight, Sparkles, Shield, Cpu, Gauge } from 'lucide-react';

interface HomePageProps {
  onDiscussFarm: (tier?: string) => void;
  onExploreClick: () => void;
  onDiscussFarmRequirements: (configSummary: {
    birdCount: string;
    shedCount: string;
    cageTiers: string;
    version: string;
  }) => void;
  formConfigPrefill: {
    birdCount?: string;
    shedCount?: string;
    cageTiers?: string;
    version?: string;
  };
  onOpenPrivacy: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onDiscussFarm,
  onExploreClick,
  onDiscussFarmRequirements,
  formConfigPrefill,
  onOpenPrivacy,
}) => {
  return (
    <div>
      {/* Hero Section */}
      <Hero onExploreClick={onExploreClick} onDiscussFarm={() => onDiscussFarm('Farm Consultation')} />

      {/* Multi-Page Quick Access Showcase Hub (Inspired by AryaServ's Core Divisions Grid) */}
      <section className="py-20 bg-white border-b-2 border-[#CFE6D4] relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <ScrollReveal direction="up" delay={50}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
                Platform Architecture
              </span>
              <span className="h-px w-12 bg-[#2E8B32]/40"></span>
              <span className="text-[11px] font-sans text-[#556B5A]">
                Explore Dedicated Divisions
              </span>
            </div>

            <div className="max-w-3xl mb-12 space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#103D20]">
                Engineered for intensive poultry facilities.
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#556B5A]">
                Explore in-depth specifications, field engineering methodology, commercial tiers, and contact channels.
              </p>
            </div>
          </ScrollReveal>

          {/* 4 Interactive Division Cards with Smooth Hover Effects */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <ScrollReveal direction="up" delay={100}>
              <Link
                to="/technology"
                className="group block p-7 rounded-3xl bg-[#F8FAF7] border-2 border-[#CFE6D4] hover:border-[#2E8B32] hover:bg-white shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Cpu className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                      Robotics & Edge AI
                    </h3>
                    <p className="font-sans text-xs text-[#556B5A] mt-2 leading-relaxed">
                      Deep dive into Chicken Gate filtration, offline ML screening, and mechanical chassis design.
                    </p>
                  </div>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>Explore Engineering</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <Link
                to="/configurations"
                className="group block p-7 rounded-3xl bg-[#F8FAF7] border-2 border-[#CFE6D4] hover:border-[#2E8B32] hover:bg-white shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Gauge className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                      Deployment Tiers
                    </h3>
                    <p className="font-sans text-xs text-[#556B5A] mt-2 leading-relaxed">
                      Compare ₹50k Basic single-shed patrol versus ₹80k Advanced multi-tier commercial setup.
                    </p>
                  </div>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>View Configurations</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <Link
                to="/services"
                className="group block p-7 rounded-3xl bg-[#F8FAF7] border-2 border-[#CFE6D4] hover:border-[#2E8B32] hover:bg-white shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Shield className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                      Services & Support
                    </h3>
                    <p className="font-sans text-xs text-[#556B5A] mt-2 leading-relaxed">
                      Shed aisle commissioning, continuous dashboard analytics, and on-farm servicing SLAs.
                    </p>
                  </div>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <Link
                to="/about"
                className="group block p-7 rounded-3xl bg-[#F8FAF7] border-2 border-[#CFE6D4] hover:border-[#2E8B32] hover:bg-white shadow-subtle hover:shadow-elevated transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-[#2E8B32] flex items-center justify-center group-hover:bg-[#103D20] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Sparkles className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-[#103D20] group-hover:text-[#2E8B32] transition-colors">
                      About Vilai Edge
                    </h3>
                    <p className="font-sans text-xs text-[#556B5A] mt-2 leading-relaxed">
                      Learn about Team Vilai Edge, agricultural automation ethics, and verifiable farm impact.
                    </p>
                  </div>
                </div>
                <div className="pt-6 flex items-center text-xs font-sans font-bold text-[#2E8B32] group-hover:translate-x-1 transition-transform">
                  <span>Our Mission</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Section 01: About Vilai Edge with Scroll Animation */}
      <ScrollReveal direction="up" delay={50}>
        <AboutSection />
      </ScrollReveal>

      {/* Section 02: Field Realities */}
      <ScrollReveal direction="up" delay={50}>
        <ProblemsSolved />
      </ScrollReveal>

      {/* Section 03: Meet Feather Vision */}
      <ScrollReveal direction="up" delay={50}>
        <ProductDetails />
      </ScrollReveal>

      {/* Section 04: How It Works */}
      <ScrollReveal direction="up" delay={50}>
        <HowItWorks />
      </ScrollReveal>

      {/* Section 05: Configurations & Pricing */}
      <ScrollReveal direction="up" delay={50}>
        <PricingSection onRequestQuote={onDiscussFarm} />
      </ScrollReveal>

      {/* Section 06: Services */}
      <ScrollReveal direction="up" delay={50}>
        <ServicesSection onRequestService={onDiscussFarm} />
      </ScrollReveal>

      {/* Section 07: Farm Configurator */}
      <ScrollReveal direction="up" delay={50}>
        <FarmConfigurator onDiscussRequirements={onDiscussFarmRequirements} />
      </ScrollReveal>

      {/* Section 08: Frequently Asked Questions */}
      <ScrollReveal direction="up" delay={50}>
        <FaqSection />
      </ScrollReveal>

      {/* Section 09: Direct Contact */}
      <ScrollReveal direction="up" delay={50}>
        <ContactForm initialConfig={formConfigPrefill} onOpenPrivacy={onOpenPrivacy} />
      </ScrollReveal>
    </div>
  );
};
