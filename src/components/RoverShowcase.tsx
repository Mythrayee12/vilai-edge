import React, { useRef, useState } from 'react';
import { Radio, Thermometer, Droplets, MapPin, CheckCircle2, Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface RoverShowcaseProps {
  actualSrc?: string;
  videoSrc?: string;
}

export const RoverShowcase: React.FC<RoverShowcaseProps> = ({ 
  actualSrc = '/feather-vision-rover-isolated.jpg',
  videoSrc
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="relative rounded-3xl bg-white border-2 border-agrid-border-strong p-4 sm:p-6 shadow-elevated overflow-hidden group">
      
      {/* Top Rover Telemetry Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-agrid-border text-xs font-sans">
        <div className="flex items-center gap-2.5">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-agrid-vibrant opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-agrid-leaf"></span>
          </span>
          <span className="font-bold text-agrid-forest tracking-tight">
            {videoSrc ? 'FEATHER VISION • LIVE PATROL VIDEO' : 'FEATHER VISION • ROVER PROTOTYPE'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-agrid-leaf font-mono text-[11px] font-semibold">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>{videoSrc ? 'AUTONOMOUS PATROL FEED' : 'LIVE TELEMETRY STREAM'}</span>
        </div>
      </div>

      {/* Main Rover Display Window */}
      <div className="relative mt-4 rounded-2xl overflow-hidden bg-[#0D2816] shadow-inner">
        
        <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-neutral-900">
          
          {videoSrc ? (
            /* MP4 Video with Autoplay, Loop, Muted */
            <video
              ref={videoRef}
              src={videoSrc}
              poster={actualSrc}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover object-center"
            />
          ) : (
            /* Actual Hardware Photograph */
            <img 
              src={actualSrc} 
              alt="Feather Vision Autonomous Rover Prototype" 
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-102" 
            />
          )}

          {/* Microclimate Telemetry Overlays directly over photo/video */}
          <div className="absolute inset-x-0 top-3 px-3 flex justify-between items-start text-xs font-mono z-10 pointer-events-none">
            <div className="bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 shadow-md">
              <div className="text-agrid-lime text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-agrid-lime" />
                <span>LOCATION</span>
              </div>
              <div className="text-white font-semibold mt-0.5">Shed 03 • Aisle 04 • Tier 2</div>
            </div>

            <div className="flex gap-2">
              <div className="bg-black/75 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/20 text-right shadow-md">
                <div className="text-emerald-300 text-[10px] flex items-center gap-1 font-bold">
                  <Thermometer className="w-3 h-3" />
                  <span>TEMP</span>
                </div>
                <div className="font-bold text-white text-sm">29.4°C</div>
              </div>

              <div className="bg-black/75 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/20 text-right shadow-md">
                <div className="text-sky-300 text-[10px] flex items-center gap-1 font-bold">
                  <Droplets className="w-3 h-3" />
                  <span>RH</span>
                </div>
                <div className="font-bold text-white text-sm">62.8%</div>
              </div>
            </div>
          </div>

          {/* Video Control Buttons if Video is Active */}
          {videoSrc && (
            <div className="absolute top-16 right-3 z-20 flex flex-col gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}

          {/* Bottom live screening indicator over photo/video */}
          <div className="absolute inset-x-3 bottom-3 bg-black/80 backdrop-blur-md rounded-xl p-2.5 border border-white/20 flex items-center justify-between text-xs z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping"></span>
              <span className="font-semibold text-white">Multi-Tier Camera Mast Active</span>
            </div>
            <span className="bg-[#2E8B32]/70 text-emerald-100 font-mono text-[10px] px-2.5 py-0.5 rounded border border-[#4CAF50]/50 font-semibold">
              Chicken Gate: Screening
            </span>
          </div>
        </div>

      </div>

      {/* Bottom Technical Spec Pill */}
      <div className="mt-4 pt-3 border-t border-agrid-border flex items-center justify-between text-xs font-sans">
        <div className="flex items-center gap-2 text-agrid-forest font-semibold">
          <CheckCircle2 className="w-4 h-4 text-agrid-leaf" />
          <span>Feather Vision Autonomous Unit</span>
        </div>
        <span className="text-[11px] font-mono text-agrid-secondary">
          Edge AI • Location-Aware Screening
        </span>
      </div>

    </div>
  );
};
