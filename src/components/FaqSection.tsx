import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../data/siteData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-4 bg-transparent relative">
      <div className="max-w-4xl mx-auto">
        {/* Structured Individual FAQ Cards */}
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
                  <div className="flex items-center gap-3 pr-2">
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
      </div>
    </section>
  );
};
