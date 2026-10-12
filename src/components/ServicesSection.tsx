import React from 'react';
import { ArrowRight, Truck, LineChart, Wrench, CheckCircle2 } from 'lucide-react';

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
      badge: 'Hardware Commissioning',
      description: 'On-farm physical rover commissioning, aisle mapping, sensor calibration, and caretaker operational briefing.',
      value: 'Automated monitoring established without requiring manual guidance.',
      status: 'Confirmed Scope'
    },
    {
      icon: LineChart,
      num: '02',
      title: 'Monitoring & Analytics',
      revenue: 'Recurring Subscription',
      badge: '₹2,499 – ₹8,299 Range',
      description: 'Farmer dashboard connectivity, continuous microclimate logging, cloud alert backup, and edge inference model updates.',
      value: 'Ongoing operational visibility across flock cycles.',
      status: 'Confirmed Scope • Billing Terms Require Confirmation'
    },
    {
      icon: Wrench,
      num: '03',
      title: 'Maintenance & Support',
      revenue: 'Recurring Service',
      badge: 'Field Reliability',
      description: 'Scheduled physical servicing, sensor recalibration, parts maintenance, and technical assistance.',
      value: 'Long-term reliability in demanding poultry shed environments.',
      status: 'Service Category Confirmed • SLA Tiers Require Confirmation'
    }
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-[#F4F8F4] border-t-2 border-[#CFE6D4] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-sans uppercase tracking-widest text-[#2E8B32] font-bold">
            06 / Commercial Lifecycle
          </span>
          <span className="h-px w-12 bg-[#2E8B32]/40"></span>
          <span className="text-[11px] font-sans text-[#556B5A]">
            Complete Operational Ecosystem
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#103D20] leading-[1.14]">
            Comprehensive farm deployment & support.
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#556B5A] leading-relaxed">
            From initial shed commissioning to continuous microclimate analytics and ongoing field servicing, Vilai Edge provides an end-to-end operational framework for your farm.
          </p>
        </div>

        {/* 3 Pillars of the Commercial Lifecycle */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="bg-white rounded-3xl border-2 border-[#CFE6D4] hover:border-[#2E8B32] p-8 shadow-subtle hover:shadow-elevated transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-[#CFE6D4]">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#2E8B32] font-bold">
                        PILLAR {svc.num}
                      </span>
                      <span className="text-[10px] font-sans uppercase tracking-wider text-[#103D20] bg-[#E8F5E9] px-2 py-0.5 rounded font-semibold border border-[#CFE6D4]">
                        {svc.badge}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-[#F8FAF7] border border-[#CFE6D4] flex items-center justify-center text-[#103D20] group-hover:bg-[#2E8B32] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4 stroke-[2]" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#103D20] mb-2">
                      {svc.title}
                    </h3>
                    <p className="font-sans text-xs text-[#556B5A] leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  {/* Customer Value Highlight */}
                  <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-[#CFE6D4] text-xs font-sans">
                    <div className="flex items-center gap-1.5 font-semibold text-[#103D20] text-[11px] uppercase tracking-wider mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8B32]" />
                      <span>Farm Impact</span>
                    </div>
                    <span className="text-[#556B5A] leading-relaxed">{svc.value}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#CFE6D4]">
                  <span className="text-[11px] font-mono text-[#556B5A] block">
                    {svc.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Unified Action Banner */}
        <div className="bg-white rounded-3xl border-2 border-[#2E8B32] p-8 sm:p-10 shadow-elevated flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#2E8B32] font-bold">
              END-TO-END SERVICE AGREEMENT
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#103D20]">
              Ready to explore rover deployment and service coverage?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#556B5A] max-w-xl">
              All three pillars are customized to your shed dimensions, flock cycles, and operational schedule during farm onboarding.
            </p>
          </div>

          <button
            onClick={() => onRequestService('All Three Service Pillars')}
            className="btn-primary-green px-8 py-4 rounded-full text-xs font-sans font-bold transition-all flex items-center justify-center gap-2 shadow-elevated shrink-0 cursor-pointer"
          >
            <span>Inquire About Services & Deployment</span>
            <ArrowRight className="w-4 h-4 text-[#8BC34A]" />
          </button>
        </div>

      </div>
    </section>
  );
};
