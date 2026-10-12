import React from 'react';
import { Cpu, Camera, BatteryCharging, Radio, Gauge, Info, Eye, Sliders } from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const capabilities = [
    {
      icon: Cpu,
      title: 'Offline Edge Computing Architecture',
      description: 'Equipped with onboard compute that handles vision capture, image filtering, and anomaly screening directly within the shed aisle. Functions without relying on continuous cloud connectivity or uninterrupted Wi-Fi.',
      status: 'Confirmed Specification'
    },
    {
      icon: Eye,
      title: 'Specialised “Chicken Gate” Filtering',
      description: 'Pre-screens continuous video streams to discard empty wire meshes, walkways, and non-target frames, ensuring that only relevant bird frames proceed to AI classification.',
      status: 'Confirmed Specification'
    },
    {
      icon: Gauge,
      title: 'Integrated Microclimate Sensor Suite',
      description: 'Precision onboard digital temperature and relative humidity sensors capture environmental data alongside vision frames, detecting hot spots and stuffy microclimates.',
      status: 'Confirmed Specification'
    },
    {
      icon: Radio,
      title: 'Autonomous Navigation & Obstacle Handling',
      description: 'Navigates standard poultry cage aisles safely, designed to maintain steady forward patrol while avoiding common aisle obstructions and workers.',
      status: 'Confirmed Specification'
    },
    {
      icon: BatteryCharging,
      title: 'Rechargeable Long-Shift Power System',
      description: 'Designed for scheduled patrol cycles with battery runtimes calibrated for commercial shed length and inspection frequencies.',
      status: 'Confirmed Specification'
    },
    {
      icon: Camera,
      title: 'Multi-Tier Optical Imaging',
      description: 'Oriented optical camera captures clear visual evidence across cage tiers, facilitating direct visual verification on the farmer dashboard.',
      status: 'Confirmed Specification'
    }
  ];

  return (
    <section id="feather-vision" className="py-24 bg-brand-pale/40 border-t border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <Sliders className="w-3.5 h-3.5 text-brand-leaf" />
            <span>Feather Vision Platform</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Intelligent Rover Hardware & Edge Vision
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            Built tough for poultry shed environments, combining autonomous aisle mobility with intelligent on-device screening.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 shadow-card border border-brand-mint hover:border-brand-leaf/50 hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-mint text-brand-forest flex items-center justify-center mb-5 border border-brand-leaf/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-forest mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-brand-pale flex items-center justify-between text-xs font-medium text-brand-forest">
                  <span className="font-mono text-brand-leaf">Status</span>
                  <span className="bg-brand-pale px-2.5 py-0.5 rounded text-[11px] font-semibold text-brand-forest border border-brand-mint">
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Responsible AI & Transparency Notice Box (Mandatory Requirement) */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-brand-leaf/30 shadow-subtle flex flex-col sm:flex-row items-start gap-4">
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
            <Info className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h4 className="text-base font-bold text-brand-forest flex items-center gap-2">
              <span>Responsible AI & Diagnostic Scope Transparency</span>
              <span className="text-xs font-normal text-charcoal-500 bg-brand-pale px-2 py-0.5 rounded">Compliance Note</span>
            </h4>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              Feather Vision is an autonomous <strong>observation and screening system</strong> designed to aid farm personnel by providing early indicators of suspected bird lethargy, abnormal posture, or microclimatic stress. <strong>Feather Vision does not claim to definitively diagnose avian diseases or guarantee prevention of mortality.</strong> Final clinical diagnoses and flock interventions must always be performed by qualified farm veterinarians or poultry managers based on direct physical assessment.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
