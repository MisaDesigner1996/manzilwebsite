import React from 'react';
import { BarChart3, Bell, Building2, Check, CreditCard } from 'lucide-react';
import type { HoaFeatureItem } from '@/types';
import { HOA_FEATURES } from '@/lib/data/landing';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';

const HOA_ICON_MAP = {
  card: CreditCard,
  bell: Bell,
  chart: BarChart3,
  check: Check,
  building: Building2,
} satisfies Record<HoaFeatureItem['iconKey'], React.ComponentType<{ className?: string }>>;

export const HoaSpotlightSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-brand-secondary via-brand-primary-mid to-brand-night-mid text-white py-10 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dots-white bg-size-[24px_24px] opacity-35"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 mx-auto mb-3.5 sm:mb-5 flex items-center justify-center">
              <span className="w-3 h-3 rounded-xs bg-white" />
            </div>

            <SectionHeader
              eyebrow="Built for homeowner associations"
              title="The community tools your competitors don't offer."
              description="Most property platforms stop at rent and repairs. Manzil also gives your association the tools to run the community itself."
              theme="dark"
            />

            <div className="mt-5 sm:mt-7">
              <ModalTriggerButton
                action={{ kind: 'association' }}
                variant="white"
                size="md"
              >
                Set up your association
              </ModalTriggerButton>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-7 sm:mt-14 flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {HOA_FEATURES.map((item) => {
              const Icon = HOA_ICON_MAP[item.iconKey];
              return (
                <Card
                  key={item.title}
                  as="article"
                  surface="white"
                  radius="xl"
                  hoverLift
                  className="w-[68%] max-w-[235px] shrink-0 snap-start sm:w-auto sm:max-w-none h-full p-4 sm:p-5 shadow-card-md flex flex-col justify-between"
                >
                  <div>
                    <div className="w-7 h-7 rounded-md bg-brand-tint text-brand-primary inline-flex items-center justify-center mb-3 sm:mb-4">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed tracking-tight text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
