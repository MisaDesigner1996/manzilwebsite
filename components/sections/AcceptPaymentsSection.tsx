import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PAYMENT_CARDS } from '@/lib/data/partners';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PaymentLogo } from '@/components/ui/PaymentLogo';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';

export const AcceptPaymentsSection: React.FC = () => {
  return (
    <section
      id="accept-payments"
      className="scroll-mt-20 bg-linear-to-r from-brand-lavender via-brand-surface to-brand-surface-alt py-12 md:py-24 border-t border-brand-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <SectionHeader
                title="Accept online payments from your tenants."
                description="Collect rent, association fees, and unit balances through trusted Bahrain, GCC, and international card networks."
                align="left"
              />

              <div className="pt-1">
                <ModalTriggerButton
                  action={{ kind: 'demo', context: 'Online tenant payments' }}
                  variant="dark"
                  size="lg"
                  radius="xl"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  <span>Learn More</span>
                </ModalTriggerButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3">
                {PAYMENT_CARDS.map((card) => (
                  <ModalTriggerButton
                    key={card.id}
                    action={{
                      kind: 'demo',
                      context: `${card.name} online rent & fee payments`,
                    }}
                    ariaLabel={`${card.name} online payments`}
                    className="h-16 sm:h-[84px] rounded-xl bg-white border border-brand-border hover:border-brand-accent shadow-card-sm transition-all duration-300 ease-out hover:-translate-y-1 flex items-center justify-center p-2 sm:p-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                  >
                    <PaymentLogo id={card.id} />
                  </ModalTriggerButton>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
