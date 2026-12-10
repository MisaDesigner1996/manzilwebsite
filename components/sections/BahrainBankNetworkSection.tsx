import React from 'react';
import Image from 'next/image';
import { ROW_1_BANKS, ROW_2_BANKS } from '@/lib/data/partners';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';
import type { BankPartnerItem } from '@/types';

const BankCard: React.FC<{ bank: BankPartnerItem; isClone: boolean }> = ({
  bank,
  isClone,
}) => (
  <ModalTriggerButton
    action={{ kind: 'demo', context: `${bank.name} bank network` }}
    ariaLabel={bank.name}
    className={`w-[126px] sm:w-[236px] lg:w-[252px] h-[64px] sm:h-[114px] shrink-0 rounded-xl bg-white border border-brand-border-mid hover:border-brand-accent shadow-card-sm transition-all duration-300 ease-out hover:-translate-y-1 p-2 sm:p-4 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
      isClone ? 'pointer-events-none' : ''
    }`}
  >
    <Image
      src={bank.src}
      alt={bank.name}
      width={200}
      height={84}
      className="max-h-[40px] sm:max-h-full max-w-full w-auto h-auto object-contain select-none"
    />
  </ModalTriggerButton>
);

const BankMarqueeRow: React.FC<{
  banks: BankPartnerItem[];
  direction: 'left' | 'right';
}> = ({ banks, direction }) => (
  <div
    className={`flex w-max ${
      direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
    } group-hover/marquee:[animation-play-state:paused] will-change-transform`}
  >
    {[0, 1].map((dup) => (
      <div
        key={dup}
        aria-hidden={dup === 1}
        className="flex items-center gap-2.5 sm:gap-4 pr-2.5 sm:pr-4 shrink-0"
      >
        {banks.map((bank) => (
          <BankCard
            key={`${bank.id}-${dup}`}
            bank={bank}
            isClone={dup === 1}
          />
        ))}
      </div>
    ))}
  </div>
);

export const BahrainBankNetworkSection: React.FC = () => {
  return (
    <section
      id="bahrain-bank-network"
      className="scroll-mt-20 bg-white border-t border-brand-border py-10 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Banking Integrations"
            title="Our Bahrain bank network."
            description="Connect rent collections, HOA dues, and owner settlements across 16 leading Bahraini and regional banks."
            maxWidthClass="max-w-2xl"
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div
            className="group/marquee relative mt-7 sm:mt-12 overflow-hidden space-y-2.5 sm:space-y-4 py-1"
            aria-label="Our Bahrain bank network"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-20 z-10 bg-linear-to-r from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-20 z-10 bg-linear-to-l from-white to-transparent"
            />

            <BankMarqueeRow banks={ROW_1_BANKS} direction="left" />
            <BankMarqueeRow banks={ROW_2_BANKS} direction="right" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
