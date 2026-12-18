import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-12 lg:py-16 bg-[#F6FAF5] border-t border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Editorial Headline */}
        <div className="max-w-3xl mb-10 space-y-2.5">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#103D20] leading-tight">
            From aisle traversal to verified farmer alert.
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#556B5A] leading-relaxed">
            The five-stage monitoring pipeline that executes continuous screening while operating on an offline edge architecture.
          </p>
        </div>

        {/* 5-Stage Editorial Pipeline Cards - Compact Without Icons */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl border border-[#CFE6D4] hover:border-[#2E8B32] p-5 shadow-subtle hover:shadow-elevated transition-all flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-mono font-bold text-[#2E8B32] mb-2">
                  0{step.step}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-normal text-[#103D20] mb-1">
                  {step.title}
                </h3>
                <div className="text-xs font-sans text-[#2E8B32] font-semibold mb-2">
                  {step.subtitle}
                </div>
                <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
