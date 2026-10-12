import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_DATA } from '../data/siteData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#F6FAF5] border-t-2 border-[#CFE6D4] relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
            08 / Knowledge Base
          </span>
          <span className="h-px w-12 bg-[#2E8B32]/40"></span>
          <span className="text-[11px] font-sans text-[#556B5A]">
            Frequently Asked Questions
          </span>
        </div>

        <div className="mb-14 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#103D20] leading-[1.14]">
            Frequently asked questions.
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#556B5A] leading-relaxed">
            Essential facts on autonomous mechanics, offline edge AI, sensor telemetry, and commercial farm deployment.
          </p>
        </div>

        {/* Structured Individual FAQ Cards / Background Boxes */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-2 border-[#2E8B32] shadow-elevated'
                    : 'bg-white/80 hover:bg-white border-2 border-[#CFE6D4] hover:border-[#9FD1A7] shadow-subtle'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left p-6 sm:p-7 flex items-start sm:items-center justify-between gap-4 focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 pr-2">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#103D20] text-white'
                          : 'bg-[#E8F5E9] text-[#2E8B32] group-hover:bg-[#2E8B32] group-hover:text-white'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-serif text-lg sm:text-xl font-normal transition-colors ${
                        isOpen ? 'text-[#103D20] font-medium' : 'text-[#172B1E] group-hover:text-[#2E8B32]'
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-[#103D20] text-white border-[#103D20]'
                        : 'bg-[#F8FAF7] text-[#556B5A] border-[#CFE6D4] group-hover:border-[#2E8B32] group-hover:text-[#2E8B32]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0 border-t border-[#CFE6D4]/60">
                    <div className="pt-4 flex items-start gap-3">
                      <div className="mt-1 w-2 h-2 rounded-full bg-[#2E8B32] shrink-0"></div>
                      <p className="text-xs sm:text-sm font-sans text-[#556B5A] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick assistance banner underneath */}
        <div className="mt-10 p-5 rounded-2xl border-2 border-[#CFE6D4] bg-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-subtle">
          <div className="flex items-center gap-3 text-xs font-sans text-[#556B5A]">
            <HelpCircle className="w-5 h-5 text-[#2E8B32] shrink-0" />
            <span>Have a specific farm dimension or cage question not covered above?</span>
          </div>
          <a
            href="#contact"
            className="btn-primary-green px-5 py-2.5 rounded-full text-xs font-sans font-bold whitespace-nowrap shadow-sm"
          >
            Ask Our Engineering Team
          </a>
        </div>

      </div>
    </section>
  );
};
