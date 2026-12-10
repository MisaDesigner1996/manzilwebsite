import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { ProblemSolutionInteractive } from '@/components/sections/ProblemSolutionInteractive';

export const ProblemSection: React.FC = () => {
  return (
    <section className="bg-brand-surface border-y border-brand-border py-10 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <ProblemSolutionInteractive />
        </Reveal>
      </div>
    </section>
  );
};
