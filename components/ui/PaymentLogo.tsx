import React from 'react';
import type { PaymentMethodId } from '@/types';

export interface PaymentLogoProps {
  id: PaymentMethodId;
}

export const PaymentLogo: React.FC<PaymentLogoProps> = ({ id }) => {
  switch (id) {
    case 'visa':
      return (
        <svg viewBox="0 0 110 38" className="h-5 sm:h-7 w-auto" aria-hidden="true">
          <path d="M8 9 L19 9 L14 14 L8 9 Z" className="fill-pay-visa-gold" />
          <text
            x="58"
            y="29"
            textAnchor="middle"
            className="fill-pay-visa-blue font-display text-[28px] font-extrabold italic tracking-tight"
          >
            VISA
          </text>
        </svg>
      );
    case 'mastercard':
      return (
        <svg viewBox="0 0 110 60" className="h-9 sm:h-12 w-auto" aria-hidden="true">
          <circle cx="40" cy="30" r="22" className="fill-pay-mc-red" />
          <circle cx="70" cy="30" r="22" className="fill-pay-mc-orange opacity-90" />
          <text
            x="55"
            y="34"
            textAnchor="middle"
            className="fill-white font-sans text-[13.5px] font-extrabold italic tracking-tight"
          >
            MasterCard
          </text>
        </svg>
      );
    case 'benefit':
      return (
        <svg viewBox="0 0 76 74" className="h-10 sm:h-13 w-auto" aria-hidden="true">
          <path
            d="M27 8 H41 C49 8 53 13 53 19 C53 23 50 26 46 28 C51 30 55 34 55 40 C55 47 49 52 40 52 H27 Z M33 14 V25 H40 C44 25 46 23 46 19.5 C46 16 44 14 40 14 Z M33 31 V46 H40 C45 46 48 43.5 48 39 C48 34 45 31 40 31 Z"
            className="fill-pay-benefit-red"
          />
          <text
            x="38"
            y="67"
            textAnchor="middle"
            className="fill-pay-benefit-red font-sans text-[12px] font-bold tracking-wide"
          >
            benefit
          </text>
        </svg>
      );
    case 'benefitpay':
      return (
        <svg viewBox="0 0 100 72" className="h-10 sm:h-13 w-auto" aria-hidden="true">
          <path
            d="M36 9 H50 C57 9 61 13.5 61 19 C61 22.5 58.5 25.5 55 27 C59.5 28.5 62.5 32.5 62.5 37.5 C62.5 43.5 57.5 48 49.5 48 H36 Z"
            className="fill-pay-bp-coral"
          />
          <path
            d="M42 15 H49.5 C53 15 55 16.8 55 19.5 C55 22 53 24 49.5 24 H42 Z M42 30 H50 C54 30 56.5 32 56.5 35.8 C56.5 39.5 54 41.8 50 41.8 H42 Z"
            className="fill-white"
          />
          <circle cx="59" cy="14" r="4" className="fill-pay-bp-purple" />
          <text
            x="50"
            y="63"
            textAnchor="middle"
            className="fill-pay-bp-purple font-sans text-[13.5px] font-bold tracking-tight"
          >
            BenefitPay
          </text>
        </svg>
      );
    case 'knet':
      return (
        <svg viewBox="0 0 92 64" className="h-9 sm:h-12 w-auto" aria-hidden="true">
          <rect x="6" y="4" width="80" height="56" rx="6" className="fill-pay-knet-blue" />
          <line x1="12" y1="18" x2="80" y2="18" className="stroke-white/75" strokeWidth="1.2" />
          <line x1="12" y1="45" x2="80" y2="45" className="stroke-white/75" strokeWidth="1.2" />
          <text
            x="46"
            y="14"
            textAnchor="middle"
            className="fill-white font-sans text-[9.5px] font-bold tracking-wide"
          >
            KNET
          </text>
          <path d="M26 22 H35 V42 H26 Z M35 32 L51 22 H62 L45 32 L63 42 H51 Z" className="fill-pay-knet-yellow" />
          <text
            x="46"
            y="56"
            textAnchor="middle"
            className="fill-white font-sans text-[10.5px] font-bold tracking-[0.28em]"
          >
            net
          </text>
        </svg>
      );
    case 'mada':
      return (
        <svg viewBox="0 0 116 48" className="h-7 sm:h-9 w-auto" aria-hidden="true">
          <rect x="4" y="10" width="38" height="11" rx="2" className="fill-pay-mada-blue" />
          <rect x="4" y="25" width="38" height="11" rx="2" className="fill-pay-mada-green" />
          <text
            x="79"
            y="22"
            textAnchor="middle"
            className="fill-ink font-sans text-[13px] font-semibold"
          >
            مدى
          </text>
          <text
            x="79"
            y="36"
            textAnchor="middle"
            className="fill-ink font-display text-[15px] font-bold tracking-tight"
          >
            mada
          </text>
        </svg>
      );
    case 'jcb':
      return (
        <svg viewBox="0 0 90 66" className="h-9 sm:h-12 w-auto" aria-hidden="true">
          <path d="M8 14 C8 8 13 4 19 4 H30 V52 C30 58 25 62 19 62 H8 Z" className="fill-pay-jcb-blue" />
          <path d="M34 14 C34 8 39 4 45 4 H56 V52 C56 58 51 62 45 62 H34 Z" className="fill-pay-jcb-red" />
          <path d="M60 14 C60 8 65 4 71 4 H82 V52 C82 58 77 62 71 62 H60 Z" className="fill-pay-jcb-green" />
          <text
            x="19"
            y="39"
            textAnchor="middle"
            className="fill-white font-display text-[18px] font-extrabold"
          >
            J
          </text>
          <text
            x="45"
            y="39"
            textAnchor="middle"
            className="fill-white font-display text-[18px] font-extrabold"
          >
            C
          </text>
          <text
            x="71"
            y="39"
            textAnchor="middle"
            className="fill-white font-display text-[18px] font-extrabold"
          >
            B
          </text>
        </svg>
      );
    case 'amex':
      return (
        <svg viewBox="0 0 96 64" className="h-9 sm:h-12 w-auto" aria-hidden="true">
          <rect x="4" y="4" width="88" height="56" rx="8" className="fill-pay-amex-blue" />
          <rect x="8" y="8" width="80" height="48" rx="5" className="fill-pay-amex-light/35" />
          <text
            x="48"
            y="29"
            textAnchor="middle"
            className="fill-white font-display text-[11px] font-extrabold tracking-wide"
          >
            AMERICAN
          </text>
          <text
            x="48"
            y="43"
            textAnchor="middle"
            className="fill-white font-display text-[11px] font-extrabold tracking-wide"
          >
            EXPRESS
          </text>
        </svg>
      );
    case 'samsung-pay':
      return (
        <svg viewBox="0 0 96 64" className="h-9 sm:h-12 w-auto" aria-hidden="true">
          <rect x="4" y="4" width="88" height="56" rx="10" className="fill-pay-samsung-navy" />
          <text
            x="48"
            y="27"
            textAnchor="middle"
            className="fill-white font-sans text-[11px] font-extrabold tracking-wider"
          >
            SAMSUNG
          </text>
          <text
            x="48"
            y="45"
            textAnchor="middle"
            className="fill-white font-display text-[16px] font-semibold tracking-tight"
          >
            pay
          </text>
        </svg>
      );
    case 'apple-pay':
      return (
        <svg viewBox="0 0 112 64" className="h-9 sm:h-12 w-auto" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="100"
            height="52"
            rx="10"
            className="fill-white stroke-ink"
            strokeWidth="2.4"
          />
          <path
            d="M39.5 22.8 C40.5 21.6 41.2 19.9 41 18.2 C39.5 18.3 37.7 19.2 36.7 20.4 C35.8 21.5 35 23.2 35.2 24.9 C36.9 25 38.5 24 39.5 22.8 Z M41.2 25.3 C38.8 25.2 36.8 26.7 35.6 26.7 C34.5 26.7 32.7 25.4 30.8 25.4 C28.3 25.5 26.1 26.9 24.8 29.1 C22.2 33.6 24.1 40.3 26.7 44 C28 45.8 29.5 47.9 31.5 47.8 C33.4 47.7 34.2 46.5 36.5 46.5 C38.8 46.5 39.5 47.8 41.5 47.7 C43.6 47.7 44.9 45.9 46.1 44 C47.6 41.8 48.2 39.7 48.2 39.6 C48.2 39.5 44.2 38 44.1 33.4 C44.1 29.5 47.3 27.6 47.4 27.5 C45.6 24.9 42.8 25.4 41.2 25.3 Z"
            className="fill-ink"
          />
          <text
            x="70"
            y="41"
            textAnchor="middle"
            className="fill-ink font-sans text-[23px] font-semibold tracking-tight"
          >
            Pay
          </text>
        </svg>
      );
  }
};
