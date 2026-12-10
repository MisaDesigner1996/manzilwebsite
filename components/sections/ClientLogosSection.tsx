import React from 'react';
import { CLIENT_PARTNERS } from '@/lib/data/partners';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ClientPartnerLogo } from '@/components/ui/ClientPartnerLogo';

export const ClientLogosSection: React.FC = () => {
  return (
    <section className="bg-white py-9 md:py-20 border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Client Partners"
            title="Trusted by property owners and associations across the GCC and beyond"
            titleSize="md"
          />

          <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-x-8 sm:gap-y-8 items-center sm:justify-items-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CLIENT_PARTNERS.map((client) => (
              <div
                key={client.id}
                title={client.name}
                className="w-[138px] shrink-0 snap-start sm:w-full sm:max-w-[176px] opacity-85 hover:opacity-100 hover:scale-[1.04] transition-all duration-300 select-none flex justify-center"
              >
                <ClientPartnerLogo id={client.id} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
