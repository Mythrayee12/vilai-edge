import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { PricingSection } from '../components/PricingSection';
import { FarmConfigurator } from '../components/FarmConfigurator';

interface ConfigurationsPageProps {
  onDiscussFarm: (tier?: string) => void;
  onDiscussFarmRequirements: (configSummary: {
    birdCount: string;
    shedCount: string;
    cageTiers: string;
    version: string;
  }) => void;
}

export const ConfigurationsPage: React.FC<ConfigurationsPageProps> = ({
  onDiscussFarm,
  onDiscussFarmRequirements,
}) => {
  return (
    <div className="pt-24 bg-white">
      {/* Configurations Overview */}
      <ScrollReveal direction="up">
        <PricingSection onRequestQuote={onDiscussFarm} />
      </ScrollReveal>

      {/* Interactive Farm Sizing Configurator */}
      <ScrollReveal direction="up" delay={100}>
        <FarmConfigurator onDiscussRequirements={onDiscussFarmRequirements} />
      </ScrollReveal>
    </div>
  );
};
