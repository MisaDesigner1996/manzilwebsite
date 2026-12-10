import React from 'react';
import { HERO_STATS } from '@/lib/data/landing';
import { Reveal } from '@/components/ui/Reveal';

export const StatsSection: React.FC = () => {
  return (
    <section className="bg-white py-7 md:py-14 border-b border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-8 text-ink">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center transition-transform duration-300 ease-out hover:-translate-y-1 rounded-xl py-1.5 sm:py-2 px-2 sm:px-3"
              >
                <span
                  className={`font-display text-lg sm:text-3xl font-semibold tracking-tight tabular-nums whitespace-nowrap ${
                    stat.accent ? 'text-brand-primary' : 'text-ink'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="mt-1 text-xs sm:text-sm font-medium tracking-tight text-ink-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-5 sm:mt-7 sm:pt-6 border-t border-brand-border space-y-2">
            <p className="text-xs sm:text-sm font-semibold tracking-tight text-brand-primary">
              Integrates with Zoho Books · Tally · Xero · Microsoft Dynamics ·
              Odoo · Oracle
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium tracking-tight text-ink-muted">
              <span>Built for Bahrain &amp; GCC</span>
              <span aria-hidden="true">·</span>
              <span>Arabic and English</span>
              <span aria-hidden="true">·</span>
              <span>Data protected under PDPL</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
