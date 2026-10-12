import React from 'react';
import { ArrowRight, ArrowDown, ShieldCheck, Cpu, Activity, MapPin } from 'lucide-react';
import { RoverShowcase } from './RoverShowcase';

interface HeroProps {
  onExploreClick: () => void;
  onDiscussFarm: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onDiscussFarm }) => {
  return (
    <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-36 bg-[#F6FAF5] border-b-2 border-[#CFE6D4] overflow-hidden">
      
      {/* 1. User-Uploaded Hen Watercolor Painting in the Background (Aesthetic Warmth & Organic Depth) */}
      <div 
        className="absolute top-0 right-0 w-full lg:w-2/3 h-full pointer-events-none opacity-25 mix-blend-multiply bg-no-repeat bg-right-top z-0"
        style={{
          backgroundImage: `url('/field-realities-poultry.jpg')`,
          backgroundSize: 'cover',
          maskImage: 'radial-gradient(ellipse at 85% 35%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 85% 35%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)',
        }}
      ></div>

      {/* 2. User-Uploaded Meadow Grass Background at the Bottom */}
      <div 
        className="absolute inset-x-0 bottom-0 h-[240px] sm:h-[320px] lg:h-[380px] pointer-events-none opacity-45 bg-bottom bg-repeat-x z-0"
        style={{
          backgroundImage: `url('/hero-grass-bg.png')`,
          backgroundSize: 'contain',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 100%)',
        }}
      ></div>

      {/* 3. Subtle Technical Agro Grid */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#103D20_1px,transparent_1px)] [background-size:24px_24px]"></div>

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
            
            {/* Expressive Editorial Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#103D20] tracking-tight leading-[1.08]">
              A closer look <br />
              <span className="italic font-normal text-[#2E8B32] underline decoration-[#4CAF50]/60 decoration-4 underline-offset-8">
                at every aisle.
              </span>
            </h1>

            {/* Concise Verified Product Description */}
            <p className="font-sans text-lg sm:text-xl text-[#172B1E] max-w-xl font-normal leading-relaxed bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-[#CFE6D4]/80 shadow-subtle">
              Meet <strong className="text-[#103D20] font-semibold">Feather Vision</strong>: an AI-powered autonomous poultry monitoring rover engineered to patrol shed aisles, capture visual information, observe environmental conditions, and deliver location-aware alerts for suspected risks.
            </p>

            {/* Vibrant Feature Pills with Defined Borders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs font-sans">
              <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border-2 border-[#CFE6D4] shadow-subtle hover:border-[#2E8B32] transition-colors">
                <div className="p-1 rounded-lg bg-[#E8F5E9] text-[#2E8B32]">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="font-semibold text-[#103D20]">Offline Edge AI</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border-2 border-[#CFE6D4] shadow-subtle hover:border-[#2E8B32] transition-colors">
                <div className="p-1 rounded-lg bg-[#E8F5E9] text-[#2E8B32]">
                  <Activity className="w-4 h-4" />
                </div>
                <span className="font-semibold text-[#103D20]">Temp & Humidity</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border-2 border-[#CFE6D4] shadow-subtle hover:border-[#2E8B32] transition-colors">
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
            <div className="p-3 bg-white/90 backdrop-blur-xs rounded-xl border border-[#CFE6D4] text-xs font-sans text-[#556B5A] flex items-center gap-2">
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
