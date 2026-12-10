import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DIFFERENTIATORS } from '@/lib/data/landing';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';

export const DifferentiatorsSection: React.FC = () => {
  return (
    <section className="bg-white py-10 md:py-24 border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Why Manzil"
            title="How we're different"
            description="Built specifically for landlords, residential communities, and property teams across Bahrain and the GCC — without patching disconnected tools together."
          />

          <div className="mt-7 sm:mt-12 rounded-3xl bg-brand-surface border border-brand-border p-3.5 sm:p-8 shadow-card-sm">
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 pb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <div className="col-span-3">Area</div>
              <div className="col-span-4">Conventional Property Tools</div>
              <div className="col-span-5 text-brand-primary">With Manzil</div>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-1 px-1 md:mx-0 md:px-0 md:pb-0 md:block md:space-y-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {DIFFERENTIATORS.map((row) => (
                <Card
                  key={row.aspect}
                  surface="white"
                  hoverLift
                  className="w-[82%] max-w-[290px] shrink-0 snap-start md:w-auto md:max-w-none p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-4 items-center"
                >
                  <div className="md:col-span-3">
                    <p className="text-sm font-semibold text-ink">{row.aspect}</p>
                  </div>
                  <div className="md:col-span-4 text-xs sm:text-sm text-ink-muted">
                    <span className="md:hidden block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-0.5">
                      Conventional tools
                    </span>
                    {row.others}
                  </div>
                  <div className="md:col-span-5 flex items-start gap-2 text-xs sm:text-sm font-medium text-ink">
                    <CheckCircle2
                      className="w-4 h-4 text-brand-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{row.manzil}</span>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-5 sm:mt-8 text-center">
              <ModalTriggerButton
                action={{ kind: 'demo', context: "How we're different" }}
                variant="primary"
                size="md"
                className="px-6"
              >
                Contact us for a demo
              </ModalTriggerButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
