import React, { useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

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

  return (
    <div className="relative rounded-2xl bg-white border border-[#CFE6D4] p-2 sm:p-2.5 shadow-elevated overflow-hidden group">
      
      {/* Display Window */}
      <div className="relative rounded-xl overflow-hidden bg-[#0A1A0E] flex items-center justify-center">
        
        <div className="relative w-full h-[320px] sm:h-[390px] flex items-center justify-center bg-black/40">
          
          {videoSrc ? (
            /* MP4 Video: Autoplay, Loop, Muted, No Audio, Object-contain without ugly crop */
            <>
              <video
                ref={videoRef}
                src={videoSrc}
                poster={actualSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain object-center"
              />

              {/* Minimal Play/Pause Button */}
              <button
                type="button"
                onClick={togglePlay}
                className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all cursor-pointer border border-white/20"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
              </button>
            </>
          ) : (
            /* Hardware Photograph: Object-contain, uncropped, clean */
            <img 
              src={actualSrc} 
              alt="Feather Vision Autonomous Rover Prototype" 
              className="w-full h-full object-contain object-center" 
            />
          )}

          {/* Clean Real-time Screening Pill Only (No Location Box, No Extra Badges) */}
          <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md rounded-full px-3 py-1 border border-white/15 flex items-center gap-2 text-xs z-10 pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping"></span>
            <span className="font-mono text-[11px] text-white font-medium">Chicken Gate: Live Screening</span>
          </div>

          <div className="absolute top-3 right-3 bg-black/75 backdrop-blur-md rounded-full px-3 py-1 border border-white/15 flex items-center gap-3 text-[11px] font-mono z-10 pointer-events-none text-white">
            <span className="text-emerald-300">29.4°C</span>
            <span className="text-white/30">•</span>
            <span className="text-sky-300">62.8% RH</span>
          </div>

        </div>

      </div>

    </div>
  );
};
