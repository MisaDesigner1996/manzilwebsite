import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SolutionHubInteractive } from '@/components/sections/SolutionHubInteractive';

export const SolutionHubSection: React.FC = () => {
  return (
    <section id="solution-hub" className="bg-white pt-10 md:pt-28 pb-8 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            title="One portal for everyone who lives in, rents, or manages a building."
            description="Manzil connects the landlord, the tenant, the facility team, and the homeowner association in one shared system. Everyone sees what they need, and nothing gets lost."
            maxWidthClass="max-w-4xl"
          />
        </Reveal>

        <Reveal delayMs={80}>
          <SolutionHubInteractive />
        </Reveal>
      </div>
    </section>
  );
};
