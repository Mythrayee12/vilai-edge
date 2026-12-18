import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SPEC_COMPARISON } from '../data/siteData';

interface PricingSectionProps {
  onRequestQuote: (tier: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onRequestQuote }) => {
  const specs = SPEC_COMPARISON;

  return (
    <section id="configurations" className="py-12 lg:py-16 bg-white border-t border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Editorial Headline */}
        <div className="max-w-3xl mb-10 space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#103D20] leading-tight">
            Hardware deployment configurations.
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#556B5A] leading-relaxed">
            Choose between essential single-shed autonomous patrol and our high-density multi-tier commercial deployment package.
          </p>
        </div>

        {/* Two Configuration Cards - Compact & Clean */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10 items-stretch">
          
          {/* Feather Vision Basic — ₹50,000 */}
          <div className="bg-[#F8FAF7] rounded-2xl border border-[#CFE6D4] p-6 shadow-subtle flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#103D20] mb-1">
                    Feather Vision Basic
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Entry hardware deployment providing core autonomous aisle patrol, single-tier camera observation, and ambient microclimate telemetry.
                  </p>
                </div>
                <span className="text-[11px] font-sans font-medium text-[#556B5A] bg-white px-3 py-1 rounded-lg border border-[#CFE6D4] shrink-0">
                  Single-Shed
                </span>
              </div>

              {/* Price Tag */}
              <div className="py-3.5 border-y border-[#CFE6D4]">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl sm:text-4xl font-bold text-[#103D20]">
                    ₹50,000
                  </span>
                  <span className="text-xs font-sans text-[#556B5A]">
                    one-time hardware deployment
                  </span>
                </div>
              </div>

              {/* Basic Feature Inclusions */}
              <ul className="space-y-2.5 text-xs font-sans text-[#172B1E]">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>Standard aisle patrol with obstacle avoidance</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>Fixed-height optical inspection camera</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>Digital Temperature & Relative Humidity sensors</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>On-device "Chicken Gate" frame filtration</span>
                </li>
              </ul>

            </div>

            <div className="pt-3 border-t border-[#CFE6D4]">
              <button
                onClick={() => onRequestQuote('Feather Vision Basic (₹50,000)')}
                className="w-full py-3 px-5 rounded-xl bg-white hover:bg-[#E8F5E9] text-[#103D20] border border-[#2E8B32] text-xs font-sans font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Basic Configuration</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#2E8B32]" />
              </button>
            </div>
          </div>

          {/* Feather Vision Advanced — ₹80,000 */}
          <div className="bg-white rounded-2xl border-2 border-[#2E8B32] p-6 shadow-elevated flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#103D20] mb-1">
                    Feather Vision Advanced
                  </h3>
                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                    Full commercial rover configuration engineered for intensive multi-tier cage batteries with panoramic vertical vision and fleet management.
                  </p>
                </div>
                <span className="text-[11px] font-sans font-semibold text-[#103D20] bg-[#E8F5E9] px-3 py-1 rounded-lg border border-[#2E8B32]/40 shrink-0">
                  Multi-Tier
                </span>
              </div>

              {/* Price Tag */}
              <div className="py-3.5 border-y border-[#CFE6D4]">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl sm:text-4xl font-bold text-[#103D20]">
                    ₹80,000
                  </span>
                  <span className="text-xs font-sans text-[#556B5A]">
                    one-time hardware deployment
                  </span>
                </div>
              </div>

              {/* Advanced Feature Inclusions */}
              <ul className="space-y-2.5 text-xs font-sans text-[#103D20] font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>All core autonomous features of Feather Vision Basic</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>Multi-tier camera mast covering full battery height (Tiers 1–4)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>Extended duty-cycle battery for multi-aisle continuous patrol</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>Advanced edge AI models for heat-stress pattern classification</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B32] mt-1.5 shrink-0"></span>
                  <span>Multi-rover fleet management & centralized cross-shed dashboard</span>
                </li>
              </ul>

            </div>

            <div className="pt-3 border-t border-[#CFE6D4]">
              <button
                onClick={() => onRequestQuote('Feather Vision Advanced (₹80,000)')}
                className="w-full py-3 px-5 rounded-xl bg-[#103D20] hover:bg-[#1E5631] text-white text-xs font-sans font-semibold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Request Advanced Configuration</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8BC34A]" />
              </button>
            </div>
          </div>

        </div>

        {/* Compact Subscription Pricing Frame */}
        <div className="p-6 rounded-2xl border border-[#CFE6D4] bg-[#F8FAF7] mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#103D20]">
              Monitoring & Analytics Platform Subscription
            </h3>
            <p className="font-sans text-xs text-[#556B5A] leading-relaxed max-w-2xl">
              Covers live dashboard push alerts, historical microclimate logging, cloud synchronization of verified evidence, and ongoing AI edge model refinements.
            </p>
          </div>

          <div className="bg-white px-5 py-3.5 rounded-xl border border-[#CFE6D4] text-center sm:text-right shrink-0 shadow-subtle">
            <div className="font-mono text-xl sm:text-2xl font-bold text-[#103D20]">
              ₹2,499 – ₹8,299
            </div>
            <div className="text-[11px] font-sans text-[#556B5A]">
              Tiered by shed scale
            </div>
          </div>
        </div>

        {/* Clean Specification Comparison Table */}
        <div className="rounded-2xl border border-[#CFE6D4] bg-white overflow-hidden shadow-subtle">
          <div className="p-5 sm:p-6 border-b border-[#CFE6D4] bg-[#F8FAF7]">
            <h3 className="font-serif text-xl sm:text-2xl text-[#103D20]">
              Specification Comparison
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-[#CFE6D4] bg-[#E8F5E9]/60 text-[#103D20] uppercase font-bold text-[11px]">
                  <th className="py-3.5 px-5 w-1/3">Feature & Capability</th>
                  <th className="py-3.5 px-5 w-1/3 text-[#556B5A]">Basic (₹50,000)</th>
                  <th className="py-3.5 px-5 w-1/3 text-[#103D20]">Advanced (₹80,000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CFE6D4]/70">
                {specs.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8FAF7] transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-[#103D20]">
                      {row.feature}
                    </td>
                    <td className={`py-3.5 px-5 ${row.basicIncluded ? 'text-[#172B1E]' : 'text-[#556B5A]/70 italic'}`}>
                      {row.basic}
                    </td>
                    <td className="py-3.5 px-5 text-[#103D20] font-medium bg-[#E8F5E9]/20">
                      {row.advanced}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
