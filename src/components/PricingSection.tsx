import React from 'react';
import { ArrowUpRight, Check, Minus, Sparkles } from 'lucide-react';
import { SPEC_COMPARISON } from '../data/siteData';
import { RoverImagePlaceholder } from './RoverImagePlaceholder';

interface PricingSectionProps {
  onRequestQuote: (tier: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onRequestQuote }) => {
  const specs = SPEC_COMPARISON;

  return (
    <section id="configurations" className="py-24 lg:py-32 bg-white border-t-2 border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
            05 / Configurations & Pricing
          </span>
          <span className="h-px w-12 bg-[#2E8B32]/40"></span>
          <span className="text-[11px] font-sans text-[#556B5A]">
            Hardware Deployment Tiers
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#103D20] leading-[1.14]">
            Hardware deployment configurations.
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#556B5A] leading-relaxed">
            Choose between essential single-shed autonomous patrol and our high-density multi-tier commercial deployment package.
          </p>
        </div>

        {/* Two Configuration Cards with Clear Differentiation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 items-stretch">
          
          {/* Feather Vision Basic — ₹50,000 (Essential Baseline) */}
          <div className="bg-[#F8FAF7] rounded-3xl border-2 border-[#CFE6D4] p-8 shadow-subtle flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-[#CFE6D4]">
                <span className="text-xs font-mono uppercase tracking-wider text-[#556B5A] font-bold">
                  ESSENTIAL DEPLOYMENT
                </span>
                <span className="text-[11px] font-sans font-medium text-[#556B5A] bg-white px-3 py-1 rounded-full border border-[#CFE6D4]">
                  Single-Shed Scale
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-normal text-[#103D20] mb-2">
                  Feather Vision Basic
                </h3>
                <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                  Entry hardware deployment providing core autonomous aisle patrol, single-tier camera observation, and ambient microclimate telemetry.
                </p>
              </div>

              {/* Price Tag */}
              <div className="py-4 border-y border-[#CFE6D4]">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-bold text-[#103D20]">
                    ₹50,000
                  </span>
                  <span className="text-xs font-sans text-[#556B5A]">
                    one-time hardware deployment
                  </span>
                </div>
                <div className="text-[11px] text-[#556B5A] font-sans mt-1">
                  * Excludes applicable taxes & optional telemetry subscription.
                </div>
              </div>

              {/* Configuration Image Placeholder */}
              <RoverImagePlaceholder
                variant="config"
                aspectRatio="editorial"
                label="Feather Vision Basic Configuration"
                sublabel="Standard chassis & optical mast configuration"
              />

              {/* Basic Feature Inclusions (Show Less / Baseline Scope) */}
              <div className="space-y-3 text-xs font-sans text-[#172B1E] pt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#103D20]">
                  Core Deliverables:
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Standard aisle patrol with obstacle avoidance</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Fixed-height optical inspection camera</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Digital Temperature & Relative Humidity sensors</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>On-device "Chicken Gate" frame filtration</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#556B5A]">
                  <Minus className="w-4 h-4 text-[#556B5A]/60 shrink-0 mt-0.5" />
                  <span>Multi-tier camera mast not included</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#556B5A]">
                  <Minus className="w-4 h-4 text-[#556B5A]/60 shrink-0 mt-0.5" />
                  <span>Multi-shed fleet dashboard not included</span>
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-[#CFE6D4]">
              <button
                onClick={() => onRequestQuote('Feather Vision Basic (₹50,000)')}
                className="btn-secondary-outline w-full py-3.5 px-5 rounded-full text-xs font-sans font-bold transition-all flex items-center justify-center gap-2"
              >
                <span>Request Basic Configuration Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#2E8B32]" />
              </button>
            </div>
          </div>

          {/* Feather Vision Advanced — ₹80,000 (Commercial High-Density Package) */}
          <div className="bg-white rounded-3xl border-2 border-[#2E8B32] p-8 shadow-elevated flex flex-col justify-between space-y-8 relative">
            
            {/* Top Recommended Tag */}
            <div className="absolute -top-3.5 right-8 bg-[#103D20] text-[#8BC34A] text-[11px] font-sans font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-subtle flex items-center gap-1.5 border border-[#2E8B32]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Commercial Capability</span>
            </div>

            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-[#CFE6D4]">
                <span className="text-xs font-mono uppercase tracking-wider text-[#2E8B32] font-bold">
                  HIGH-DENSITY BATTERY TIER
                </span>
                <span className="text-[11px] font-sans font-bold text-[#103D20] bg-[#E8F5E9] px-3 py-1 rounded-full border border-[#2E8B32]/40">
                  Commercial Layer Sheds (50k+ Birds)
                </span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-normal text-[#103D20] mb-2">
                  Feather Vision Advanced
                </h3>
                <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                  Full commercial rover configuration engineered for intensive multi-tier cage batteries with panoramic vertical vision, heat-stress classification, and fleet management.
                </p>
              </div>

              {/* Price Tag */}
              <div className="py-4 border-y border-[#CFE6D4]">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-bold text-[#103D20]">
                    ₹80,000
                  </span>
                  <span className="text-xs font-sans text-[#556B5A]">
                    one-time hardware deployment
                  </span>
                </div>
                <div className="text-[11px] text-[#556B5A] font-sans mt-1">
                  * Excludes applicable taxes & optional telemetry subscription.
                </div>
              </div>

              {/* Configuration Image Placeholder */}
              <RoverImagePlaceholder
                variant="config"
                aspectRatio="editorial"
                label="Feather Vision Advanced Configuration"
                sublabel="High-density multi-tier battery specification"
              />

              {/* Advanced Feature Inclusions (Show More / Full Capability Scope) */}
              <div className="space-y-3 text-xs font-sans text-[#172B1E] pt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#103D20]">
                  Full Commercial Suite Inclusions:
                </div>
                <div className="flex items-start gap-2.5 font-semibold text-[#103D20]">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>All core autonomous features of Feather Vision Basic</span>
                </div>
                <div className="flex items-start gap-2.5 font-semibold text-[#103D20]">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Multi-tier camera mast covering full battery height (Tiers 1–4)</span>
                </div>
                <div className="flex items-start gap-2.5 font-semibold text-[#103D20]">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Extended duty-cycle battery for multi-aisle continuous patrol</span>
                </div>
                <div className="flex items-start gap-2.5 font-semibold text-[#103D20]">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Advanced edge AI models for heat-stress pattern classification</span>
                </div>
                <div className="flex items-start gap-2.5 font-semibold text-[#103D20]">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Multi-rover fleet management & centralized cross-shed dashboard</span>
                </div>
                <div className="flex items-start gap-2.5 font-semibold text-[#103D20]">
                  <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                  <span>Priority on-farm aisle calibration & expedited support package</span>
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-[#CFE6D4]">
              <button
                onClick={() => onRequestQuote('Feather Vision Advanced (₹80,000)')}
                className="btn-primary-green w-full py-3.5 px-5 rounded-full text-xs font-sans font-bold transition-all flex items-center justify-center gap-2 shadow-elevated"
              >
                <span>Request Advanced Configuration Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8BC34A]" />
              </button>
            </div>
          </div>

        </div>

        {/* Subscription Pricing Notice Frame */}
        <div className="p-8 rounded-3xl border-2 border-[#CFE6D4] bg-[#F8FAF7] mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="text-xs font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
                Software & Telemetry Schedule
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#103D20]">
                Monitoring & Analytics Platform Subscription
              </h3>
              <p className="font-sans text-xs text-[#556B5A] leading-relaxed max-w-2xl">
                Covers live dashboard push alerts, historical microclimate logging, cloud synchronization of verified evidence, and ongoing AI edge model refinements.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border-2 border-[#2E8B32]/40 text-center lg:text-right space-y-1 shadow-subtle">
              <span className="text-[10px] font-sans uppercase tracking-wider text-[#556B5A] font-semibold">
                Stated Price Range
              </span>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#103D20]">
                ₹2,499 – ₹8,299
              </div>
              <div className="text-[11px] font-sans text-amber-800 font-medium">
                Billing period requires commercial confirmation
              </div>
            </div>
          </div>
        </div>

        {/* Detailed 3-Column Specification Comparison Table (Clear Visual Difference) */}
        <div className="rounded-3xl border-2 border-[#2E8B32]/40 bg-white overflow-hidden shadow-elevated">
          <div className="p-6 sm:p-8 border-b-2 border-[#CFE6D4] bg-[#F8FAF7]">
            <h3 className="font-serif text-2xl text-[#103D20]">
              Specification & Feature Comparison Matrix
            </h3>
            <p className="text-xs font-sans text-[#556B5A] mt-1">
              Direct feature breakdown between Basic and Advanced deployment tiers.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b-2 border-[#CFE6D4] bg-[#E8F5E9]/70 text-[#103D20] uppercase font-bold text-[11px]">
                  <th className="py-4 px-6 w-1/3">Feature & Capability</th>
                  <th className="py-4 px-6 w-1/3 text-[#556B5A]">Feather Vision Basic (₹50,000)</th>
                  <th className="py-4 px-6 w-1/3 text-[#103D20]">Feather Vision Advanced (₹80,000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CFE6D4]/80">
                {specs.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8FAF7] transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#103D20]">
                      {row.feature}
                      {row.notes && (
                        <div className="text-[11px] text-[#556B5A] mt-0.5 font-normal">
                          {row.notes}
                        </div>
                      )}
                    </td>

                    {/* Basic Column (Show Less) */}
                    <td className="py-4 px-6 text-[#172B1E]">
                      {row.basicIncluded ? (
                        <div className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                          <span>{row.basic}</span>
                        </div>
                      ) : (
                        <div className="flex items-start gap-2 text-[#556B5A]/70 italic">
                          <Minus className="w-4 h-4 text-[#556B5A]/50 shrink-0 mt-0.5" />
                          <span>{row.basic}</span>
                        </div>
                      )}
                    </td>

                    {/* Advanced Column (Show More / Enhanced) */}
                    <td className="py-4 px-6 text-[#103D20] font-medium bg-[#E8F5E9]/20">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#2E8B32] shrink-0 mt-0.5" />
                        <span>{row.advanced}</span>
                      </div>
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
