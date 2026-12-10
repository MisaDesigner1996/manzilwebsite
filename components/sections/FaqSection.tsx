import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FaqAccordion } from '@/components/sections/FaqAccordion';

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-brand-surface py-10 md:py-24 border-t border-brand-border"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader title="Frequently asked questions" />
        </Reveal>

        <Reveal delayMs={70}>
          <FaqAccordion />
        </Reveal>
      </div>
    </section>
  );
};
