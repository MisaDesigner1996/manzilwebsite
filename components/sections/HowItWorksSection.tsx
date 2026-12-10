import React from 'react';
import { ONBOARDING_STEPS } from '@/lib/data/landing';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-white py-10 md:py-24 border-b border-brand-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            title="Get started in three steps."
            maxWidthClass="max-w-2xl"
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="relative mt-7 sm:mt-14">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-6 left-[16.66%] right-[16.66%] h-px bg-brand-border-mid"
            />

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {ONBOARDING_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="w-[72%] max-w-[240px] shrink-0 snap-start md:w-auto md:max-w-none group relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-surface border border-brand-border-deep flex items-center justify-center font-display text-xl sm:text-2xl font-normal text-brand-primary tabular-nums shadow-card-sm group-hover:scale-105 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                    {step.num}
                  </div>
                  <h3 className="mt-3.5 sm:mt-5 text-base font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed tracking-tight text-ink-muted max-w-xs">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
