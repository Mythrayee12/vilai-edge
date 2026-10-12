import React from 'react';
import { ArrowUpRight, Check, AlertCircle } from 'lucide-react';
import { SPEC_COMPARISON } from '../data/siteData';
import { RoverImagePlaceholder } from './RoverImagePlaceholder';

interface PricingSectionProps {
  onRequestQuote: (tier: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onRequestQuote }) => {
  const specs = SPEC_COMPARISON;

  return (
    <section id="configurations" className="py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            05 / Configurations & Pricing
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Verified Deployments
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.14]">
            Hardware deployment configurations.
          </h2>
          <p className="font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed">
            Initial hardware deployment pricing as confirmed in the Vilai Edge commercial schedule. Unconfirmed differential specifications are documented transparently.
          </p>
        </div>

        {/* Two Configuration Cards with Placeholder Frames */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          
          {/* Feather Vision Basic */}
          <div className="bg-white rounded-2xl border border-agrid-border p-8 shadow-subtle flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-agrid-border/60">
                <span className="text-xs font-mono uppercase tracking-wider text-agrid-leaf font-semibold">
                  CONFIGURATION 01
                </span>
                <span className="text-[11px] font-sans text-agrid-secondary">Core Deployment Tier</span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-normal text-agrid-forest mb-2">
                  Feather Vision Basic
                </h3>
                <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                  Autonomous cage-aisle patrol rover equipped with core optical observation, temperature and humidity sensors, and offline edge alert pipeline.
                </p>
              </div>

              {/* Price Tag */}
              <div className="py-4 border-y border-agrid-border/60">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-semibold text-agrid-forest">
                    ₹50,000
                  </span>
                  <span className="text-xs font-sans text-agrid-secondary">
                    one-time hardware deployment
                  </span>
                </div>
                <div className="text-[11px] text-agrid-secondary font-sans mt-1">
                  * Excludes applicable local taxes and optional telemetry subscription.
                </div>
              </div>

              {/* Configuration Image Placeholder */}
              <RoverImagePlaceholder
                variant="config"
                aspectRatio="editorial"
                label="Feather Vision Basic Configuration"
                sublabel="Standard chassis & optical mast configuration"
              />

              {/* Confirmed Specifications */}
              <div className="space-y-2.5 text-xs font-sans text-agrid-text">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>Autonomous aisle patrol with obstacle avoidance</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>Onboard camera for continuous bird screening</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>Digital temperature and relative humidity sensors</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>"Chicken Gate" frame filtration & offline edge pipeline</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>Location-aware alerts with image evidence and timestamp</span>
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-agrid-border/60">
              <button
                onClick={() => onRequestQuote('Feather Vision Basic (₹50,000)')}
                className="w-full py-3.5 px-5 rounded-full text-xs font-sans font-medium text-agrid-forest bg-agrid-warm hover:bg-agrid-sage/50 border border-agrid-border transition-all flex items-center justify-center gap-2"
              >
                <span>Request Basic Configuration Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-agrid-leaf" />
              </button>
            </div>
          </div>

          {/* Feather Vision Advanced */}
          <div className="bg-white rounded-2xl border border-agrid-forest/60 p-8 shadow-subtle flex flex-col justify-between space-y-8 relative">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-agrid-border/60">
                <span className="text-xs font-mono uppercase tracking-wider text-agrid-leaf font-semibold">
                  CONFIGURATION 02
                </span>
                <span className="text-[11px] font-sans font-medium text-agrid-forest">Expanded Shed Tier</span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-normal text-agrid-forest mb-2">
                  Feather Vision Advanced
                </h3>
                <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                  Enhanced rover configuration designed for high-density multi-aisle commercial layer facilities.
                </p>
              </div>

              {/* Price Tag */}
              <div className="py-4 border-y border-agrid-border/60">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-semibold text-agrid-forest">
                    ₹80,000
                  </span>
                  <span className="text-xs font-sans text-agrid-secondary">
                    one-time hardware deployment
                  </span>
                </div>
                <div className="text-[11px] text-agrid-secondary font-sans mt-1">
                  * Excludes applicable local taxes and optional telemetry subscription.
                </div>
              </div>

              {/* Configuration Image Placeholder */}
              <RoverImagePlaceholder
                variant="config"
                aspectRatio="editorial"
                label="Feather Vision Advanced Configuration"
                sublabel="High-density multi-tier battery specification"
              />

              {/* Neutral Feature Presentation (Avoiding invented features) */}
              <div className="space-y-2.5 text-xs font-sans text-agrid-text">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>All core autonomous features of Feather Vision Basic</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>Configured for intensive multi-tier commercial layer batteries</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
                  <span>Optical screening and environmental sensor package</span>
                </div>
                <div className="p-3 rounded-lg bg-agrid-warm/80 border border-agrid-border/80 text-[11px] text-agrid-secondary leading-normal">
                  <strong>Notice on Technical Differences:</strong> The pitch deck does not establish the granular component differences (such as battery Ah or optical lens variations) between Basic and Advanced. Inquire with engineering for certified specs.
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-agrid-border/60">
              <button
                onClick={() => onRequestQuote('Feather Vision Advanced (₹80,000)')}
                className="w-full py-3.5 px-5 rounded-full text-xs font-sans font-medium text-white bg-agrid-forest hover:bg-agrid-deep transition-all flex items-center justify-center gap-2 shadow-subtle"
              >
                <span>Request Advanced Configuration Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-agrid-sage" />
              </button>
            </div>
          </div>

        </div>

        {/* Subscription Pricing Notice Frame (Mandatory: Stated range ₹2,499–₹8,299 with unconfirmed billing period) */}
        <div className="p-8 rounded-2xl border border-agrid-border bg-agrid-warm/40 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="text-xs font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
                Software & Telemetry Schedule
              </span>
              <h3 className="font-serif text-2xl font-normal text-agrid-forest">
                Monitoring & Analytics Platform Subscription
              </h3>
              <p className="font-sans text-xs text-agrid-secondary leading-relaxed max-w-2xl">
                Covers live dashboard push alerts, historical microclimate logging, cloud synchronization of verified evidence, and ongoing AI edge model refinements.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-agrid-border text-center lg:text-right space-y-1">
              <span className="text-[10px] font-sans uppercase tracking-wider text-agrid-secondary">
                Stated Price Range
              </span>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-agrid-forest">
                ₹2,499 – ₹8,299
              </div>
              <div className="text-[11px] font-sans text-amber-800">
                Billing period requires commercial confirmation
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Specification Table with Confirmation Status */}
        <div className="rounded-2xl border border-agrid-border bg-white overflow-hidden shadow-subtle">
          <div className="p-6 border-b border-agrid-border/60">
            <h3 className="font-serif text-xl text-agrid-forest">
              Complete Specification Comparison Matrix
            </h3>
            <p className="text-xs font-sans text-agrid-secondary mt-1">
              Distinguishing verified facts from parameters currently undergoing engineering sign-off.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-agrid-border/60 bg-agrid-warm/50 text-agrid-forest uppercase font-semibold text-[11px]">
                  <th className="py-3.5 px-6 w-1/4">Feature Domain</th>
                  <th className="py-3.5 px-6 w-1/4">Basic (₹50,000)</th>
                  <th className="py-3.5 px-6 w-1/4">Advanced (₹80,000)</th>
                  <th className="py-3.5 px-6 w-1/4">Confirmation Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-agrid-border/40">
                {specs.map((row) => (
                  <tr key={row.feature} className="hover:bg-agrid-warm/30 transition-colors">
                    <td className="py-4 px-6 font-medium text-agrid-text">
                      {row.feature}
                      {row.notes && (
                        <div className="text-[10px] text-agrid-secondary mt-0.5 font-normal">
                          {row.notes}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6 text-agrid-secondary">{row.basic}</td>
                    <td className="py-4 px-6 text-agrid-secondary">{row.advanced}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-medium ${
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
