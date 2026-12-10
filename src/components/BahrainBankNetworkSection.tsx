import React, { useState } from 'react';
import { Reveal } from './Reveal';

export interface BahrainBankNetworkSectionProps {
  onOpenDemo: (context?: string) => void;
  variant?: 'option1' | 'option2';
}

interface BankLogoItem {
  id: string;
  name: string;
  src: string;
}

const ROW_1_BANKS: BankLogoItem[] = [
  {
    id: 'ahli-united-bank',
    name: 'Ahli United Bank',
    src: '/assets/banks/ahli-united-bank.png',
  },
  {
    id: 'bmi-bank',
    name: 'BMI Bank',
    src: '/assets/banks/bmi-bank.png',
  },
  {
    id: 'bbk',
    name: 'BBK — Bank of Bahrain and Kuwait',
    src: '/assets/banks/bbk.png',
  },
  {
    id: 'citibank',
    name: 'Citibank',
    src: '/assets/banks/citibank.png',
  },
  {
    id: 'icici-bank',
    name: 'ICICI Bank',
    src: '/assets/banks/icici-bank.png',
  },
  {
    id: 'mashreq',
    name: 'Mashreq',
    src: '/assets/banks/mashreq.png',
  },
  {
    id: 'nbad',
    name: 'National Bank of Abu Dhabi',
    src: '/assets/banks/nbad.png',
  },
  {
    id: 'nbb',
    name: 'NBB — National Bank of Bahrain',
    src: '/assets/banks/nbb.png',
  },
];

const ROW_2_BANKS: BankLogoItem[] = [
  {
    id: 'credit-libanais',
    name: 'Credit Libanais',
    src: '/assets/banks/credit-libanais.png',
  },
  {
    id: 'eskan-bank',
    name: 'Eskan Bank',
    src: '/assets/banks/eskan-bank.png',
  },
  {
    id: 'future-bank',
    name: 'Future Bank',
    src: '/assets/banks/future-bank.png',
  },
  {
    id: 'bisb',
    name: 'BisB — Bahrain Islamic Bank',
    src: '/assets/banks/bisb.png',
  },
  {
    id: 'nbk',
    name: 'NBK — National Bank of Kuwait',
    src: '/assets/banks/nbk.png',
  },
  {
    id: 'standard-chartered',
    name: 'Standard Chartered',
    src: '/assets/banks/standard-chartered.png',
  },
  {
    id: 'ithmaar-bank',
    name: 'Ithmaar Bank',
    src: '/assets/banks/ithmaar-bank.png',
  },
  {
    id: 'ubl',
    name: 'UBL — United Bank Limited',
    src: '/assets/banks/ubl.png',
  },
];

export const BahrainBankNetworkSection: React.FC<
  BahrainBankNetworkSectionProps
> = ({ onOpenDemo, variant = 'option1' }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isOption2 = variant === 'option2';

  const renderBankCard = (bank: BankLogoItem, isClone: boolean) => {
    const hasFailed = failedImages[bank.id];
    return (
      <button
        key={`${bank.id}-${isClone ? 'clone' : 'orig'}`}
        type="button"
        tabIndex={isClone ? -1 : undefined}
        onClick={() => onOpenDemo(`${bank.name} bank network`)}
        aria-label={bank.name}
        className="w-[200px] sm:w-[236px] lg:w-[252px] h-[104px] sm:h-[114px] shrink-0 rounded-xl bg-white border border-[#E6E2EE] hover:border-[#C5B7E3] shadow-ref-sm hover-lift p-3 sm:p-4 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
      >
        {hasFailed ? (
          <span className="text-xs font-semibold text-[#3A1F72] text-center px-2">
            {bank.name}
          </span>
        ) : (
          <img
            src={bank.src}
            alt={bank.name}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({
                ...prev,
                [bank.id]: true,
              }))
            }
            className="max-h-full max-w-full w-auto h-auto object-contain select-none"
          />
        )}
      </button>
    );
  };

  return (
    <section
      id={isOption2 ? 'opt2-bahrain-banks' : 'bahrain-bank-network'}
      className={`scroll-mt-20 bg-white border-t border-[#ECE8F4] ${
        isOption2 ? 'font-sendr py-16 md:py-24' : 'py-10 md:py-24'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-2.5">
              Banking Integrations
            </p>
            <h2
              className={
                isOption2
                  ? 'text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]'
                  : 'font-display text-[clamp(1.6rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]'
              }
              style={{ textWrap: 'balance' }}
            >
              Our Bahrain bank network.
            </h2>
            <p
              className={
                isOption2
                  ? 'mt-3 text-[15px] leading-[1.6] text-[#5E5B6B]'
                  : 'mt-3.5 sm:mt-4 text-[14.5px] sm:text-[17px] font-normal leading-[1.5] tracking-[-0.015em] text-[#666472]'
              }
            >
              Connect rent collections, HOA dues, and owner settlements across
              16 leading Bahraini and regional banks.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div
            className="marquee-wrapper relative mt-8 sm:mt-12 overflow-hidden space-y-4 py-1"
            aria-label="Our Bahrain bank network"
          >
            {/* Subtle edge fade masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-white to-transparent"
            />

            {/* Row 1: Continuously animated left scroll */}
            <div className="flex w-max animate-marquee-left">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4 shrink-0"
                >
                  {ROW_1_BANKS.map((bank) => renderBankCard(bank, dup === 1))}
                </div>
              ))}
            </div>

            {/* Row 2: Continuously animated right scroll */}
            <div className="flex w-max animate-marquee-right">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4 shrink-0"
                >
                  {ROW_2_BANKS.map((bank) => renderBankCard(bank, dup === 1))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
