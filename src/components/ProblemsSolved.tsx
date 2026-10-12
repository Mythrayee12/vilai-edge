import React from 'react';

export const ProblemsSolved: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-agrid-warm/40 border-t border-agrid-border/70 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            02 / Field Realities
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Operational Challenges
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.14]">
            Inspection challenges across long battery aisles.
          </h2>
          <p className="font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed">
            In modern commercial poultry houses, dense housing and extensive aisle lengths create physical bottlenecks for continuous caretaker observation.
          </p>
        </div>

        {/* Asymmetric 3-Part Editorial Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Challenge 1 */}
          <div className="lg:col-span-4 bg-white p-8 rounded-2xl border border-agrid-border shadow-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-mono text-agrid-leaf font-semibold">01 / AISLE DYNAMICS</span>
              <h3 className="font-serif text-2xl font-normal text-agrid-forest">
                Manual inspection fatigue in long aisles
              </h3>
              <p className="font-sans text-sm text-agrid-secondary leading-relaxed">
                Farm staff must physically walk hundreds of metres of narrow aisles between battery cages multiple times daily. In high ambient heat, fatigue leads to hurried or periodic passes.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-agrid-border/60 text-xs font-sans text-agrid-text font-medium">
              Feather Vision solution: Consistent autonomous aisle traversal.
            </div>
          </div>

          {/* Challenge 2 */}
          <div className="lg:col-span-4 bg-white p-8 rounded-2xl border border-agrid-border shadow-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-mono text-agrid-leaf font-semibold">02 / VERTICAL VISIBILITY</span>
              <h3 className="font-serif text-2xl font-normal text-agrid-forest">
                Limited visibility across multi-tier batteries
              </h3>
              <p className="font-sans text-sm text-agrid-secondary leading-relaxed">
                Dense cage batteries stack birds 3 to 4 tiers high. Caretakers at ground level cannot easily maintain eye-level surveillance of upper or bottom tiers simultaneously.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-agrid-border/60 text-xs font-sans text-agrid-text font-medium">
              Feather Vision solution: Multi-tier continuous optical screening.
            </div>
          </div>

          {/* Challenge 3 */}
          <div className="lg:col-span-4 bg-white p-8 rounded-2xl border border-agrid-border shadow-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-mono text-agrid-leaf font-semibold">03 / AMBIENT SURVEILLANCE</span>
              <h3 className="font-serif text-2xl font-normal text-agrid-forest">
                Delayed awareness of microclimate extremes
              </h3>
              <p className="font-sans text-sm text-agrid-secondary leading-relaxed">
                Localised ventilation dead-zones and rapid summer heat spikes can cause bird lethargy or panting hours before a caretaker returns to that specific aisle section.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-agrid-border/60 text-xs font-sans text-agrid-text font-medium">
              Feather Vision solution: Integrated digital temp & humidity telemetry.
            </div>
          </div>

        </div>

        {/* Illustrative 10,000-Bird Commercial Case (Carefully framed as illustrative, not guaranteed) */}
        <div className="bg-white rounded-2xl border border-agrid-border p-8 sm:p-10 shadow-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
                Illustrative Farm Scenario • Pitch Deck Benchmark
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-agrid-forest">
                10,000-bird layer farm: The impact of extreme summer heat
              </h3>
              <p className="font-sans text-sm text-agrid-secondary leading-relaxed max-w-xl">
                During acute summer heat, unmonitored temperature spikes can elevate flock mortality from typical baseline levels (~3–4%) to 10–20% in severely affected sheds. Timely awareness allows caretakers to engage fans, foggers, or emergency measures before losses escalate.
              </p>
              <div className="text-[11px] font-sans text-agrid-secondary italic pt-1">
                * Illustrative scenario from field calculations (1,000 birds at 2 kg × ₹150/kg = ₹3,00,000 value at risk). Not a guarantee of specific financial savings.
              </div>
            </div>

            <div className="lg:col-span-5 bg-agrid-warm/80 rounded-xl p-6 border border-agrid-border/70 space-y-3 font-sans text-xs">
              <div className="text-xs font-medium text-agrid-forest uppercase tracking-wider pb-2 border-b border-agrid-border/60">
                Documented Field Parameters
              </div>
              <div className="flex justify-between py-1 border-b border-agrid-border/40">
                <span className="text-agrid-secondary">Baseline Mortality Baseline:</span>
                <span className="font-mono font-medium text-agrid-text">~3%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-agrid-border/40">
                <span className="text-agrid-secondary">Severe Heat Risk Mortality:</span>
                <span className="font-mono font-medium text-amber-800">10% – 20%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-agrid-border/40">
                <span className="text-agrid-secondary">Live-Bird Value Assumption:</span>
                <span className="font-mono font-medium text-agrid-text">2 kg × ₹150/kg (₹300/bird)</span>
              </div>
              <div className="flex justify-between pt-2 text-agrid-forest font-medium">
                <span>Value at Risk (1,000 Birds):</span>
                <span className="font-mono text-sm font-semibold">₹3,00,000 / batch</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
