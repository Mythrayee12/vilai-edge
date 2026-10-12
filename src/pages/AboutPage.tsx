import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { AboutSection } from '../components/AboutSection';
import { ProblemsSolved } from '../components/ProblemsSolved';
import { HowItWorks } from '../components/HowItWorks';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 bg-white">
      <ScrollReveal direction="up">
        <AboutSection />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={100}>
        <ProblemsSolved />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={150}>
        <HowItWorks />
      </ScrollReveal>
    </div>
  );
};
