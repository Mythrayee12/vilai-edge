import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Poultry3DViewer } from './Poultry3DViewer';
import { RoverImagePlaceholder } from './RoverImagePlaceholder';

interface HeroProps {
  onExploreClick: () => void;
  onDiscussFarm: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onDiscussFarm }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-agrid-warm/60 border-b border-agrid-border/70 overflow-hidden">
      
      {/* Subtle organic botanical watermarks in background */}
      <div className="absolute top-12 right-0 w-96 h-96 opacity-[0.03] pointer-events-none">
        <img src="/vilai-edge-icon.png" alt="" className="w-full h-full object-contain filter invert" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Top Editorial Subtitle Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            Vilai Edge • Autonomous AgTech Systems
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Poultry Shed Intelligence
          </span>
        </div>

        {/* Main Editorial Hero Grid: Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Expressive Serif Headline & Narrative */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Expressive Headline (DM Serif Display) */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-agrid-forest tracking-tight leading-[1.08] text-balance-custom">
              A closer look <br />
              <span className="italic font-normal text-agrid-leaf">at every aisle.</span>
            </h1>

            {/* Concise Verified Product Description */}
            <p className="font-sans text-lg sm:text-xl text-agrid-secondary max-w-xl font-normal leading-relaxed">
              Feather Vision is an AI-powered autonomous poultry monitoring rover designed to patrol shed aisles, capture visual information, observe environmental conditions, and provide location-aware alerts for suspected risks.
            </p>

            {/* Two Clear Primary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#feather-vision"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-sans font-medium text-white bg-agrid-forest hover:bg-agrid-deep transition-all duration-200 shadow-subtle group"
              >
                <span>Explore Feather Vision</span>
                <ArrowRight className="w-4 h-4 text-agrid-sage transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                onClick={onDiscussFarm}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-sans font-medium text-agrid-forest bg-white border border-agrid-border hover:border-agrid-leaf hover:bg-agrid-warm transition-all duration-200 shadow-subtle"
              >
                <span>Discuss Your Farm</span>
              </a>
            </div>

            {/* Micro Details: Grounded Poultry Truths */}
            <div className="pt-6 border-t border-agrid-border/80 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-sans text-agrid-secondary">
              <div>
                <span className="block text-agrid-text font-medium">Offline Edge Pipeline</span>
                <span className="text-[11px] text-agrid-secondary">On-device frame filtration</span>
              </div>
              <div>
                <span className="block text-agrid-text font-medium">Multi-Tier Observation</span>
                <span className="text-[11px] text-agrid-secondary">Optical cage-row screening</span>
              </div>
              <div className="hidden sm:block">
                <span className="block text-agrid-text font-medium">Verified Evidence</span>
                <span className="text-[11px] text-agrid-secondary">Photo, timestamp & coordinate</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Poultry Focal Subject with Studio Lighting */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-white border border-agrid-border/90 p-4 sm:p-6 shadow-subtle overflow-hidden">
              
              {/* Studio Background Ambient Texture */}
              <div className="absolute inset-0 bg-radial-subtle pointer-events-none opacity-40"></div>

              {/* Top Studio Label */}
              <div className="flex items-center justify-between text-[11px] font-sans pb-3 border-b border-agrid-border/60 text-agrid-secondary">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-agrid-leaf"></span>
                  <span className="font-medium text-agrid-text">Subject: Commercial Layer</span>
                </div>
                <span className="font-mono text-[10px]">STUDIO 3D • 60 FPS</span>
              </div>

              {/* 3D Chicken Canvas Component */}
              <Poultry3DViewer />

              {/* Bottom Context Badge */}
              <div className="pt-3 border-t border-agrid-border/60 flex items-center justify-between text-[11px] font-sans text-agrid-secondary">
                <span>Natural feather density & posture</span>
                <span className="text-agrid-forest font-medium">Eye-level screening focus</span>
              </div>

            </div>
          </div>

        </div>

        {/* Separated Hero Product Image Area (Mandatory Reusable Placeholder) */}
        <div className="mt-16 pt-12 border-t border-agrid-border/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
                Autonomous Patrol Unit
              </span>
              <h3 className="font-serif text-2xl font-normal text-agrid-forest">
                Feather Vision Hardware
              </h3>
              <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                Engineered for narrow commercial layer battery aisles with obstacle avoidance and continuous optical inspection. Actual field photography will be introduced upon hardware release.
              </p>
            </div>

            <div className="lg:col-span-8">
              <RoverImagePlaceholder
                variant="hero"
                aspectRatio="wide"
                label="Feather Vision primary rover photograph"
                sublabel="Awaiting verified on-farm hardware photography in commercial battery shed"
              />
            </div>

          </div>
        </div>

      </div>

      {/* Down Scroll Subtle Indicator */}
      <div className="mt-8 flex justify-center">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-xs font-sans text-agrid-secondary hover:text-agrid-forest transition-colors"
        >
          <span>Explore Platform Story</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>

    </section>
  );
};
