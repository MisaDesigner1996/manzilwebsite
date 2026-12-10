import React from 'react';
import Image from 'next/image';
import { TRUST_BADGES } from '@/lib/data/landing';
import { SOCIAL_PARTNER_IDS } from '@/lib/data/partners';
import { Reveal } from '@/components/ui/Reveal';
import { RatingStars } from '@/components/ui/RatingStars';
import { ClientPartnerLogo } from '@/components/ui/ClientPartnerLogo';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';

export const SocialProofSection: React.FC = () => {
  return (
    <section className="bg-white py-10 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <RatingStars label="4.9 / 5 across portfolios" />

              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-ink text-balance">
                Trusted by landlords and associations across Bahrain &amp; GCC.
              </h2>

              <ModalTriggerButton
                action={{ kind: 'demo', context: 'Customer stories walkthrough' }}
                variant="link"
                size="none"
                className="text-sm"
              >
                <span>Read customer stories</span>
                <span aria-hidden="true">→</span>
              </ModalTriggerButton>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-4 sm:gap-3 pt-1 sm:pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {SOCIAL_PARTNER_IDS.map((partnerId) => (
                  <div
                    key={partnerId}
                    className="w-[118px] shrink-0 snap-start sm:w-auto min-h-[54px] sm:min-h-[64px] rounded-xl bg-brand-surface/75 border border-brand-border px-2 py-2 sm:py-2.5 flex items-center justify-center hover:border-brand-accent transition-all duration-300 ease-out hover:-translate-y-1"
                  >
                    <div className="w-full max-w-[112px] sm:max-w-[120px]">
                      <ClientPartnerLogo id={partnerId} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 sm:pt-3 grid grid-cols-2 sm:flex sm:flex-wrap items-stretch gap-2.5 sm:gap-3">
                {TRUST_BADGES.map((badge) => (
                  <div
                    key={badge.label}
                    className="rounded-lg bg-brand-surface-alt border border-brand-border-mid px-3 py-2 text-center min-w-0 sm:min-w-[106px]"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-primary">
                      {badge.tag}
                    </p>
                    <p className="text-[11px] font-semibold text-ink mt-0.5">
                      {badge.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative pr-0 sm:pr-4 pb-0 sm:pb-3">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-3 right-0 bottom-3 left-6 rounded-2xl bg-brand-tint-alt border border-brand-border-deep"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-1.5 right-2 bottom-1.5 left-3 rounded-2xl bg-brand-surface-alt border border-brand-border-mid"
                />

                <div className="relative rounded-2xl overflow-hidden border border-brand-border-deep bg-white shadow-card-lg">
                  <Image
                    src="/images/manzil-community-courtyard.jpg"
                    alt="Contemporary residential building and landscaped community courtyard in the GCC"
                    width={960}
                    height={720}
                    className="w-full aspect-16/10 sm:aspect-4/3 object-cover"
                  />

                  <div className="p-4 sm:p-6 bg-white border-t border-brand-border space-y-2.5">
                    <p className="text-sm font-medium leading-snug tracking-tight text-ink">
                      How Seef Towers HOA unified rent, maintenance, and
                      community fees in 2 weeks
                    </p>
                    <ModalTriggerButton
                      action={{ kind: 'demo', context: 'Case study walkthrough' }}
                      variant="link"
                      size="none"
                      className="text-xs font-semibold gap-1"
                    >
                      <span>Book a Demo</span>
                      <span aria-hidden="true">→</span>
                    </ModalTriggerButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
