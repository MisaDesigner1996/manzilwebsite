import React from 'react';
import { Reveal } from './Reveal';
import { ManzilDashboardShowcase } from './ManzilDashboardShowcase';

export interface HeroAndTrustProps {
  onOpenDemo: () => void;
}

export const HeroAndTrust: React.FC<HeroAndTrustProps> = ({ onOpenDemo }) => {
  return (
    <>
      {/* 2. HERO */}
      <section
        id="top"
        className="relative bg-white pt-7 pb-6 sm:pt-14 sm:pb-12 md:pt-24 md:pb-16 overflow-x-clip"
      >
        {/* Subtle floating purple dots on white hero margins */}
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-28 left-[9%] w-1.5 h-1.5 rounded-full bg-[#7060A0]/65 animate-float-slow"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-52 left-[3%] w-2 h-2 rounded-full bg-[#3A1F72]/45 animate-float-slow"
          style={{ animationDelay: '1.2s' }}
        />
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-32 right-[8%] w-1.5 h-1.5 rounded-full bg-[#7060A0]/40 animate-float-slow"
          style={{ animationDelay: '0.7s' }}
        />
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-64 right-[4%] w-1.5 h-1.5 rounded-full bg-[#3A1F72]/50 animate-float-slow"
          style={{ animationDelay: '1.8s' }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[12.5px] sm:text-[13px] font-medium tracking-[-0.01em] text-[#7060A0] mb-3 sm:mb-4 animate-hero-in">
            Property and community management
          </p>

          <h1
            className="font-display text-[clamp(2rem,5.2vw,4.35rem)] font-semibold leading-[1.08] sm:leading-[1.06] tracking-[-0.025em] text-[#0A0A0A] max-w-4xl mx-auto animate-hero-in animate-hero-delay-1"
            style={{ textWrap: 'balance' }}
          >
            Run your properties and your community in one place.
          </h1>

          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[18px] font-normal leading-[1.5] sm:leading-[1.48] tracking-[-0.015em] text-[#666472] max-w-2xl mx-auto animate-hero-in animate-hero-delay-2">
            Manzil brings landlords, tenants, facility teams, and homeowner
            associations onto one portal. Collect rent, handle maintenance, and
            manage community matters without the paperwork and the phone calls.
          </p>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 animate-hero-in animate-hero-delay-3">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center h-[42px] px-5 text-[13.5px] sm:text-[14px] font-medium tracking-[-0.01em] text-white bg-[#3A1F72] hover:bg-[#2E185C] active:bg-[#1E1040] hover:-translate-y-0.5 rounded-full shadow-ref-sm transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
            >
              Book a Demo
            </button>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center h-[42px] px-5 text-[13.5px] sm:text-[14px] font-medium tracking-[-0.01em] text-[#0A0A0A] bg-[#F4F1FA] hover:bg-[#EAE4F5] hover:-translate-y-0.5 rounded-full transition-all duration-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
            >
              See how it works
            </a>
          </div>

          {/* PLACEHOLDER: Confirm free trial duration and onboarding policy with client */}
          <p className="mt-4 text-[12px] font-medium tracking-[-0.01em] text-[#666472] animate-hero-in animate-hero-delay-3">
            14-day free trial included · Guided setup for every building
          </p>

          {/* Presentable Interactive Manzil Admin Dashboard Showcase */}
          <div className="animate-hero-in animate-hero-delay-4">
            <ManzilDashboardShowcase />
          </div>
        </div>
      </section>

      {/* 3. STATS BAR & ACCOUNTING INTEGRATIONS */}
      <section className="bg-white py-7 md:py-14 border-b border-[#ECE8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-8 text-[#0A0A0A]">
              <div className="flex flex-col items-center hover-lift rounded-xl py-1.5 sm:py-2 px-2 sm:px-3">
                <span className="font-display text-[1.15rem] sm:text-3xl font-semibold tracking-[-0.02em] text-[#3A1F72] tabular-nums whitespace-nowrap">
                  0 Paper Work
                </span>
                <span className="mt-1 text-xs sm:text-sm font-medium tracking-[-0.01em] text-[#666472]">
                  Digital leases &amp; records
                </span>
              </div>
              <div className="flex flex-col items-center hover-lift rounded-xl py-1.5 sm:py-2 px-2 sm:px-3">
                <span className="font-display text-[1.15rem] sm:text-3xl font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums">
                  6
                </span>
                <span className="mt-1 text-xs sm:text-sm font-medium tracking-[-0.01em] text-[#666472]">
                  Accounting Integrations
                </span>
              </div>
              <div className="flex flex-col items-center hover-lift rounded-xl py-1.5 sm:py-2 px-2 sm:px-3">
                <span className="font-display text-[1.15rem] sm:text-3xl font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums">
                  1M BHD
                </span>
                <span className="mt-1 text-xs sm:text-sm font-medium tracking-[-0.01em] text-[#666472]">
                  Processed monthly
                </span>
              </div>
              <div className="flex flex-col items-center hover-lift rounded-xl py-1.5 sm:py-2 px-2 sm:px-3">
                <span className="font-display text-[1.15rem] sm:text-3xl font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums">
                  3,000+
                </span>
                <span className="mt-1 text-xs sm:text-sm font-medium tracking-[-0.01em] text-[#666472]">
                  Units managed
                </span>
              </div>
            </div>

            {/* Prominent accounting integrations summary line */}
            <div className="mt-5 pt-5 sm:mt-7 sm:pt-6 border-t border-[#F0ECF8] space-y-2">
              <p className="text-[13px] sm:text-[14.5px] font-semibold tracking-[-0.01em] text-[#3A1F72]">
                Integrates with Zoho Books · Tally · Xero · Microsoft Dynamics ·
                Odoo · Oracle
              </p>
              {/* PLACEHOLDER: Confirm GCC / Bahrain & PDPL wording with legal */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] sm:text-[12.5px] font-medium tracking-[-0.01em] text-[#666472]">
                <span>Built for Bahrain &amp; GCC</span>
                <span aria-hidden="true">·</span>
                <span>Arabic and English</span>
                <span aria-hidden="true">·</span>
                <span>Data protected under PDPL</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DEDICATED ACCOUNTING INTEGRATIONS SECTION */}
      <section className="bg-white py-9 md:py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
              {/* Left Copy & Reference-Styled Pill CTA */}
              <div className="lg:col-span-5 text-left">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#7060A0] mb-3">
                  Accounting Integrations
                </p>
                <h2
                  className="font-display text-[clamp(1.65rem,3.6vw,2.7rem)] font-semibold leading-[1.12] sm:leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                  style={{ textWrap: 'balance' }}
                >
                  Plugs into the accounting software you already use
                </h2>
                <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.6] tracking-[-0.01em] text-[#666472] max-w-md">
                  Manzil integrates directly with your finance stack so rent
                  invoices, HOA assessments, and owner ledgers sync
                  automatically in BHD and multi-currency accounts.
                </p>

                <div className="mt-6 sm:mt-7">
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="group max-w-full inline-flex items-center gap-2 sm:gap-2.5 p-1.5 rounded-full border border-[#3A1F72]/35 bg-white hover:border-[#3A1F72] shadow-ref-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
                  >
                    <span className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#3A1F72] group-hover:bg-[#2E185C] text-white text-[12.5px] sm:text-[13.5px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap">
                      Discover Our Integrations
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#1E1040] text-white inline-flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Staggered 3-Column Logo Card Wall (Desktop) + Clean 2-Col Grid (Mobile) */}
              <div className="lg:col-span-7">
                {(() => {
                  const cards = {
                    zoho: {
                      name: 'Zoho Books',
                      logo: (
                        <div className="flex flex-col items-center gap-2">
                          <svg
                            width="68"
                            height="32"
                            viewBox="0 0 72 36"
                            fill="none"
                            aria-hidden="true"
                          >
                            <rect
                              x="6"
                              y="10"
                              width="13"
                              height="13"
                              rx="2.5"
                              transform="rotate(-8 6 10)"
                              fill="#E42527"
                            />
                            <rect
                              x="22"
                              y="7"
                              width="13"
                              height="13"
                              rx="2.5"
                              transform="rotate(6 22 7)"
                              fill="#2EA44F"
                            />
                            <rect
                              x="37"
                              y="10"
                              width="13"
                              height="13"
                              rx="2.5"
                              transform="rotate(-5 37 10)"
                              fill="#0067FF"
                            />
                            <rect
                              x="52"
                              y="8"
                              width="13"
                              height="13"
                              rx="2.5"
                              transform="rotate(7 52 8)"
                              fill="#F5B400"
                            />
                            <path
                              d="M14 29 C23 25.5, 32 25.5, 36 29 C40 25.5, 49 25.5, 58 29"
                              stroke="#0067FF"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                            />
                          </svg>
                          <span className="font-display text-[13.5px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                            Zoho Books
                          </span>
                        </div>
                      ),
                    },
                    tally: {
                      name: 'Tally',
                      logo: (
                        <div className="flex flex-col items-center gap-2">
                          <svg
                            width="62"
                            height="36"
                            viewBox="0 0 64 36"
                            fill="none"
                            aria-hidden="true"
                          >
                            <rect
                              x="6"
                              y="4"
                              width="52"
                              height="28"
                              rx="7"
                              fill="#0B4EA2"
                            />
                            <path
                              d="M16 12.5 H33 M24.5 12.5 V25"
                              stroke="#FFFFFF"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                            <path
                              d="M35 23 L42 15 L48 21"
                              stroke="#F39200"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span className="font-display text-[14.5px] font-bold tracking-[-0.02em] text-[#0B4EA2]">
                            Tally
                          </span>
                        </div>
                      ),
                    },
                    xero: {
                      name: 'Xero',
                      logo: (
                        <div className="flex flex-col items-center gap-1.5">
                          <svg
                            width="52"
                            height="52"
                            viewBox="0 0 52 52"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle cx="26" cy="26" r="24" fill="#13B5EA" />
                            <text
                              x="26"
                              y="30.5"
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="15"
                              fontWeight="700"
                              fontFamily="Inter, sans-serif"
                              letterSpacing="-0.5"
                            >
                              xero
                            </text>
                          </svg>
                          <span className="sr-only">Xero</span>
                        </div>
                      ),
                    },
                    dynamics: {
                      name: 'Microsoft Dynamics',
                      logo: (
                        <div className="flex flex-col items-center gap-2">
                          <svg
                            width="62"
                            height="32"
                            viewBox="0 0 64 36"
                            fill="none"
                            aria-hidden="true"
                          >
                            <rect x="6" y="7" width="10" height="10" fill="#F25022" />
                            <rect x="18" y="7" width="10" height="10" fill="#7FBA00" />
                            <rect x="6" y="19" width="10" height="10" fill="#00A4EF" />
                            <rect x="18" y="19" width="10" height="10" fill="#FFB900" />
                            <path d="M35 7 L56 15 L46 21 L35 16 Z" fill="#0078D4" />
                            <path d="M35 17 L52 23 L35 30 Z" fill="#50E6FF" />
                          </svg>
                          <span className="font-display text-[12px] font-semibold tracking-[-0.015em] text-[#0A0A0A] leading-tight">
                            Microsoft Dynamics
                          </span>
                        </div>
                      ),
                    },
                    odoo: {
                      name: 'Odoo',
                      logo: (
                        <div className="flex flex-col items-center gap-1">
                          <svg
                            width="94"
                            height="36"
                            viewBox="0 0 96 36"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle
                              cx="15"
                              cy="20"
                              r="7"
                              stroke="#714B67"
                              strokeWidth="3.4"
                            />
                            <circle
                              cx="34"
                              cy="20"
                              r="7"
                              stroke="#8F8F8F"
                              strokeWidth="3.4"
                            />
                            <path
                              d="M41 7 V27"
                              stroke="#8F8F8F"
                              strokeWidth="3.4"
                              strokeLinecap="round"
                            />
                            <circle
                              cx="53"
                              cy="20"
                              r="7"
                              stroke="#8F8F8F"
                              strokeWidth="3.4"
                            />
                            <circle
                              cx="72"
                              cy="20"
                              r="7"
                              stroke="#8F8F8F"
                              strokeWidth="3.4"
                            />
                          </svg>
                          <span className="sr-only">Odoo</span>
                        </div>
                      ),
                    },
                    oracle: {
                      name: 'Oracle',
                      logo: (
                        <div className="flex flex-col items-center gap-2">
                          <svg
                            width="88"
                            height="32"
                            viewBox="0 0 96 36"
                            fill="none"
                            aria-hidden="true"
                          >
                            <rect
                              x="4"
                              y="9"
                              width="26"
                              height="18"
                              rx="9"
                              stroke="#C74634"
                              strokeWidth="3.8"
                            />
                            <text
                              x="64"
                              y="22.5"
                              textAnchor="middle"
                              fill="#C74634"
                              fontSize="12.5"
                              fontWeight="800"
                              fontFamily="Inter, sans-serif"
                              letterSpacing="0.5"
                            >
                              ORACLE
                            </text>
                          </svg>
                          <span className="sr-only">Oracle</span>
                        </div>
                      ),
                    },
                  };

                  const col1 = [cards.zoho, cards.xero, cards.oracle];
                  const col2 = [cards.tally, cards.dynamics, cards.zoho];
                  const col3 = [cards.odoo, cards.oracle, cards.tally];
                  const mobileAll = [
                    cards.zoho,
                    cards.tally,
                    cards.xero,
                    cards.dynamics,
                    cards.odoo,
                    cards.oracle,
                  ];

                  return (
                    <>
                      {/* Mobile 1-row horizontal scroll strip */}
                      <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 no-scrollbar">
                        {mobileAll.map((item) => (
                          <div
                            key={item.name}
                            aria-label={`${item.name} integrates with Manzil`}
                            className="w-[44%] min-w-[144px] max-w-[172px] shrink-0 snap-start h-[96px] rounded-[16px] bg-white border border-[#ECE8F4] shadow-[0_6px_18px_rgba(30,16,64,0.06)] flex items-center justify-center p-3 text-center overflow-hidden"
                          >
                            <div className="max-w-full scale-[0.86]">
                              {item.logo}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Desktop Staggered 3-Column Vertical Marquee Wall */}
                      <div className="hidden md:block relative h-[430px] overflow-hidden marquee-wrapper">
                        {/* Subtle top & bottom fade edges matching reference */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white to-transparent z-10"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent z-10"
                        />

                        <div className="grid grid-cols-3 gap-4 lg:gap-5 px-1">
                          {/* Column 1 — drifts upward */}
                          <div className="animate-marquee-up flex flex-col gap-4 lg:gap-5 pb-4 lg:pb-5 will-change-transform">
                            {[...col1, ...col1].map((item, idx) => (
                              <div
                                key={`c1-${item.name}-${idx}`}
                                title={`${item.name} — Integrates with Manzil`}
                                className="h-[154px] rounded-[20px] bg-white border border-[#ECE8F4] shadow-[0_10px_28px_rgba(30,16,64,0.06)] flex items-center justify-center p-5 text-center shrink-0 hover:border-[#C5B7E3] transition-colors"
                              >
                                {item.logo}
                              </div>
                            ))}
                          </div>

                          {/* Column 2 — staggered downward drift */}
                          <div className="pt-8">
                            <div className="animate-marquee-down flex flex-col gap-4 lg:gap-5 pb-4 lg:pb-5 will-change-transform">
                              {[...col2, ...col2].map((item, idx) => (
                                <div
                                  key={`c2-${item.name}-${idx}`}
                                  title={`${item.name} — Integrates with Manzil`}
                                  className="h-[154px] rounded-[20px] bg-white border border-[#ECE8F4] shadow-[0_10px_28px_rgba(30,16,64,0.06)] flex items-center justify-center p-5 text-center shrink-0 hover:border-[#C5B7E3] transition-colors"
                                >
                                  {item.logo}
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Column 3 — staggered upward drift */}
                          <div className="-mt-10">
                            <div className="animate-marquee-up flex flex-col gap-4 lg:gap-5 pb-4 lg:pb-5 will-change-transform">
                              {[...col3, ...col3].map((item, idx) => (
                                <div
                                  key={`c3-${item.name}-${idx}`}
                                  title={`${item.name} — Integrates with Manzil`}
                                  className="h-[154px] rounded-[20px] bg-white border border-[#ECE8F4] shadow-[0_10px_28px_rgba(30,16,64,0.06)] flex items-center justify-center p-5 text-center shrink-0 hover:border-[#C5B7E3] transition-colors"
                                >
                                  {item.logo}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
