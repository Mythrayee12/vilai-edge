import React from 'react';
import { ArrowRight, ArrowDown, ShieldCheck, Cpu, Activity, MapPin } from 'lucide-react';
import { RoverShowcase } from './RoverShowcase';

interface HeroProps {
  onExploreClick: () => void;
  onDiscussFarm: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onDiscussFarm }) => {
  return (
    <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-36 bg-gradient-to-b from-white via-agrid-warm to-white border-b-2 border-agrid-border overflow-hidden">
      
      {/* User-Uploaded Meadow Grass Background with Transparency for initial landing */}
      <div 
        className="absolute inset-x-0 bottom-0 h-[380px] sm:h-[450px] lg:h-[500px] pointer-events-none opacity-35 bg-bottom bg-repeat-x z-0"
        style={{
          backgroundImage: `url('/hero-grass-bg.png')`,
          backgroundSize: 'contain',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 100%)',
        }}
      ></div>

      {/* Subtle Technical Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#103D20_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Top Vibrant Badge Tag */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border-2 border-agrid-border-strong shadow-subtle mb-6">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-agrid-vibrant opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-agrid-leaf"></span>
          </span>
          <span className="text-xs font-sans font-semibold tracking-wide text-agrid-forest">
            Vilai Edge • Autonomous Poultry Robotics
          </span>
          <span className="h-3 w-px bg-agrid-border"></span>
          <span className="text-[11px] font-sans font-medium text-agrid-leaf">
            Feather Vision™
          </span>
        </div>

        {/* Main Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Expressive Headline & Narrative */}
          <div className="lg:col-span-6 space-y-8 text-left">
            
            {/* Expressive Editorial Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-agrid-forest tracking-tight leading-[1.08]">
              A closer look <br />
              <span className="italic font-normal text-agrid-leaf underline decoration-agrid-fresh/40 decoration-4 underline-offset-8">
                at every aisle.
              </span>
            </h1>

            {/* Concise Verified Product Description */}
            <p className="font-sans text-lg sm:text-xl text-agrid-text/90 max-w-xl font-normal leading-relaxed">
              Meet <strong className="text-agrid-forest font-semibold">Feather Vision</strong>: an AI-powered autonomous poultry monitoring rover engineered to patrol shed aisles, capture visual information, observe environmental conditions, and deliver location-aware alerts for suspected risks.
            </p>

            {/* Vibrant Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs font-sans">
              <div className="flex items-center gap-2 bg-white/90 backdrop-blur-xs px-3.5 py-2.5 rounded-xl border-2 border-agrid-border shadow-subtle">
                <div className="p-1 rounded-lg bg-agrid-sage text-agrid-leaf">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="font-medium text-agrid-forest">Offline Edge AI</span>
              </div>
              <div className="flex items-center gap-2 bg-white/90 backdrop-blur-xs px-3.5 py-2.5 rounded-xl border-2 border-agrid-border shadow-subtle">
                <div className="p-1 rounded-lg bg-agrid-sage text-agrid-leaf">
                  <Activity className="w-4 h-4" />
                </div>
                <span className="font-medium text-agrid-forest">Temp & Humidity</span>
              </div>
              <div className="flex items-center gap-2 bg-white/90 backdrop-blur-xs px-3.5 py-2.5 rounded-xl border-2 border-agrid-border shadow-subtle">
                <div className="p-1 rounded-lg bg-agrid-sage text-agrid-leaf">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="font-medium text-agrid-forest">Aisle Coordinates</span>
              </div>
            </div>

            {/* Two Clear Primary Action Buttons with Vibrant Theme */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#feather-vision"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-sans font-semibold text-white bg-agrid-forest hover:bg-agrid-deep transition-all duration-200 shadow-elevated hover:shadow-vibrant group"
              >
                <span>Explore Feather Vision</span>
                <ArrowRight className="w-4 h-4 text-agrid-lime transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                onClick={onDiscussFarm}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-sans font-semibold text-agrid-forest bg-white border-2 border-agrid-border-strong hover:border-agrid-leaf hover:bg-agrid-sage/50 transition-all duration-200 shadow-subtle"
              >
                <span>Discuss Your Farm</span>
              </a>
            </div>

            {/* Grounded Poultry Screening Note */}
            <p className="text-xs font-sans text-agrid-secondary flex items-center gap-2 pt-2">
              <ShieldCheck className="w-4 h-4 text-agrid-leaf shrink-0" />
              <span>Assisted screening & risk-awareness robotics designed for commercial battery sheds.</span>
            </p>

          </div>

          {/* Right Column: Rover Showcase Card (in place of 3D chicken) */}
          <div className="lg:col-span-6 relative">
            <RoverShowcase />
          </div>

        </div>

      </div>

      {/* Down Scroll Subtle Indicator */}
      <div className="mt-12 flex justify-center relative z-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-agrid-border text-xs font-sans text-agrid-secondary hover:text-agrid-forest transition-colors shadow-subtle"
        >
          <span>Explore Platform Story</span>
          <ArrowDown className="w-3.5 h-3.5 text-agrid-leaf" />
        </a>
      </div>

    </section>
  );
};
