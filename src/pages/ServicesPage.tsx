import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServicesSection } from '../components/ServicesSection';

interface ServicesPageProps {
  onDiscussFarm: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onDiscussFarm }) => {
  return (
    <div className="pt-24 bg-white">
      <ScrollReveal direction="up">
        <ServicesSection onRequestService={onDiscussFarm} />
      </ScrollReveal>
    </div>
  );
};
