import React from 'react';

export const ProblemsSolved: React.FC = () => {
  return (
    <section className="py-12 lg:py-16 bg-[#F4F8F4] border-t border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Editorial Headline */}
        <div className="max-w-3xl mb-10 space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-agrid-forest leading-tight">
            Inspection challenges across dense battery aisles.
          </h2>
          <p className="font-sans text-sm sm:text-base text-agrid-secondary leading-relaxed">
            In modern commercial poultry houses, dense housing and extensive aisle lengths create physical bottlenecks for continuous caretaker observation.
          </p>
        </div>

        {/* Feature Grid: Rover Inspection Hardware + Field Reality Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          
          {/* Rover In-Aisle Inspection Hardware Imagery */}
          <div className="lg:col-span-5 relative space-y-2.5">
            <div className="rounded-2xl border border-agrid-border bg-white p-2.5 shadow-elevated">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0A1A0E] flex items-center justify-center">
                <img
                  src="/inspection-field-rover.png"
                  alt="Feather Vision rover in poultry shed aisle with on-device field connection terminal"
                  className="w-full h-full object-contain object-center"
                />
              </div>
            </div>

            <div className="px-2 text-xs font-sans text-agrid-secondary leading-normal flex items-start justify-between">
              <span>Feather Vision autonomous chassis and field diagnostic interface.</span>
              <span className="text-agrid-leaf font-medium ml-4 shrink-0 font-mono text-[11px]">Field Hardware</span>
            </div>
          </div>

          {/* Right Column: 3 Core Challenges - Compact Cards Without Icons */}
          <div className="lg:col-span-7 space-y-3.5">
            
            <div className="bg-white p-5 rounded-2xl border border-agrid-border hover:border-agrid-leaf/60 transition-all shadow-subtle space-y-1.5">
              <h3 className="font-serif text-xl font-normal text-agrid-forest">
                Manual inspection fatigue in long aisles
              </h3>
              <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                Farm staff physically walk hundreds of metres of narrow aisles between battery cages multiple times daily. In high ambient heat, fatigue leads to hurried or periodic passes.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-agrid-border hover:border-agrid-leaf/60 transition-all shadow-subtle space-y-1.5">
              <h3 className="font-serif text-xl font-normal text-agrid-forest">
                Limited visibility across multi-tier batteries
              </h3>
              <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                Dense cage batteries stack birds 3 to 4 tiers high. Caretakers walking at ground level cannot easily maintain continuous eye-level surveillance of top and bottom tiers simultaneously.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-agrid-border hover:border-agrid-leaf/60 transition-all shadow-subtle space-y-1.5">
              <h3 className="font-serif text-xl font-normal text-agrid-forest">
                Delayed awareness of microclimate extremes
              </h3>
              <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                Localised ventilation dead-zones and rapid summer heat spikes can cause bird distress hours before a caretaker returns to inspect that specific aisle section.
              </p>
            </div>

          </div>

        </div>

        {/* Illustrative 10,000-Bird Commercial Farm Scenario Box - Compact */}
        <div className="bg-white rounded-2xl border border-agrid-border-strong p-6 sm:p-8 shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-7 space-y-2">
              <h3 className="font-serif text-2xl font-normal text-agrid-forest">
                10,000-bird layer farm: The impact of extreme summer heat
              </h3>
              <p className="font-sans text-xs sm:text-sm text-agrid-secondary leading-relaxed max-w-xl">
                During acute summer heat, unmonitored temperature spikes can elevate flock mortality from typical baseline levels (~3–4%) to 10–20% in severely affected sheds. Timely awareness allows caretakers to engage fans, foggers, or emergency measures before losses escalate.
              </p>
              <div className="text-[11px] font-sans text-agrid-secondary italic pt-1">
                * Illustrative scenario from field calculations (1,000 birds lost @ 2 kg × ₹150/kg live-bird value = ₹3,00,000 value at risk).
              </div>
            </div>

            <div className="lg:col-span-5 bg-agrid-warm rounded-xl p-5 border border-agrid-border space-y-2.5 font-sans text-xs">
              <div className="text-xs font-semibold text-agrid-forest uppercase tracking-wider pb-1.5 border-b border-agrid-border">
                Documented Field Parameters
              </div>
              <div className="flex justify-between py-1 border-b border-agrid-border/60">
                <span className="text-agrid-secondary">Baseline Mortality:</span>
                <span className="font-mono font-medium text-agrid-text">~3%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-agrid-border/60">
                <span className="text-amber-800 font-medium">Severe Heat Risk Mortality:</span>
                <span className="font-mono font-bold text-amber-800">10% – 20%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-agrid-border/60">
                <span className="text-agrid-secondary">Live-Bird Value Assumption:</span>
                <span className="font-mono font-medium text-agrid-text">₹300 / bird</span>
              </div>
              <div className="flex justify-between pt-1.5 text-agrid-forest font-semibold text-sm">
                <span>Value at Risk (1,000 Birds):</span>
                <span className="font-mono font-bold text-agrid-leaf">₹3,00,000 / batch</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
