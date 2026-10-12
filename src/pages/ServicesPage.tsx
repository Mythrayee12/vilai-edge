import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServicesSection } from '../components/ServicesSection';
import { FaqSection } from '../components/FaqSection';

interface ServicesPageProps {
  onDiscussFarm: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onDiscussFarm }) => {
  return (
    <div className="pt-24 bg-white">
      <ScrollReveal direction="up">
        <ServicesSection onRequestService={onDiscussFarm} />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={100}>
        <FaqSection />
      </ScrollReveal>
    </div>
  );
};
