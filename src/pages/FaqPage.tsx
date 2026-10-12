import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { FaqSection } from '../components/FaqSection';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FaqPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-white">
      {/* Page Header */}
      <section className="py-12 bg-[#F4F8F4] border-b border-[#CFE6D4]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#2E8B32] font-bold">
            SUPPORT & KNOWLEDGE BASE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#103D20]">
            Frequently Asked Questions
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#556B5A] max-w-2xl mx-auto">
            Everything you need to know about Feather Vision robotics, on-device AI architecture, environmental sensor specifications, and farm deployment.
          </p>
        </div>
      </section>

      {/* Accordion Questions */}
      <div className="max-w-4xl mx-auto px-6 pt-12">
        <ScrollReveal direction="up">
          <FaqSection />
        </ScrollReveal>

        {/* Quick Contact Box */}
        <div className="mt-16 p-8 rounded-3xl bg-[#103D20] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-elevated">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif text-2xl text-white">Have a question specific to your farm?</h3>
            <p className="font-sans text-xs text-white/80">
              Our engineering team provides custom feasibility assessments for poultry facilities.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full bg-[#8BC34A] text-[#103D20] text-xs font-sans font-bold hover:bg-white transition-all shadow-md shrink-0 flex items-center gap-2"
          >
            <span>Inquire Directly</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
