import React from 'react';
import { TESTIMONIALS } from '@/lib/data/landing';
import { Card } from '@/components/ui/Card';
import { RatingStars } from '@/components/ui/RatingStars';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ClientPartnerLogo } from '@/components/ui/ClientPartnerLogo';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-brand-surface py-10 md:py-24 border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Customer Testimonials"
            title="Trusted across Bahrain & the GCC"
            className="mb-6 sm:mb-12"
          />

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TESTIMONIALS.map((item) => (
              <Card
                key={item.name}
                as="article"
                surface="white"
                hoverLift
                className="w-[84%] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none h-full p-4 sm:p-7 flex flex-col justify-between space-y-4 sm:space-y-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                    <RatingStars />
                    <div
                      title={item.name}
                      className="w-24 sm:w-28 shrink-0 opacity-90"
                    >
                      <ClientPartnerLogo id={item.logoId} />
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed tracking-tight text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3.5 sm:pt-4 border-t border-brand-border flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-primary text-white text-xs font-semibold flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-ink">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {item.role} · {item.location}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
