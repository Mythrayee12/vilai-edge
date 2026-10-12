import React from 'react';
import { RoverImagePlaceholder } from './RoverImagePlaceholder';
import { Eye, Gauge, Cpu, Navigation, FileCheck, Info, CheckCircle2 } from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const capabilities = [
    {
      icon: Navigation,
      title: 'Autonomous Movement & Obstacle Avoidance',
      description: 'Navigates standard poultry cage aisles steadily, maintaining scheduled patrol sweeps across designated sheds without manual pushing or steering.',
    },
    {
      icon: Eye,
      title: 'Onboard Visual Monitoring',
      description: 'Optical camera records birds tier-by-tier as the rover moves, creating a continuous inspection stream across multi-tier batteries.',
    },
    {
      icon: Gauge,
      title: 'Temperature & Humidity Sensing',
      description: 'Integrated digital sensors monitor ambient shed microclimate in real time, helping identify localized heat zones and stuffy aisles.',
    },
    {
      icon: Cpu,
      title: 'AI-Assisted Anomaly Screening',
      description: 'On-device "Chicken Gate" filters out empty wire frames before screening bird postures for signs of suspected lethargy or heat stress.',
    },
    {
      icon: FileCheck,
      title: 'Location-Aware Alerts with Evidence',
      description: 'Pushes verified alerts featuring photographic proof, timestamp, and precise aisle coordinates directly to the manager dashboard.',
    },
  ];

  return (
    <section id="feather-vision" className="py-24 lg:py-32 bg-white border-t-2 border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
            03 / Product Overview
          </span>
          <span className="h-px w-12 bg-[#2E8B32]/40"></span>
          <span className="text-[11px] font-sans text-[#556B5A]">
            Meet Feather Vision
          </span>
        </div>

        {/* Large Replaceable Overview Image Frame with Blueprint Art */}
        <div className="mb-20">
          <div className="max-w-3xl mb-8 space-y-4">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#103D20] leading-[1.12]">
              Autonomous vigilance inside the shed.
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#556B5A] leading-relaxed">
              Feather Vision is built to bring continuous observation into intensive poultry housing. By unifying edge intelligence with autonomous mobility, the rover ensures that aisle conditions and bird welfare are systematically documented.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[#2E8B32]/40 p-4 sm:p-5 bg-white shadow-elevated">
            <RoverImagePlaceholder
              variant="overview"
              aspectRatio="video"
              actualSrc="/feather-vision-rover-presentation.jpg"
              label="Feather Vision autonomous rover prototype and field presentation"
              sublabel="Hardware rover with mast camera and edge display terminal"
            />
          </div>
        </div>

        {/* Editorial Section: Product Capabilities */}
        <div className="pt-12 border-t-2 border-[#CFE6D4]">
          
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
              Confirmed Capabilities
            </span>
            <span className="h-px w-12 bg-[#2E8B32]/40"></span>
            <span className="text-[11px] font-sans text-[#556B5A]">
              Core Technical Suite
            </span>
          </div>

          {/* Alternating Layout: Close-Up Sensor Placeholder + Capability List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Reusable Sensor Close-Up Placeholder */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl border-2 border-[#2E8B32]/40 p-4 bg-white shadow-elevated">
                <RoverImagePlaceholder
                  variant="sensor"
                  aspectRatio="editorial"
                  actualSrc="/feather-vision-rover-front.jpg"
                  label="Camera & Sensor Suite Technical Layout"
                  sublabel="Optical lens array, digital temperature & relative humidity sensor mast"
                />
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CFE6D4] text-xs font-sans text-[#556B5A] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2E8B32] shrink-0" />
                <span>Field-tested optical screening & precision environmental telemetry.</span>
              </div>
            </div>

            {/* Right Column: Editorial Capability List with Vibrant Borders */}
            <div className="lg:col-span-7 space-y-4">
              {capabilities.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="p-6 rounded-2xl border-2 border-[#CFE6D4] hover:border-[#2E8B32] bg-white transition-all duration-200 shadow-subtle flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#E8F5E9] border border-[#2E8B32]/30 flex items-center justify-center text-[#2E8B32] shrink-0 mt-0.5">
                      <Icon className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#2E8B32] font-bold">0{idx + 1}</span>
                        <h4 className="font-serif text-xl text-[#103D20] font-normal">{cap.title}</h4>
                      </div>
                      <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Responsible AI Scope Transparency Note */}
          <div className="mt-16 p-6 rounded-3xl border-2 border-[#CFE6D4] bg-white shadow-subtle flex flex-col sm:flex-row items-start gap-4">
            <div className="p-2.5 rounded-xl bg-[#E8F5E9] border border-[#2E8B32]/30 text-[#103D20] shrink-0">
              <Info className="w-5 h-5 text-[#2E8B32] stroke-[1.75]" />
            </div>
            <div className="space-y-1.5 text-xs font-sans text-[#556B5A]">
              <strong className="text-[#103D20] font-semibold block text-sm">
                Responsible AI & Diagnostic Scope Transparency
              </strong>
              <p className="leading-relaxed">
                Feather Vision is an autonomous <strong>observation and screening system</strong> designed to aid farm personnel by providing early indicators of suspected bird lethargy, abnormal posture, or microclimatic stress. <strong>Feather Vision does not claim to definitively diagnose avian diseases or guarantee prevention of mortality.</strong> Final clinical diagnoses and flock interventions must always be performed by qualified farm veterinarians or poultry managers based on direct physical assessment.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
