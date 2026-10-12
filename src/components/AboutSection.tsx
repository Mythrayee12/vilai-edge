import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            01 / Company Context
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Agricultural Robotics
          </span>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Mission Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-agrid-forest leading-[1.12]">
              Cultivating sustainable solutions for commercial poultry.
            </h2>

            <div className="space-y-6 font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed max-w-2xl">
              <p>
                <strong className="text-agrid-text font-medium">Vilai Edge</strong> is dedicated to practical, technology-driven agricultural automation. We develop field-tailored robotic platforms designed to support modern poultry farms in managing intensive cage-aisle environments.
              </p>
              <p>
                In intensive commercial layer operations, caretakers face long aisles, thousands of birds across multi-tier batteries, and intense seasonal heat. Our focus is delivering reliable, on-device observation tools that provide timely visibility without adding operational complexity.
              </p>
            </div>

            {/* Verifiable Principles */}
            <div className="pt-4 border-t border-agrid-border grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm font-sans">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-agrid-text block">
                  Ground-Level Robotics
                </span>
                <p className="text-xs text-agrid-secondary leading-relaxed">
                  Autonomous mobility designed to negotiate standard aisle widths and repetitive patrol passes safely.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-agrid-text block">
                  On-Device Edge Computing
                </span>
                <p className="text-xs text-agrid-secondary leading-relaxed">
                  Processing vision frames locally in the shed aisle before synchronizing verified alerts to the farm manager.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#feather-vision"
                className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-agrid-leaf hover:text-agrid-forest transition-colors group"
              >
                <span>Read technical overview of Feather Vision</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Visual Framing */}
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-2xl border border-agrid-border bg-white p-2.5 shadow-elevated">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#0A1A0E] flex items-center justify-center">
                <img
                  src="/rover-full-profile.png"
                  alt="Feather Vision autonomous rover designed for poultry cage aisles"
                  className="w-full h-full object-contain object-center"
                />
              </div>
            </div>

            <div className="px-2 text-xs font-sans text-agrid-secondary leading-normal flex items-start justify-between">
              <span>Feather Vision aisle robotics engineered for commercial layer sheds.</span>
              <span className="text-agrid-leaf font-medium ml-4 shrink-0 font-mono text-[11px]">Field Tested</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
