import React from 'react';
import { Navigation, Camera, Thermometer, Cpu, BellRing, CheckCircle2 } from 'lucide-react';

export const ProductHighlights: React.FC = () => {
  const highlights = [
    {
      icon: Navigation,
      title: 'Autonomous Patrol',
      tagline: 'Obstacle-Aware Aisle Traversal',
      description: 'Navigates narrow poultry cage aisles autonomously. Traverses designated sheds regularly without human steering, reducing reliance on manual walking.',
      color: 'bg-emerald-50 text-brand-forest border-emerald-200'
    },
    {
      icon: Camera,
      title: 'Camera-Based Observation',
      tagline: 'Continuous High-Res Screening',
      description: 'Onboard digital camera records birds across cage rows as the rover moves, capturing detailed visual streams across multiple cage tiers.',
      color: 'bg-green-50 text-brand-forest border-green-200'
    },
    {
      icon: Thermometer,
      title: 'Temp & Humidity Sensing',
      tagline: 'Precision Climate Tracking',
      description: 'Integrated digital sensors monitor shed temperature and relative humidity simultaneously, helping detect microclimate heat stress zones early.',
      color: 'bg-teal-50 text-brand-forest border-teal-200'
    },
    {
      icon: Cpu,
      title: 'AI-Assisted Risk Detection',
      tagline: 'Offline Edge Pipeline',
      description: 'Employs "Chicken Gate" frame filtration and AI analysis directly on the rover hardware to identify suspected bird lethargy, abnormalities, and thermal spikes.',
      color: 'bg-lime-50 text-brand-forest border-lime-200'
    },
    {
      icon: BellRing,
      title: 'Location-Aware Alerts',
      tagline: 'Evidence-Backed Verification',
      description: 'Pushes verified alerts featuring photo evidence, precise aisle/cage location, and exact timestamps directly to the farm manager dashboard.',
      color: 'bg-emerald-50 text-brand-forest border-emerald-200'
    }
  ];

  return (
    <section className="py-20 bg-brand-pale/50 border-y border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-fresh" />
            <span>Core Rover Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Engineered for Continuous Cage-Aisle Vigilance
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            Five integrated pillars powering reliable, repeatable screening in high-density commercial poultry sheds.
          </p>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`bg-white rounded-2xl p-7 shadow-card border border-brand-mint hover:border-brand-leaf/40 hover:shadow-elevated transition-all duration-300 flex flex-col justify-between group ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-brand-mint flex items-center justify-center text-brand-forest border border-brand-leaf/20 group-hover:scale-105 group-hover:bg-brand-forest group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-brand-leaf/80 bg-brand-pale px-2.5 py-1 rounded">
                      0{idx + 1}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-brand-forest mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-brand-leaf uppercase tracking-wider mb-3">
                    {item.tagline}
                  </p>
                  <p className="text-charcoal-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-brand-pale flex items-center justify-between text-xs text-brand-forest font-semibold">
                  <span>Feather Vision Architecture</span>
                  <span className="text-brand-fresh font-mono">● Confirmed</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
