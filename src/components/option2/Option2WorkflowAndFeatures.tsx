import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  FileText,
  Home,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../Reveal';

export interface Option2WorkflowAndFeaturesProps {
  onOpenDemo: (context?: string) => void;
  onOpenAssociationSetup: () => void;
}

const HOA_FEATURES = [
  {
    title: 'Fee collection',
    description: 'Charge, track, and follow up on association fees.',
  },
  {
    title: 'Community notices',
    description: 'Share announcements and meeting details with every owner.',
  },
  {
    title: 'Transparent finances',
    description: 'Owners can see how association money is spent.',
  },
  {
    title: 'Decisions and voting',
    /* PLACEHOLDER: Confirm whether voting is in scope for launch */
    description: 'Proposals, meeting records, and owner approvals in one place.',
  },
  {
    title: 'Shared areas and rules',
    description:
      'Keep common-area bookings, rules, and reports in one place.',
  },
];

export const Option2WorkflowAndFeatures: React.FC<
  Option2WorkflowAndFeaturesProps
> = ({ onOpenDemo, onOpenAssociationSetup }) => {
  const [courtyardImgError, setCourtyardImgError] = useState(false);

  return (
    <div className="font-sendr">
      {/* 6A. LANDLORDS — Sendr 3-Column Visual Strip */}
      <section
        id="opt2-for-landlords"
        className="scroll-mt-20 bg-white py-20 md:py-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-2.5">
                  FOR LANDLORDS
                </p>
                <h2
                  className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Know where every unit stands.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14.5px] leading-[1.6] text-[#5E5B6B]">
                  Track rent, leases, and tenant records, and see your portfolio
                  in one view.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card 1 */}
              <div className="rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E5E1EE] p-4 shadow-ref-sm space-y-2.5 mb-6">
                  <div className="flex justify-between text-xs font-semibold text-[#111111]">
                    <span>Rent Collection</span>
                    <span className="text-[#3A1F72] tabular-nums">24 / 28</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#EAE5F3] overflow-hidden">
                    <div className="h-full bg-[#3A1F72] w-[86%]" />
                  </div>
                  <p className="text-[11.5px] text-[#6B6778]">
                    Automated payment reminders active
                  </p>
                </div>
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[#111111]">
                    Track rent automatically
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#5E5B6B] leading-relaxed">
                    See paid, upcoming, and overdue units in real time.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenDemo('Landlords — Rent Tracking')}
                    className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#3A1F72] hover:underline cursor-pointer"
                  >
                    <span>Book a Demo</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E5E1EE] p-4 shadow-ref-sm space-y-2 mb-6 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-[#F2EFF8]">
                    <span className="font-medium text-[#111111]">
                      Unit 101 · Lease
                    </span>
                    <span className="text-[#3A1F72] font-semibold">Active</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="font-medium text-[#111111]">
                      Unit 204 · Renewal
                    </span>
                    <span className="text-[#7060A0] font-semibold">30 days</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[#111111]">
                    Lease &amp; tenant records
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#5E5B6B] leading-relaxed">
                    Store contracts, IDs, and unit history in one place.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenDemo('Landlords — Lease Records')}
                    className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#3A1F72] hover:underline cursor-pointer"
                  >
                    <span>Book a Demo</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Card 3 */}
              <div className="rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E5E1EE] p-4 shadow-ref-sm space-y-2 mb-6 text-xs">
                  <p className="font-semibold text-[#111111]">
                    3 Buildings · 84 Units
                  </p>
                  <p className="text-[11.5px] text-[#6B6778]">
                    97.6% occupancy · Reports ready to export
                  </p>
                </div>
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[#111111]">
                    Portfolio in one view
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#5E5B6B] leading-relaxed">
                    Monitor income, renewals, and repairs across buildings.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenDemo('Landlords — Portfolio')}
                    className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#3A1F72] hover:underline cursor-pointer"
                  >
                    <span>Book a Demo</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6B. TENANTS — Sendr Split Showcase (Left UI Window / Right Copy) */}
      <section
        id="opt2-for-tenants"
        className="scroll-mt-20 bg-white py-16 md:py-24 border-t border-[#F0ECF8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-5 sm:p-7">
                  <div className="rounded-xl bg-white border border-[#E5E1EE] p-5 shadow-ref-md space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#F2EFF8]">
                      <div className="flex items-center gap-2">
                        <Home
                          className="w-4 h-4 text-[#3A1F72]"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold text-[#111111]">
                          Tenant Portal · Unit 4B
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#3A1F72]">
                        Balance clear
                      </span>
                    </div>

                    <div className="rounded-lg bg-[#FAF9FC] border border-[#ECE8F4] p-4 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-[#111111]">
                          Ticket #108 · Bathroom pipe leak
                        </span>
                        <span className="font-semibold text-[#3A1F72]">
                          Assigned
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#6B6778]">
                        2 photos attached · Technician arriving tomorrow 10:00 AM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0]">
                  FOR TENANTS
                </p>
                <h2
                  className="text-[clamp(1.85rem,3.4vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Pay rent and report issues without the back-and-forth.
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#5E5B6B]">
                  Check your balance, submit maintenance requests with photos,
                  and follow their progress.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenDemo('Tenants portal')}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6C. FACILITY MANAGEMENT — Sendr 2x2 Clean Minimal Grid */}
      <section className="bg-white py-16 md:py-24 border-t border-[#F0ECF8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-2.5">
                FACILITY MANAGEMENT
              </p>
              <h2
                className="text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]"
                style={{ textWrap: 'balance' }}
              >
                Turn requests into finished work.
              </h2>
              <p className="mt-3 text-[15px] text-[#5E5B6B]">
                Receive, assign, and track maintenance jobs, with status updates
                visible to residents.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Wrench,
                  title: 'Receive & prioritize requests',
                  body: 'Every ticket arrives with unit details and resident photos.',
                },
                {
                  icon: Users,
                  title: 'Assign technicians cleanly',
                  body: 'Route HVAC, plumbing, or electrical jobs in one click.',
                },
                {
                  icon: Calendar,
                  title: 'Preventive service schedules',
                  body: 'Track elevators, chillers, and shared-area inspections.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Updates visible to residents',
                  body: 'Tenants see progress live without calling the desk.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl bg-[#F7F6FA] border border-[#ECE8F4] p-7 text-center flex flex-col items-center"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#E5E1EE] text-[#3A1F72] flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-[15px] font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#5E5B6B] max-w-xs leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6D. HOMEOWNER ASSOCIATIONS — Sendr Split Showcase */}
      <section
        id="opt2-for-associations"
        className="scroll-mt-20 bg-white py-16 md:py-24 border-t border-[#F0ECF8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0]">
                  HOMEOWNER ASSOCIATIONS
                </p>
                <h2
                  className="text-[clamp(1.85rem,3.4vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Run your community with clarity and fairness.
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#5E5B6B]">
                  Manage association fees, shared-area matters, notices, and
                  decisions in one transparent space.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenDemo('Homeowner Associations')}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-5 sm:p-7">
                  <div className="rounded-xl bg-white border border-[#E5E1EE] p-5 shadow-ref-md space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#F2EFF8]">
                      <span className="text-xs font-semibold text-[#111111]">
                        Association Portal · Seef Towers HOA
                      </span>
                      <span className="text-xs font-semibold text-[#3A1F72] tabular-nums">
                        36 / 40 Units Paid
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="rounded-lg bg-[#FAF9FC] border border-[#ECE8F4] p-3.5">
                        <p className="font-semibold text-[#111111]">
                          Association Fees
                        </p>
                        <p className="text-[#6B6778] mt-1">
                          Quarterly assessments &amp; receipts tracked by unit
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#FAF9FC] border border-[#ECE8F4] p-3.5">
                        <p className="font-semibold text-[#111111]">
                          Shared Areas &amp; Notices
                        </p>
                        <p className="text-[#6B6778] mt-1">
                          34 / 40 owners confirmed reading latest notice
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FEATURES — Sendr 2x2 Big Engine Showcase Cards */}
      <section
        id="opt2-features"
        className="scroll-mt-20 bg-white py-20 md:py-24 border-t border-[#F0ECF8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7060A0] mb-2.5">
                  BUILT FOR REAL-WORLD MANAGEMENT
                </p>
                <h2
                  className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#111111]"
                  style={{ textWrap: 'balance' }}
                >
                  Everything you need to manage property and community life.
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenDemo('Features overview')}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md bg-[#111111] hover:bg-[#3A1F72] text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
                <a
                  href="#opt2-how-it-works"
                  className="inline-flex items-center h-9 px-3.5 rounded-md border border-[#E5E1EE] bg-white hover:bg-[#F7F6FA] text-[#111111] text-xs font-medium"
                >
                  See how it works
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: CreditCard,
                  title: 'Rent and payments',
                  desc: 'Track collections, send reminders, and record payments automatically.',
                  previewTitle: 'Monthly Rent Ledger',
                  previewValue: '24 / 28 Units Paid · 4 Reminders Sent',
                },
                {
                  icon: FileText,
                  title: 'Lease and tenant records',
                  desc: 'Store contracts, documents, and tenant details in one place.',
                  previewTitle: 'Active Contracts',
                  previewValue: 'All tenant agreements & IDs indexed',
                },
                {
                  icon: Wrench,
                  title: 'Maintenance tickets & facility management',
                  desc: 'Requests with photos, assignment to technicians, service schedules, and job history.',
                  previewTitle: 'Maintenance Queue',
                  previewValue: 'Unit 2B AC · Tariq Assigned · On Track',
                },
                {
                  icon: Bell,
                  title: 'Association fees, notices & reports',
                  desc: 'Set fees by unit, send building-wide updates residents confirm, and share clear board summaries.',
                  previewTitle: 'Board & Owner Reports',
                  previewValue: '36 / 40 HOA Fees Paid · 34 Notices Read',
                },
              ].map((card) => {
                const CardIcon = card.icon;
                return (
                  <article
                    key={card.title}
                    className="rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between"
                  >
                    <div className="rounded-xl bg-white border border-[#E5E1EE] p-5 shadow-ref-sm mb-6">
                      <div className="flex items-center gap-2.5 text-xs font-semibold text-[#3A1F72] mb-2">
                        <CardIcon className="w-4 h-4" aria-hidden="true" />
                        <span>{card.previewTitle}</span>
                      </div>
                      <p className="text-[14px] font-semibold text-[#111111]">
                        {card.previewValue}
                      </p>
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-[16px] font-semibold text-[#111111]">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] text-[#5E5B6B] leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenDemo(card.title)}
                        aria-label={`Learn more about ${card.title}`}
                        className="w-8 h-8 rounded-md bg-white border border-[#E5E1EE] text-[#111111] hover:border-[#3A1F72] hover:text-[#3A1F72] inline-flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SENDR EDITORIAL SERIF QUOTE BAND */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            {/* PLACEHOLDER: Confirm client quote and attribution */}
            <blockquote className="font-sendr-serif text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.1] tracking-[-0.01em] text-[#111111]">
              &ldquo;Using Manzil, we moved rent tracking, maintenance requests,
              and association fees out of five tools into one calm portal.&rdquo;
            </blockquote>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#3A1F72]">
              SEEF TOWERS HOA
            </p>
            <p className="mt-1.5 text-[12.5px] font-medium text-[#6B6778]">
              Fatima Al-Zayani · Association Board Member
            </p>
          </Reveal>
        </div>
      </section>

      {/* 8. HOA SPOTLIGHT — Sendr Dark Rounded Case/Spotlight Card with Right Photo */}
      <section className="bg-white pb-20 md:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-[#140B2E] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-ref-lg">
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#B8A8E8] mb-3">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Built for homeowner associations</span>
                  </div>
                  <h2
                    className="text-[clamp(1.85rem,3.4vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white"
                    style={{ textWrap: 'balance' }}
                  >
                    The community tools your competitors don&apos;t offer.
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-white/80 max-w-xl">
                    Most property platforms stop at rent and repairs. Manzil
                    also gives your association the tools to run the community
                    itself.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {HOA_FEATURES.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-xl bg-white/8 border border-white/12 p-3.5"
                    >
                      <p className="font-semibold text-white flex items-center gap-1.5">
                        <ClipboardCheck
                          className="w-3.5 h-3.5 text-[#B8A8E8] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat.title}</span>
                      </p>
                      <p className="mt-1 text-white/75 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={onOpenAssociationSetup}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-white hover:bg-[#F4F1FA] text-[#111111] text-[13.5px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>Set up your association</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 min-h-[280px] relative">
                {courtyardImgError ? (
                  <div className="w-full h-full bg-gradient-to-br from-[#3A1F72] to-[#1E1040] flex items-center justify-center p-8 text-white">
                    <p className="text-lg font-medium">
                      Homeowner Associations Portal
                    </p>
                  </div>
                ) : (
                  <img
                    src="/src/assets/images/manzil_community_courtyard_1795095940686.jpg"
                    alt="Modern residential community courtyard managed with Manzil"
                    onError={() => setCourtyardImgError(true)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
