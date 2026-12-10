import React from 'react';
import { PRICING_PLANS } from '@/lib/data/landing';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';

export const PricingSection: React.FC = () => {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-brand-surface py-10 md:py-24 border-y border-brand-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            title="Simple pricing that grows with your community."
            description="Choose a plan based on the number of units and associations you manage."
            maxWidthClass="max-w-2xl"
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6 max-w-5xl items-stretch [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PRICING_PLANS.map((plan) => (
              <Card
                key={plan.name}
                as="article"
                surface={plan.popular ? 'night' : 'white'}
                hoverLift
                className="w-[78%] max-w-[275px] shrink-0 snap-start md:w-auto md:max-w-none h-full p-5 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-6">
                    <h3
                      className={`text-sm font-semibold tracking-tight ${
                        plan.popular ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <Badge variant="white" className="text-[10.5px] whitespace-nowrap">
                        Most popular
                      </Badge>
                    )}
                  </div>

                  <div className="mt-3.5 sm:mt-4 flex items-baseline gap-1.5">
                    <span
                      className={`font-display text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums ${
                        plan.popular ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span
                        className={`text-sm font-medium ${
                          plan.popular ? 'text-white/75' : 'text-ink-muted'
                        }`}
                      >
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 sm:mt-2.5 text-xs sm:text-sm leading-relaxed tracking-tight ${
                      plan.popular ? 'text-white/75' : 'text-ink-muted'
                    }`}
                  >
                    {plan.units}
                  </p>
                </div>

                <div className="mt-5 sm:mt-7 pt-3.5 sm:pt-4 border-t border-current/10">
                  <ModalTriggerButton
                    action={
                      plan.custom
                        ? { kind: 'contact' }
                        : { kind: 'demo', context: `${plan.name} (${plan.price})` }
                    }
                    variant={plan.popular ? 'white' : 'primary'}
                    size="none"
                    className="w-full h-10 px-4 text-sm"
                  >
                    {plan.ctaLabel}
                  </ModalTriggerButton>
                </div>
              </Card>
            ))}
          </div>
        </Reveal>

        <p className="mt-7 text-center text-xs font-medium tracking-tight text-ink-muted">
          Every plan includes the HOA module.
        </p>
      </div>
    </section>
  );
};
