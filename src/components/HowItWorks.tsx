import React from 'react';
import { ArrowRight, Navigation, Camera, Filter, Cpu, BellRing } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export const HowItWorks: React.FC = () => {
  const stepIcons = [Navigation, Camera, Filter, Cpu, BellRing];

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white border-t-2 border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
            04 / Operational Sequence
          </span>
          <span className="h-px w-12 bg-[#2E8B32]/40"></span>
          <span className="text-[11px] font-sans text-[#556B5A]">
            How It Works
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#103D20] leading-[1.14]">
            From aisle traversal to verified farmer alert.
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#556B5A] leading-relaxed">
            The five-stage monitoring pipeline that executes continuous screening while operating on an offline edge architecture.
          </p>
        </div>

        {/* 5-Stage Editorial Pipeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 relative">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div
                key={step.step}
                className="bg-[#F8FAF7] rounded-2xl border-2 border-[#CFE6D4] hover:border-[#2E8B32] p-6 shadow-subtle hover:shadow-elevated transition-all flex flex-col justify-between space-y-6 group"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#CFE6D4]">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#2E8B32]/30 flex items-center justify-center text-[#2E8B32] shadow-subtle group-hover:bg-[#2E8B32] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#2E8B32]">
                      STAGE {step.step}
                    </span>
                  </div>

                  <span className="inline-block mt-3 text-[10px] font-sans uppercase tracking-wider text-[#103D20] font-bold bg-[#E8F5E9] px-2 py-0.5 rounded border border-[#CFE6D4]">
                    {step.badge}
                  </span>

                  <h3 className="font-serif text-xl font-normal text-[#103D20] mt-2 mb-1">
                    {step.title}
                  </h3>
                  <div className="text-xs font-sans text-[#2E8B32] font-semibold mb-3">
                    {step.subtitle}
                  </div>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#CFE6D4] flex items-center justify-between text-[11px] text-[#556B5A] font-sans">
                  <span className="font-semibold text-[#103D20]">Pass {idx + 1} of 5</span>
                  {idx < 4 ? (
                    <ArrowRight className="w-3.5 h-3.5 text-[#2E8B32]" />
                  ) : (
                    <span className="text-[#2E8B32] font-bold">Live Alert</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Edge Pipeline Verification Callout */}
        <div className="mt-12 p-6 rounded-2xl border-2 border-[#CFE6D4] bg-[#F8FAF7] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-sans text-[#556B5A] space-y-1">
            <strong className="text-[#103D20] block font-semibold text-sm">Offline Edge Computing Guarantee</strong>
            <span>Initial frame classification and "Chicken Gate" filtering execute on the rover hardware inside the shed aisle.</span>
          </div>
          <div className="text-xs font-sans font-bold text-[#103D20] px-4 py-2 rounded-full bg-[#E8F5E9] border-2 border-[#2E8B32] shadow-subtle shrink-0">
            Field-Tested Pipeline Architecture
          </div>
        </div>

      </div>
    </section>
  );
};
