import React from 'react';
import { Navigation, Camera, Filter, Cpu, BellRing, ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

interface HowItWorksProps {
  onOpenLiveSim: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenLiveSim }) => {
  const stepIcons = [Navigation, Camera, Filter, Cpu, BellRing];

  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-mint border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-leaf" />
            <span>End-to-End Monitoring Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            How Feather Vision Works
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            From autonomous aisle patrol to edge classification and instant farmer alerts in five seamless stages.
          </p>
        </div>

        {/* 5-Step Pipeline Flow */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-brand-forest via-brand-leaf to-brand-fresh -translate-y-12 z-0 opacity-20"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {HOW_IT_WORKS_STEPS.map((item, index) => {
              const Icon = stepIcons[index];
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl p-6 shadow-card border border-brand-mint hover:border-brand-leaf hover:shadow-elevated transition-all duration-300 flex flex-col justify-between group relative"
                >
                  {/* Step pill */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-mint text-brand-forest border border-brand-leaf/30 flex items-center justify-center group-hover:bg-brand-forest group-hover:text-white transition-all shadow-xs">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-black text-brand-leaf/30 group-hover:text-brand-leaf transition-colors font-mono">
                        {item.step}
                      </span>
                    </div>

                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-leaf bg-brand-pale px-2 py-0.5 rounded border border-brand-mint mb-2">
                      {item.badge}
                    </span>

                    <h3 className="text-lg font-bold text-brand-forest mb-1">
                      {item.title}
                    </h3>
                    <div className="text-xs font-semibold text-brand-dark/70 mb-3">
                      {item.subtitle}
                    </div>

                    <p className="text-xs text-charcoal-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Flow footer indicator */}
                  <div className="pt-4 mt-4 border-t border-brand-pale flex items-center justify-between text-[11px] text-charcoal-500">
                    <span className="font-mono text-brand-forest font-semibold">Stage {index + 1} of 5</span>
                    {index < 4 ? (
                      <ArrowRight className="w-3.5 h-3.5 text-brand-leaf" />
                    ) : (
                      <span className="text-brand-fresh font-bold">Live Alert</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Dashboard Alert Preview Card Banner */}
        <div className="mt-14 bg-brand-pale rounded-2xl p-6 sm:p-8 border border-brand-leaf/25 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-leaf">
              “Evidence, Not Just An Alert”
            </div>
            <h4 className="text-xl font-bold text-brand-forest">
              Experience the Live Farmer Dashboard Alert
            </h4>
            <p className="text-sm text-charcoal-600 max-w-2xl">
              See how a timestamped alert with bird frame evidence and microclimate parameters looks on the farmer screen.
            </p>
          </div>

          <button
            onClick={onOpenLiveSim}
            className="px-6 py-3.5 rounded-xl font-semibold text-white bg-brand-forest hover:bg-brand-dark shadow-sm hover:shadow transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <BellRing className="w-4 h-4 text-brand-lime" />
            <span>Launch Live Alert Simulator</span>
          </button>
        </div>

      </div>
    </section>
  );
};
