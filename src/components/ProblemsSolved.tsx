import React from 'react';
import { AlertTriangle, EyeOff, Clock, TrendingDown, ArrowRight, CheckCircle, ShieldAlert, Sparkles } from 'lucide-react';
import { PROBLEMS_SOLVED } from '../data/siteData';

export const ProblemsSolved: React.FC = () => {
  return (
    <section className="py-24 bg-brand-pale/40 border-t border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            <span>Operational Challenges in Modern Poultry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            The Hidden Cost of Delayed Aisle Detection
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            High bird density, long narrow aisles, and harsh climate conditions create critical inspection bottlenecks for commercial farms.
          </p>
        </div>

        {/* 4 Visual Problem-to-Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {PROBLEMS_SOLVED.map((item, index) => {
            const icons = [AlertTriangle, EyeOff, Clock, TrendingDown];
            const Icon = icons[index % icons.length];

            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 sm:p-8 shadow-card border border-brand-mint hover:shadow-elevated transition-all duration-300 relative overflow-hidden group"
              >
                {/* Top accent badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold font-mono text-charcoal-500 bg-brand-pale px-2.5 py-1 rounded">
                    Challenge #{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-brand-forest mb-4">
                  {item.title}
                </h3>

                {/* Problem vs Solution Split */}
                <div className="space-y-4">
                  {/* The Problem */}
                  <div className="p-3.5 rounded-xl bg-red-50/50 border border-red-100/80 text-xs sm:text-sm">
                    <div className="flex items-center gap-1.5 font-bold text-red-700 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>THE BOTTLENECK</span>
                    </div>
                    <p className="text-charcoal-700 leading-relaxed">
                      {item.problem}
                    </p>
                  </div>

                  {/* Flow arrow */}
                  <div className="flex items-center justify-center">
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-brand-leaf bg-brand-mint px-3 py-1 rounded-full">
                      <span>Feather Vision Resolution</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>

                  {/* The Solution */}
                  <div className="p-3.5 rounded-xl bg-brand-pale border border-brand-leaf/20 text-xs sm:text-sm">
                    <div className="flex items-center gap-1.5 font-bold text-brand-forest mb-1">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-fresh" />
                      <span>AUTONOMOUS RESOLUTION</span>
                    </div>
                    <p className="text-charcoal-700 leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>

                {/* Key Metric highlight */}
                <div className="mt-5 pt-4 border-t border-brand-mint flex items-center justify-between text-xs">
                  <span className="text-charcoal-500">Measurable Impact:</span>
                  <span className="font-semibold text-brand-forest font-mono">{item.metric}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Real Farm Scenario Case Box (from pitch deck: 10,000-bird farm heat stress) */}
        <div className="bg-gradient-to-br from-brand-forest to-[#0B2A15] rounded-3xl p-8 sm:p-10 text-white shadow-elevated relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-brand-fresh/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-lime/20 text-brand-lime text-xs font-semibold font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>REALISTIC INDUSTRY IMPACT SCENARIO</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                10,000-Bird Commercial Farm: The Real Cost of Summer Heat Stress
              </h3>
              <p className="text-brand-mint/90 text-sm sm:text-base leading-relaxed">
                During severe summer spikes, poultry mortality can jump from a typical 3–4% baseline to 10–20% if ventilation failure or heat exhaustion is detected too late. Early microclimate awareness and bird screening allow timely intervention.
              </p>

              <div className="pt-2 text-xs text-brand-mint/70">
                * Illustrative scenario from field data: 10% mortality = 1,000 birds lost. At 2 kg/bird × ₹150/kg live-bird value = ₹300 per bird = ₹3,00,000 total potential loss per batch.
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 space-y-4">
              <div className="text-xs uppercase font-mono tracking-wider text-brand-lime font-bold">
                Financial Risk Breakdown
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-white/80">Normal Mortality Baseline:</span>
                  <span className="font-mono font-bold text-white">~3%</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-amber-300">Severe Summer Heat Risk:</span>
                  <span className="font-mono font-bold text-amber-300">10% – 20%</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-white/80">Excess Birds at Risk:</span>
                  <span className="font-mono font-bold text-white">~700 to 1,000 birds</span>
                </div>
                <div className="flex justify-between items-center py-2 bg-brand-fresh/20 px-3 rounded-lg border border-brand-fresh/30">
                  <span className="font-bold text-white">Potential Value at Risk:</span>
                  <span className="font-mono font-extrabold text-brand-lime text-base sm:text-lg">₹3,00,000 / batch</span>
                </div>
              </div>

              <div className="text-[11px] text-white/70 italic text-center">
                Early awareness enables faster fan, fogger, or manual intervention.
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
