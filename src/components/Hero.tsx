import React from 'react';
import { ArrowRight, ArrowDown, ShieldCheck, MapPin } from 'lucide-react';
import { RoverShowcase } from './RoverShowcase';

interface HeroProps {
  onExploreClick: () => void;
  onDiscussFarm: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onDiscussFarm }) => {
  return (
    <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-36 bg-[#EBF4EA] border-b-2 border-[#CFE6D4] overflow-hidden">
      
      {/* 1. Single Uniform Full-Bleed Nature Background with Enhanced Vibrant Color */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url('/image.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          opacity: 0.55,
          filter: 'saturate(1.35) contrast(1.08)',
        }}
      ></div>

      {/* 2. Soft Gradient Overlay to Guarantee Crisp Typography Legibility */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-r from-[#F6FAF5]/90 via-[#F6FAF5]/70 to-[#F6FAF5]/40"
      ></div>

      {/* 3. Subtle Technical Agro Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#103D20_1px,transparent_1px)] [background-size:24px_24px] z-0"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Top Vibrant Badge Tag */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border-2 border-[#2E8B32] shadow-subtle mb-6">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#103D20]"></span>
          </span>
          <span className="text-xs font-sans font-bold tracking-wide text-[#103D20]">
            Vilai Edge • Autonomous Poultry Robotics
          </span>
          <span className="h-3 w-px bg-[#2E8B32]/40"></span>
          <span className="text-[11px] font-sans font-semibold text-[#2E8B32]">
            Feather Vision™
          </span>
        </div>

        {/* Main Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Expressive Headline & Narrative */}
          <div className="lg:col-span-6 space-y-8 text-left">
            
            <div className="space-y-4">
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#103D20] tracking-tight leading-[1.08]">
                A closer look <br className="hidden sm:inline" />
                <span className="italic font-serif text-[#2E8B32] underline decoration-[#8BC34A]/60 underline-offset-8">
                  at every aisle.
                </span>
              </h1>

              <div className="p-6 rounded-2xl bg-white/90 backdrop-blur-md border-2 border-[#CFE6D4] shadow-subtle">
                <p className="font-sans text-base sm:text-lg text-[#26342B] leading-relaxed">
                  Meet <strong className="text-[#103D20] font-semibold">Feather Vision</strong>: an AI-powered autonomous poultry monitoring rover engineered to patrol shed aisles, capture visual information, observe environmental conditions, and deliver location-aware alerts for suspected risks.
                </p>
              </div>
            </div>

            {/* 3 Real-time Capability Pills */}
            <div className="grid grid-cols-3 gap-3 text-xs font-sans">
              <div className="p-3 rounded-xl bg-white/95 backdrop-blur-xs border border-[#CFE6D4] shadow-subtle flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2E8B32]"></span>
                <span className="font-semibold text-[#103D20]">Offline Edge AI</span>
              </div>
              <div className="p-3 rounded-xl bg-white/95 backdrop-blur-xs border border-[#CFE6D4] shadow-subtle flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2E8B32]"></span>
                <span className="font-semibold text-[#103D20]">Temp & Humidity</span>
              </div>
              <div className="p-3 rounded-xl bg-white/95 backdrop-blur-xs border border-[#CFE6D4] shadow-subtle flex items-center gap-2">
                <div className="p-1 rounded-lg bg-[#E8F5E9] text-[#2E8B32]">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="font-semibold text-[#103D20]">Aisle Coordinates</span>
              </div>
            </div>

            {/* Two Clear Primary Action Buttons with Bulletproof Styling */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#feather-vision"
                onClick={onExploreClick}
                className="btn-primary-green inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-sans font-bold shadow-elevated group"
              >
                <span>Explore Feather Vision</span>
                <ArrowRight className="w-4 h-4 text-[#8BC34A] transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                onClick={onDiscussFarm}
                className="btn-secondary-outline inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-sans font-bold shadow-subtle"
              >
                <span>Discuss Your Farm</span>
              </a>
            </div>

            {/* Grounded Poultry Screening Note */}
            <div className="p-3 bg-white/95 backdrop-blur-xs rounded-xl border border-[#CFE6D4] text-xs font-sans text-[#556B5A] flex items-center gap-2 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#2E8B32] shrink-0" />
              <span>Assisted screening & risk-awareness robotics designed for commercial poultry sheds.</span>
            </div>

          </div>

          {/* Right Column: Rover Showcase Card */}
          <div className="lg:col-span-6 relative">
            <RoverShowcase />
          </div>

        </div>

      </div>

      {/* Down Scroll Subtle Indicator */}
      <div className="mt-12 flex justify-center relative z-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border-2 border-[#2E8B32] text-xs font-sans font-semibold text-[#103D20] hover:bg-[#E8F5E9] transition-colors shadow-subtle"
        >
          <span>Explore Platform Story</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#2E8B32]" />
        </a>
      </div>

    </section>
  );
};
