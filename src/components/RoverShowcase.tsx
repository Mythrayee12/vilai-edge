import React from 'react';
import { Radio, Thermometer, Droplets, MapPin, Eye, CheckCircle2 } from 'lucide-react';

interface RoverShowcaseProps {
  actualSrc?: string;
}

export const RoverShowcase: React.FC<RoverShowcaseProps> = ({ actualSrc }) => {
  return (
    <div className="relative rounded-3xl bg-white border-2 border-agrid-border-strong p-4 sm:p-6 shadow-elevated overflow-hidden group">
      
      {/* Top Rover Telemetry Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-agrid-border text-xs font-sans">
        <div className="flex items-center gap-2.5">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-agrid-vibrant opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-agrid-leaf"></span>
          </span>
          <span className="font-bold text-agrid-forest tracking-tight">FEATHER VISION • ROVER FV-01</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-agrid-sage text-agrid-forest font-mono text-[11px] font-semibold border border-agrid-border">
          <Radio className="w-3 h-3 text-agrid-leaf animate-pulse" />
          <span>AUTONOMOUS PATROL</span>
        </div>
      </div>

      {/* Main Rover Display Window */}
      <div className="relative mt-4 rounded-2xl overflow-hidden bg-gradient-to-b from-[#0F381D] via-[#103D20] to-[#092211] p-5 text-white shadow-inner">
        
        {/* If user provides actual hardware image, render it directly */}
        {actualSrc ? (
          <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-xl">
            <img src={actualSrc} alt="Feather Vision Rover" className="w-full h-full object-cover" />
          </div>
        ) : (
          <>
            {/* Shed Aisle Isometric Grid */}
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:1.8rem_1.8rem]"></div>

            {/* Microclimate Telemetry Overlays */}
            <div className="relative z-10 flex justify-between items-start text-xs font-mono">
              <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15">
                <div className="text-agrid-lime text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-agrid-lime" />
                  <span>LOCATION</span>
                </div>
                <div className="text-white font-semibold mt-0.5">Shed 03 • Aisle 04 • Tier 2</div>
              </div>

              <div className="flex gap-2">
                <div className="bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/15 text-right">
                  <div className="text-emerald-300 text-[10px] flex items-center gap-1 font-bold">
                    <Thermometer className="w-3 h-3" />
                    <span>TEMP</span>
                  </div>
                  <div className="font-bold text-white text-sm">29.4°C</div>
                </div>

                <div className="bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/15 text-right">
                  <div className="text-sky-300 text-[10px] flex items-center gap-1 font-bold">
                    <Droplets className="w-3 h-3" />
                    <span>RH</span>
                  </div>
                  <div className="font-bold text-white text-sm">62.8%</div>
                </div>
              </div>
            </div>

            {/* High-Tech Autonomous Rover Visual Illustration */}
            <div className="relative z-10 my-4 flex flex-col items-center justify-center">
              
              {/* Vision Cone Emission Animation */}
              <div className="relative w-64 h-52 flex items-center justify-center">
                
                {/* Optical Beam Cone */}
                <div className="absolute top-2 w-44 h-28 bg-gradient-to-t from-agrid-lime/30 via-agrid-fresh/15 to-transparent rounded-t-full blur-[1px]"></div>
                <div className="absolute top-4 w-40 h-20 border-t-2 border-agrid-lime/80 rounded-t-[50px] opacity-90 animate-pulse"></div>

                {/* Rover Vector Art */}
                <svg viewBox="0 0 200 160" className="w-56 h-48 drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Heavy Duty All-Terrain Track / Wheels */}
                  <rect x="22" y="108" width="34" height="42" rx="8" fill="#1A241C" stroke="#4CAF50" strokeWidth="2.5"/>
                  <rect x="144" y="108" width="34" height="42" rx="8" fill="#1A241C" stroke="#4CAF50" strokeWidth="2.5"/>
                  <circle cx="39" cy="129" r="6" fill="#8BC34A" />
                  <circle cx="161" cy="129" r="6" fill="#8BC34A" />
                  <line x1="22" y1="120" x2="56" y2="120" stroke="#374151" strokeWidth="2" />
                  <line x1="22" y1="138" x2="56" y2="138" stroke="#374151" strokeWidth="2" />
                  <line x1="144" y1="120" x2="178" y2="120" stroke="#374151" strokeWidth="2" />
                  <line x1="144" y1="138" x2="178" y2="138" stroke="#374151" strokeWidth="2" />

                  {/* Chassis Sub-frame */}
                  <path d="M38 92 L162 92 L172 122 L28 122 Z" fill="#0C2815" stroke="#2E8B32" strokeWidth="2"/>

                  {/* Main Rover Body Shell (Pure White with Crisp Green Accent Lines) */}
                  <rect x="42" y="44" width="116" height="58" rx="14" fill="#FFFFFF" stroke="#103D20" strokeWidth="2.5"/>
                  
                  {/* Vilai Edge Brand Emblem on Chassis */}
                  <circle cx="100" cy="73" r="16" fill="#E8F5E9" stroke="#2E8B32" strokeWidth="1.5" />
                  <path d="M96 66 C96 66, 102 64, 105 69 C107 74, 101 79, 96 79 C96 79, 103 77, 105 71" stroke="#103D20" strokeWidth="2.2" strokeLinecap="round"/>

                  {/* Dual LED Headlamps */}
                  <circle cx="56" cy="85" r="4.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
                  <circle cx="144" cy="85" r="4.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />

                  {/* Top Optical Mast & Sensor Turret */}
                  <rect x="84" y="24" width="32" height="20" rx="7" fill="#14532D" stroke="#8BC34A" strokeWidth="2"/>
                  <circle cx="100" cy="34" r="6" fill="#0F172A" stroke="#4CAF50" strokeWidth="2"/>
                  <circle cx="100" cy="34" r="2.5" fill="#8BC34A" className="animate-ping"/>

                  {/* Ultrasonic / Lidar Obstacle Sensors */}
                  <circle cx="48" cy="102" r="4" fill="#8BC34A" />
                  <circle cx="152" cy="102" r="4" fill="#8BC34A" />

                  {/* Telemetry Antenna */}
                  <line x1="124" y1="24" x2="140" y2="6" stroke="#8BC34A" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="142" cy="5" r="3.5" fill="#8BC34A" />
                </svg>

              </div>

              {/* Real-time Status Strip */}
              <div className="w-full bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-agrid-lime" />
                  <span className="font-semibold text-white">Multi-Tier Optical Sweep</span>
                </div>
                <span className="bg-agrid-vibrant/30 text-emerald-200 font-mono text-[10px] px-2.5 py-0.5 rounded border border-agrid-vibrant/40 font-semibold">
                  Chicken Gate: Screening
                </span>
              </div>

            </div>

            {/* Aisle perspective footer */}
            <div className="flex justify-between text-[11px] text-agrid-sage/70 font-mono pt-1">
              <span>◄ Battery Row A (Tiers 1-4)</span>
              <span>Battery Row B (Tiers 1-4) ►</span>
            </div>
          </>
        )}

      </div>

      {/* Bottom Technical Spec Pill */}
      <div className="mt-4 p-3 rounded-2xl bg-agrid-sage/70 border border-agrid-border flex items-center justify-between text-xs font-sans">
        <div className="flex items-center gap-2 text-agrid-forest font-semibold">
          <CheckCircle2 className="w-4 h-4 text-agrid-leaf" />
          <span>Feather Vision Autonomous Unit</span>
        </div>
        <span className="text-[11px] font-mono text-agrid-secondary">
          Edge Processing • Location-Aware
        </span>
      </div>

    </div>
  );
};
