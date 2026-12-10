import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ACCOUNTING_MARQUEE_COLUMNS,
  ACCOUNTING_PARTNERS_LIST,
} from '@/lib/data/partners';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';
import { AccountingLogo } from '@/components/ui/AccountingLogo';

export const AccountingIntegrationsSection: React.FC = () => {
  return (
    <section className="bg-white py-9 md:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 text-left">
              <SectionHeader
                eyebrow="Accounting Integrations"
                title="Plugs into the accounting software you already use"
                description="Manzil integrates directly with your finance stack so rent invoices, HOA assessments, and owner ledgers sync automatically in BHD and multi-currency accounts."
                align="left"
              />

              <div className="mt-6 sm:mt-7">
                <ModalTriggerButton
                  action={{ kind: 'demo' }}
                  className="group max-w-full inline-flex items-center gap-2 sm:gap-2.5 p-1.5 rounded-full border border-brand-primary/35 bg-white hover:border-brand-primary shadow-card-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-brand-primary group-hover:bg-brand-primary-hover text-white text-xs sm:text-sm font-medium tracking-tight transition-colors whitespace-nowrap">
                    Discover Our Integrations
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-night text-white inline-flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </ModalTriggerButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {ACCOUNTING_PARTNERS_LIST.map((item) => (
                  <div
                    key={item.name}
                    aria-label={`${item.name} integrates with Manzil`}
                    className="w-[44%] min-w-[144px] max-w-[172px] shrink-0 snap-start h-24 rounded-2xl bg-white border border-brand-border shadow-tile-sm flex items-center justify-center p-3 text-center overflow-hidden"
                  >
                    <div className="max-w-full scale-[0.86]">
                      <AccountingLogo id={item.id} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden md:block relative h-[430px] overflow-hidden group/marquee">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-linear-to-b from-white to-transparent z-10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-white to-transparent z-10"
                />

                <div className="grid grid-cols-3 gap-4 lg:gap-5 px-1">
                  {ACCOUNTING_MARQUEE_COLUMNS.map((column) => (
                    <div key={column.id} className={column.offsetClass}>
                      <div
                        className={`${
                          column.direction === 'down'
                            ? 'animate-marquee-down'
                            : 'animate-marquee-up'
                        } group-hover/marquee:[animation-play-state:paused] flex flex-col gap-4 lg:gap-5 pb-4 lg:pb-5 will-change-transform`}
                      >
                        {[...column.items, ...column.items].map((item, idx) => (
                          <div
                            key={`${column.id}-${item.id}-${idx}`}
                            title={`${item.name} — Integrates with Manzil`}
                            className="h-[154px] rounded-2xl bg-white border border-brand-border shadow-tile-md flex items-center justify-center p-5 text-center shrink-0 hover:border-brand-accent transition-colors"
                          >
                            <AccountingLogo id={item.id} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
