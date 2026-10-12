import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../data/siteData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-white border-t border-agrid-border/80 relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            Questions & Answers
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Verified Clarifications
          </span>
        </div>

        <div className="mb-12 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.14]">
            Frequently asked questions.
          </h2>
          <p className="font-sans text-base text-agrid-secondary leading-relaxed">
            Essential facts on rover mechanics, edge architecture, sensor telemetry, and commercial deployment.
          </p>
        </div>

        {/* Minimalist Editorial Accordion */}
        <div className="divide-y divide-agrid-border/80 border-y border-agrid-border/80">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left flex items-center justify-between gap-4 focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl sm:text-2xl font-normal text-agrid-forest group-hover:text-agrid-leaf transition-colors">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full border border-agrid-border flex items-center justify-center text-agrid-forest shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-agrid-warm' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[1.5]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-3 pb-2 text-xs sm:text-sm font-sans text-agrid-secondary leading-relaxed pr-8">
                    <p>{faq.answer}</p>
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
