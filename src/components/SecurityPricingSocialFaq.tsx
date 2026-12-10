import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { CLIENT_LOGOS } from './ClientLogosStrip';
import { AcceptPaymentsSection } from './AcceptPaymentsSection';
import { BahrainBankNetworkSection } from './BahrainBankNetworkSection';

export interface SecurityPricingSocialFaqProps {
  onOpenDemo: (context?: string) => void;
  onOpenContact: () => void;
}

const SECURITY_POINTS = [
  'Role-based access for each user type',
  'Encrypted storage for sensitive personal data',
  'Clear consent and data-access records',
  /* PLACEHOLDER: Confirm exact regional legal compliance phrasing with client */
  'PDPL-aligned data protection and retention controls',
];

/* PLACEHOLDER: Confirm exact unit tiers and BHD monthly pricing with client */
const PRICING_PLANS = [
  {
    name: 'Free forever',
    units: 'Essential rent tracking & resident portal for small landlords',
    price: '0 BHD',
    period: 'forever',
    popular: false,
    custom: false,
    ctaLabel: 'Book a Demo',
  },
  {
    name: 'Growth',
    units: 'Tenant mobile app, PDF e-signatures, WhatsApp & accounting integrations',
    price: '5 BHD',
    period: '/ month',
    popular: true,
    custom: false,
    ctaLabel: 'Book a Demo',
  },
  {
    name: 'Enterprise',
    units: 'Custom pricing for large portfolios and multi-building associations',
    price: 'Custom pricing',
    period: '',
    popular: false,
    custom: true,
    ctaLabel: 'Contact us',
  },
];

/* PLACEHOLDER: Dummy client logos mixing Arabic and Malaysian property groups */
const SOCIAL_LOGO_NAMES = [
  'Al Noor Properties',
  'Dar Al Salam',
  'Bayt Al Manama',
  'Qasr Holdings',
  'Seri Murni Realty',
  'Kuala Heights',
  'Nusantara Living',
  'Lagoon Estates',
];

const SOCIAL_TILES = SOCIAL_LOGO_NAMES.map(
  (name) => CLIENT_LOGOS.find((c) => c.name === name)!
);

const TRUST_BADGES = [
  { label: 'Role-Based Access', tag: 'Verified' },
  { label: 'Encrypted Data', tag: 'Protected' },
  { label: 'Arabic & English', tag: 'Bilingual' },
  { label: 'PDPL Ready', tag: 'Compliant' },
];

const FAQ_ITEMS = [
  {
    q: 'Who is Manzil for?',
    a: 'Landlords, tenants, facility teams, and homeowner associations.',
  },
  {
    q: 'Can associations collect fees through Manzil?',
    /* PLACEHOLDER: Confirm exact payment rails and settlement details */
    a: 'Yes — associations can issue unit fee invoices, track payments, and send automated reminders directly through Manzil.',
  },
  {
    q: 'Is my data secure?',
    /* PLACEHOLDER: Confirm legal compliance wording */
    a: 'Yes. Manzil uses role-based access, encrypted storage, and PDPL-aligned consent records so each user sees only what they need.',
  },
  {
    q: 'Can I try it before I buy?',
    /* PLACEHOLDER: Confirm trial duration */
    a: 'Yes — a 14-day guided trial is included when you book a demo with our onboarding team.',
  },
  {
    q: 'Does Manzil support Arabic?',
    /* PLACEHOLDER: Confirm full bilingual UI scope */
    a: 'Yes. Manzil supports both Arabic and English across landlord, tenant, and association portals.',
  },
  {
    q: 'How do I get started?',
    a: 'Book a demo, and our team will set up your properties or community.',
  },
];

export const SecurityPricingSocialFaq: React.FC<
  SecurityPricingSocialFaqProps
