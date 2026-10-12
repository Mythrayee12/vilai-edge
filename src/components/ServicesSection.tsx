import React from 'react';
import { ArrowRight, Truck, LineChart, Wrench } from 'lucide-react';

interface ServicesSectionProps {
  onRequestService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onRequestService }) => {
  const services = [
    {
      icon: Truck,
      num: '01',
      title: 'Rover Deployment',
      tagline: 'Hardware Commissioning',
      description: 'On-farm physical commissioning, aisle mapping, multi-tier sensor calibration, and caretaker operational briefing.',
      highlight: 'Turnkey automated patrol established with zero disruption to daily shed operations.'
    },
    {
      icon: LineChart,
      num: '02',
      title: 'Monitoring & Analytics',
      tagline: 'Live Fleet Telemetry',
      description: 'Continuous microclimate logging, mortality detection notifications, and regular on-device neural model updates.',
      highlight: 'Actionable flock visibility and early environmental risk warnings sent straight to your phone.'
    },
    {
      icon: Wrench,
      num: '03',
      title: 'Maintenance & Support',
      tagline: 'Field Reliability & SLA',
      description: 'Scheduled on-site mechanical servicing, optics cleaning, battery health checks, and responsive hardware replacement.',
      highlight: 'High-availability operational uptime engineered specifically for commercial layer sheds.'
    }
  ];

  return (
    <section id="services" className="py-12 lg:py-16 bg-[#F4F8F4] border-t-2 border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
            Commercial Lifecycle
          </span>
          <span className="h-px w-12 bg-[#2E8B32]/40"></span>
          <span className="text-[11px] font-sans text-[#556B5A]">
            End-to-End Operational Support
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-10 space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#103D20] leading-tight">
            Comprehensive farm deployment & lifecycle support.
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#556B5A] leading-relaxed">
            From initial shed commissioning to continuous microclimate analytics and ongoing field servicing, Vilai Edge provides an end-to-end operational framework for your farm.
          </p>
        </div>

        {/* 3 Pillars - Compact, Professional Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="bg-white rounded-2xl border border-[#CFE6D4] hover:border-[#2E8B32] p-6 shadow-subtle hover:shadow-elevated transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#CFE6D4]/70">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#2E8B32] font-bold">
                        {svc.num}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wide text-[#556B5A]">
                        {svc.tagline}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-[#F8FAF7] border border-[#CFE6D4] flex items-center justify-center text-[#103D20] group-hover:bg-[#2E8B32] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#103D20] mb-2.5">
                    {svc.title}
                  </h3>

                  <p className="font-sans text-xs text-[#556B5A] leading-relaxed mb-4">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#CFE6D4]/70 text-[11px] font-sans text-[#2E8B32] font-medium leading-relaxed">
                  {svc.highlight}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unified Action Banner */}
        <div className="bg-[#103D20] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-elevated">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#8BC34A] font-bold">
              INTEGRATED SERVICE AGREEMENT
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-white">
              Ready to explore rover deployment and service coverage?
            </h3>
            <p className="font-sans text-xs text-white/80 max-w-xl">
              All three pillars are customized to your shed dimensions, flock cycles, and operational schedule during farm onboarding.
            </p>
          </div>

          <button
            onClick={() => onRequestService('All Three Service Pillars')}
            className="px-6 py-3 rounded-full bg-[#8BC34A] text-[#103D20] font-sans font-bold text-xs hover:bg-white transition-all shadow-md shrink-0 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Inquire About Deployment</span>
            <ArrowRight className="w-4 h-4 text-[#103D20]" />
          </button>
        </div>

      </div>
    </section>
  );
};
