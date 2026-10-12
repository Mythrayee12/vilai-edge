import React from 'react';
import { Camera, Cpu, Layers } from 'lucide-react';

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
  // If an actual hardware image path is provided in future, render real photography
  if (actualSrc) {
    return (
      <div className={`overflow-hidden rounded-xl border border-agrid-border bg-agrid-warm ${className}`}>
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
      className={`relative overflow-hidden rounded-xl border border-agrid-border/80 bg-agrid-warm/90 flex flex-col items-center justify-center p-6 text-center select-none group transition-all duration-300 hover:border-agrid-leaf/50 ${ratioClass} ${className}`}
      role="img"
      aria-label={`${label} placeholder`}
    >
      {/* Subtle fine technical grid backdrop */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#17452B_1px,transparent_1px)] [background-size:20px_20px]"></div>

      {/* Restrained Architectural Silhouette / Blueprint Frame */}
      <div className="relative z-10 flex flex-col items-center max-w-xs space-y-3">
        <div className="w-12 h-12 rounded-full border border-agrid-border bg-white flex items-center justify-center text-agrid-leaf/70 shadow-subtle group-hover:text-agrid-leaf transition-colors">
          {variant === 'sensor' ? (
            <Cpu className="w-5 h-5 stroke-[1.5]" />
          ) : variant === 'config' ? (
            <Layers className="w-5 h-5 stroke-[1.5]" />
          ) : (
            <Camera className="w-5 h-5 stroke-[1.5]" />
          )}
        </div>

        <div className="space-y-1">
          <div className="text-xs font-medium tracking-normal text-agrid-text uppercase font-sans">
            {label}
          </div>
          <p className="text-[11px] text-agrid-secondary font-sans leading-normal">
            {sublabel}
          </p>
        </div>

        {/* Discreet dimension reference tag */}
        <div className="pt-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-agrid-border/60 bg-white/60 text-[10px] text-agrid-secondary font-sans tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-agrid-leaf/60"></span>
            Hardware Asset Placement Frame
          </span>
        </div>
      </div>

      {/* Corner crop marks for architectural feel */}
      <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-agrid-border pointer-events-none"></div>
      <div className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-agrid-border pointer-events-none"></div>
      <div className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-agrid-border pointer-events-none"></div>
      <div className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-agrid-border pointer-events-none"></div>
    </div>
  );
};