> = ({ onOpenDemo, onOpenContact }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [interiorImgError, setInteriorImgError] = useState(false);
  const [courtyardImgError, setCourtyardImgError] = useState(false);

  return (
    <>
      {/* 10. SECURITY AND TRUST */}
      <section className="bg-white py-10 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                <h2
                  className="font-display text-[clamp(1.65rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                  style={{ textWrap: 'balance' }}
                >
                  Your residents&apos; data stays protected.
                </h2>
                <p className="text-[15px] sm:text-[15.5px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                  Manzil gives each role access only to what it needs. Owners
                  see their own records, tenants see their own account, and
                  staff see only the tasks assigned to them.
                </p>

                <ul className="space-y-3 pt-2">
                  {SECURITY_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F4F1FA] text-[#3A1F72] inline-flex items-center justify-center shrink-0">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span className="text-[14px] font-medium tracking-[-0.01em] text-[#0A0A0A]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="group rounded-2xl overflow-hidden border border-[#ECE8F4] bg-[#F7F5FA] p-2.5 sm:p-3 shadow-ref-md hover-lift">
                  <div className="rounded-xl overflow-hidden bg-white">
                    {interiorImgError ? (
                      <div className="aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-[#F7F5FA] to-[#ECE8F4] flex items-center justify-center p-8 text-center">
                        <p className="font-display text-xl text-[#3A1F72]">
                          Manzil Role-Based Security
                        </p>
                      </div>
                    ) : (
                      <img
                        src="/src/assets/images/manzil_property_interior_1795095940883.jpg"
                        alt="Modern residential building lobby representing calm and secure community management"
                        onError={() => setInteriorImgError(true)}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/10] sm:aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10b. ACCEPT ONLINE PAYMENTS FROM YOUR TENANTS */}
      <AcceptPaymentsSection onOpenDemo={onOpenDemo} variant="option1" />

      {/* 10c. OUR BAHRAIN BANK NETWORK */}
      <BahrainBankNetworkSection onOpenDemo={onOpenDemo} variant="option1" />

      {/* 11. PRICING */}
      <section
        id="pricing"
        className="scroll-mt-20 bg-[#F7F5FA] py-10 md:py-24 border-y border-[#ECE8F4]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2
                className="font-display text-[clamp(1.6rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                Simple pricing that grows with your community.
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[18px] font-normal leading-[1.5] sm:leading-[1.48] tracking-[-0.015em] text-[#666472]">
                Choose a plan based on the number of units and associations you
                manage.
              </p>
            </div>
          </Reveal>

          {/* PLACEHOLDER: Confirm pricing numbers and BHD tiers with client */}
          <Reveal delayMs={60}>
            <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6 max-w-5xl md:mx-auto items-stretch no-scrollbar">
              {PRICING_PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={`w-[78%] max-w-[275px] shrink-0 snap-start md:w-auto md:max-w-none h-full rounded-2xl p-5 sm:p-7 flex flex-col justify-between hover-lift ${
                    plan.popular
                      ? 'bg-[#1E1040] text-white border border-[#3A1F72] shadow-ref-lg'
                      : 'bg-white text-[#0A0A0A] border border-[#E6E2EE] shadow-ref-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 min-h-[24px]">
                      <h3
                        className={`text-[15px] font-semibold tracking-[-0.01em] ${
                          plan.popular ? 'text-white' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {plan.name}
                      </h3>
                      {plan.popular && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[#1E1040] text-[10.5px] font-semibold whitespace-nowrap">
                          Most popular
                        </span>
                      )}
                    </div>

                    {/* PLACEHOLDER: Monthly BHD price */}
                    <div className="mt-3.5 sm:mt-4 flex items-baseline gap-1.5">
                      <span
                        className={`font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] tabular-nums ${
                          plan.popular ? 'text-white' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span
                          className={`text-sm font-medium ${
                            plan.popular ? 'text-white/75' : 'text-[#666472]'
                          }`}
                        >
                          {plan.period}
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2 sm:mt-2.5 text-[13px] sm:text-[13.5px] leading-relaxed tracking-[-0.01em] ${
                        plan.popular ? 'text-white/75' : 'text-[#666472]'
                      }`}
                    >
                      {plan.units}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-7 pt-3.5 sm:pt-4 border-t border-current/10">
                    <button
                      type="button"
                      onClick={() =>
                        plan.custom
                          ? onOpenContact()
                          : onOpenDemo(`${plan.name} (${plan.price})`)
                      }
                      className={`w-full h-10 px-4 rounded-full text-[13.5px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap cursor-pointer ${
                        plan.popular
                          ? 'bg-white hover:bg-[#F5F2FA] text-[#0A0A0A]'
                          : 'bg-[#3A1F72] hover:bg-[#2E185C] text-white'
                      }`}
                    >
                      {plan.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          {/* PLACEHOLDER: Confirm HOA module inclusion wording with client */}
          <p className="mt-7 text-center text-[13px] font-medium tracking-[-0.01em] text-[#666472]">
            Every plan includes the HOA module.
          </p>
        </div>
      </section>

      {/* 12. SOCIAL PROOF */}
      <section className="bg-white py-10 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4 sm:space-y-6">
                <div className="flex items-center gap-1.5 text-[#3A1F72]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                  <span className="ml-1.5 text-[11.5px] font-semibold text-[#666472]">
                    4.9 / 5 across portfolios
                  </span>
                </div>

                {/* PLACEHOLDER: Confirm audience & region wording */}
                <h2
                  className="font-display text-[clamp(1.65rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                  style={{ textWrap: 'balance' }}
                >
                  Trusted by landlords and associations across Bahrain &amp; GCC.
                </h2>

                <button
                  type="button"
                  onClick={() => onOpenDemo('Customer stories walkthrough')}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#3A1F72] hover:text-[#1E1040] cursor-pointer"
                >
                  <span>Read customer stories</span>
                  <span aria-hidden="true">→</span>
                </button>

                <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-4 sm:gap-3 pt-1 sm:pt-2 no-scrollbar">
                  {SOCIAL_TILES.map((tile) => (
                    <div
                      key={tile.name}
                      title={tile.name}
                      className="w-[118px] shrink-0 snap-start sm:w-auto min-h-[54px] sm:min-h-[64px] rounded-xl bg-[#F7F5FA]/75 border border-[#ECE8F4] px-2 py-2 sm:py-2.5 flex items-center justify-center hover:border-[#D4C8EB] hover-lift"
                    >
                      <div className="w-full max-w-[112px] sm:max-w-[120px]">{tile.logo}</div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 sm:pt-3 grid grid-cols-2 sm:flex sm:flex-wrap items-stretch gap-2.5 sm:gap-3">
                  {TRUST_BADGES.map((badge) => (
                    <div
                      key={badge.label}
                      className="rounded-lg bg-[#FAF9FC] border border-[#E6E2EE] px-3 py-2 text-center min-w-0 sm:min-w-[106px]"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#3A1F72]">
                        {badge.tag}
                      </p>
                      <p className="text-[11px] font-semibold text-[#0A0A0A] mt-0.5">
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
                    className="hidden sm:block absolute top-3 right-0 bottom-3 left-6 rounded-2xl bg-[#F2EFF8] border border-[#E4DDF0]"
                  />
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-1.5 right-2 bottom-1.5 left-3 rounded-2xl bg-[#FAF9FC] border border-[#E6E2EE]"
                  />

                  <div className="relative rounded-2xl overflow-hidden border border-[#E4DFF0] bg-white shadow-ref-lg">
                    {courtyardImgError ? (
                      <div className="aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-[#3A1F72] to-[#1E1040] flex items-center justify-center p-8 text-white">
                        <p className="font-display text-xl">
                          Residential Community Portal
                        </p>
                      </div>
                    ) : (
                      <img
                        src="/src/assets/images/manzil_community_courtyard_1795095940686.jpg"
                        alt="Contemporary residential building and landscaped community courtyard in the GCC"
                        onError={() => setCourtyardImgError(true)}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/10] sm:aspect-[4/3] object-cover"
                      />
                    )}

                    {/* PLACEHOLDER: Replace with confirmed case study metric */}
                    <div className="p-4 sm:p-6 bg-white border-t border-[#ECE8F4] space-y-2.5">
                      <p className="text-[14.5px] sm:text-[15px] font-medium leading-snug tracking-[-0.01em] text-[#0A0A0A]">
                        How Seef Towers HOA unified rent, maintenance, and
                        community fees in 2 weeks
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenDemo('Case study walkthrough')}
                        className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#3A1F72] hover:text-[#1E1040] cursor-pointer"
                      >
                        <span>Book a Demo</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 13. FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 bg-[#F7F5FA] py-10 md:py-24 border-t border-[#ECE8F4]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <h2 className="font-display text-[clamp(1.65rem,3.8vw,2.85rem)] font-semibold tracking-[-0.025em] text-[#0A0A0A]">
                Frequently asked questions
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-8 sm:mt-10 rounded-2xl bg-white border border-[#E6E2EE] shadow-ref-sm divide-y divide-[#ECE8F4] overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                const btnId = `faq-trigger-${idx}`;
                const panelId = `faq-content-${idx}`;
                return (
                  <div key={item.q}>
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-3 sm:gap-4 hover:bg-[#FAF9FC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3A1F72]"
                      >
                        <span className="text-[14.5px] sm:text-[15px] font-semibold tracking-[-0.01em] text-[#0A0A0A]">
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-6 h-6 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#3A1F72] text-white border-[#3A1F72]'
                              : 'bg-[#F7F5FA] text-[#3A1F72] border-[#E6E2EE]'
                          }`}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12" />
                            {!isOpen && <line x1="12" y1="5" x2="12" y2="19" />}
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0.5 text-[13.5px] sm:text-[14px] leading-[1.6] tracking-[-0.01em] text-[#666472]">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
