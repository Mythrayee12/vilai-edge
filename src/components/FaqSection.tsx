import React, { useState } from 'react';
import { ChevronDown, HelpCircle, CheckCircle2 } from 'lucide-react';
import { FAQ_DATA } from '../data/siteData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-brand-pale/40 border-t border-brand-mint">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-brand-leaf" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Clear Answers on Feather Vision
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            Essential facts on rover mechanics, edge architecture, sensor telemetry, and commercial deployment.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-brand-mint shadow-xs hover:border-brand-leaf/40 transition-colors overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-brand-forest">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-brand-pale flex items-center justify-center text-brand-forest shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-brand-mint' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-charcoal-700 leading-relaxed border-t border-brand-pale">
                    <p>{faq.answer}</p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-brand-leaf font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-fresh" />
                      <span>Verified Vilai Edge Specification</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-12 text-center p-6 bg-white rounded-2xl border border-brand-mint text-xs text-charcoal-600">
          Have an unlisted question about cage dimensions or shed power connections?{' '}
          <a href="#contact" className="text-brand-forest font-bold underline underline-offset-2 hover:text-brand-leaf">
            Contact our engineering team directly
          </a>
        </div>

      </div>
    </section>
  );
};
