import React from 'react';
import { AlertTriangle, Clock, EyeOff, ShieldAlert } from 'lucide-react';

export const ProblemsSolved: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-agrid-warm/50 border-t-2 border-agrid-border relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            02 / Field Realities
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Operational Challenges & Flock Welfare
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.14]">
            Inspection challenges across dense battery aisles.
          </h2>
          <p className="font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed">
            In modern commercial poultry houses, dense housing and extensive aisle lengths create physical bottlenecks for continuous caretaker observation.
          </p>
        </div>

        {/* Feature Grid: Beautiful Poultry Watercolor Art + Field Reality Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* User's Uploaded 2nd Image: Hen & Chick Art in Crisp Border Frame */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl border-2 border-agrid-border-strong bg-white p-3 shadow-elevated overflow-hidden group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-agrid-border">
                <img
                  src="/field-realities-poultry.jpg"
                  alt="Poultry flock welfare - hen and chick watercolor artwork"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                />
                
                {/* Floating Aesthetic Tag */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-agrid-border shadow-subtle flex items-center justify-between text-xs font-sans">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-agrid-leaf"></span>
                    <span className="font-semibold text-agrid-forest">Flock Welfare Oversight</span>
                  </div>
                  <span className="text-[11px] font-mono text-agrid-secondary font-medium">Daily Screening</span>
                </div>
              </div>
            </div>

            {/* Editorial Caption under the art */}
            <p className="text-xs font-sans text-agrid-secondary mt-3 px-2 italic">
              Commercial layer operations require early observation of lethargy, panting, and water-deprivation symptoms before health issues spread.
            </p>
          </div>

          {/* Right Column: 3 Core Challenges with Crisp Green Borders */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Challenge 1 */}
            <div className="bg-white p-6 rounded-2xl border-2 border-agrid-border hover:border-agrid-leaf/60 transition-all shadow-subtle">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-agrid-sage text-agrid-forest flex items-center justify-center shrink-0 border border-agrid-border">
                  <Clock className="w-5 h-5 text-agrid-leaf" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-agrid-leaf font-bold uppercase">01 / Aisle Fatigue</span>
                  <h3 className="font-serif text-xl font-normal text-agrid-forest">
                    Manual inspection fatigue in long aisles
                  </h3>
                  <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                    Farm staff physically walk hundreds of metres of narrow aisles between battery cages multiple times daily. In high ambient heat, fatigue leads to hurried or periodic passes.
                  </p>
                </div>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="bg-white p-6 rounded-2xl border-2 border-agrid-border hover:border-agrid-leaf/60 transition-all shadow-subtle">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-agrid-sage text-agrid-forest flex items-center justify-center shrink-0 border border-agrid-border">
                  <EyeOff className="w-5 h-5 text-agrid-leaf" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-agrid-leaf font-bold uppercase">02 / Vertical Blind Spots</span>
                  <h3 className="font-serif text-xl font-normal text-agrid-forest">
                    Limited visibility across multi-tier batteries
                  </h3>
                  <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                    Dense cage batteries stack birds 3 to 4 tiers high. Caretakers walking at ground level cannot easily maintain continuous eye-level surveillance of top and bottom tiers simultaneously.
                  </p>
                </div>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="bg-white p-6 rounded-2xl border-2 border-agrid-border hover:border-agrid-leaf/60 transition-all shadow-subtle">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-agrid-sage text-agrid-forest flex items-center justify-center shrink-0 border border-agrid-border">
                  <AlertTriangle className="w-5 h-5 text-amber-700" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-amber-800 font-bold uppercase">03 / Thermal Microclimates</span>
                  <h3 className="font-serif text-xl font-normal text-agrid-forest">
                    Delayed awareness of microclimate extremes
                  </h3>
                  <p className="font-sans text-xs text-agrid-secondary leading-relaxed">
                    Localised ventilation dead-zones and rapid summer heat spikes can cause bird distress hours before a caretaker returns to inspect that specific aisle section.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Illustrative 10,000-Bird Commercial Farm Scenario Box with Crisp Borders */}
        <div className="bg-white rounded-3xl border-2 border-agrid-border-strong p-8 sm:p-10 shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-agrid-sage border border-agrid-border text-xs font-sans font-semibold text-agrid-forest">
                <ShieldAlert className="w-3.5 h-3.5 text-agrid-leaf" />
                <span>Illustrative Field Benchmark • Pitch Deck Data</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-agrid-forest">
                10,000-bird layer farm: The impact of extreme summer heat
              </h3>
              <p className="font-sans text-sm text-agrid-secondary leading-relaxed max-w-xl">
                During acute summer heat, unmonitored temperature spikes can elevate flock mortality from typical baseline levels (~3–4%) to 10–20% in severely affected sheds. Timely awareness allows caretakers to engage fans, foggers, or emergency measures before losses escalate.
              </p>
              <div className="text-[11px] font-sans text-agrid-secondary italic pt-1">
                * Illustrative scenario from field calculations (1,000 birds lost @ 2 kg × ₹150/kg live-bird value = ₹3,00,000 value at risk). Not a guarantee of specific financial savings.
              </div>
            </div>

            <div className="lg:col-span-5 bg-agrid-warm rounded-2xl p-6 border-2 border-agrid-border space-y-3 font-sans text-xs">
              <div className="text-xs font-semibold text-agrid-forest uppercase tracking-wider pb-2 border-b border-agrid-border">
                Documented Field Parameters
              </div>
              <div className="flex justify-between py-1.5 border-b border-agrid-border/60">
                <span className="text-agrid-secondary">Baseline Mortality Baseline:</span>
                <span className="font-mono font-medium text-agrid-text">~3%</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-agrid-border/60">
                <span className="text-amber-800 font-medium">Severe Heat Risk Mortality:</span>
                <span className="font-mono font-bold text-amber-800">10% – 20%</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-agrid-border/60">
                <span className="text-agrid-secondary">Live-Bird Value Assumption:</span>
                <span className="font-mono font-medium text-agrid-text">2 kg × ₹150/kg (₹300/bird)</span>
              </div>
              <div className="flex justify-between pt-2 text-agrid-forest font-semibold text-sm">
                <span>Value at Risk (1,000 Birds):</span>
                <span className="font-mono font-bold text-agrid-leaf text-base">₹3,00,000 / batch</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
