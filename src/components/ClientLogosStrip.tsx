import React from 'react';
import { Reveal } from './Reveal';

export interface ClientLogoItem {
  name: string;
  logo: React.ReactNode;
}

/* PLACEHOLDER: Swap any entry below with real transparent SVG/PNG client logos when confirmed */
export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    name: 'Al Noor Properties',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Al Noor Properties logo"
      >
        {/* Solid architectural arch & sunburst emblem */}
        <path d="M22 6L37 19V40H7V19L22 6Z" fill="#3A1F72" />
        <path d="M22 14L30 22V40H14V22L22 14Z" fill="#FFFFFF" />
        <circle cx="22" cy="24" r="3.5" fill="#7060A0" />
        <text
          x="46"
          y="23"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="0.5"
        >
          AL NOOR
        </text>
        <text
          x="46"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.2"
        >
          PROPERTIES
        </text>
      </svg>
    ),
  },
  {
    name: 'Dar Al Salam',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Dar Al Salam logo"
      >
        {/* Solid dome & keystone emblem */}
        <path
          d="M8 38V21C8 13.268 14.268 7 22 7C29.732 7 36 13.268 36 21V38H28V22C28 18.686 25.314 16 22 16C18.686 16 16 18.686 16 22V38H8Z"
          fill="#1E1040"
        />
        <circle cx="22" cy="25" r="3.2" fill="#7060A0" />
        <text
          x="45"
          y="24"
          fill="#1E1040"
          fontFamily="Georgia, serif"
          fontSize="15.5"
          fontWeight="700"
          letterSpacing="-0.2"
        >
          Dar Al Salam
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8"
          fontWeight="600"
          letterSpacing="1.8"
        >
          REAL ESTATE GROUP
        </text>
      </svg>
    ),
  },
  {
    name: 'Bayt Al Manama',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Bayt Al Manama logo"
      >
        {/* Solid geometric twin towers */}
        <rect x="8" y="8" width="11" height="30" rx="1.5" fill="#3A1F72" />
        <rect x="22" y="15" width="11" height="23" rx="1.5" fill="#7060A0" />
        <rect x="12" y="13" width="3" height="19" fill="#FFFFFF" fillOpacity="0.85" />
        <text
          x="42"
          y="22"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="14.5"
          fontWeight="800"
          letterSpacing="0.4"
        >
          BAYT
        </text>
        <text
          x="42"
          y="36"
          fill="#3A1F72"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.9"
        >
          AL MANAMA
        </text>
      </svg>
    ),
  },
  {
    name: 'Qasr Holdings',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Qasr Holdings logo"
      >
        {/* Solid fortress crown shield */}
        <path
          d="M8 38V11L15 17L22 8L29 17L36 11V38H8Z"
          fill="#1E1040"
        />
        <rect x="17" y="25" width="10" height="13" fill="#FFFFFF" />
        <text
          x="45"
          y="24"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="16"
          fontWeight="800"
          letterSpacing="1.4"
        >
          QASR
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.4"
        >
          HOLDINGS
        </text>
      </svg>
    ),
  },
  {
    name: 'Al Reem Estates',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Al Reem Estates logo"
      >
        {/* Solid coastal arch & ribbon */}
        <circle cx="22" cy="23" r="15" fill="#3A1F72" />
        <path
          d="M11 26C15 21.5 19 21.5 22 25C25 28.5 29 28.5 33 24V31C29 34 24 34 21 31C18 28 14 28 11 31V26Z"
          fill="#FFFFFF"
        />
        <circle cx="25" cy="16" r="3" fill="#A896D8" />
        <text
          x="45"
          y="23"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="-0.2"
        >
          Al Reem
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.2"
        >
          ESTATES
        </text>
      </svg>
    ),
  },
  {
    name: 'Seri Murni Realty',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Seri Murni Realty logo"
      >
        {/* Solid dual-plane roof & emblem */}
        <polygon points="22,7 37,20 31,20 22,12 13,20 7,20" fill="#3A1F72" />
        <rect x="12" y="22" width="20" height="16" rx="2" fill="#7060A0" />
        <rect x="19" y="27" width="6" height="11" fill="#FFFFFF" />
        <text
          x="45"
          y="23"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="0.2"
        >
          SERI MURNI
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.3"
        >
          REALTY
        </text>
      </svg>
    ),
  },
  {
    name: 'Kuala Heights',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Kuala Heights logo"
      >
        {/* Solid twin spires */}
        <polygon points="15,7 22,38 8,38" fill="#1E1040" />
        <polygon points="29,11 36,38 22,38" fill="#7060A0" />
        <rect x="17" y="24" width="10" height="2.5" fill="#FFFFFF" />
        <text
          x="45"
          y="23"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="15"
          fontWeight="800"
          letterSpacing="0.8"
        >
          KUALA
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.3"
        >
          HEIGHTS
        </text>
      </svg>
    ),
  },
  {
    name: 'Nusantara Living',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Nusantara Living logo"
      >
        {/* Solid rotated geometric diamond badge */}
        <rect
          x="22"
          y="7"
          width="22"
          height="22"
          rx="4"
          transform="rotate(45 22 7)"
          fill="#3A1F72"
        />
        <rect
          x="22"
          y="15"
          width="10.5"
          height="10.5"
          rx="1.5"
          transform="rotate(45 22 15)"
          fill="#FFFFFF"
        />
        <text
          x="45"
          y="23"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="-0.2"
        >
          Nusantara
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.5"
        >
          LIVING
        </text>
      </svg>
    ),
  },
  {
    name: 'Lagoon Estates',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Lagoon Estates logo"
      >
        {/* Solid sun & lagoon waves */}
        <circle cx="22" cy="19" r="10" fill="#7060A0" />
        <path
          d="M7 27C11.5 23.5 16.5 23.5 22 27C27.5 30.5 32.5 30.5 37 27V37H7V27Z"
          fill="#1E1040"
        />
        <text
          x="45"
          y="23"
          fill="#1E1040"
          fontFamily="Georgia, serif"
          fontSize="15.5"
          fontWeight="700"
          letterSpacing="-0.1"
        >
          Lagoon
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.2"
        >
          ESTATES
        </text>
      </svg>
    ),
  },
  {
    name: 'Harbor View Group',
    logo: (
      <svg
        viewBox="0 0 180 46"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-label="Harbor View Group logo"
      >
        {/* Solid sail & harbor base */}
        <polygon points="10,31 23,8 23,31" fill="#3A1F72" />
        <polygon points="25,31 25,14 36,31" fill="#7060A0" />
        <rect x="8" y="34" width="29" height="4" rx="2" fill="#1E1040" />
        <text
          x="45"
          y="23"
          fill="#1E1040"
          fontFamily="Poppins, Inter, sans-serif"
          fontSize="13"
          fontWeight="700"
          letterSpacing="0.4"
        >
          HARBOR VIEW
        </text>
        <text
          x="45"
          y="36"
          fill="#7060A0"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.3"
        >
          GROUP
        </text>
      </svg>
    ),
  },
];

export const ClientLogosStrip: React.FC = () => {
  return (
    <section className="bg-white py-9 md:py-20 border-t border-[#ECE8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-2.5 sm:mb-3">
              Client Partners
            </p>
            <h2
              className="font-display text-[clamp(1.4rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0A0A0A]"
              style={{ textWrap: 'balance' }}
            >
              Trusted by property owners and associations across the GCC and
              beyond
            </h2>
          </div>

          <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-x-8 sm:gap-y-8 items-center sm:justify-items-center no-scrollbar">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                title={client.name}
                className="w-[138px] shrink-0 snap-start sm:w-full sm:max-w-[176px] opacity-85 hover:opacity-100 hover:scale-[1.04] transition-all duration-300 select-none flex justify-center"
              >
                {client.logo}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
