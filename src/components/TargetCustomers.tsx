import React from 'react';
import { Building2, Network, ThermometerSun, Warehouse, MapPin } from 'lucide-react';
import { TARGET_SEGMENTS, MARKET_STATS } from '../data/siteData';

export const TargetCustomers: React.FC = () => {
  const segmentIcons = [Warehouse, Network, ThermometerSun, Building2];

  return (
    <section className="py-24 bg-brand-pale/40 border-t border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <Warehouse className="w-3.5 h-3.5 text-brand-leaf" />
            <span>Target Market Segments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Engineered for Commercial Poultry Operations
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            Feather Vision is specifically tailored for high-volume commercial layer farms, integrators, and dense multi-tier battery sheds.
          </p>
        </div>

        {/* 4 Segment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {TARGET_SEGMENTS.map((seg, idx) => {
            const Icon = segmentIcons[idx];
            return (
              <div
                key={seg.name}
                className="bg-white rounded-2xl p-6 shadow-card border border-brand-mint hover:border-brand-leaf/50 hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-mint text-brand-forest flex items-center justify-center mb-5 border border-brand-leaf/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-forest mb-2">
                    {seg.name}
                  </h3>
                  <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
                    {seg.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-pale space-y-2">
                  <div className="text-[11px] font-bold text-brand-leaf uppercase">Key Drivers:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {seg.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-medium bg-brand-pale text-brand-forest px-2 py-0.5 rounded border border-brand-mint"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Market Focus Box (from pitch deck: 439M Improved Layer Birds in India) */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-brand-mint shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-leaf uppercase">
                <MapPin className="w-3.5 h-3.5 text-brand-fresh" />
                <span>Geographic Market Concentration</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-forest">
                India's 439M+ Commercial Layer Ecosystem
              </h3>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                India boasts one of the world's most concentrated commercial layer-farming belts. In 2024–25, improved layers accounted for approximately <strong>439 million birds nationwide</strong>, with over 54% concentrated in Andhra Pradesh, Tamil Nadu, and Telangana alone.
              </p>
              <p className="text-xs text-charcoal-500">
                Feather Vision directly targets these intensive layer belts where high ambient heat, multi-tier batteries, and long shed aisles make continuous manual inspection difficult.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {MARKET_STATS.regions.map((reg) => (
                  <div
                    key={reg.name}
                    className="p-4 rounded-2xl bg-brand-pale border border-brand-mint flex flex-col justify-between text-center"
                  >
                    <div className="text-xs font-semibold text-charcoal-600 mb-1">{reg.name}</div>
                    <div className="text-2xl font-black text-brand-forest font-mono">{reg.share}</div>
                    <div className="text-[11px] font-mono font-semibold text-brand-leaf mt-1">{reg.birds} Birds</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 rounded-xl bg-brand-mint/50 border border-brand-leaf/20 flex items-center justify-between text-xs text-brand-dark">
                <span className="font-semibold">National Total (2024–25):</span>
                <span className="font-mono font-bold">~439 Million Improved Layer Birds</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
