import React from 'react';
import { CheckCircle2, ShieldCheck, Clock, Eye, Layers, FileCheck } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: Clock,
      title: 'Improved Monitoring Consistency',
      description: 'Unlike manual inspections that vary with shift timings and worker fatigue, autonomous rovers follow repeatable patrol routes, providing steady and uniform coverage throughout the day.'
    },
    {
      icon: Eye,
      title: 'Earlier Awareness of Potential Risks',
      description: 'By screening birds across cage tiers continuously alongside real-time ambient microclimate metrics, farm managers detect localized heat stress or lethargy symptoms before conditions worsen.'
    },
    {
      icon: FileCheck,
      title: 'Image-Supported Actionable Alerts',
      description: 'Alerts deliver unambiguous photographic evidence with exact timestamps and cage coordinates, eliminating the ambiguity of generalized alarms and enabling rapid verification.'
    },
    {
      icon: Layers,
      title: 'Better Cross-Shed Operational Visibility',
      description: 'Farm owners and managers gain centralized visibility into shed microclimates and bird health patterns across long aisles and multiple poultry houses from a single dashboard.'
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-brand-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-mint border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-leaf" />
            <span>Farm Management Advantages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
            Transforming Daily Poultry Shed Operations
          </h2>
          <p className="text-charcoal-600 text-base sm:text-lg">
            Empowering poultry farmers with tireless aisle surveillance, early risk awareness, and verifiable proof.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="bg-brand-pale/50 rounded-2xl p-8 border border-brand-mint hover:border-brand-leaf/40 hover:bg-white hover:shadow-card transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-brand-forest border border-brand-leaf/20 flex items-center justify-center mb-5 shadow-xs">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-brand-forest mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-charcoal-600 leading-relaxed">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Responsible Disclaimer Box (avoiding guaranteed ROI or mortality reduction claims) */}
        <div className="bg-brand-pale rounded-2xl p-6 border border-brand-leaf/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-brand-leaf shrink-0" />
            <p className="text-xs text-charcoal-600">
              <strong className="text-brand-forest font-semibold">Responsible Performance Notice:</strong> Benefits represent operational advantages in screening frequency and risk transparency. Vilai Edge does not make guaranteed claims of specific percentage ROI or zero mortality, as farm outcomes depend on management protocols, nutrition, and environmental controls.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
