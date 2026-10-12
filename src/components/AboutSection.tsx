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

          {/* Right Column: Editorial Visual Framing (Authentic Poultry Environment) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="relative rounded-3xl overflow-hidden border-2 border-agrid-border-strong bg-white p-3 shadow-elevated">
              {/* Authentic Poultry Environment Imagery */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden relative bg-agrid-deep">
                {/* SVG Farm Architectural Art / Shed Atmosphere */}
                <svg viewBox="0 0 500 380" className="w-full h-full object-cover" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Layer shed ambient gradient */}
                  <rect width="500" height="380" fill="#17452B" />
                  <rect width="500" height="380" fill="url(#shedGrad)" opacity="0.6" />
                  
                  {/* Architectural perspective of cage aisle */}
                  <path d="M0 380 L180 160 L320 160 L500 380 Z" fill="#0D3523" />
                  <line x1="250" y1="160" x2="250" y2="380" stroke="#438B4C" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                  
                  {/* Battery cage rows lines */}
                  <line x1="180" y1="160" x2="0" y2="280" stroke="#DCE5D9" strokeWidth="1" opacity="0.25" />
                  <line x1="180" y1="180" x2="0" y2="320" stroke="#DCE5D9" strokeWidth="1" opacity="0.25" />
                  <line x1="320" y1="160" x2="500" y2="280" stroke="#DCE5D9" strokeWidth="1" opacity="0.25" />
                  <line x1="320" y1="180" x2="500" y2="320" stroke="#DCE5D9" strokeWidth="1" opacity="0.25" />
                  
                  {/* Soft ambient lighting cone */}
                  <circle cx="250" cy="160" r="120" fill="#E8EFE4" opacity="0.1" />

                  {/* Text overlay in visual */}
                  <text x="30" y="50" fill="#E8EFE4" fontFamily="DM Sans" fontSize="12" letterSpacing="1.5" opacity="0.8">
                    POULTRY SHED PERSPECTIVE
                  </text>
                  <text x="30" y="70" fill="#FFFFFF" fontFamily="DM Serif Display" fontSize="18">
                    Multi-Tier Battery Cage Aisles
                  </text>
                  
                  <defs>
                    <linearGradient id="shedGrad" x1="0" y1="0" x2="500" y2="380" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#438B4C" />
                      <stop offset="1" stopColor="#0D3523" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-white/95 backdrop-blur-xs border border-agrid-border/80 flex items-center justify-between text-[11px] font-sans">
                  <span className="text-agrid-forest font-medium">Aisle Traversal Environment</span>
                  <span className="text-agrid-secondary font-mono">0.8m – 1.2m Width</span>
                </div>
              </div>
            </div>

            {/* Editorial Caption */}
            <div className="px-2 text-xs font-sans text-agrid-secondary leading-normal flex items-start justify-between">
              <span>Commercial layer environment in South India & nationwide poultry belts.</span>
              <span className="text-agrid-leaf font-medium ml-4 shrink-0">Field Verified</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
