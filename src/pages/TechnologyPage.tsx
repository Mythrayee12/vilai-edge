import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { RoverShowcase } from '../components/RoverShowcase';

interface TechnologyPageProps {
  onDiscussFarm: () => void;
}

export const TechnologyPage: React.FC<TechnologyPageProps> = ({ onDiscussFarm }) => {
  return (
    <div className="pt-28 pb-16 bg-white">
      {/* Page Hero Header */}
      <section className="relative pb-12 bg-[#F4F8F4] border-b border-[#CFE6D4] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 pt-8">
          
          <ScrollReveal direction="up">
            <div className="max-w-3xl space-y-3">
              <h1 className="font-serif text-3xl sm:text-5xl text-[#103D20] leading-tight">
                Autonomous Edge AI designed for the shed.
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#556B5A] leading-relaxed">
                Feather Vision combines ground-level aisle robotics, offline neural inference, and microclimate telemetry to automate continuous flock screening without cloud dependency.
              </p>
            </div>
          </ScrollReveal>

          {/* Interactive Rover Telemetry Video Showcase in Hero */}
          <div className="mt-8 max-w-4xl mx-auto">
            <ScrollReveal direction="up" delay={150}>
              <RoverShowcase 
                videoSrc="/rover-patrol-demo.mp4" 
                actualSrc="/feather-vision-rover-isolated.jpg" 
              />
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* Deep-Dive Technology Pillars - Compact Cards Without Icons */}
      <section className="py-12 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          <ScrollReveal direction="up" delay={100}>
            <div className="bg-[#F8FAF7] rounded-2xl border border-[#CFE6D4] p-5 sm:p-6 shadow-subtle hover:border-[#2E8B32] transition-all h-full flex flex-col justify-between">
              <div className="space-y-2.5">
                <h3 className="font-serif text-xl sm:text-2xl text-[#103D20]">
                  The "Chicken Gate" Filter
                </h3>
                <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                  In commercial battery sheds, 70%+ of frames captured while traversing cages show only wires, empty feeders, or manure belts. The Chicken Gate algorithm filters out empty frames on hardware before triggering deeper neural networks, saving 65% battery consumption.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#CFE6D4]/80 text-[11px] font-mono text-[#2E8B32] font-semibold">
                On-Device Edge Pruning
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <div className="bg-[#F8FAF7] rounded-2xl border border-[#CFE6D4] p-5 sm:p-6 shadow-subtle hover:border-[#2E8B32] transition-all h-full flex flex-col justify-between">
              <div className="space-y-2.5">
                <h3 className="font-serif text-xl sm:text-2xl text-[#103D20]">
                  100% Offline Screening
                </h3>
                <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                  Poultry shed walls and metal cages create severe Wi-Fi deadzones. Feather Vision runs full inference locally on its onboard accelerator. When connectivity is restored at the end of the aisle or charging dock, compressed alert evidence is synced.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#CFE6D4]/80 text-[11px] font-mono text-[#2E8B32] font-semibold">
                Zero Cloud Latency
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <div className="bg-[#F8FAF7] rounded-2xl border border-[#CFE6D4] p-5 sm:p-6 shadow-subtle hover:border-[#2E8B32] transition-all h-full flex flex-col justify-between">
              <div className="space-y-2.5">
                <h3 className="font-serif text-xl sm:text-2xl text-[#103D20]">
                  Microclimate Profiling
                </h3>
                <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                  Stationary sensors only measure temperature at a single wall location. By patrolling the aisle at bird height, Feather Vision generates heat maps along the entire 120-meter aisle, detecting dead air spots where ventilation fans fail.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#CFE6D4]/80 text-[11px] font-mono text-[#2E8B32] font-semibold">
                Dynamic Spatial Heatmapping
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* Compact CTA Strip */}
        <div className="mt-10 bg-[#103D20] text-white rounded-2xl px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-elevated">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif text-xl sm:text-2xl text-white">
              Want to test aisle feasibility for your facility?
            </h3>
            <p className="font-sans text-xs text-white/80">
              Our engineering team reviews cage clearance, aisle floor conditions, and battery tier height.
            </p>
          </div>
          <button
            onClick={onDiscussFarm}
            className="px-6 py-3 rounded-full bg-[#8BC34A] text-[#103D20] font-sans font-bold text-xs hover:bg-white transition-all shadow-md shrink-0 cursor-pointer"
          >
            Schedule Engineering Review
          </button>
        </div>
      </section>
    </div>
  );
};
