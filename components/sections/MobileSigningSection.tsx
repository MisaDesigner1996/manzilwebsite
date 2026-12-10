import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { MobileSigningInteractive } from '@/components/sections/MobileSigningInteractive';

export const MobileSigningSection: React.FC = () => {
  return (
    <section className="bg-brand-surface py-10 md:py-24 border-y border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <MobileSigningInteractive />
        </Reveal>
      </div>
    </section>
  );
};
