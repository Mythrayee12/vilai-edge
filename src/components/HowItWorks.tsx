import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-agrid-warm/50 border-t border-agrid-border/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            04 / Operational Sequence
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            How It Works
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.14]">
            From aisle traversal to verified farmer alert.
          </h2>
          <p className="font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed">
            The five-stage monitoring pipeline that executes continuous screening while operating on an offline edge architecture.
          </p>
        </div>

        {/* Linear Editorial Step Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              className="bg-white rounded-xl border border-agrid-border p-6 shadow-subtle flex flex-col justify-between space-y-6"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-agrid-border/60 mb-4">
                  <span className="font-mono text-sm text-agrid-leaf font-semibold">
                    {step.step}
                  </span>
                  <span className="text-[10px] font-sans uppercase tracking-wider text-agrid-secondary">
                    {step.badge}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-normal text-agrid-forest mb-1">
                  {step.title}
                </h3>
                <div className="text-xs font-sans text-agrid-leaf font-medium mb-3">
                  {step.subtitle}
                </div>
                <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-agrid-border/60 flex items-center justify-between text-[11px] text-agrid-secondary font-sans">
                <span>Stage {idx + 1} of 5</span>
                {idx < 4 && <ArrowRight className="w-3.5 h-3.5 text-agrid-border" />}
              </div>
            </div>
          ))}
        </div>

        {/* Edge Pipeline Verification Callout */}
        <div className="mt-12 p-6 rounded-xl border border-agrid-border bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-sans text-agrid-secondary space-y-1">
            <strong className="text-agrid-forest block font-medium">Offline Edge Computing Guarantee</strong>
            <span>Initial frame classification and "Chicken Gate" filtering execute on the rover hardware inside the shed.</span>
          </div>
          <div className="text-xs font-sans font-medium text-agrid-leaf px-3 py-1.5 rounded-full bg-agrid-sage/50 border border-agrid-border">
            Field-Tested Pipeline Architecture
          </div>
        </div>

      </div>
    </section>
  );
};
