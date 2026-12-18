import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RoverShowcase } from './RoverShowcase';

interface HeroProps {
  onExploreClick: () => void;
  onDiscussFarm: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onDiscussFarm }) => {
  return (
    <section className="relative pt-28 pb-14 lg:pt-32 lg:pb-16 bg-[#EBF4EA] border-b border-[#CFE6D4] overflow-hidden">
      
      {/* 1. Single Uniform Full-Bleed Nature Background */}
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

      {/* 2. Soft Gradient Overlay for Typography Legibility */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-r from-[#F6FAF5]/95 via-[#F6FAF5]/80 to-[#F6FAF5]/40"
      ></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Main Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Expressive Headline & Narrative */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#103D20] tracking-tight leading-[1.08]">
                A closer look <br className="hidden sm:inline" />
                <span className="italic font-serif text-[#2E8B32]">
                  at every aisle.
                </span>
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#26342B] leading-relaxed max-w-xl">
                Meet <strong className="text-[#103D20] font-semibold">Feather Vision</strong>: an AI-powered autonomous poultry monitoring rover engineered to patrol shed aisles, capture visual information, observe environmental conditions, and deliver location-aware alerts for suspected risks.
              </p>
            </div>

            {/* Clean, Refined Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#103D20] hover:bg-[#1E5631] text-white text-xs sm:text-sm font-sans font-semibold transition-all shadow-sm cursor-pointer group"
              >
                <span>Explore Feather Vision</span>
                <ArrowRight className="w-4 h-4 text-[#8BC34A] transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onDiscussFarm}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#F4F8F4] text-[#103D20] border border-[#2E8B32] text-xs sm:text-sm font-sans font-semibold transition-all shadow-sm cursor-pointer"
              >
                <span>Discuss Your Farm</span>
              </button>
            </div>

          </div>

          {/* Right Column: Rover Showcase Card */}
          <div className="lg:col-span-6 relative">
            <RoverShowcase />
          </div>

        </div>

      </div>

    </section>
  );
};
