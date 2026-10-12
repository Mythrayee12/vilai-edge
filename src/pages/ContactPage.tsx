import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ContactForm } from '../components/ContactForm';

interface ContactPageProps {
  initialConfig: {
    birdCount?: string;
    shedCount?: string;
    cageTiers?: string;
    version?: string;
  };
  onOpenPrivacy: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialConfig, onOpenPrivacy }) => {
  return (
    <div className="pt-24 bg-white">
      <ScrollReveal direction="up">
        <ContactForm initialConfig={initialConfig} onOpenPrivacy={onOpenPrivacy} />
      </ScrollReveal>
    </div>
  );
};
