import React from 'react';
import { Radio, Thermometer, Droplets, MapPin, CheckCircle2 } from 'lucide-react';

interface RoverShowcaseProps {
  actualSrc?: string;
}

export const RoverShowcase: React.FC<RoverShowcaseProps> = ({ 
  actualSrc = '/feather-vision-rover-isolated.jpg' 
}) => {
  return (
    <div className="relative rounded-3xl bg-white border-2 border-agrid-border-strong p-4 sm:p-6 shadow-elevated overflow-hidden group">
      
      {/* Top Rover Telemetry Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-agrid-border text-xs font-sans">
        <div className="flex items-center gap-2.5">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-agrid-vibrant opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-agrid-leaf"></span>
          </span>
          <span className="font-bold text-agrid-forest tracking-tight">FEATHER VISION • ROVER PROTOTYPE</span>
        </div>
        <div className="flex items-center gap-1.5 text-agrid-leaf font-mono text-[11px] font-semibold">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>LIVE TELEMETRY STREAM</span>
        </div>
      </div>

      {/* Main Rover Display Window with Actual Hardware Photography */}
      <div className="relative mt-4 rounded-2xl overflow-hidden bg-[#0D2816] shadow-inner">
        
        {/* Actual Hardware Photograph */}
        <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-neutral-900">
          <img 
            src={actualSrc} 
            alt="Feather Vision Autonomous Rover Prototype" 
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-102" 
          />

          {/* Microclimate Telemetry Overlays directly over photo */}
          <div className="absolute inset-x-0 top-3 px-3 flex justify-between items-start text-xs font-mono z-10 pointer-events-none">
            <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 shadow-md">
              <div className="text-agrid-lime text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-agrid-lime" />
                <span>LOCATION</span>
              </div>
              <div className="text-white font-semibold mt-0.5">Shed 03 • Aisle 04 • Tier 2</div>
            </div>

            <div className="flex gap-2">
              <div className="bg-black/70 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/20 text-right shadow-md">
                <div className="text-emerald-300 text-[10px] flex items-center gap-1 font-bold">
                  <Thermometer className="w-3 h-3" />
                  <span>TEMP</span>
                </div>
                <div className="font-bold text-white text-sm">29.4°C</div>
              </div>

              <div className="bg-black/70 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/20 text-right shadow-md">
                <div className="text-sky-300 text-[10px] flex items-center gap-1 font-bold">
                  <Droplets className="w-3 h-3" />
                  <span>RH</span>
                </div>
                <div className="font-bold text-white text-sm">62.8%</div>
              </div>
            </div>
          </div>

          {/* Bottom live screening indicator over photo */}
          <div className="absolute inset-x-3 bottom-3 bg-black/75 backdrop-blur-md rounded-xl p-2.5 border border-white/20 flex items-center justify-between text-xs z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping"></span>
              <span className="font-semibold text-white">Multi-Tier Camera Mast Active</span>
            </div>
            <span className="bg-[#2E8B32]/60 text-emerald-100 font-mono text-[10px] px-2.5 py-0.5 rounded border border-[#4CAF50]/50 font-semibold">
              Chicken Gate: Screening
            </span>
          </div>
        </div>

      </div>

      {/* Bottom Technical Spec Pill */}
      <div className="mt-4 pt-3 border-t border-agrid-border flex items-center justify-between text-xs font-sans">
        <div className="flex items-center gap-2 text-agrid-forest font-semibold">
          <CheckCircle2 className="w-4 h-4 text-agrid-leaf" />
          <span>Feather Vision Autonomous Rover</span>
        </div>
        <span className="text-[11px] font-mono text-agrid-secondary">
          Edge AI • Location-Aware Screening
        </span>
      </div>

    </div>
  );
};
