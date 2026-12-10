import React from 'react';
import { Reveal } from './Reveal';

export interface HoaSpotlightAndStepsProps {
  onOpenAssociationSetup: () => void;
}

const HOA_FEATURES = [
  {
    title: 'Fee collection',
    description: 'Charge, track, and follow up on association fees.',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    title: 'Community notices',
    description: 'Share announcements and meeting details with every owner.',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    title: 'Transparent finances',
    description: 'Owners can see how association money is spent.',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    title: 'Decisions and voting',
    /* PLACEHOLDER: Confirm whether owner voting workflow is in scope for launch */
    description: 'Proposals, meeting records, and owner approvals in one place.',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    title: 'Shared areas and rules',
    description:
      'Keep common-area bookings, rules, and reports in one place.',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Add your properties or community.',
    description: 'Register buildings, units, and owners.',
  },
  {
    num: '2',
    title: 'Invite your people.',
    description: 'Tenants, owners, and staff receive their own access.',
  },
  {
    num: '3',
    title: 'Manage everything in one place.',
    description: 'Payments, requests, and notices run from one portal.',
  },
];

export const HoaSpotlightAndSteps: React.FC<HoaSpotlightAndStepsProps> = ({
  onOpenAssociationSetup,
}) => {
  return (
    <>
      {/* 8. HOA SPOTLIGHT */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#7060A0_0%,#4A2B8C_42%,#24124D_100%)] text-white py-10 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ref-dots-white opacity-35"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <div className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 mx-auto mb-3.5 sm:mb-5 flex items-center justify-center">
                <span className="w-3 h-3 rounded-xs bg-white" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2.5 sm:mb-3">
                Built for homeowner associations
              </p>

              <h2
                className="font-display text-[clamp(1.6rem,4.2vw,3.25rem)] font-semibold leading-[1.12] sm:leading-[1.1] tracking-[-0.025em] text-white"
                style={{ textWrap: 'balance' }}
              >
                The community tools your competitors don&apos;t offer.
              </h2>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[18px] font-normal leading-[1.5] sm:leading-[1.48] tracking-[-0.015em] text-white/85 max-w-xl mx-auto">
                Most property platforms stop at rent and repairs. Manzil also
                gives your association the tools to run the community itself.
              </p>

              <div className="mt-5 sm:mt-7">
                <button
                  type="button"
                  onClick={onOpenAssociationSetup}
                  className="inline-flex items-center justify-center h-[42px] px-5 rounded-full bg-white hover:bg-[#F5F2FA] text-[#0A0A0A] text-[14px] font-medium tracking-[-0.01em] shadow-ref-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Set up your association
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="mt-7 sm:mt-14 flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:gap-4 no-scrollbar">
              {HOA_FEATURES.map((item) => (
                <article
                  key={item.title}
                  className="w-[68%] max-w-[235px] shrink-0 snap-start sm:w-auto sm:max-w-none h-full rounded-xl bg-white text-[#0A0A0A] p-4 sm:p-5 shadow-ref-md hover-lift flex flex-col justify-between"
                >
                  <div>
                    <div className="w-7 h-7 rounded-md bg-[#F4F1FA] text-[#3A1F72] inline-flex items-center justify-center mb-3 sm:mb-4">
                      {item.icon}
                    </div>
                    <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.5] tracking-[-0.01em] text-[#666472]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-20 bg-white py-10 md:py-24 border-b border-[#ECE8F4]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2
                className="font-display text-[clamp(1.6rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                Get started in three steps.
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="relative mt-7 sm:mt-14">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-6 left-[16.66%] right-[16.66%] h-[1px] bg-[#E6E2EE]"
              />

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-8 no-scrollbar">
                {STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="w-[72%] max-w-[240px] shrink-0 snap-start md:w-auto md:max-w-none group relative flex flex-col items-center text-center"
                  >
                    <div className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#F7F5FA] border border-[#E2DCEF] flex items-center justify-center font-display text-xl sm:text-2xl font-normal text-[#3A1F72] tabular-nums shadow-ref-sm group-hover:scale-105 group-hover:bg-[#3A1F72] group-hover:text-white transition-all duration-300">
                      {step.num}
                    </div>
                    <h3 className="mt-3.5 sm:mt-5 text-[15.5px] sm:text-[16px] font-semibold tracking-[-0.01em] text-[#0A0A0A]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] sm:text-[13.5px] leading-[1.55] tracking-[-0.01em] text-[#666472] max-w-xs">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
