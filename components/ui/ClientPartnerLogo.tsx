import React from 'react';
import type { ClientPartnerId } from '@/types';

export interface ClientPartnerLogoProps {
  id: ClientPartnerId;
}

export const ClientPartnerLogo: React.FC<ClientPartnerLogoProps> = ({ id }) => {
  switch (id) {
    case 'al-noor':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Al Noor Properties logo"
        >
          <path d="M22 6L37 19V40H7V19L22 6Z" className="fill-brand-primary" />
          <path d="M22 14L30 22V40H14V22L22 14Z" className="fill-white" />
          <circle cx="22" cy="24" r="3.5" className="fill-brand-secondary" />
          <text
            x="46"
            y="23"
            className="fill-brand-night font-display text-sm font-bold tracking-wider"
          >
            AL NOOR
          </text>
          <text
            x="46"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            PROPERTIES
          </text>
        </svg>
      );
    case 'dar-al-salam':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Dar Al Salam logo"
        >
          <path
            d="M8 38V21C8 13.268 14.268 7 22 7C29.732 7 36 13.268 36 21V38H28V22C28 18.686 25.314 16 22 16C18.686 16 16 18.686 16 22V38H8Z"
            className="fill-brand-night"
          />
          <circle cx="22" cy="25" r="3.2" className="fill-brand-secondary" />
          <text
            x="45"
            y="24"
            className="fill-brand-night font-serif text-[15.5px] font-bold tracking-tight"
          >
            Dar Al Salam
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8px] font-semibold tracking-widest"
          >
            REAL ESTATE GROUP
          </text>
        </svg>
      );
    case 'bayt-al-manama':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Bayt Al Manama logo"
        >
          <rect x="8" y="8" width="11" height="30" rx="1.5" className="fill-brand-primary" />
          <rect x="22" y="15" width="11" height="23" rx="1.5" className="fill-brand-secondary" />
          <rect x="12" y="13" width="3" height="19" className="fill-white/85" />
          <text
            x="42"
            y="22"
            className="fill-brand-night font-display text-sm font-extrabold tracking-wide"
          >
            BAYT
          </text>
          <text
            x="42"
            y="36"
            className="fill-brand-primary font-display text-[10.5px] font-semibold tracking-wider"
          >
            AL MANAMA
          </text>
        </svg>
      );
    case 'qasr-holdings':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Qasr Holdings logo"
        >
          <path d="M8 38V11L15 17L22 8L29 17L36 11V38H8Z" className="fill-brand-night" />
          <rect x="17" y="25" width="10" height="13" className="fill-white" />
          <text
            x="45"
            y="24"
            className="fill-brand-night font-display text-base font-extrabold tracking-widest"
          >
            QASR
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            HOLDINGS
          </text>
        </svg>
      );
    case 'al-reem':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Al Reem Estates logo"
        >
          <circle cx="22" cy="23" r="15" className="fill-brand-primary" />
          <path
            d="M11 26C15 21.5 19 21.5 22 25C25 28.5 29 28.5 33 24V31C29 34 24 34 21 31C18 28 14 28 11 31V26Z"
            className="fill-white"
          />
          <circle cx="25" cy="16" r="3" className="fill-brand-accent-muted" />
          <text
            x="45"
            y="23"
            className="fill-brand-night font-display text-sm font-bold tracking-tight"
          >
            Al Reem
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            ESTATES
          </text>
        </svg>
      );
    case 'seri-murni':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Seri Murni Realty logo"
        >
          <polygon points="22,7 37,20 31,20 22,12 13,20 7,20" className="fill-brand-primary" />
          <rect x="12" y="22" width="20" height="16" rx="2" className="fill-brand-secondary" />
          <rect x="19" y="27" width="6" height="11" className="fill-white" />
          <text
            x="45"
            y="23"
            className="fill-brand-night font-display text-[13.5px] font-bold tracking-tight"
          >
            SERI MURNI
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            REALTY
          </text>
        </svg>
      );
    case 'kuala-heights':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Kuala Heights logo"
        >
          <polygon points="15,7 22,38 8,38" className="fill-brand-night" />
          <polygon points="29,11 36,38 22,38" className="fill-brand-secondary" />
          <rect x="17" y="24" width="10" height="2.5" className="fill-white" />
          <text
            x="45"
            y="23"
            className="fill-brand-night font-display text-[15px] font-extrabold tracking-wide"
          >
            KUALA
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            HEIGHTS
          </text>
        </svg>
      );
    case 'nusantara':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Nusantara Living logo"
        >
          <rect
            x="22"
            y="7"
            width="22"
            height="22"
            rx="4"
            transform="rotate(45 22 7)"
            className="fill-brand-primary"
          />
          <rect
            x="22"
            y="15"
            width="10.5"
            height="10.5"
            rx="1.5"
            transform="rotate(45 22 15)"
            className="fill-white"
          />
          <text
            x="45"
            y="23"
            className="fill-brand-night font-display text-[13.5px] font-bold tracking-tight"
          >
            Nusantara
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            LIVING
          </text>
        </svg>
      );
    case 'lagoon-estates':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Lagoon Estates logo"
        >
          <circle cx="22" cy="19" r="10" className="fill-brand-secondary" />
          <path
            d="M7 27C11.5 23.5 16.5 23.5 22 27C27.5 30.5 32.5 30.5 37 27V37H7V27Z"
            className="fill-brand-night"
          />
          <text
            x="45"
            y="23"
            className="fill-brand-night font-serif text-[15.5px] font-bold tracking-tight"
          >
            Lagoon
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            ESTATES
          </text>
        </svg>
      );
    case 'harbor-view':
      return (
        <svg
          viewBox="0 0 180 46"
          fill="none"
          className="w-full h-auto"
          role="img"
          aria-label="Harbor View Group logo"
        >
          <polygon points="10,31 23,8 23,31" className="fill-brand-primary" />
          <polygon points="25,31 25,14 36,31" className="fill-brand-secondary" />
          <rect x="8" y="34" width="29" height="4" rx="2" className="fill-brand-night" />
          <text
            x="45"
            y="23"
            className="fill-brand-night font-display text-[13px] font-bold tracking-wide"
          >
            HARBOR VIEW
          </text>
          <text
            x="45"
            y="36"
            className="fill-brand-secondary font-sans text-[8.5px] font-semibold tracking-widest"
          >
            GROUP
          </text>
        </svg>
      );
  }
};
