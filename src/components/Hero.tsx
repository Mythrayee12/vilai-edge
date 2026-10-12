import React from 'react';
import { ArrowRight, Cpu, Activity, ShieldCheck, Play, Radio, Thermometer, Droplets, MapPin, Eye } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onRequestDemo: () => void;
  onOpenLiveSim: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onRequestDemo, onOpenLiveSim }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-brand-pale via-white to-white">
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#103D20_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-mint border border-brand-leaf/20 shadow-sm text-xs font-semibold text-brand-dark">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-fresh opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-forest"></span>
              </span>
              <span>Next-Gen AgTech Robotics • Vilai Edge</span>
            </div>

            {/* Main Headline (Exact requirement) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-forest tracking-tight leading-[1.15]">
              Smarter Poultry Farming Starts with{' '}
              <span className="text-brand-leaf relative">
                Intelligent Monitoring.
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-fresh/40" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                  <path d="M0 7C50 2 150 2 200 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            {/* Subtext description */}
            <p className="text-lg sm:text-xl text-charcoal-700 max-w-2xl font-normal leading-relaxed">
              Meet <strong className="text-brand-forest font-semibold">Feather Vision</strong>: an AI-powered autonomous poultry monitoring rover engineered by <strong className="text-brand-forest font-semibold">Vilai Edge</strong>. Patrolling cage aisles with onboard optical vision, microclimate telemetry, and offline edge processing to deliver location-aware alerts with verified image evidence.
            </p>

            {/* Value bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-sm text-charcoal-700">
              <div className="flex items-center gap-2 bg-brand-pale/70 px-3 py-2 rounded-lg border border-brand-mint">
                <div className="p-1 rounded bg-brand-mint text-brand-forest">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="font-medium text-xs">Offline Edge AI</span>
              </div>
              <div className="flex items-center gap-2 bg-brand-pale/70 px-3 py-2 rounded-lg border border-brand-mint">
                <div className="p-1 rounded bg-brand-mint text-brand-forest">
                  <Activity className="w-4 h-4" />
                </div>
                <span className="font-medium text-xs">Temp & Humidity</span>
              </div>
              <div className="flex items-center gap-2 bg-brand-pale/70 px-3 py-2 rounded-lg border border-brand-mint">
                <div className="p-1 rounded bg-brand-mint text-brand-forest">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="font-medium text-xs">Aisle-Specific Alert</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#feather-vision"
                onClick={onExploreClick}
                className="px-6 py-3.5 rounded-xl font-semibold text-white bg-brand-forest hover:bg-brand-dark shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <span>Explore Feather Vision</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={onRequestDemo}
                className="px-6 py-3.5 rounded-xl font-semibold text-brand-forest bg-brand-mint border border-brand-leaf/30 hover:bg-brand-leaf/10 hover:border-brand-leaf transition-all flex items-center gap-2 shadow-sm"
              >
                <span>Request a Demo</span>
              </a>

              <button
                type="button"
                onClick={onOpenLiveSim}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold text-charcoal-600 hover:text-brand-forest transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-white shadow border border-brand-leaf/30 flex items-center justify-center text-brand-leaf">
                  <Play className="w-3 h-3 fill-brand-leaf" />
                </div>
                <span>View Live Dashboard Sample</span>
              </button>
            </div>

            {/* Trust disclaimer / validation note */}
            <p className="text-xs text-charcoal-500 pt-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-leaf shrink-0" />
              <span>Assisted screening & alert system engineered for commercial layer and high-density sheds.</span>
            </p>
          </div>

          {/* Right Visual: Futuristic High-Tech Rover in Poultry Shed Simulation */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Outer decorative card frame */}
              <div className="relative bg-white rounded-2xl shadow-card border border-brand-mint overflow-hidden p-3 sm:p-5">
                
                {/* Visual Header / Rover Status Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-brand-mint text-xs">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-brand-fresh animate-pulse"></span>
                    <span className="font-bold text-brand-forest">ROVER-FV01 • ACTIVE PATROL</span>
                  </div>
                  <div className="flex items-center gap-1 text-charcoal-500 bg-brand-pale px-2 py-0.5 rounded text-[11px] font-mono">
                    <Radio className="w-3 h-3 text-brand-leaf animate-pulse" />
                    <span>EDGE PIPELINE: OK</span>
                  </div>
                </div>

                {/* Rover In Aisle Diagrammatic Graphic */}
                <div className="relative mt-3 rounded-xl overflow-hidden bg-gradient-to-b from-brand-forest via-brand-dark to-[#0B2A15] p-5 text-white shadow-inner">
                  {/* Background grid representing poultry cage aisles */}
                  <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
                  
                  {/* Top Overlay Telemetry */}
                  <div className="relative z-10 flex justify-between items-start text-xs font-mono">
                    <div className="bg-black/40 backdrop-blur-sm px-2.5 py-1.5 rounded border border-white/10">
                      <div className="text-brand-lime text-[10px] uppercase font-bold tracking-wider">Aisle Location</div>
                      <div className="text-white font-semibold">Shed 03 • Row B • Tier 2</div>
                    </div>
                    <div className="flex gap-2">
                      <div className="bg-black/40 backdrop-blur-sm px-2 py-1 rounded border border-white/10 text-right">
                        <div className="text-emerald-400 text-[10px] flex items-center gap-1">
                          <Thermometer className="w-3 h-3" />
                          <span>TEMP</span>
                        </div>
                        <div className="font-bold text-white">29.4°C</div>
                      </div>
                      <div className="bg-black/40 backdrop-blur-sm px-2 py-1 rounded border border-white/10 text-right">
                        <div className="text-sky-300 text-[10px] flex items-center gap-1">
                          <Droplets className="w-3 h-3" />
                          <span>RH</span>
                        </div>
                        <div className="font-bold text-white">62.8%</div>
                      </div>
                    </div>
                  </div>

                  {/* Rover Graphic SVG / Conceptual Representation */}
                  <div className="relative z-10 my-6 flex flex-col items-center justify-center">
                    <div className="relative w-64 h-48 flex items-center justify-center">
                      
                      {/* Laser / Camera Vision Cone */}
                      <div className="absolute -top-3 w-40 h-28 bg-gradient-to-t from-brand-lime/25 to-transparent rounded-t-full clip-path-polygon blur-[1px]"></div>
                      <div className="absolute top-2 w-36 h-20 border-t-2 border-brand-lime/70 rounded-t-[50px] opacity-80 animate-pulse"></div>

                      {/* Autonomous Rover Body Schematic */}
                      <svg viewBox="0 0 200 160" className="w-52 h-44 drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Wheels / Tracks */}
                        <rect x="25" y="110" width="30" height="40" rx="8" fill="#1E293B" stroke="#8BC34A" strokeWidth="2"/>
                        <rect x="145" y="110" width="30" height="40" rx="8" fill="#1E293B" stroke="#8BC34A" strokeWidth="2"/>
                        <circle cx="40" cy="130" r="6" fill="#4CAF50" />
                        <circle cx="160" cy="130" r="6" fill="#4CAF50" />

                        {/* Chassis Base */}
                        <path d="M40 90 L160 90 L170 120 L30 120 Z" fill="#0F381D" stroke="#4CAF50" strokeWidth="2"/>

                        {/* Main Rover Body Shell */}
                        <rect x="45" y="45" width="110" height="55" rx="12" fill="#FFFFFF" stroke="#103D20" strokeWidth="2"/>
                        
                        {/* Vilai Edge emblem on rover chassis */}
                        <circle cx="100" cy="72" r="14" fill="#F0F7EE" stroke="#2E8B32" strokeWidth="1.5" />
                        <path d="M96 66 C96 66, 102 64, 104 69 C106 74, 100 78, 96 78 C96 78, 102 76, 104 71" stroke="#103D20" strokeWidth="2" strokeLinecap="round"/>

                        {/* Top Sensor Turret / Camera Mast */}
                        <rect x="85" y="28" width="30" height="18" rx="6" fill="#14532D" stroke="#8BC34A" strokeWidth="1.5"/>
                        <circle cx="100" cy="37" r="5" fill="#111827" stroke="#4CAF50" strokeWidth="1.5"/>
                        <circle cx="100" cy="37" r="2" fill="#8BC34A" className="animate-ping"/>

                        {/* Side Ultrasonic / Lidar sensors */}
                        <circle cx="58" cy="98" r="4" fill="#8BC34A" />
                        <circle cx="142" cy="98" r="4" fill="#8BC34A" />

                        {/* Antenna */}
                        <line x1="120" y1="28" x2="135" y2="10" stroke="#8BC34A" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="137" cy="8" r="3" fill="#8BC34A" />
                      </svg>
                    </div>

                    {/* Inspection HUD Overlay */}
                    <div className="w-full bg-white/10 backdrop-blur-md rounded-lg p-2.5 border border-white/20 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-brand-lime" />
                        <span className="font-semibold text-white">Continuous Visual Scan</span>
                      </div>
                      <span className="bg-brand-fresh/30 text-white font-mono text-[10px] px-2 py-0.5 rounded border border-brand-fresh/40">
                        Chicken Gate: Active
                      </span>
                    </div>
                  </div>

                  {/* Cage Aisle Perspective markers */}
                  <div className="flex justify-between text-[10px] text-brand-mint/60 font-mono pt-1">
                    <span>◄ Left Cage Battery (Tier 1-4)</span>
                    <span>Right Cage Battery (Tier 1-4) ►</span>
                  </div>
                </div>

                {/* Live Alert Simulation Snapshot card */}
                <div className="mt-3 bg-brand-pale rounded-xl p-3 border border-brand-leaf/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-mint border border-brand-leaf/30 flex items-center justify-center text-brand-forest font-bold text-xs">
                      FV
                    </div>
                    <div>
                      <div className="text-xs font-bold text-brand-forest">Feather Vision Telemetry Ready</div>
                      <div className="text-[11px] text-charcoal-600">Location-aware flags • Photo evidence stream</div>
                    </div>
                  </div>
                  <button
                    onClick={onOpenLiveSim}
                    className="text-xs font-semibold text-brand-leaf hover:text-brand-forest underline underline-offset-2 flex items-center gap-1"
                  >
                    Inspect Sim
                  </button>
                </div>

              </div>

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-elevated border border-brand-mint p-3.5 hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-forest text-white flex items-center justify-center font-bold text-sm">
                  100%
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-forest">Edge Autonomy</div>
                  <div className="text-[11px] text-charcoal-500">Offline pipeline in battery aisles</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
