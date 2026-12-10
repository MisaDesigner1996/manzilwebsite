import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export interface AcceptPaymentsSectionProps {
  onOpenDemo: (context?: string) => void;
  variant?: 'option1' | 'option2';
}

interface PaymentCardItem {
  id: string;
  name: string;
  src: string;
}

const PAYMENT_CARDS: PaymentCardItem[] = [
  {
    id: 'visa',
    name: 'Visa',
    src: '/assets/payments/visa.png',
  },
  {
    id: 'mastercard',
    name: 'MasterCard',
    src: '/assets/payments/mastercard.png',
  },
  {
    id: 'benefit',
    name: 'BENEFIT',
    src: '/assets/payments/benefit.png',
  },
  {
    id: 'benefitpay',
    name: 'BenefitPay',
    src: '/assets/payments/benefitpay.png',
  },
  {
    id: 'knet',
    name: 'KNET',
    src: '/assets/payments/knet.png',
  },
  {
    id: 'mada',
    name: 'mada',
    src: '/assets/payments/mada.png',
  },
  {
    id: 'jcb',
    name: 'JCB',
    src: '/assets/payments/jcb.png',
  },
  {
    id: 'amex',
    name: 'American Express',
    src: '/assets/payments/amex.png',
  },
  {
    id: 'samsung-pay',
    name: 'Samsung Pay',
    src: '/assets/payments/samsung-pay.png',
  },
  {
    id: 'apple-pay',
    name: 'Apple Pay',
    src: '/assets/payments/apple-pay.png',
  },
];

export const AcceptPaymentsSection: React.FC<AcceptPaymentsSectionProps> = ({
  onOpenDemo,
  variant = 'option1',
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isOption2 = variant === 'option2';

  return (
    <section
      id={isOption2 ? 'opt2-accept-payments' : 'accept-payments'}
      className={`scroll-mt-20 bg-[linear-gradient(105deg,#EAE8F2_0%,#F4F2F8_48%,#FAFAFC_100%)] ${
        isOption2
          ? 'font-sendr py-16 md:py-24'
          : 'py-12 md:py-24 border-t border-[#ECE8F4]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Heading, Supporting Copy & Learn More Button */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <h2
                className={
                  isOption2
                    ? 'text-[clamp(1.85rem,3.4vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]'
                    : 'font-display text-[clamp(1.65rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]'
                }
                style={{ textWrap: 'balance' }}
              >
                Accept online payments from your tenants.
              </h2>

              <p
                className={
                  isOption2
                    ? 'text-[15px] leading-[1.6] text-[#5E5B6B] max-w-md'
                    : 'text-[15px] sm:text-[15.5px] leading-[1.55] tracking-[-0.01em] text-[#666472] max-w-md'
                }
              >
                Collect rent, association fees, and unit balances through trusted
                Bahrain, GCC, and international card networks.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDemo('Online tenant payments')}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#1E1040] hover:bg-[#3A1F72] text-white text-[13.5px] font-medium tracking-[-0.01em] shadow-ref-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  <span>Learn More</span>
                </button>
              </div>
            </div>

            {/* Right Column: Clean 5x2 Grid of Separate White Logo Boxes */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {PAYMENT_CARDS.map((card) => {
                  const hasFailed = failedImages[card.id];
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() =>
                        onOpenDemo(`${card.name} online rent & fee payments`)
                      }
                      aria-label={`${card.name} online payments`}
                      className="h-[78px] sm:h-[84px] rounded-xl bg-white border border-[#ECE8F4] hover:border-[#C5B7E3] shadow-ref-sm hover-lift flex items-center justify-center p-2.5 sm:p-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
                    >
                      {hasFailed ? (
                        <span className="text-[11px] font-semibold text-[#3A1F72] text-center">
                          {card.name}
                        </span>
                      ) : (
                        <img
                          src={card.src}
                          alt={card.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [card.id]: true,
                            }))
                          }
                          className="max-h-[48px] sm:max-h-[52px] max-w-[88%] w-auto h-auto object-contain select-none"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
