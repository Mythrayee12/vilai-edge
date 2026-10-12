import React from 'react';
import { Cpu, Layers, ShieldCheck } from 'lucide-react';

interface RoverImagePlaceholderProps {
  aspectRatio?: 'video' | 'square' | 'wide' | 'editorial';
  label?: string;
  sublabel?: string;
  actualSrc?: string;
  className?: string;
  variant?: 'hero' | 'overview' | 'sensor' | 'config';
}

export const RoverImagePlaceholder: React.FC<RoverImagePlaceholderProps> = ({
  aspectRatio = 'video',
  label = 'Feather Vision product image',
  sublabel = 'Awaiting verified hardware photography',
  actualSrc,
  className = '',
  variant = 'overview',
}) => {
  if (actualSrc) {
    return (
      <div className={`overflow-hidden rounded-2xl border-2 border-[#2E8B32]/40 bg-white ${className}`}>
        <img
          src={actualSrc}
          alt={label}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  const ratioClass = {
    video: 'aspect-[16/10]',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
    editorial: 'aspect-[4/3]',
  }[aspectRatio];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-[#2E8B32]/40 bg-gradient-to-b from-[#F2F8F1] via-white to-[#EAF4E9] flex flex-col justify-between p-6 sm:p-8 select-none group transition-all duration-300 hover:border-[#2E8B32] shadow-subtle ${ratioClass} ${className}`}
      role="img"
      aria-label={`${label} placeholder`}
    >
      {/* Blueprint Grid Lines & Isometric Background */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[radial-gradient(#103D20_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      {/* Top Header Tag */}
      <div className="relative z-10 flex items-center justify-between text-xs font-sans">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2E8B32] animate-pulse"></span>
          <span className="font-bold text-[#103D20] uppercase tracking-wider text-[11px]">
            {label}
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#2E8B32]/30 text-[10px] font-mono text-[#2E8B32] font-semibold">
          SYSTEM BLUEPRINT
        </span>
      </div>

      {/* Center Technical Graphic Schematic (Never looks blank!) */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto py-4">
        
        {variant === 'sensor' ? (
          <div className="relative w-48 h-32 flex flex-col items-center justify-center">
            {/* Sensor Mast Schematic */}
            <div className="w-20 h-20 rounded-2xl bg-white border-2 border-[#2E8B32] flex items-center justify-center shadow-subtle">
              <Cpu className="w-10 h-10 text-[#2E8B32]" />
            </div>
            <div className="flex gap-2 mt-3 text-[10px] font-mono text-[#103D20]">
              <span className="bg-white px-2 py-0.5 rounded border border-[#CFE6D4]">Temp/RH I2C</span>
              <span className="bg-white px-2 py-0.5 rounded border border-[#CFE6D4]">FOV 82°</span>
            </div>
          </div>
        ) : variant === 'config' ? (
          <div className="relative w-48 h-32 flex flex-col items-center justify-center">
            {/* Chassis Tier Schematic */}
            <div className="w-24 h-16 rounded-xl bg-white border-2 border-[#2E8B32] flex items-center justify-center shadow-subtle">
              <Layers className="w-8 h-8 text-[#2E8B32]" />
            </div>
            <div className="mt-2 text-[10px] font-mono text-[#103D20] bg-white px-2.5 py-0.5 rounded border border-[#CFE6D4]">
              Multi-Tier Battery Alignment
            </div>
          </div>
        ) : (
          <div className="relative w-full max-w-sm flex items-center justify-center">
            {/* Technical Rover Architecture Schematic */}
            <svg viewBox="0 0 240 100" className="w-full h-24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Chassis contour */}
              <rect x="50" y="25" width="140" height="50" rx="10" fill="#FFFFFF" stroke="#103D20" strokeWidth="2"/>
              <rect x="35" y="65" width="30" height="25" rx="5" fill="#172B1E" stroke="#2E8B32" strokeWidth="1.5"/>
              <rect x="175" y="65" width="30" height="25" rx="5" fill="#172B1E" stroke="#2E8B32" strokeWidth="1.5"/>
              <circle cx="120" cy="45" r="14" fill="#E8F5E9" stroke="#2E8B32" strokeWidth="1.5" />
              <path d="M117 38 C117 38, 122 36, 124 41 C126 46, 120 50, 117 50" stroke="#103D20" strokeWidth="2" strokeLinecap="round"/>
              <rect x="105" y="10" width="30" height="15" rx="4" fill="#14532D" stroke="#8BC34A" strokeWidth="1.5"/>
              <circle cx="120" cy="17" r="3" fill="#8BC34A"/>
              {/* Scan Rays */}
              <line x1="120" y1="10" x2="80" y2="0" stroke="#2E8B32" strokeWidth="1.5" strokeDasharray="3 3"/>
              <line x1="120" y1="10" x2="160" y2="0" stroke="#2E8B32" strokeWidth="1.5" strokeDasharray="3 3"/>
            </svg>
          </div>
        )}

        <p className="text-xs font-sans text-[#556B5A] text-center max-w-xs mt-2">
          {sublabel}
        </p>
      </div>

      {/* Bottom Technical Status Bar */}
      <div className="relative z-10 pt-3 border-t border-[#CFE6D4] flex items-center justify-between text-[11px] font-sans">
        <span className="text-[#103D20] font-semibold flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2E8B32]" />
          <span>Vilai Edge Hardware Placement Frame</span>
        </span>
        <span className="text-[#556B5A] font-mono">0.8m Aisle Calibrated</span>
      </div>

      {/* Corner Crop Marks for Precision AgTech Feel */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#2E8B32]"></div>
      <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#2E8B32]"></div>
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#2E8B32]"></div>
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#2E8B32]"></div>
    </div>
  );
};
