import React from 'react';
import { ArrowUpRight, Truck, LineChart, Wrench } from 'lucide-react';

interface ServicesSectionProps {
  onRequestService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onRequestService }) => {
  const services = [
    {
      icon: Truck,
      num: '01',
      title: 'Rover Deployment',
      revenue: 'One-Time Deployment',
      description: 'On-farm physical rover commissioning, aisle mapping, sensor calibration, and caretaker operational briefing.',
      value: 'Automated monitoring established without requiring manual guidance.',
      status: 'Confirmed Scope'
    },
    {
      icon: LineChart,
      num: '02',
      title: 'Monitoring & Analytics',
      revenue: 'Recurring Subscription',
      description: 'Farmer dashboard connectivity, continuous microclimate logging, cloud alert backup, and edge inference model updates.',
      value: 'Ongoing operational visibility across flock cycles.',
      status: 'Confirmed Scope • Billing Terms Require Confirmation'
    },
    {
      icon: Wrench,
      num: '03',
      title: 'Maintenance & Support',
      revenue: 'Recurring Service',
      description: 'Scheduled physical servicing, sensor recalibration, parts maintenance, and technical assistance.',
      value: 'Long-term reliability in demanding poultry shed environments.',
      status: 'Service Category Confirmed • SLA Tiers Require Confirmation'
    }
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-agrid-warm/40 border-t border-agrid-border/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
            06 / Commercial Lifecycle
          </span>
          <span className="h-px w-12 bg-agrid-border"></span>
          <span className="text-[11px] font-sans text-agrid-secondary">
            Verified Services
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.14]">
            Comprehensive farm deployment & support.
          </h2>
          <p className="font-sans text-base sm:text-lg text-agrid-secondary leading-relaxed">
            Three structured service categories outlined in the Vilai Edge commercial model to ensure successful long-term operation.
          </p>
        </div>

        {/* Asymmetrical Editorial Service Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="bg-white rounded-2xl border border-agrid-border p-8 shadow-subtle flex flex-col justify-between space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-agrid-border/60">
                    <span className="font-mono text-xs text-agrid-leaf font-semibold">
                      {svc.num} / {svc.revenue.toUpperCase()}
                    </span>
                    <Icon className="w-5 h-5 text-agrid-forest stroke-[1.5]" />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-normal text-agrid-forest mb-2">
                      {svc.title}
                    </h3>
                    <p className="font-sans text-xs text-agrid-secondary leading-relaxed mb-4">
                      {svc.description}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-agrid-warm/70 border border-agrid-border/60 text-xs font-sans text-agrid-text">
                    <span className="font-medium text-agrid-forest block text-[11px] uppercase tracking-wider mb-1">
                      Customer Value
                    </span>
                    <span className="text-agrid-secondary">{svc.value}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-agrid-border/60 space-y-3">
                  <span className="text-[10px] font-sans text-agrid-secondary block">
                    {svc.status}
                  </span>
                  <button
                    onClick={() => onRequestService(svc.title)}
                    className="w-full py-2.5 px-4 rounded-full text-xs font-sans font-medium text-agrid-forest bg-agrid-warm hover:bg-agrid-sage/50 border border-agrid-border transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Inquire About {svc.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-agrid-leaf" />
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
