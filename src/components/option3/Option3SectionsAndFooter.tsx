import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Lock,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../Reveal';

export interface Option3SectionsAndFooterProps {
  onOpenDemo: (context?: string) => void;
  onOpenContact: () => void;
  onOpenAssociationSetup: () => void;
  onOpenInfo: (title: string, body: string) => void;
}

const PRICING_TIERS = [
  {
    name: 'Starter',
    note: 'Small landlords (up to 10 units)',
    price: '$49',
    unit: '/ month',
    features: ['Rent tracking & reminders', 'Tenant portal access', 'Photo repair tickets'],
  },
  {
    name: 'Growth',
    note: 'Growing portfolios (11 to 50 units)',
    price: '$129',
    unit: '/ month',
    featured: true,
    features: ['Everything in Starter', 'Facility team dispatch', 'Lease & tenant records'],
  },
  {
    name: 'Association',
    note: 'Homeowner associations & compound communities',
    price: '$249',
    unit: '/ month',
    features: ['Unit-by-unit HOA fees', 'Board ledger & reports', 'AR / EN owner notices'],
  },
  {
    name: 'Enterprise',
    note: 'Large portfolios & property managers',
    price: 'Custom',
    unit: '',
    features: ['Unlimited buildings', 'Multi-association billing', 'Dedicated onboarding'],
  },
];

const FAQ_ITEMS = [
  {
    q: 'How quickly can we get started?',
    a: 'Most landlords and associations are set up and running within a single afternoon with guided unit and resident import.',
  },
  {
    q: 'Can we manage both rental units and a homeowner association in one account?',
    a: 'Yes. Manzil keeps rental ledgers and association matters organized side by side inside one shared portal.',
  },
  {
    q: 'Does Manzil support Arabic and English?',
    a: 'Yes. Landlords, tenants, facility teams, and association owners can view notices, tickets, and records in both Arabic and English.',
  },
];

export const Option3SectionsAndFooter: React.FC<
  Option3SectionsAndFooterProps
