import React from 'react';
import { Truck, LineChart, Wrench, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onRequestService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onRequestService }) => {
  const services = [
    {
      icon: Truck,
      title: '1. Rover Deployment',
      revenueType: 'One-Time / Deployment Revenue',
      pricingStatus: 'Basic: ₹50,000 | Advanced: ₹80,000',
      whatCustomerGets: 'AI-powered monitoring rover, sensor package, on-farm physical calibration, aisle mapping, and initial operator onboarding.',
      customerValue: 'Automated monitoring across the shed, eliminating constant manual walks and establishing regular patrol baseline.',
      confirmationStatus: 'Confirmed Scope',
      statusType: 'confirmed'
    },
    {
      icon: LineChart,
      title: '2. Monitoring & Analytics',
      revenueType: 'Recurring Platform Subscription',
      pricingStatus: '₹2,499 – ₹8,299 (Varies according to farm setup)',
      whatCustomerGets: 'Live farmer dashboard access, real-time location-aware alerts, cloud backup of verified alerts, and periodic AI model updates.',
      customerValue: 'Continuous flock visibility, early risk alerts, and historical thermal & humidity logs across batches.',
      confirmationStatus: 'Confirmed Scope • Billing Period Requires Commercial Confirmation',
      statusType: 'partial'
    },
    {
      icon: Wrench,
      title: '3. Maintenance & Support',
      revenueType: 'Recurring Service Revenue',
      pricingStatus: 'Custom SLA Packages (Requires Confirmation)',
      whatCustomerGets: 'Routine hardware inspection, sensor calibration, replacement parts servicing, firmware maintenance, and dedicated technical helpdesk.',
      customerValue: 'Reliable long-term operation, minimal downtime in demanding poultry shed conditions, and extended rover longevity.',
      confirmationStatus: 'Service Structure Confirmed • Tier Pricing Requires Confirmation',
      statusType: 'partial'
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-pale/40 border-t border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-leaf" />
            <span>Complete Deployment Lifecycle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Vilai Edge Services & Solutions
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            A comprehensive, three-pillar service model supporting commercial poultry farms from initial deployment to long-term operational analytics.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((svc) => {
            const Icon = svc.icon;
            const isConfirmed = svc.statusType === 'confirmed';

            return (
              <div
                key={svc.title}
                className="bg-white rounded-3xl p-8 shadow-card border border-brand-mint hover:border-brand-leaf/50 hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-mint text-brand-forest flex items-center justify-center border border-brand-leaf/20">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-forest bg-brand-pale px-2.5 py-1 rounded border border-brand-mint">
                      {svc.revenueType}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-brand-forest mb-2">
                    {svc.title}
                  </h3>

                  <div className="p-2.5 rounded-lg bg-brand-pale/70 border border-brand-mint text-xs font-mono font-semibold text-brand-forest mb-5">
                    {svc.pricingStatus}
                  </div>

                  {/* What Customer Gets */}
                  <div className="space-y-4 text-xs sm:text-sm">
                    <div>
                      <div className="font-bold text-brand-forest uppercase text-[11px] tracking-wider mb-1">
                        What Customer Gets:
                      </div>
                      <p className="text-charcoal-600 leading-relaxed">
                        {svc.whatCustomerGets}
                      </p>
                    </div>

                    <div>
                      <div className="font-bold text-brand-forest uppercase text-[11px] tracking-wider mb-1">
                        Customer Value:
                      </div>
                      <p className="text-charcoal-600 leading-relaxed">
                        {svc.customerValue}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-pale space-y-4">
                  {/* Status Banner */}
                  <div className="flex items-start gap-1.5 text-[11px]">
                    {isConfirmed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <span className={isConfirmed ? 'text-emerald-800 font-medium' : 'text-amber-800 font-medium'}>
                      {svc.confirmationStatus}
                    </span>
                  </div>

                  <button
                    onClick={() => onRequestService(svc.title)}
                    className="w-full py-2.5 px-3 rounded-lg text-xs font-semibold text-brand-forest bg-brand-mint hover:bg-brand-leaf/20 border border-brand-leaf/30 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Enquire About {svc.title.split('. ')[1]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
