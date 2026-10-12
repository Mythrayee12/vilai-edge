import React from 'react';
import { RoverImagePlaceholder } from './RoverImagePlaceholder';
import { Eye, Gauge, Cpu, Navigation, FileCheck, Info } from 'lucide-react';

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
    <section id="feather-vision" className="py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            03 / Product Overview
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Meet Feather Vision
          </span>
        </div>

        {/* Large Replaceable Overview Image Frame */}
        <div className="mb-20">
          <div className="max-w-3xl mb-8 space-y-4">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-agrid-forest leading-[1.12]">
              Autonomous vigilance inside the shed.
            </h2>
            <p className="font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed">
              Feather Vision is built to bring continuous observation into intensive poultry housing. By unifying edge intelligence with autonomous mobility, the rover ensures that aisle conditions and bird welfare are systematically documented.
            </p>
          </div>

          <div className="rounded-2xl border border-agrid-border p-3 sm:p-4 bg-agrid-warm/50 shadow-subtle">
            <RoverImagePlaceholder
              variant="overview"
              aspectRatio="video"
              label="Feather Vision product overview photography"
              sublabel="Awaiting verified engineering photography of complete chassis in poultry shed"
            />
          </div>
        </div>

        {/* Editorial Section: Product Capabilities */}
        <div className="pt-12 border-t border-agrid-border">
          
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
              Confirmed Capabilities
            </span>
            <span className="h-px w-12 bg-agrid-border"></span>
            <span className="text-[11px] font-sans text-agrid-secondary">
              Core Technical Suite
            </span>
          </div>

          {/* Alternating Layout: Close-Up Sensor Placeholder + Capability List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Reusable Sensor Close-Up Placeholder */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-agrid-border p-3 bg-agrid-warm shadow-subtle">
                <RoverImagePlaceholder
                  variant="sensor"
                  aspectRatio="editorial"
                  label="Camera & Sensor Suite Close-Up"
                  sublabel="Optical lens, temperature & relative humidity sensor mast"
                />
              </div>
              <p className="text-xs font-sans text-agrid-secondary px-2">
                Close-up hardware image placeholder: to be populated with genuine optical and sensor module documentation.
              </p>
            </div>

            {/* Right Column: Editorial Capability List */}
            <div className="lg:col-span-7 space-y-6">
              {capabilities.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="p-6 rounded-xl border border-agrid-border hover:border-agrid-leaf/50 bg-white transition-all duration-200 shadow-subtle flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-full border border-agrid-border bg-agrid-warm flex items-center justify-center text-agrid-forest shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-agrid-leaf font-semibold">0{idx + 1}</span>
                        <h4 className="font-serif text-lg text-agrid-forest font-normal">{cap.title}</h4>
                      </div>
                      <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Responsible AI Scope Transparency Note */}
          <div className="mt-16 p-6 rounded-2xl border border-agrid-border bg-agrid-warm/80 flex flex-col sm:flex-row items-start gap-4">
            <div className="p-2 rounded-lg bg-white border border-agrid-border text-agrid-forest shrink-0">
              <Info className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1.5 text-xs font-sans text-agrid-secondary">
              <strong className="text-agrid-text font-medium block">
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