> = ({ onOpenDemo, onOpenContact, onOpenAssociationSetup, onOpenInfo }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="font-sendr bg-white text-[#111111]">
      {/* 6. WHO IT'S FOR — Matching CRM 2x2 Showcase */}
      <section id="opt3-who-its-for" className="scroll-mt-20 py-14 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-md border border-[#E6DDF5] bg-[#FAF8FD] text-[11px] font-semibold text-[#3A1F72] mb-3">
              Who It&apos;s For
            </span>
            <h2
              className="text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111]"
              style={{ textWrap: 'balance' }}
            >
              Effortless Way To Run Every Building Role
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Landlords */}
            <Reveal>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6 text-center">
                  <p className="text-[12px] font-semibold text-[#111111]">
                    Landlord Unit Snapshot
                  </p>
                  <p className="text-[11px] text-[#6B6778] mt-0.5">
                    Unit 3A · Al Dana Residences
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium">
                    <span className="px-2.5 py-1 rounded-md bg-[#F3EFFA] text-[#3A1F72]">
                      Rent Paid
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#3A1F72] text-white">
                      Lease Active
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#FAF9FC] border border-[#E6E2EE] text-[#4A4754]">
                      ID Verified
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Landlords · Know where every unit stands.
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Track rent, leases, and tenant records, and see your
                    portfolio in one view.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Tenants */}
            <Reveal delayMs={40}>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6 space-y-2 text-[12px]">
                  {[
                    { title: 'Rent Balance · Clear', tag: 'Paid via Portal' },
                    { title: 'Ticket #108 · AC Cooling', tag: '2 Photos Attached' },
                    { title: 'Technician Visit · Tomorrow 10 AM', tag: 'Assigned' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between py-1.5 border-b border-[#F3EFFA] last:border-b-0"
                    >
                      <span className="font-medium text-[#111111]">{item.title}</span>
                      <span className="text-[11px] font-semibold text-[#3A1F72]">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Tenants · Pay rent and report issues clearly.
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Check your balance, submit maintenance requests with photos,
                    and follow their progress without back-and-forth calls.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Facility Management */}
            <Reveal delayMs={80}>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6">
                  <div className="flex flex-wrap items-center justify-center gap-2 text-[11.5px] font-medium">
                    <span className="px-3 py-1.5 rounded-md border border-[#E6E2EE] text-[#5E5B6B]">
                      Photo Ticket
                    </span>
                    <span className="px-3 py-1.5 rounded-md bg-[#3A1F72] text-white font-semibold">
                      Assigned: Tariq
                    </span>
                    <span className="px-3 py-1.5 rounded-md bg-[#F3EFFA] text-[#3A1F72]">
                      In Progress
                    </span>
                    <span className="px-3 py-1.5 rounded-md border border-[#E6E2EE] text-[#5E5B6B]">
                      Resident Updated
                    </span>
                    <span className="px-3 py-1.5 rounded-md border border-[#E6E2EE] text-[#5E5B6B]">
                      Job Completed
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Facility Management · Turn requests into finished work.
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Receive, assign, and track maintenance jobs, with status
                    updates visible to residents.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Homeowner Associations */}
            <Reveal delayMs={120}>
              <article
                id="opt3-associations"
                className="scroll-mt-24 h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between"
              >
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6 space-y-2.5 text-[12px]">
                  {[
                    { name: 'Unit-by-Unit HOA Fees', stat: '36 / 40 Paid' },
                    { name: 'Shared-Area Guidelines', stat: 'Courtyard & Gym' },
                    { name: 'Quarterly Board Ledger', stat: 'All Owners Visible' },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between rounded-lg bg-[#FAF9FC] px-3 py-2"
                    >
                      <span className="font-medium text-[#111111]">{row.name}</span>
                      <span className="font-semibold text-[#3A1F72] tabular-nums">
                        {row.stat}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Associations · Run your community with clarity.
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Manage association fees, shared-area matters, notices, and
                    decisions in one transparent space.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. CAPABILITIES ADD-ONS — 3 Tall Feature Cards (Matching "Turn your data into action") */}
      <section id="opt3-features" className="scroll-mt-20 py-14 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-md border border-[#E6DDF5] bg-[#FAF8FD] text-[11px] font-semibold text-[#3A1F72] mb-3">
              Complete Platform
            </span>
            <h2
              className="text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111]"
              style={{ textWrap: 'balance' }}
            >
              Everything you need for properties and associations
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tall Card 1: Facility & Shared Areas */}
            <Reveal>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl overflow-hidden border border-[#E6E2EE] bg-white shadow-ref-sm mb-6">
                  <img
                    src="/src/assets/images/manzil_community_courtyard_1795095940686.jpg"
                    alt="Manzil residential community courtyard"
                    className="w-full h-40 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3.5 text-left">
                    <p className="text-[11px] font-semibold text-[#3A1F72]">
                      Shared Areas &amp; Vendors
                    </p>
                    <p className="text-[12.5px] font-semibold text-[#111111] mt-0.5">
                      Preventive maintenance &amp; bookings
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Facility management &amp; schedules
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Keep schedules, service providers, and complete building job
                    history organized in one workspace.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Tall Card 2: Community & HOA Hub */}
            <Reveal delayMs={40}>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl border border-[#E6E2EE] bg-white shadow-ref-sm p-4 mb-6 space-y-3">
                  <div className="rounded-lg bg-[#3A1F72] text-white p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/75">
                      Association Hub
                    </p>
                    <p className="text-[14px] font-semibold mt-0.5">
                      Seef Towers Community
                    </p>
                  </div>
                  <div className="space-y-2 text-[11.5px]">
                    <div className="flex justify-between">
                      <span className="text-[#5E5B6B]">Annual Board Meeting</span>
                      <span className="font-semibold text-[#3A1F72]">Posted</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5E5B6B]">Owner Read Receipts</span>
                      <span className="font-semibold text-[#111111] tabular-nums">
                        34 / 40
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenAssociationSetup}
                    className="w-full py-2 rounded-md bg-[#F3EFFA] hover:bg-[#E8E0F7] text-[#3A1F72] text-[12px] font-semibold transition-colors cursor-pointer"
                  >
                    Set up your association
                  </button>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Notices &amp; HOA governance
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Built for residential towers and compound associations that
                    want clear records and fewer disputes.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Tall Card 3: Security & Role-Based Access */}
            <Reveal delayMs={80}>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl border border-[#E6E2EE] bg-white shadow-ref-sm p-4 mb-6 space-y-2.5 text-[12px]">
                  <div className="flex items-center gap-2 text-[#3A1F72] font-semibold pb-2 border-b border-[#EFEAF8]">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Role-Based Access</span>
                  </div>
                  {[
                    { role: 'Landlord', access: 'Portfolio & Leases' },
                    { role: 'Tenant', access: 'Balance & Repairs' },
                    { role: 'Facility Team', access: 'Assigned Jobs' },
                    { role: 'HOA Board', access: 'Fees & Notices' },
                  ].map((item) => (
                    <div
                      key={item.role}
                      className="flex items-center justify-between rounded-lg bg-[#FAF9FC] px-3 py-2"
                    >
                      <span className="font-medium text-[#111111]">{item.role}</span>
                      <span className="text-[11px] font-semibold text-[#3A1F72]">
                        {item.access}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Built for privacy and clarity
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Each group sees only what belongs to them, backed by
                    encrypted storage and clear audit records.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. SPLIT COMMUNITY / LIVE ACTIVITY SECTION (Matching "Join the Talkbase Friends Community today") */}
      <section className="py-16 md:py-22 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2
              className="text-[clamp(1.85rem,3.4vw,2.45rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#111111]"
              style={{ textWrap: 'balance' }}
            >
              Get started in three simple steps
            </h2>
            <p className="text-[14.5px] leading-[1.6] text-[#5E5B6B]">
              Add your properties or your association, invite landlords, tenants,
              and facility teams, and manage rent, requests, and community
              matters from one place.
            </p>
            <div className="space-y-2 text-[13.5px] font-medium text-[#111111]">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3A1F72]" aria-hidden="true" />
                <span>01. Add your properties or association</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3A1F72]" aria-hidden="true" />
                <span>02. Invite landlords, tenants, and facility teams</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3A1F72]" aria-hidden="true" />
                <span>03. Manage everything in one portal</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenDemo('Three Steps CTA')}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#3A1F72] hover:bg-[#2B1657] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {[
              {
                name: 'Tariq Al-Mansoor · Landlord',
                msg: 'Added 28 apartments and imported active leases. Automated rent reminders are now live.',
                tone: 'bg-white border-[#ECE8F4] text-[#111111]',
                subTone: 'text-[#5E5B6B]',
              },
              {
                name: 'Noora Hassan · Tenant, Unit 4B',
                msg: 'Uploaded 2 photos for the bathroom leak. Saw Tariq assigned for 10:00 AM without calling.',
                tone: 'bg-[#19102E] border-[#2C1C52] text-white',
                subTone: 'text-white/75',
              },
              {
                name: 'Khalid Mahmood · Facility Team',
                msg: 'Closed Lobby intercom check and notified building residents automatically.',
                tone: 'bg-white border-[#ECE8F4] text-[#111111]',
                subTone: 'text-[#5E5B6B]',
              },
              {
                name: 'Fatima Al-Zayani · Association Board',
                msg: 'Published quarterly HOA budget and meeting notice. 34 of 40 owners confirmed read.',
                tone: 'bg-[#19102E] border-[#2C1C52] text-white',
                subTone: 'text-white/75',
              },
            ].map((feed) => (
              <div
                key={feed.name}
                className={`rounded-xl border p-4 shadow-ref-sm ${feed.tone}`}
              >
                <p className="text-[12.5px] font-semibold">{feed.name}</p>
                <p className={`mt-1 text-[12.5px] leading-[1.5] ${feed.subTone}`}>
                  {feed.msg}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS — 2 Side-by-Side Cards (Matching productboard & MEWS layout) */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-center text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111] mb-10"
            style={{ textWrap: 'balance' }}
          >
            Built for teams who want fewer phone calls
          </h2>

          {/* PLACEHOLDER: Replace with confirmed client testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl border border-[#ECE8F4] bg-white p-7 shadow-ref-sm flex flex-col justify-between">
              <div>
                <p className="text-[13px] font-bold text-[#3A1F72] mb-4">
                  Al Dana Residences
                </p>
                <p className="text-[14.5px] leading-[1.6] text-[#2A2833]">
                  &ldquo;Checking rent across 28 units used to take spreadsheets
                  and endless WhatsApp follow-ups. Now every landlord payment,
                  lease file, and maintenance photo lives in one place.&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#3A1F72] text-white text-xs font-semibold flex items-center justify-center">
                  TM
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#111111]">
                    Tariq Al-Mansoor
                  </p>
                  <p className="text-[11.5px] text-[#6B6778]">
                    Portfolio Owner · Manama
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-[#ECE8F4] bg-white p-7 shadow-ref-sm flex flex-col justify-between">
              <div>
                <p className="text-[13px] font-bold text-[#3A1F72] mb-4">
                  Seef Towers HOA
                </p>
                <p className="text-[14.5px] leading-[1.6] text-[#2A2833]">
                  &ldquo;Owners used to have zero visibility into association
                  fees and repair spending. Manzil gives every homeowner clear
                  ledgers, shared-area rules, and read-confirmed notices.&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#7060A0] text-white text-xs font-semibold flex items-center justify-center">
                  FZ
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#111111]">
                    Fatima Al-Zayani
                  </p>
                  <p className="text-[11.5px] text-[#6B6778]">
                    Association Board · Seef District
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 10. PRICING & FAQ COMPACT SECTION */}
      <section id="opt3-pricing" className="scroll-mt-20 py-14 md:py-20 bg-[#FAF9FC] border-t border-[#EFEAF8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-bold tracking-[-0.03em] text-[#111111]">
              Simple plans based on the size of your property or community
            </h2>
            <p className="mt-2 text-[14px] text-[#5E5B6B]">
              14-day free trial included. Built for Bahrain &amp; GCC portfolios.
            </p>
          </div>

          {/* PLACEHOLDER: Confirm pricing figures with client */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-5 flex flex-col justify-between border ${
                  tier.featured
                    ? 'bg-[#3A1F72] text-white border-[#3A1F72] shadow-ref-md'
                    : 'bg-white text-[#111111] border-[#E6E2EE]'
                }`}
              >
                <div>
                  <p className="text-[14px] font-semibold">{tier.name}</p>
                  <p
                    className={`mt-1 text-[12px] leading-[1.45] ${
                      tier.featured ? 'text-white/80' : 'text-[#6B6778]'
                    }`}
                  >
                    {tier.note}
                  </p>
                  <p className="mt-4 text-2xl font-bold tabular-nums">
                    {tier.price}{' '}
                    <span
                      className={`text-xs font-normal ${
                        tier.featured ? 'text-white/75' : 'text-[#6B6778]'
                      }`}
                    >
                      {tier.unit}
                    </span>
                  </p>
                  <ul className="mt-4 space-y-2 text-[12px]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 ${
                            tier.featured ? 'text-white' : 'text-[#3A1F72]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo(`${tier.name} Plan`)}
                  className={`mt-5 w-full py-2 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    tier.featured
                      ? 'bg-white text-[#3A1F72] hover:bg-[#F3EFFA]'
                      : 'bg-[#F3EFFA] text-[#3A1F72] hover:bg-[#E7DFF7]'
                  }`}
                >
                  {tier.price === 'Custom' ? 'Contact Us' : 'Book a Demo'}
                </button>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div id="opt3-faq" className="scroll-mt-24 mt-14 max-w-3xl mx-auto">
            <h3 className="text-center text-xl font-bold text-[#111111] mb-5">
              Quick Answers
            </h3>
            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-[#E6E2EE] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-[14px] font-semibold text-[#111111] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6B6778] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-4 text-[13.5px] leading-[1.6] text-[#5E5B6B]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FULL-WIDTH PURPLE GRADIENT CLOSING CTA BANNER (Matching Talkbase bottom violet band) */}
      <section className="bg-[linear-gradient(135deg,#3A1F72_0%,#5B38A8_52%,#2A1559_100%)] text-white py-16 md:py-22 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-[clamp(2rem,4.2vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white"
            style={{ textWrap: 'balance' }}
          >
            Bring your property and community into one place.
          </h2>
          <p className="mt-3 text-[15px] text-white/85">
            Book a short demo and see how Manzil fits your buildings.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#opt3-analytics"
              className="h-10 px-5 rounded-lg bg-white hover:bg-[#F3EFFA] text-[#3A1F72] text-[13.5px] font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
            >
              See how it works
            </a>
            <button
              type="button"
              onClick={() => onOpenDemo('Closing CTA')}
              className="h-10 px-5 rounded-lg bg-[#1E1040] hover:bg-[#140A2E] border border-white/20 text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Demo
            </button>
          </div>
          {/* PLACEHOLDER: Confirm contact details with client */}
          <p className="mt-5 text-[12.5px] text-white/75">
            +973 1700 4200 · hello@manzil.app · WhatsApp +973 3600 4200
          </p>
        </div>
      </section>

      {/* 12. CLEAN WHITE MULTI-COLUMN FOOTER (Matching Talkbase footer) */}
      <footer className="bg-white border-t border-[#EFEAF8] py-12 md:py-16 text-[#111111]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8">
            <div className="col-span-2 md:col-span-4 space-y-3">
              <a href="#opt3-top" aria-label="Manzil home" className="inline-block">
                <img
                  src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
                  alt="Manzil logo"
                  className="h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <p className="text-[12.5px] text-[#6B6778] max-w-xs">
                Property and community management in one portal.
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C879B] mb-3">
                Product
              </p>
              <ul className="space-y-2 text-[12.5px] text-[#4A4754]">
                <li>
                  <a href="#opt3-features" className="hover:text-[#3A1F72]">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#opt3-pricing" className="hover:text-[#3A1F72]">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#opt3-associations" className="hover:text-[#3A1F72]">
                    For Associations
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C879B] mb-3">
                For Teams
              </p>
              <ul className="space-y-2 text-[12.5px] text-[#4A4754]">
                <li>
                  <a href="#opt3-who-its-for" className="hover:text-[#3A1F72]">
                    Landlords
                  </a>
                </li>
                <li>
                  <a href="#opt3-who-its-for" className="hover:text-[#3A1F72]">
                    Tenants
                  </a>
                </li>
                <li>
                  <a href="#opt3-who-its-for" className="hover:text-[#3A1F72]">
                    Facility Management
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C879B] mb-3">
                Company &amp; Legal
              </p>
              <ul className="space-y-2 text-[12.5px] text-[#4A4754]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="hover:text-[#3A1F72] cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <a href="#opt3-faq" className="hover:text-[#3A1F72]">
                    FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInfo(
                        'Privacy Policy',
                        'Manzil uses role-based access and encrypted storage so each user accesses only what they need.'
                      )
                    }
                    className="hover:text-[#3A1F72] cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#EFEAF8] flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#8C879B]">
            <span>© 2026 Manzil. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <Wrench className="w-4 h-4" aria-hidden="true" />
              <Users className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
