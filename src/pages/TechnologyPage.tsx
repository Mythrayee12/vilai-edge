import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { RoverShowcase } from '../components/RoverShowcase';
import { Cpu, Gauge, Filter } from 'lucide-react';

interface TechnologyPageProps {
  onDiscussFarm: () => void;
}

export const TechnologyPage: React.FC<TechnologyPageProps> = ({ onDiscussFarm }) => {
  return (
    <div className="pt-32 pb-24 bg-white">
      {/* Page Hero Header */}
      <section className="relative pb-20 bg-[#F4F8F4] border-b-2 border-[#CFE6D4] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 pt-12">
          
          <ScrollReveal direction="up">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
                Hardware & Software Architecture
              </span>
              <span className="h-px w-12 bg-[#2E8B32]/40"></span>
              <span className="text-[11px] font-sans text-[#556B5A]">
                Engineering Specifications
              </span>
            </div>

            <div className="max-w-3xl space-y-4">
              <h1 className="font-serif text-4xl sm:text-6xl text-[#103D20] leading-[1.12]">
                Autonomous Edge AI designed for the shed.
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#556B5A] leading-relaxed">
                Feather Vision combines ground-level aisle robotics, offline neural inference, and microclimate telemetry to automate continuous flock screening without cloud dependency.
              </p>
            </div>
          </ScrollReveal>

          {/* Interactive Rover Telemetry Video Showcase in Hero */}
          <div className="mt-12">
            <ScrollReveal direction="up" delay={150}>
              <div className="rounded-3xl border-2 border-[#2E8B32] bg-white p-6 sm:p-8 shadow-elevated">
                <RoverShowcase 
                  videoSrc="/rover-patrol-demo.mp4" 
                  actualSrc="/feather-vision-rover-isolated.jpg" 
                />
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* Deep-Dive Technology Pillars */}
      <section className="py-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <ScrollReveal direction="up" delay={100}>
            <div className="bg-[#F8FAF7] rounded-3xl border-2 border-[#CFE6D4] p-8 shadow-subtle hover:border-[#2E8B32] transition-all h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#CFE6D4] flex items-center justify-center text-[#2E8B32]">
                  <Filter className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h3 className="font-serif text-2xl text-[#103D20]">
                  The "Chicken Gate" Filter
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#556B5A] leading-relaxed">
                  In commercial battery sheds, 70%+ of frames captured while traversing cages show only wires, empty feeders, or manure belts. The Chicken Gate algorithm filters out empty frames on the hardware before triggering deeper neural networks, saving 65% battery consumption.
                </p>
              </div>

              <div className="pt-6 border-t border-[#CFE6D4] text-xs font-mono text-[#2E8B32] font-semibold">
                ✓ On-Device Edge Pruning
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <div className="bg-[#F8FAF7] rounded-3xl border-2 border-[#CFE6D4] p-8 shadow-subtle hover:border-[#2E8B32] transition-all h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#CFE6D4] flex items-center justify-center text-[#2E8B32]">
                  <Cpu className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h3 className="font-serif text-2xl text-[#103D20]">
                  100% Offline Screening
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#556B5A] leading-relaxed">
                  Poultry shed walls and metal cages create severe Wi-Fi deadzones. Feather Vision runs full inference locally on its onboard accelerator. When connectivity is restored at the end of the aisle or charging dock, compressed alert evidence is synced.
                </p>
              </div>

              <div className="pt-6 border-t border-[#CFE6D4] text-xs font-mono text-[#2E8B32] font-semibold">
                ✓ Zero Cloud Latency
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <div className="bg-[#F8FAF7] rounded-3xl border-2 border-[#CFE6D4] p-8 shadow-subtle hover:border-[#2E8B32] transition-all h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#CFE6D4] flex items-center justify-center text-[#2E8B32]">
                  <Gauge className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h3 className="font-serif text-2xl text-[#103D20]">
                  Microclimate Profiling
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#556B5A] leading-relaxed">
                  Stationary sensors only measure temperature at a single wall location. By patrolling the aisle at bird height, Feather Vision generates heat maps along the entire 120-meter aisle, detecting dead air spots where ventilation fans fail.
                </p>
              </div>

              <div className="pt-6 border-t border-[#CFE6D4] text-xs font-mono text-[#2E8B32] font-semibold">
                ✓ Dynamic Spatial Heatmapping
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* CTA Strip */}
        <div className="mt-16 bg-[#103D20] text-white rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl">Want to test aisle feasibility for your facility?</h3>
            <p className="font-sans text-xs sm:text-sm text-white/80">
              Our engineering team reviews cage clearance, aisle floor conditions, and battery tier height.
            </p>
          </div>
          <button
            onClick={onDiscussFarm}
            className="px-8 py-3.5 rounded-full bg-[#8BC34A] text-[#103D20] font-sans font-bold text-xs hover:bg-white transition-all shadow-md shrink-0 cursor-pointer"
          >
            Schedule Engineering Review
          </button>
        </div>
      </section>
    </div>
  );
};
