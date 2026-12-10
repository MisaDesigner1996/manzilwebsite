import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Reveal } from '../Reveal';
import { AcceptPaymentsSection } from '../AcceptPaymentsSection';
import { BahrainBankNetworkSection } from '../BahrainBankNetworkSection';

export interface Option2PricingFaqFooterProps {
  onOpenDemo: (context?: string) => void;
  onOpenContact: () => void;
  onOpenAssociationSetup: () => void;
  onOpenInfo: (title: string, body: string) => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Add your properties or community.',
    description: 'Register buildings, units, and owners.',
  },
  {
    num: '02',
    title: 'Invite your people.',
    description: 'Tenants, owners, and staff receive their own access.',
  },
  {
    num: '03',
    title: 'Manage everything in one place.',
    description: 'Payments, requests, and notices run from one portal.',
  },
];

const SECURITY_POINTS = [
  'Role-based access for each user type',
  'Encrypted storage for sensitive personal data',
  'Clear consent and data-access records',
  /* PLACEHOLDER: Confirm exact compliance wording with legal */
  'PDPL-aligned data protection and retention controls',
];

/* PLACEHOLDER: Confirm unit tiers and prices with client */
const PRICING_PLANS = [
  {
    name: 'Starter',
    units: 'Up to 25 units',
    price: '$49',
    unitLabel: '/ month',
    popular: false,
    includes: [
      'Rent tracking & payment reminders',
      'Maintenance photo tickets',
      'Every plan includes the HOA module',
    ],
  },
  {
    name: 'Growth',
    units: 'Up to 100 units',
    price: '$129',
    unitLabel: '/ month',
    popular: true,
    includes: [
      'Everything in Starter',
      'Facility team scheduling & job history',
      'Every plan includes the HOA module',
    ],
  },
  {
    name: 'Professional',
    units: 'Up to 300 units',
    price: '$249',
    unitLabel: '/ month',
    popular: false,
    includes: [
      'Everything in Growth',
      'Multi-building board financial summaries',
      'Every plan includes the HOA module',
    ],
  },
  {
    name: 'Enterprise',
    units: 'Custom pricing for large portfolios and associations',
    price: 'Custom',
    unitLabel: '',
    popular: false,
    includes: [
      'Unlimited buildings & dedicated onboarding',
      'Custom governance & access controls',
      'Every plan includes the HOA module',
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: 'Who is Manzil for?',
    a: 'Landlords, tenants, facility teams, and homeowner associations.',
  },
  {
    q: 'Can associations collect fees through Manzil?',
    /* PLACEHOLDER: Confirm exact fee collection details */
    a: 'Yes — associations can issue unit fee invoices, track payments, and send automated reminders directly through Manzil.',
  },
  {
    q: 'Is my data secure?',
    /* PLACEHOLDER: Confirm legal compliance phrasing */
    a: 'Yes. Manzil uses role-based access, encrypted storage, and PDPL-aligned consent records so each user accesses only what they need.',
  },
  {
    q: 'Can I try it before I buy?',
    /* PLACEHOLDER: Confirm trial duration */
    a: 'Yes — a 14-day guided trial is included when you book a demo.',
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

export const Option2PricingFaqFooter: React.FC<
  Option2PricingFaqFooterProps
> = ({ onOpenDemo, onOpenContact, onOpenAssociationSetup, onOpenInfo }) => {
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [interiorImgError, setInteriorImgError] = useState(false);

  const selectedPlan = PRICING_PLANS[selectedPlanIdx];

  return (
    <div className="font-sendr">
      {/* 9. HOW IT WORKS — Sendr Vertical Architectural Step Cards */}
      <section
        id="opt2-how-it-works"
        className="scroll-mt-20 bg-white py-16 md:py-24 border-t border-[#F0ECF8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-2.5">
                  HOW IT WORKS
                </p>
                <h2
                  className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Get started in three steps.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <button
                  type="button"
                  onClick={() => onOpenDemo('Onboarding walkthrough')}
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl bg-[linear-gradient(180deg,#2C1859_0%,#140C29_100%)] text-white p-7 flex flex-col justify-between min-h-[240px] border border-[#3A1F72]/35 shadow-ref-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-[#C4B5EB] tabular-nums">
                      STEP {step.num}
                    </span>
                    <Building2
                      className="w-4 h-4 text-white/40"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-8">
                    <h3 className="text-[19px] font-medium leading-snug text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-white/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. SECURITY AND TRUST */}
      <section className="bg-[#F7F6FA] py-20 md:py-24 border-y border-[#ECE8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0]">
                  SECURITY &amp; PRIVACY
                </p>
                <h2
                  className="text-[clamp(1.85rem,3.4vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Your residents&apos; data stays protected.
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#5E5B6B]">
                  Manzil gives each role access only to what it needs. Owners
                  see their own records, tenants see their own account, and
                  staff see only the tasks assigned to them.
                </p>
                <ul className="space-y-3 pt-1">
                  {SECURITY_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-white border border-[#E5E1EE] text-[#3A1F72] inline-flex items-center justify-center shrink-0">
                        <Lock className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span className="text-[14px] font-medium text-[#111111]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-[#E5E1EE] bg-white p-2.5 shadow-ref-md">
                  <div className="rounded-xl overflow-hidden">
                    {interiorImgError ? (
                      <div className="aspect-[4/3] bg-gradient-to-br from-[#F7F6FA] to-[#ECE8F4] flex items-center justify-center p-8">
                        <p className="text-lg font-medium text-[#3A1F72]">
                          Role-Based Security
                        </p>
                      </div>
                    ) : (
                      <img
                        src="/src/assets/images/manzil_property_interior_1795095940883.jpg"
                        alt="Calm architectural residential building lobby"
                        onError={() => setInteriorImgError(true)}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[4/3] object-cover"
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
      <AcceptPaymentsSection onOpenDemo={onOpenDemo} variant="option2" />

      {/* 10c. OUR BAHRAIN BANK NETWORK */}
      <BahrainBankNetworkSection onOpenDemo={onOpenDemo} variant="option2" />

      {/* 11. PRICING & 12. SOCIAL PROOF — Sendr Split Pricing Layout */}
      <section
        id="opt2-pricing"
        className="scroll-mt-20 bg-white py-20 md:py-24 border-t border-[#ECE8F4]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Heading + Interactive Tier Selector + Social Proof Quote */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-2.5">
                    PLANS &amp; PRICING
                  </p>
                  <h2
                    className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]"
                    style={{ textWrap: 'balance' }}
                  >
                    Simple pricing that grows with your community.
                  </h2>
                  <p className="mt-3 text-[15px] text-[#5E5B6B]">
                    Choose a plan based on the number of units and associations
                    you manage.
                  </p>
                </div>

                {/* Tier Selector Pills */}
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  role="tablist"
                  aria-label="Select a pricing plan"
                >
                  {PRICING_PLANS.map((plan, idx) => (
                    <button
                      key={plan.name}
                      type="button"
                      role="tab"
                      aria-selected={selectedPlanIdx === idx}
                      onClick={() => setSelectedPlanIdx(idx)}
                      className={`px-3 py-2.5 rounded-lg text-left border transition-all cursor-pointer ${
                        selectedPlanIdx === idx
                          ? 'bg-[#111111] text-white border-[#111111] shadow-ref-sm'
                          : 'bg-[#F7F6FA] text-[#111111] border-[#ECE8F4] hover:border-[#3A1F72]/40'
                      }`}
                    >
                      <span className="block text-xs font-semibold">
                        {plan.name}
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 tabular-nums ${
                          selectedPlanIdx === idx
                            ? 'text-white/75'
                            : 'text-[#6B6778]'
                        }`}
                      >
                        {plan.price}
                      </span>
                    </button>
                  ))}
                </div>

                {/* PLACEHOLDER: Confirm regional audience & testimonial */}
                <div className="pt-4 border-t border-[#EFEAF8] space-y-3">
                  <p className="text-xs font-semibold text-[#3A1F72]">
                    Trusted by 140+ landlords and associations across Bahrain
                    &amp; GCC
                  </p>
                  <blockquote className="text-[14.5px] leading-relaxed text-[#111111]">
                    &ldquo;Every plan gives our board transparent unit tracking
                    and clear communication across residents.&rdquo;
                  </blockquote>
                  <p className="text-xs text-[#6B6778]">
                    Al Dana Residences · 98% on-time rent collection
                  </p>
                </div>
              </div>

              {/* Right: Elevated Sendr-Style White Plan Detail Card */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-white border border-[#E5E1EE] shadow-ref-lg p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[#111111]">
                      {selectedPlan.name} Plan
                    </h3>
                    {selectedPlan.popular && (
                      <span className="px-2.5 py-0.5 rounded bg-[#3A1F72] text-white text-[11px] font-semibold">
                        Most popular
                      </span>
                    )}
                  </div>

                  {/* PLACEHOLDER: Confirm price and unit limits */}
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#111111] tabular-nums">
                      {selectedPlan.price}
                    </span>
                    {selectedPlan.unitLabel && (
                      <span className="text-xs font-medium text-[#6B6778]">
                        {selectedPlan.unitLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[13px] font-medium text-[#5E5B6B]">
                    {selectedPlan.units}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenDemo(`${selectedPlan.name} plan`)}
                    className="mt-6 w-full h-11 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Book a Demo
                  </button>

                  <div className="mt-6 pt-5 border-t border-[#EFEAF8]">
                    <p className="text-xs font-semibold text-[#111111] mb-3">
                      What&apos;s included
                    </p>
                    <ul className="space-y-2.5 text-[13px] text-[#5E5B6B]">
                      {selectedPlan.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#3A1F72] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 13. FAQ — Sendr Left-Title / Right-Accordion Split */}
      <section
        id="opt2-faq"
        className="scroll-mt-20 bg-white py-16 md:py-24 border-t border-[#F0ECF8]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#111111]">
                  Quick answers
                </h2>
                <p className="mt-2 text-[14px] text-[#6B6778]">
                  The essentials, in under a minute.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#ECE8F4] border-y border-[#ECE8F4]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full py-4 text-left flex items-center justify-between gap-4 hover:text-[#3A1F72] transition-colors cursor-pointer"
                      >
                        <span className="text-[14.5px] font-medium text-[#111111]">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6B6778] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#3A1F72]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-4 text-[13.5px] leading-relaxed text-[#5E5B6B]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 14. FINAL CTA — Sendr Split Closing Section */}
      <section className="bg-[#F7F6FA] py-20 md:py-24 border-t border-[#ECE8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0]">
                  GET STARTED WITH MANZIL
                </p>
                <h2
                  className="text-[clamp(2rem,3.8vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Bring your property and community into one place.
                </h2>
                <p className="text-[15px] text-[#5E5B6B] max-w-md">
                  Book a short demo and see how Manzil fits your buildings.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenDemo('Final CTA')}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                  >
                    <span>Book a Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[#E5E1EE] bg-white hover:bg-[#FAF9FC] text-[#111111] text-[13.5px] font-medium transition-colors cursor-pointer"
                  >
                    <span>Contact Us</span>
                  </button>
                </div>

                {/* PLACEHOLDER: Replace with confirmed client phone, email, and WhatsApp */}
                <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-[#5E5B6B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#3A1F72]" />
                    +973 1700 4200
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#3A1F72]" />
                    hello@manzil.app
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#3A1F72]" />
                    WhatsApp +973 3600 4200
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-white border border-[#E5E1EE] shadow-ref-lg p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#F2EFF8]">
                    <span className="text-xs font-semibold text-[#111111]">
                      Manzil Portal · Ready in 3 steps
                    </span>
                    <span className="text-[11px] font-semibold text-[#3A1F72]">
                      Bahrain &amp; GCC
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-[#F7F6FA] p-4">
                      <p className="font-semibold text-[#111111]">
                        Rent &amp; Leases
                      </p>
                      <p className="text-[#6B6778] mt-1">
                        86% collected · Automatic reminders
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#1E1040] text-white p-4">
                      <p className="font-semibold">HOA Community</p>
                      <p className="text-white/75 mt-1">
                        Fees, notices &amp; owner ledger
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 15. FOOTER — Exact Sendr Deep Dark Rounded Footer */}
      <footer className="bg-[#0B0814] text-white rounded-t-3xl">
        {/* Top Utility Bar */}
        <div className="border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-white">
              Ready to unify your buildings and association?
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenDemo('Footer CTA')}
                className="px-3.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Book a Demo
              </button>
              <button
                type="button"
                onClick={onOpenAssociationSetup}
                className="px-3.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Set up Association
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-3.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <a
                href="#opt2-top"
                aria-label="Manzil home"
                className="inline-flex items-center bg-white rounded-xl px-3.5 py-2"
              >
                <img
                  src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
                  alt="Manzil logo"
                  className="h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>

              <p className="text-[13px] text-white/75 max-w-xs">
                Property and community management in one portal.
              </p>

              {/* PLACEHOLDER: Replace with confirmed Manzil social URLs */}
              <div className="flex items-center gap-2">
                {['LinkedIn', 'X', 'Instagram'].map((social) => (
                  <button
                    key={social}
                    type="button"
                    onClick={() =>
                      onOpenInfo(
                        social,
                        `Manzil official ${social} profile will be linked prior to launch.`
                      )
                    }
                    className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[11.5px] font-medium text-white/85 transition-colors cursor-pointer"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-4">
                  Product
                </h3>
                <ul className="space-y-2.5 text-[13px] text-white/80">
                  <li>
                    <a href="#opt2-features" className="hover:text-white">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#opt2-pricing" className="hover:text-white">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#opt2-for-associations" className="hover:text-white">
                      For Associations
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-4">
                  Company
                </h3>
                <ul className="space-y-2.5 text-[13px] text-white/80">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfo(
                          'About',
                          'Manzil brings landlords, tenants, facility teams, and homeowner associations onto one portal.'
                        )
                      }
                      className="hover:text-white cursor-pointer text-left"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="hover:text-white cursor-pointer text-left"
                    >
                      Contact
                    </button>
                  </li>
                  <li>
                    <a href="#opt2-faq" className="hover:text-white">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-4">
                  Legal
                </h3>
                <ul className="space-y-2.5 text-[13px] text-white/80">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfo(
                          'Privacy Policy',
                          'Manzil uses role-based access and encrypted storage so each user accesses only what they need.'
                        )
                      }
                      className="hover:text-white cursor-pointer text-left"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfo(
                          'Terms of Service',
                          'Terms of Service details will be published prior to launch.'
                        )
                      }
                      className="hover:text-white cursor-pointer text-left"
                    >
                      Terms of Service
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/60">
            <span>© 2026 Manzil. All rights reserved.</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A998DA]" />
              Role-based access · Encrypted storage · PDPL ready
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
