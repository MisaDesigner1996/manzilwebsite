import React from 'react';
import type { AccountingPartnerId } from '@/types';

export interface AccountingLogoProps {
  id: AccountingPartnerId;
}

export const AccountingLogo: React.FC<AccountingLogoProps> = ({ id }) => {
  switch (id) {
    case 'zoho':
      return (
        <div className="flex flex-col items-center gap-2">
          <svg width="68" height="32" viewBox="0 0 72 36" fill="none" aria-hidden="true">
            <rect
              x="6"
              y="10"
              width="13"
              height="13"
              rx="2.5"
              transform="rotate(-8 6 10)"
              className="fill-zoho-red"
            />
            <rect
              x="22"
              y="7"
              width="13"
              height="13"
              rx="2.5"
              transform="rotate(6 22 7)"
              className="fill-zoho-green"
            />
            <rect
              x="37"
              y="10"
              width="13"
              height="13"
              rx="2.5"
              transform="rotate(-5 37 10)"
              className="fill-zoho-blue"
            />
            <rect
              x="52"
              y="8"
              width="13"
              height="13"
              rx="2.5"
              transform="rotate(7 52 8)"
              className="fill-zoho-yellow"
            />
            <path
              d="M14 29 C23 25.5, 32 25.5, 36 29 C40 25.5, 49 25.5, 58 29"
              className="stroke-zoho-blue"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-xs font-semibold tracking-tight text-ink">
            Zoho Books
          </span>
        </div>
      );
    case 'tally':
      return (
        <div className="flex flex-col items-center gap-2">
          <svg width="62" height="36" viewBox="0 0 64 36" fill="none" aria-hidden="true">
            <rect x="6" y="4" width="52" height="28" rx="7" className="fill-tally-blue" />
            <path
              d="M16 12.5 H33 M24.5 12.5 V25"
              className="stroke-white"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M35 23 L42 15 L48 21"
              className="stroke-tally-orange"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-sm font-bold tracking-tight text-tally-blue">
            Tally
          </span>
        </div>
      );
    case 'xero':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
            <circle cx="26" cy="26" r="24" className="fill-xero-blue" />
            <text
              x="26"
              y="30.5"
              textAnchor="middle"
              className="fill-white font-sans text-[15px] font-bold tracking-tight"
            >
              xero
            </text>
          </svg>
          <span className="sr-only">Xero</span>
        </div>
      );
    case 'dynamics':
      return (
        <div className="flex flex-col items-center gap-2">
          <svg width="62" height="32" viewBox="0 0 64 36" fill="none" aria-hidden="true">
            <rect x="6" y="7" width="10" height="10" className="fill-ms-red" />
            <rect x="18" y="7" width="10" height="10" className="fill-ms-green" />
            <rect x="6" y="19" width="10" height="10" className="fill-ms-blue" />
            <rect x="18" y="19" width="10" height="10" className="fill-ms-yellow" />
            <path d="M35 7 L56 15 L46 21 L35 16 Z" className="fill-ms-azure" />
            <path d="M35 17 L52 23 L35 30 Z" className="fill-ms-cyan" />
          </svg>
          <span className="font-display text-xs font-semibold tracking-tight text-ink leading-tight">
            Microsoft Dynamics
          </span>
        </div>
      );
    case 'odoo':
      return (
        <div className="flex flex-col items-center gap-1">
          <svg width="94" height="36" viewBox="0 0 96 36" fill="none" aria-hidden="true">
            <circle cx="15" cy="20" r="7" className="stroke-odoo-purple" strokeWidth="3.4" />
            <circle cx="34" cy="20" r="7" className="stroke-odoo-gray" strokeWidth="3.4" />
            <path d="M41 7 V27" className="stroke-odoo-gray" strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="53" cy="20" r="7" className="stroke-odoo-gray" strokeWidth="3.4" />
            <circle cx="72" cy="20" r="7" className="stroke-odoo-gray" strokeWidth="3.4" />
          </svg>
          <span className="sr-only">Odoo</span>
        </div>
      );
    case 'oracle':
      return (
        <div className="flex flex-col items-center gap-2">
          <svg width="88" height="32" viewBox="0 0 96 36" fill="none" aria-hidden="true">
            <rect
              x="4"
              y="9"
              width="26"
              height="18"
              rx="9"
              className="stroke-oracle-red"
              strokeWidth="3.8"
            />
            <text
              x="64"
              y="22.5"
              textAnchor="middle"
              className="fill-oracle-red font-sans text-xs font-extrabold tracking-wide"
            >
              ORACLE
            </text>
          </svg>
          <span className="sr-only">Oracle</span>
        </div>
      );
  }
};
