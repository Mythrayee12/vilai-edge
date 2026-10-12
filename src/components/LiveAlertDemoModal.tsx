import React, { useState } from 'react';
import { X, AlertTriangle, CheckCircle, Bell, Camera, MapPin, Thermometer, Droplets, Clock, Eye } from 'lucide-react';

interface LiveAlertDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToContact: () => void;
}

export const LiveAlertDemoModal: React.FC<LiveAlertDemoModalProps> = ({
  isOpen,
  onClose,
  onGoToContact,
}) => {
  const [acknowledged, setAcknowledged] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-brand-mint overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-brand-forest text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-fresh/20 flex items-center justify-center text-brand-lime">
              <Bell className="w-4 h-4 animate-bounce" />
            </div>
            <div>
              <div className="text-xs uppercase font-mono font-bold tracking-wider text-brand-lime">
                Feather Vision Live Dashboard Alert (Simulation)
              </div>
              <div className="text-sm font-semibold">
                Shed Alert • Immediate Physical Check Advised
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Alert Simulation"
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          
          {/* Pitch Deck Quote Banner */}
          <div className="p-3 rounded-xl bg-brand-pale border border-brand-leaf/20 flex items-center justify-between text-xs">
            <span className="font-semibold text-brand-forest">
              “Evidence, Not Just An Alert”
            </span>
            <span className="text-[11px] font-mono text-charcoal-500">
              Offline Edge Pipeline Screening
            </span>
          </div>

          {/* Alert Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-brand-pale border border-brand-mint">
              <div className="text-charcoal-500 flex items-center gap-1 mb-1">
                <MapPin className="w-3.5 h-3.5 text-brand-forest" />
                <span>LOCATION</span>
              </div>
              <div className="font-bold text-brand-forest font-mono">Shed 02 • Aisle 4</div>
              <div className="text-[10px] text-charcoal-500">Tier 3 (Battery Mid)</div>
            </div>

            <div className="p-3 rounded-xl bg-brand-pale border border-brand-mint">
              <div className="text-charcoal-500 flex items-center gap-1 mb-1">
                <Clock className="w-3.5 h-3.5 text-brand-forest" />
                <span>TIMESTAMP</span>
              </div>
              <div className="font-bold text-brand-forest font-mono">14:28:42 IST</div>
              <div className="text-[10px] text-charcoal-500">During Patrol Pass #4</div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <div className="text-amber-700 flex items-center gap-1 mb-1 font-bold">
                <Thermometer className="w-3.5 h-3.5" />
                <span>AMBIENT TEMP</span>
              </div>
              <div className="font-bold text-amber-900 font-mono text-sm">33.8°C</div>
              <div className="text-[10px] text-amber-700 font-semibold">Elevated (Threshold 31°C)</div>
            </div>

            <div className="p-3 rounded-xl bg-brand-pale border border-brand-mint">
              <div className="text-charcoal-500 flex items-center gap-1 mb-1">
                <Droplets className="w-3.5 h-3.5 text-sky-600" />
                <span>HUMIDITY</span>
              </div>
              <div className="font-bold text-brand-forest font-mono text-sm">74.2% RH</div>
              <div className="text-[10px] text-charcoal-500">High Moisture Index</div>
            </div>
          </div>

          {/* Photographic Evidence Box */}
          <div className="relative rounded-2xl bg-charcoal-900 p-4 border border-brand-forest/20 text-white overflow-hidden">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-white/10 font-mono">
              <span className="flex items-center gap-1.5 text-brand-lime">
                <Camera className="w-3.5 h-3.5" />
                <span>FRAME-CAPTURE: FV01_SH02_A04_T03_2842.JPG</span>
              </span>
              <span className="text-emerald-400 font-semibold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                Chicken Gate: Bird Frame Confirmed
              </span>
            </div>

            {/* Visual Frame Simulation */}
            <div className="my-4 relative h-48 bg-gradient-to-b from-charcoal-800 to-black rounded-xl overflow-hidden flex items-center justify-center border border-white/10">
              {/* Cage wire background schematic */}
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:1.2rem_1.2rem]"></div>

              {/* Bounding box around suspected bird */}
              <div className="relative z-10 w-44 h-36 border-2 border-amber-400 bg-amber-400/10 rounded-lg p-2 flex flex-col justify-between">
                <div className="bg-amber-400 text-black text-[10px] font-bold font-mono px-1.5 py-0.5 rounded self-start">
                  Suspected Lethargy / Panting [AI Conf: 87%]
                </div>
                
                {/* Simplified Bird Icon Illustration */}
                <div className="flex items-center justify-center text-amber-200">
                  <Eye className="w-10 h-10 opacity-70 animate-pulse" />
                </div>

                <div className="text-[10px] text-amber-200 font-mono text-right">
                  Cage ID #148
                </div>
              </div>

              {/* Bottom camera telemetry badge */}
              <div className="absolute bottom-2 left-2 text-[10px] font-mono text-white/60 bg-black/60 px-2 py-0.5 rounded">
                Rover Lens: 82° FOV • Tier-3 Offset
              </div>
            </div>

            <div className="text-xs text-white/80 space-y-1">
              <div className="font-semibold text-brand-lime">AI Screen Assessment:</div>
              <p className="text-[11px] text-white/70">
                Rover optical screening detected lethargic posture with wings extended, accompanied by ambient shed temperature &gt;33°C. Flagged for farm caretaker verification.
              </p>
            </div>
          </div>

          {/* Responsible scope notice */}
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Screening Reminder:</strong> This alert provides location-aware evidence to assist staff. It does not provide medical veterinary diagnoses or guarantee mortality prevention.
            </span>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-brand-pale border-t border-brand-mint flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-charcoal-600">
            {acknowledged ? (
              <span className="text-brand-forest font-bold flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-brand-fresh" />
                Alert Acknowledged by Farm Supervisor
              </span>
            ) : (
              <span>Simulate farmer interaction:</span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {!acknowledged ? (
              <button
                onClick={() => setAcknowledged(true)}
                className="flex-1 sm:flex-none px-4 py-2 text-xs font-semibold text-brand-forest bg-white border border-brand-leaf/40 hover:bg-brand-mint rounded-lg transition-colors"
              >
                Acknowledge Alert
              </button>
            ) : (
              <button
                onClick={() => setAcknowledged(false)}
                className="flex-1 sm:flex-none px-4 py-2 text-xs font-semibold text-charcoal-600 bg-white border border-brand-mint rounded-lg"
              >
                Reset Sim
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                onGoToContact();
              }}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-bold text-white bg-brand-forest hover:bg-brand-dark rounded-lg transition-colors shadow-sm"
            >
              Request Rover Demo
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
