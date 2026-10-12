import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PricingSection } from '../components/PricingSection';
import { FarmConfigurator } from '../components/FarmConfigurator';

interface ConfigurationsPageProps {
  onDiscussFarm: (tier?: string) => void;
  onDiscussFarmRequirements: (configSummary: {
    birdCount: string;
    shedCount: string;
    cageTiers: string;
    version: string;
  }) => void;
}

export const ConfigurationsPage: React.FC<ConfigurationsPageProps> = ({
  onDiscussFarm,
  onDiscussFarmRequirements,
}) => {
  return (
    <div className="pt-24 bg-white">
      {/* 1. Dedicated Hardware Gallery Section (Standalone, outside the pricing boxes) */}
      <section className="py-16 bg-[#F4F8F4] border-b-2 border-[#CFE6D4] relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <ScrollReveal direction="up">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
                Hardware Architecture Gallery
              </span>
              <span className="h-px w-12 bg-[#2E8B32]/40"></span>
              <span className="text-[11px] font-sans text-[#556B5A]">
                Feather Vision Hardware Prototypes
              </span>
            </div>

            <div className="max-w-3xl mb-12 space-y-3">
              <h1 className="font-serif text-3xl sm:text-5xl text-[#103D20]">
                Autonomous Rover Physical Architecture.
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#556B5A]">
                Inspected from all angles: high-mast panoramic camera, obstacle sensor array, all-terrain aisle chassis, and on-farm edge terminal.
              </p>
            </div>
          </ScrollReveal>

          {/* Standalone Hardware Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Full Profile Mast */}
            <ScrollReveal direction="up" delay={100}>
              <div className="bg-white rounded-3xl border-2 border-[#CFE6D4] hover:border-[#2E8B32] p-4 shadow-subtle hover:shadow-elevated transition-all flex flex-col justify-between group">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 border border-[#CFE6D4] relative">
                  <img
                    src="/rover-full-profile.png"
                    alt="Feather Vision Rover Profile with Mast"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-emerald-300 font-semibold border border-white/20">
                    FULL PROFILE • VERTICAL MAST
                  </div>
                </div>

                <div className="pt-4 px-2 space-y-1">
                  <h3 className="font-serif text-lg text-[#103D20]">Vertical Optical Mast</h3>
                  <p className="font-sans text-xs text-[#556B5A]">
                    Adjustable dual-camera mount engineered to sweep bird battery rows from bottom tier to Tier 4.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Edge Terminal Close-up */}
            <ScrollReveal direction="up" delay={150}>
              <div className="bg-white rounded-3xl border-2 border-[#CFE6D4] hover:border-[#2E8B32] p-4 shadow-subtle hover:shadow-elevated transition-all flex flex-col justify-between group">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 border border-[#CFE6D4] relative">
                  <img
                    src="/rover-terminal-closeup.png"
                    alt="Feather Vision Onboard Edge Terminal and Controls"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-[#8BC34A] font-semibold border border-white/20">
                    EDGE TERMINAL & CONTROLS
                  </div>
                </div>

                <div className="pt-4 px-2 space-y-1">
                  <h3 className="font-serif text-lg text-[#103D20]">Field Terminal & Status Display</h3>
                  <p className="font-sans text-xs text-[#556B5A]">
                    Integrated diagnostic screen showing live aisle coordinates, telemetry, and manual safety buttons.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 3: Presentation & Full Deployment Unit */}
            <ScrollReveal direction="up" delay={200}>
              <div className="bg-white rounded-3xl border-2 border-[#CFE6D4] hover:border-[#2E8B32] p-4 shadow-subtle hover:shadow-elevated transition-all flex flex-col justify-between group">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 border border-[#CFE6D4] relative">
                  <img
                    src="/feather-vision-rover-presentation.jpg"
                    alt="Feather Vision Rover Deployment Unit"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-white font-semibold border border-white/20">
                    DEPLOYMENT UNIT & SYSTEM
                  </div>
                </div>

                <div className="pt-4 px-2 space-y-1">
                  <h3 className="font-serif text-lg text-[#103D20]">Complete On-Farm System</h3>
                  <p className="font-sans text-xs text-[#556B5A]">
                    Rover chassis with companion gateway terminal for local offline processing and farmer synchronization.
                  </p>
                </div>
              </div>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* 2. Configurations Overview (Clean, without images crammed inside the cards) */}
      <ScrollReveal direction="up">
        <PricingSection onRequestQuote={onDiscussFarm} />
      </ScrollReveal>

      {/* 3. Interactive Farm Sizing Configurator */}
      <ScrollReveal direction="up" delay={100}>
        <FarmConfigurator onDiscussRequirements={onDiscussFarmRequirements} />
      </ScrollReveal>
    </div>
  );
};
