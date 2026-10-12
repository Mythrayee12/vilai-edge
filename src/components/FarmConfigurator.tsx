import React, { useState } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';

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
    <section id="customise" className="py-24 lg:py-32 bg-white border-t border-agrid-border/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            07 / Farm Integration
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Configure Feather Vision for Your Farm
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-12 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.14]">
            Discuss your farm layout & requirements.
          </h2>
          <p className="font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed">
            Every poultry facility operates with specific aisle clearances, bird capacities, and battery heights. Share your dimensions to explore deployment feasibility with our team.
          </p>
        </div>

        {/* Notice on Engineering Assessment (Avoiding automated calculations) */}
        <div className="mb-12 p-5 rounded-2xl border border-agrid-border bg-agrid-warm/80 flex items-start gap-3.5 text-xs font-sans text-agrid-secondary">
          <AlertCircle className="w-5 h-5 text-agrid-forest shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-agrid-text font-medium block">
              Consultation & Specification Notice
            </strong>
            This configuration explorer helps structure your inquiry. <em>It does not calculate rover quantities or provide automatic commercial compatibility assessments</em> without approved engineering specifications.
          </div>
        </div>

        {/* Configuration Form Shell */}
        <form onSubmit={handleSubmit} className="bg-agrid-warm/30 rounded-2xl border border-agrid-border p-8 sm:p-12 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-agrid-text font-semibold mb-2">
                Total Flock Population
              </label>
              <select
                value={birdCount}
                onChange={(e) => setBirdCount(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-agrid-border bg-white text-xs font-sans text-agrid-text focus:outline-none focus:border-agrid-leaf"
              >
                <option value="Under 10,000 birds">Under 10,000 birds</option>
                <option value="10,000 – 25,000 birds">10,000 – 25,000 birds</option>
                <option value="25,000 – 50,000 birds">25,000 – 50,000 birds (Typical Commercial)</option>
                <option value="50,000 – 100,000 birds">50,000 – 100,000 birds (Large Layer Complex)</option>
                <option value="100,000+ birds">100,000+ birds (Commercial Enterprise)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-agrid-text font-semibold mb-2">
                Number of Poultry Sheds
              </label>
              <select
                value={shedCount}
                onChange={(e) => setShedCount(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-agrid-border bg-white text-xs font-sans text-agrid-text focus:outline-none focus:border-agrid-leaf"
              >
                <option value="1 shed">1 Shed (Pilot deployment)</option>
                <option value="2 – 4 sheds">2 – 4 Sheds</option>
                <option value="5 – 8 sheds">5 – 8 Sheds</option>
                <option value="9+ sheds">9+ Sheds</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-agrid-text font-semibold mb-2">
                Cage Rows & Battery Tiers
              </label>
              <select
                value={cageTiers}
                onChange={(e) => setCageTiers(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-agrid-border bg-white text-xs font-sans text-agrid-text focus:outline-none focus:border-agrid-leaf"
              >
                <option value="2-Tier Traditional Cage">2-Tier Traditional Cage</option>
                <option value="3-Tier Battery">3-Tier Battery (Standard Commercial)</option>
                <option value="4-Tier Modern Battery">4-Tier Modern Battery</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-agrid-text font-semibold mb-2">
                Aisle Dimensions (Length & Width)
              </label>
              <select
                value={aisleLength}
                onChange={(e) => setAisleLength(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-agrid-border bg-white text-xs font-sans text-agrid-text focus:outline-none focus:border-agrid-leaf"
              >
                <option value="Under 60 metres (Aisle width >0.8m)">Under 60 metres (Aisle width &gt;0.8m)</option>
                <option value="60 – 100 metres (Aisle width 0.7m – 1.0m)">60 – 100 metres (Aisle width 0.7m – 1.0m)</option>
                <option value="80 – 120 metres">80 – 120 metres (High density)</option>
                <option value="Over 120 metres">Over 120 metres (Extended aisle)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-agrid-text font-semibold mb-2">
                Configuration Tier Preference
              </label>
              <select
                value={preferredVersion}
                onChange={(e) => setPreferredVersion(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-agrid-border bg-white text-xs font-sans text-agrid-text focus:outline-none focus:border-agrid-leaf"
              >
                <option value="Feather Vision Basic (₹50,000)">Feather Vision Basic (₹50,000)</option>
                <option value="Feather Vision Advanced (₹80,000)">Feather Vision Advanced (₹80,000)</option>
                <option value="Multi-Rover Commercial Fleet">Multi-Rover Commercial Fleet</option>
              </select>
            </div>

          </div>

          <div className="pt-4 border-t border-agrid-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-sans text-agrid-secondary">
              Parameters will be forwarded to the inquiry form below for technical review.
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 rounded-full text-xs font-sans font-medium text-white bg-agrid-forest hover:bg-agrid-deep transition-all flex items-center justify-center gap-2 shadow-subtle shrink-0"
            >
              <span>Discuss Your Farm Requirements</span>
              <ArrowRight className="w-4 h-4 text-agrid-sage" />
            </button>
          </div>

        </form>

      </div>
    </section>
  );
};
