import React, { useState } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { CustomDropdown } from './CustomDropdown';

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
    <section id="customise" className="py-24 lg:py-32 bg-white border-t-2 border-[#CFE6D4] relative">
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
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border-2 border-[#CFE6D4] p-8 sm:p-12 space-y-8 shadow-subtle">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <CustomDropdown
              label="Total Flock Population"
              value={birdCount}
              onChange={setBirdCount}
              options={[
                { value: 'Under 10,000 birds', label: 'Under 10,000 birds', sublabel: 'Small flock unit' },
                { value: '10,000 – 25,000 birds', label: '10,000 – 25,000 birds', sublabel: 'Mid-sized shed' },
                { value: '25,000 – 50,000 birds', label: '25,000 – 50,000 birds', sublabel: 'Typical commercial layer house', badge: 'Popular' },
                { value: '50,000 – 100,000 birds', label: '50,000 – 100,000 birds', sublabel: 'Large layer complex' },
                { value: '100,000+ birds', label: '100,000+ birds', sublabel: 'Commercial enterprise cluster' },
              ]}
            />

            <CustomDropdown
              label="Number of Poultry Sheds"
              value={shedCount}
              onChange={setShedCount}
              options={[
                { value: '1 shed', label: '1 Shed', sublabel: 'Pilot deployment trial' },
                { value: '2 – 4 sheds', label: '2 – 4 Sheds', sublabel: 'Standard multi-shed house', badge: 'Standard' },
                { value: '5 – 8 sheds', label: '5 – 8 Sheds', sublabel: 'Commercial cluster' },
                { value: '9+ sheds', label: '9+ Sheds', sublabel: 'Enterprise farm complex' },
              ]}
            />

            <CustomDropdown
              label="Cage Rows & Battery Tiers"
              value={cageTiers}
              onChange={setCageTiers}
              options={[
                { value: '2-Tier Traditional Cage', label: '2-Tier Traditional Cage', sublabel: 'Lower profile rows' },
                { value: '3-Tier Battery', label: '3-Tier Battery', sublabel: 'Standard Indian commercial battery', badge: 'Most Common' },
                { value: '4-Tier Modern Battery', label: '4-Tier Modern Battery', sublabel: 'High-density vertical battery' },
              ]}
            />

            <CustomDropdown
              label="Aisle Dimensions (Length & Width)"
              value={aisleLength}
              onChange={setAisleLength}
              options={[
                { value: 'Under 60 metres (Aisle width >0.8m)', label: 'Under 60 metres', sublabel: 'Aisle width > 0.8m' },
                { value: '60 – 100 metres (Aisle width 0.7m – 1.0m)', label: '60 – 100 metres', sublabel: 'Aisle width 0.7m – 1.0m' },
                { value: '80 – 120 metres', label: '80 – 120 metres', sublabel: 'High-density commercial standard', badge: 'Recommended' },
                { value: 'Over 120 metres', label: 'Over 120 metres', sublabel: 'Extended aisle distance' },
              ]}
            />

            <div className="md:col-span-2">
              <CustomDropdown
                label="Configuration Tier Preference"
                value={preferredVersion}
                onChange={setPreferredVersion}
                options={[
                  { value: 'Feather Vision Basic (₹50,000)', label: 'Feather Vision Basic (₹50,000)', sublabel: 'Single shed baseline autonomous patrol & core sensors' },
                  { value: 'Feather Vision Advanced (₹80,000)', label: 'Feather Vision Advanced (₹80,000)', sublabel: 'Multi-tier camera mast (Tiers 1–4), heat-stress anomaly models & fleet sync', badge: 'Commercial Choice' },
                  { value: 'Multi-Rover Commercial Fleet', label: 'Multi-Rover Commercial Fleet', sublabel: 'Custom fleet deployment across multiple layer complexes' },
                ]}
              />
            </div>

          </div>

          <div className="pt-4 border-t border-agrid-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-sans text-agrid-secondary">
              Parameters will be forwarded to the inquiry form below for technical review.
            </div>
            <button
              type="submit"
              className="btn-primary-green w-full sm:w-auto px-8 py-3.5 rounded-full text-xs font-sans font-bold transition-all flex items-center justify-center gap-2 shadow-elevated shrink-0"
            >
              <span>Discuss Your Farm Requirements</span>
              <ArrowRight className="w-4 h-4 text-[#8BC34A]" />
            </button>
          </div>

        </form>

      </div>
    </section>
  );
};
