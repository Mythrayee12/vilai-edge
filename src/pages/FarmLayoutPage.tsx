import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { FarmConfigurator } from '../components/FarmConfigurator';

interface FarmLayoutPageProps {
  onDiscussFarmRequirements: (configSummary: {
    birdCount: string;
    shedCount: string;
    cageTiers: string;
    version: string;
  }) => void;
}

export const FarmLayoutPage: React.FC<FarmLayoutPageProps> = ({ onDiscussFarmRequirements }) => {
  return (
    <div className="pt-24 pb-12 bg-white">
      <ScrollReveal direction="up">
        <FarmConfigurator onDiscussRequirements={onDiscussFarmRequirements} />
      </ScrollReveal>
    </div>
  );
};
