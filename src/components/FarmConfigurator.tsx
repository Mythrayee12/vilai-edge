import React, { useState } from 'react';
import { SlidersHorizontal, ArrowRight, AlertCircle } from 'lucide-react';

interface FarmConfiguratorProps {
  onDiscussRequirements: (configSummary: {
    birdCount: string;
    shedCount: string;
    cageTiers: string;
    version: string;
  }) => void;
}

export const FarmConfigurator: React.FC<FarmConfiguratorProps> = ({ onDiscussRequirements }) => {
  const [birdCount, setBirdCount] = useState('25,000 – 50,000 birds');
  const [shedCount, setShedCount] = useState('2 – 4 sheds');
  const [cageTiers, setCageTiers] = useState('3-Tier Battery');
  const [aisleLength, setAisleLength] = useState('80 – 120 metres');
  const [preferredVersion, setPreferredVersion] = useState('Feather Vision Advanced (₹80,000)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDiscussRequirements({
      birdCount,
      shedCount,
      cageTiers: `${cageTiers} (${aisleLength} aisle)`,
      version: preferredVersion,
    });
  };

  return (
    <section id="customise" className="py-24 bg-white border-t border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Exact required title) */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-mint border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-brand-leaf" />
            <span>Farm Layout Specification</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Configure Feather Vision for Your Farm
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            Every poultry facility is unique. Tailor your farm's aisle geometry, bird density, and operational requirements with our robotics specialists.
          </p>
        </div>

        {/* Configurator Card Container */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-pale via-white to-brand-pale rounded-3xl p-8 sm:p-12 border-2 border-brand-leaf/30 shadow-card">
          
          {/* Engineering Calculator Notice (Strict requirement) */}
          <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Engineering Specification Notice: </span>
              In future platform releases, an automated farm-coverage calculator will generate rover fleet recommendations dynamically. 
              <strong> For now, automated pricing calculation is intentionally deferred until final chassis turning radii and multi-aisle docking engineering rules are locked.</strong> You can share your shed parameters below for a personalized feasibility review.
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Bird Count Selection */}
              <div>
                <label className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-2">
                  Total Farm Bird Population
                </label>
                <select
                  value={birdCount}
                  onChange={(e) => setBirdCount(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-mint bg-white text-sm text-charcoal-800 focus:outline-none focus:border-brand-leaf focus:ring-1 focus:ring-brand-leaf"
                >
                  <option value="Under 10,000 birds">Under 10,000 birds</option>
                  <option value="10,000 – 25,000 birds">10,000 – 25,000 birds</option>
                  <option value="25,000 – 50,000 birds">25,000 – 50,000 birds (Typical Commercial)</option>
                  <option value="50,000 – 100,000 birds">50,000 – 100,000 birds (Large Layer House)</option>
                  <option value="100,000+ birds">100,000+ birds (Commercial Enterprise)</option>
                </select>
                <p className="text-[11px] text-charcoal-500 mt-1">Helps estimate rover patrol duty cycle</p>
              </div>

              {/* Number of Sheds */}
              <div>
                <label className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-2">
                  Number of Poultry Sheds / Houses
                </label>
                <select
                  value={shedCount}
                  onChange={(e) => setShedCount(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-mint bg-white text-sm text-charcoal-800 focus:outline-none focus:border-brand-leaf focus:ring-1 focus:ring-brand-leaf"
                >
                  <option value="1 shed">1 Shed (Pilot deployment)</option>
                  <option value="2 – 4 sheds">2 – 4 Sheds</option>
                  <option value="5 – 8 sheds">5 – 8 Sheds</option>
                  <option value="9+ sheds">9+ Sheds (Full farm complex)</option>
                </select>
                <p className="text-[11px] text-charcoal-500 mt-1">Determines rover unit count vs transfer protocol</p>
              </div>

              {/* Cage Rows and Tiers */}
              <div>
                <label className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-2">
                  Cage Rows & Battery Tiers
                </label>
                <select
                  value={cageTiers}
                  onChange={(e) => setCageTiers(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-mint bg-white text-sm text-charcoal-800 focus:outline-none focus:border-brand-leaf focus:ring-1 focus:ring-brand-leaf"
                >
                  <option value="2-Tier Traditional Cage">2-Tier Traditional Cage</option>
                  <option value="3-Tier Battery">3-Tier Battery (Standard Commercial)</option>
                  <option value="4-Tier Modern Battery">4-Tier Modern Battery</option>
                  <option value="Deep-Litter / Open Shed (Inquiry)">Deep-Litter / Open Shed (Custom Inquiry)</option>
                </select>
                <p className="text-[11px] text-charcoal-500 mt-1">Camera mast angle and optical focal plane</p>
              </div>

              {/* Shed Length & Aisle Width */}
              <div>
                <label className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-2">
                  Shed Aisle Dimensions
                </label>
                <select
                  value={aisleLength}
                  onChange={(e) => setAisleLength(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-mint bg-white text-sm text-charcoal-800 focus:outline-none focus:border-brand-leaf focus:ring-1 focus:ring-brand-leaf"
                >
                  <option value="Under 60 metres (Standard aisle >0.8m)">Under 60 metres (Standard aisle &gt;0.8m)</option>
                  <option value="60 – 100 metres (Aisle width 0.7m – 1.0m)">60 – 100 metres (Aisle width 0.7m – 1.0m)</option>
                  <option value="80 – 120 metres">80 – 120 metres (High density)</option>
                  <option value="Over 120 metres (Extended aisle)">Over 120 metres (Extended aisle)</option>
                </select>
                <p className="text-[11px] text-charcoal-500 mt-1">Rover battery reserve and aisle turn clearances</p>
              </div>

              {/* Preferred Version */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-2">
                  Preferred Feather Vision Deployment Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                      preferredVersion.includes('Basic')
                        ? 'border-brand-forest bg-white shadow-sm'
                        : 'border-brand-mint bg-brand-pale/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="version"
                      value="Feather Vision Basic (₹50,000)"
                      checked={preferredVersion.includes('Basic')}
                      onChange={(e) => setPreferredVersion(e.target.value)}
                      className="mt-1 text-brand-forest focus:ring-brand-leaf"
                    />
                    <div>
                      <div className="font-bold text-sm text-brand-forest">Feather Vision Basic (₹50,000)</div>
                      <div className="text-xs text-charcoal-600 mt-0.5">Core autonomous patrol, camera capture, temperature & humidity telemetry.</div>
                    </div>
                  </label>

                  <label
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                      preferredVersion.includes('Advanced')
                        ? 'border-brand-forest bg-white shadow-sm'
                        : 'border-brand-mint bg-brand-pale/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="version"
                      value="Feather Vision Advanced (₹80,000)"
                      checked={preferredVersion.includes('Advanced')}
                      onChange={(e) => setPreferredVersion(e.target.value)}
                      className="mt-1 text-brand-forest focus:ring-brand-leaf"
                    />
                    <div>
                      <div className="font-bold text-sm text-brand-forest">Feather Vision Advanced (₹80,000)</div>
                      <div className="text-xs text-charcoal-600 mt-0.5">Full farm capability package for intensive commercial layer operations.</div>
                    </div>
                  </label>
                </div>
              </div>

            </div>

            {/* Config Summary Preview */}
            <div className="p-4 rounded-2xl bg-white border border-brand-leaf/30 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-charcoal-700">
                <span className="font-bold text-brand-forest">Selected Configuration Summary: </span>
                {birdCount} • {shedCount} • {cageTiers} • {preferredVersion.split(' (')[0]}
              </div>

              {/* Exact required CTA button */}
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-brand-forest hover:bg-brand-dark transition-all flex items-center justify-center gap-2 shadow-sm shrink-0"
              >
                <span>Discuss Your Farm Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

        </div>

      </div>
    </section>
  );
};
