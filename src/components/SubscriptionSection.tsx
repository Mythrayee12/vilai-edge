import React from 'react';
import { LineChart, AlertCircle, ArrowRight, ShieldCheck, Database, BellRing } from 'lucide-react';

interface SubscriptionSectionProps {
  onEnquireSubscription: () => void;
}

export const SubscriptionSection: React.FC<SubscriptionSectionProps> = ({ onEnquireSubscription }) => {
  return (
    <section className="py-20 bg-white border-t border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-pale via-white to-brand-mint/30 rounded-3xl p-8 sm:p-12 border-2 border-brand-leaf/30 shadow-card">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-brand-mint">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-mint text-brand-forest text-xs font-semibold mb-3 border border-brand-leaf/20">
                <LineChart className="w-3.5 h-3.5 text-brand-leaf" />
                <span>Monitoring & Analytics Service</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-forest">
                Platform Subscription Schedule
              </h3>
              <p className="text-sm text-charcoal-600 mt-1">
                Recurring intelligence software, dashboard connectivity, and AI model refinements.
              </p>
            </div>

            {/* Stated Price Range Badge */}
            <div className="bg-white rounded-2xl p-5 border border-brand-leaf/30 shadow-sm text-center md:text-right shrink-0">
              <div className="text-[11px] font-mono font-bold text-brand-leaf uppercase tracking-wider">
                Stated Price Range
              </div>
              <div className="text-3xl sm:text-4xl font-black text-brand-forest font-mono mt-1">
                ₹2,499 – ₹8,299
              </div>
              <div className="text-[11px] font-semibold text-charcoal-500 mt-1">
                (Varies according to farm setup & scale)
              </div>
            </div>
          </div>

          {/* Explicit Notice on Billing Period (Mandatory Requirement) */}
          <div className="my-6 p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Commercial Billing Notice: </span>
              The stated fee range of <strong>₹2,499 to ₹8,299</strong> is determined by individual farm size, number of sheds, and bird capacity. 
              <em> The official billing frequency (e.g., monthly, per flock batch, or annual cycle) is currently undergoing final commercial confirmation.</em> No unconfirmed subscription tiers are assumed.
            </div>
          </div>

          {/* Confirmed Subscription Deliverables */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
            <div className="p-4 rounded-xl bg-white border border-brand-mint shadow-xs">
              <BellRing className="w-5 h-5 text-brand-forest mb-2" />
              <div className="font-bold text-xs text-brand-forest uppercase">Live Push Alerts</div>
              <p className="text-xs text-charcoal-600 mt-1">Direct alert routing with photo evidence, timestamp, and aisle coordinates.</p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-brand-mint shadow-xs">
              <Database className="w-5 h-5 text-brand-forest mb-2" />
              <div className="font-bold text-xs text-brand-forest uppercase">Historical Telemetry</div>
              <p className="text-xs text-charcoal-600 mt-1">Storage and trend tracking for shed temperature and humidity indices.</p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-brand-mint shadow-xs">
              <ShieldCheck className="w-5 h-5 text-brand-forest mb-2" />
              <div className="font-bold text-xs text-brand-forest uppercase">AI Model Updates</div>
              <p className="text-xs text-charcoal-600 mt-1">Ongoing edge inference improvements and chicken gate filter optimisations.</p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-charcoal-500 text-center sm:text-left">
              Speak with our deployment engineering team to determine your farm's custom subscription quota.
            </div>
            <button
              onClick={onEnquireSubscription}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-brand-forest hover:bg-brand-dark transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Enquire About Subscription Terms</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
