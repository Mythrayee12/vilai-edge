import React, { useState } from 'react';
import { Check, AlertCircle, ArrowRight, Tag, Sparkles } from 'lucide-react';
import { SPEC_COMPARISON, SpecItem } from '../data/siteData';

interface PricingSectionProps {
  onRequestQuote: (tier: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onRequestQuote }) => {
  const [filterConfirmedOnly, setFilterConfirmedOnly] = useState(false);
  const [specs, setSpecs] = useState<SpecItem[]>(SPEC_COMPARISON);
  const [editingRowIndex, setEditingRowIndex] = useState<number | null>(null);

  const displayedSpecs = filterConfirmedOnly
    ? specs.filter((s) => s.status === 'Confirmed')
    : specs;

  const handleUpdateSpec = (index: number, field: 'basic' | 'advanced', value: string) => {
    const updated = [...specs];
    updated[index] = { ...updated[index], [field]: value };
    setSpecs(updated);
  };

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-mint border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <Tag className="w-3.5 h-3.5 text-brand-leaf" />
            <span>Hardware Deployment Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Feather Vision Rover Pricing
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            Initial hardware deployment pricing as outlined in the Vilai Edge commercial schedule.
          </p>
        </div>

        {/* Two Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          
          {/* Feather Vision Basic Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-card border-2 border-brand-mint hover:border-brand-leaf/50 transition-all flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-forest bg-brand-pale px-3 py-1 rounded-full border border-brand-mint">
                  Core Deployment
                </span>
                <span className="text-xs font-semibold text-charcoal-500 font-mono">
                  Tier 1
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-forest">
                Feather Vision Basic
              </h3>
              <p className="text-sm text-charcoal-600 mt-2">
                Standard autonomous cage-aisle patrol rover equipped with core vision and microclimate telemetry.
              </p>

              {/* Price */}
              <div className="my-6 pb-6 border-b border-brand-pale">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-brand-forest font-mono">
                    ₹50,000
                  </span>
                  <span className="text-xs text-charcoal-500 font-medium ml-1">
                    one-time hardware deployment
                  </span>
                </div>
                <div className="text-[11px] text-charcoal-500 mt-1">
                  * Excludes applicable taxes & optional telemetry subscription.
                </div>
              </div>

              {/* Confirmed Features */}
              <div className="space-y-3 mb-8">
                <div className="text-xs font-bold text-brand-forest uppercase tracking-wider">
                  Confirmed Base Deliverables:
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-700">
                  <div className="w-5 h-5 rounded-full bg-brand-mint flex items-center justify-center text-brand-forest shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Autonomous aisle patrol rover with obstacle awareness</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-700">
                  <div className="w-5 h-5 rounded-full bg-brand-mint flex items-center justify-center text-brand-forest shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Onboard digital camera module for continuous bird capture</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-700">
                  <div className="w-5 h-5 rounded-full bg-brand-mint flex items-center justify-center text-brand-forest shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Integrated Temperature & Relative Humidity digital sensors</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-700">
                  <div className="w-5 h-5 rounded-full bg-brand-mint flex items-center justify-center text-brand-forest shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>"Chicken Gate" frame filtration & offline edge AI pipeline</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-700">
                  <div className="w-5 h-5 rounded-full bg-brand-mint flex items-center justify-center text-brand-forest shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Location-aware dashboard alerts with photo evidence</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-brand-pale">
              <button
                onClick={() => onRequestQuote('Feather Vision Basic (₹50,000)')}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-brand-forest bg-brand-mint hover:bg-brand-leaf/20 border border-brand-leaf/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Request a Quote for Basic</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-[11px] text-center text-charcoal-500">
                Suitable for single-shed or preliminary farm deployments
              </div>
            </div>
          </div>

          {/* Feather Vision Advanced Card */}
          <div className="bg-gradient-to-b from-brand-pale via-white to-white rounded-3xl p-8 sm:p-10 shadow-elevated border-2 border-brand-leaf hover:border-brand-forest transition-all flex flex-col justify-between relative">
            {/* Top Recommended Tag */}
            <div className="absolute -top-3.5 right-8 bg-brand-forest text-brand-lime text-xs font-bold uppercase tracking-wider py-1 px-3.5 rounded-full shadow-sm flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Farm Capability</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-leaf bg-brand-mint px-3 py-1 rounded-full border border-brand-leaf/30">
                  Advanced Deployment
                </span>
                <span className="text-xs font-semibold text-brand-leaf font-mono">
                  Tier 2
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-forest">
                Feather Vision Advanced
              </h3>
              <p className="text-sm text-charcoal-600 mt-2">
                Enhanced rover configuration designed for high-density multi-aisle battery sheds.
              </p>

              {/* Price */}
              <div className="my-6 pb-6 border-b border-brand-mint">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-brand-forest font-mono">
                    ₹80,000
                  </span>
                  <span className="text-xs text-charcoal-500 font-medium ml-1">
                    one-time hardware deployment
                  </span>
                </div>
                <div className="text-[11px] text-charcoal-500 mt-1">
                  * Excludes applicable taxes & optional telemetry subscription.
                </div>
              </div>

              {/* Feature List */}
              <div className="space-y-3 mb-8">
                <div className="text-xs font-bold text-brand-forest uppercase tracking-wider flex items-center justify-between">
                  <span>Scope & Tier Specifications:</span>
                  <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Differential specs under confirmation
                  </span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-800">
                  <div className="w-5 h-5 rounded-full bg-brand-forest flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>All core autonomous features of Feather Vision Basic</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-800">
                  <div className="w-5 h-5 rounded-full bg-brand-forest flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Expanded aisle patrol capacity for high-density configurations</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-800">
                  <div className="w-5 h-5 rounded-full bg-brand-forest flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Multi-tier optical camera & environmental sensing package</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-800">
                  <div className="w-5 h-5 rounded-full bg-brand-forest flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Offline edge AI processing with location-aware telemetry</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-charcoal-800 bg-brand-mint/60 p-2 rounded-lg border border-brand-leaf/20">
                  <div className="w-5 h-5 rounded-full bg-brand-leaf flex items-center justify-center text-white shrink-0 mt-0.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-brand-dark">
                    <strong>Commercial Notice:</strong> Granular hardware deltas (e.g. battery Ah, vision lens) are marked as <em>Requiring Confirmation</em> in the comparison table below.
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-brand-mint">
              <button
                onClick={() => onRequestQuote('Feather Vision Advanced (₹80,000)')}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-brand-forest hover:bg-brand-dark shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Request a Quote for Advanced</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-[11px] text-center text-brand-forest font-semibold">
                Designed for large-scale multi-tier commercial layer sheds
              </div>
            </div>
          </div>

        </div>

        {/* Detailed Comparison Table with Editable Spec View */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-brand-mint">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-brand-pale">
            <div>
              <h3 className="text-xl font-bold text-brand-forest">
                Feather Vision Specifications Comparison Table
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                Full transparency: distinguishing confirmed hardware items from specifications currently under engineering sign-off.
              </p>
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-2 cursor-pointer bg-brand-pale px-3 py-1.5 rounded-lg border border-brand-mint">
                <input
                  type="checkbox"
                  checked={filterConfirmedOnly}
                  onChange={(e) => setFilterConfirmedOnly(e.target.checked)}
                  className="rounded text-brand-forest focus:ring-brand-leaf h-4 w-4"
                />
                <span>Show Confirmed Only</span>
              </label>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-brand-mint text-xs uppercase font-bold text-brand-forest">
                  <th className="py-3 px-4 w-1/4">Specification Domain</th>
                  <th className="py-3 px-4 w-1/4">Basic (₹50,000)</th>
                  <th className="py-3 px-4 w-1/4">Advanced (₹80,000)</th>
                  <th className="py-3 px-4 w-1/4">Confirmation Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-pale">
                {displayedSpecs.map((row, index) => {
                  const isEditing = editingRowIndex === index;

                  return (
                    <tr key={row.feature} className="hover:bg-brand-pale/40 transition-colors">
                      <td className="py-4 px-4 font-semibold text-brand-forest">
                        {row.feature}
                        {row.notes && (
                          <div className="text-[11px] font-normal text-charcoal-500 mt-0.5">
                            {row.notes}
                          </div>
                        )}
                      </td>

                      {/* Basic Column */}
                      <td className="py-4 px-4 text-charcoal-700">
                        {isEditing ? (
                          <input
                            type="text"
                            value={row.basic}
                            onChange={(e) => handleUpdateSpec(index, 'basic', e.target.value)}
                            aria-label={`Edit Basic specification for ${row.feature}`}
                            className="w-full px-2 py-1 text-xs border border-brand-leaf rounded bg-white text-charcoal-800"
                          />
                        ) : (
                          <span>{row.basic}</span>
                        )}
                      </td>

                      {/* Advanced Column */}
                      <td className="py-4 px-4 text-charcoal-700">
                        {isEditing ? (
                          <input
                            type="text"
                            value={row.advanced}
                            onChange={(e) => handleUpdateSpec(index, 'advanced', e.target.value)}
                            aria-label={`Edit Advanced specification for ${row.feature}`}
                            className="w-full px-2 py-1 text-xs border border-brand-leaf rounded bg-white text-charcoal-800"
                          />
                        ) : (
                          <span>{row.advanced}</span>
                        )}
                      </td>

                      {/* Status Column */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                              row.status === 'Confirmed'
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {row.status === 'Confirmed' ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <AlertCircle className="w-3 h-3 text-amber-600" />
                            )}
                            <span>{row.status}</span>
                          </span>

                          <button
                            onClick={() => setEditingRowIndex(isEditing ? null : index)}
                            className="text-[11px] text-brand-leaf hover:underline ml-auto"
                          >
                            {isEditing ? 'Save' : 'Edit Spec'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer note */}
          <div className="mt-4 pt-4 border-t border-brand-pale text-xs text-charcoal-500 flex items-center justify-between">
            <span>* Specifications editable for internal review and simulation purposes.</span>
            <span className="font-semibold text-brand-forest">Vilai Edge Product Architecture v1.0</span>
          </div>
        </div>

      </div>
    </section>
  );
};
