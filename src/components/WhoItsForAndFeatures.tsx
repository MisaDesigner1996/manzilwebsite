import React, { useState } from 'react';
import { Reveal } from './Reveal';

export interface WhoItsForAndFeaturesProps {
  onOpenDemo: () => void;
}

const FEATURES_LIST = [
  {
    title: 'Multi-currency',
    description:
      'Collect rent, association fees, and owner payouts in BHD and regional currencies with clear conversion records.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M14.8 9a2 2 0 0 0-1.8-1h-2a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-1.8-1" />
        <path d="M12 6v2m0 8v2" />
      </svg>
    ),
  },
  {
    title: 'Tenant mobile app',
    description:
      'Tenants pay rent, view unit balances, download receipts, and submit maintenance photos directly from their phone.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <line x1="11" y1="18" x2="13" y2="18" />
      </svg>
    ),
  },
  {
    title: 'Remote technician visibility and tracking',
    description:
      'Track technician dispatch, arrival status, repair notes, and completion photos live without chasing calls.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'PDF e-signature',
    description:
      'Send tenancy contracts, renewals, and association resolutions for fast mobile PDF e-signature with audit trails.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M8 16c1.5-2 2.5-2 3.5 0s2 1.5 3.5-1" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp transactional communication channel',
    description:
      'Send automated rent reminders, repair status updates, and official receipts straight through WhatsApp.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    title: 'Accounting software integrations',
    description:
      'Integrates directly with Zoho Books, Tally, Xero, Microsoft Dynamics, Odoo, and Oracle.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="3" width="8" height="8" rx="1.5" />
        <rect x="14" y="13" width="8" height="8" rx="1.5" />
        <path d="M10 7h4a2 2 0 0 1 2 2v4" />
        <path d="M14 17h-4a2 2 0 0 1-2-2v-4" />
      </svg>
    ),
  },
  {
    title: 'Rent and payments',
    description:
      'Track collections in BHD, send reminders, and record payments automatically.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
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
    title: 'Association fees and notices',
    description:
      'Charge community fees by unit and share building-wide notices with read confirmations.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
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
  {
    title: 'Reports and financial summaries',
    description:
      'Clear BHD financial summaries for owners, landlords, and the association board.',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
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
];

export const WhoItsForAndFeatures: React.FC<WhoItsForAndFeaturesProps> = ({
  onOpenDemo,
}) => {
  const [landlordTab, setLandlordTab] = useState(0);
  const [tenantTab, setTenantTab] = useState(0);
  const [facilityTab, setFacilityTab] = useState(0);
  const [hoaTab, setHoaTab] = useState(0);

  return (
    <>
      {/* 6. WHO IT'S FOR — Full unified #F7F5FA rounded-[24px] rows matching incident.io screenshot 100% */}
      <section className="bg-white py-10 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-7 md:mb-20">
              <h2
                className="font-display text-[clamp(1.65rem,4.2vw,3.4rem)] font-semibold leading-[1.1] sm:leading-[1.08] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                Built for every person in the building
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[18px] font-normal leading-[1.5] sm:leading-[1.48] tracking-[-0.015em] text-[#666472] max-w-xl mx-auto">
                Landlords, tenants, facility teams, and homeowner associations
                working together from one shared portal.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={50}>
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:block lg:space-y-10 no-scrollbar">
              {/* Role 1: Landlords */}
              <div
                id="for-landlords"
                className="w-[88vw] max-w-[360px] shrink-0 snap-start lg:w-auto lg:max-w-none scroll-mt-24 rounded-[20px] sm:rounded-[24px] bg-[#F7F5FA] border border-[#ECE8F4] p-4 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                  <h3
                    className="font-display text-[22px] sm:text-[30px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#0A0A0A]"
                    style={{ textWrap: 'balance' }}
                  >
                    Know where every unit stands.
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                    Track rent, leases, and tenant records, and see your
                    portfolio in one view.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#3A1F72] hover:text-[#1E1040] transition-colors cursor-pointer"
                  >
                    <span>Explore Landlords</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  {/* White Inset Quote Card inside #F7F5FA container (1:1 match to screenshot) */}
                  {/* PLACEHOLDER: Replace with confirmed landlord quote */}
                  <div className="mt-4 rounded-xl bg-white border border-[#ECE8F4] p-4 sm:p-5 shadow-ref-sm relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 text-xs text-[#666472]"
                    >
                      ↗
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3A1F72] mb-2 pr-4">
                      Landlords · Portfolio View
                    </p>
                    <p className="text-[13px] leading-[1.55] tracking-[-0.01em] text-[#0A0A0A]">
                      &ldquo;Checking rent across 28 apartments used to take two
                      spreadsheets and endless calls. Now we see every unit in
                      ten seconds.&rdquo;
                    </p>
                    <p className="mt-2.5 text-[11.5px] font-medium text-[#666472]">
                      Tariq Al-Mansoor · Portfolio Owner
                    </p>
                  </div>
                </div>

                {/* Right Showcase */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-5 space-y-2.5">
                      <div
                        key={landlordTab}
                        className="rounded-xl bg-white border border-[#E6E2EE] p-3.5 shadow-ref-sm animate-scene-in"
                      >
                        <p className="text-[11px] font-semibold text-[#3A1F72]">
                          {landlordTab === 0
                            ? 'Rent Collected'
                            : landlordTab === 1
                            ? 'Lease Status'
                            : landlordTab === 2
                            ? 'Tenant Records'
                            : 'Portfolio Health'}
                        </p>
                        <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums">
                          {landlordTab === 0
                            ? '24 / 28 Units'
                            : landlordTab === 1
                            ? '27 Active Leases'
                            : landlordTab === 2
                            ? '100% Verified'
                            : '3 Buildings'}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#E6E2EE] p-3.5 shadow-ref-sm text-[11.5px] space-y-1.5">
                        <div className="flex justify-between">
                          <span className="font-medium text-[#0A0A0A]">
                            Unit 101
                          </span>
                          <span className="font-semibold text-[#3A1F72]">
                            Paid
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-[#0A0A0A]">
                            Unit 204
                          </span>
                          <span className="font-semibold text-[#7060A0]">
                            Reminder sent
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-7">
                      <div className="mx-auto max-w-[244px] sm:max-w-[260px] rounded-[22px] sm:rounded-[24px] bg-[#141414] text-white p-3.5 sm:p-4 shadow-ref-lg border border-[#2D2640]">
                        <div className="flex items-center justify-between text-[10px] text-white/60 pb-2.5 border-b border-white/10">
                          <span>9:41</span>
                          <span className="font-semibold text-white">
                            Manzil Mobile
                          </span>
                          <span>100%</span>
                        </div>
                        <div className="mt-3 rounded-xl bg-[#24124D] border border-white/10 p-3 sm:p-3.5">
                          <p className="text-[10.5px] font-semibold text-white/75">
                            Al Dana Building · Unit Summary
                          </p>
                          <p className="mt-1 text-sm font-semibold text-white">
                            4 Rent Reminders Sent
                          </p>
                          <p className="mt-1 text-[11px] text-white/70">
                            All lease contracts and tenant IDs synced.
                          </p>
                        </div>
                        <div className="mt-3 space-y-2 text-[11px]">
                          <div className="rounded-lg bg-white/8 px-3 py-2 flex justify-between">
                            <span className="text-white/85">Unit 302</span>
                            <span className="text-white font-semibold">
                              Paid today
                            </span>
                          </div>
                          <div className="rounded-lg bg-white/8 px-3 py-2 flex justify-between">
                            <span className="text-white/85">Unit 405</span>
                            <span className="text-white/70">Due in 3d</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#E6E2EE] grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center">
                    {['Rent', 'Leases', 'Records', 'Portfolio'].map((tab, i) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setLandlordTab(i)}
                        className={`py-1.5 px-2 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                          landlordTab === i
                            ? 'bg-white text-[#0A0A0A] shadow-ref-sm font-semibold'
                            : 'text-[#666472] hover:text-[#0A0A0A]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Role 2: Tenants */}
              <div
                id="for-tenants"
                className="w-[88vw] max-w-[360px] shrink-0 snap-start lg:w-auto lg:max-w-none scroll-mt-24 rounded-[20px] sm:rounded-[24px] bg-[#F7F5FA] border border-[#ECE8F4] p-4 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5 lg:order-2 space-y-4 sm:space-y-5">
                  <h3
                    className="font-display text-[22px] sm:text-[30px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#0A0A0A]"
                    style={{ textWrap: 'balance' }}
                  >
                    Pay rent and report issues without the back-and-forth.
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                    Check your balance, submit maintenance requests with photos,
                    and follow their progress.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#3A1F72] hover:text-[#1E1040] transition-colors cursor-pointer"
                  >
                    <span>Explore Tenants</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  {/* PLACEHOLDER: Replace with confirmed tenant testimonial */}
                  <div className="mt-4 rounded-xl bg-white border border-[#ECE8F4] p-4 sm:p-5 shadow-ref-sm relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 text-xs text-[#666472]"
                    >
                      ↗
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3A1F72] mb-2 pr-4">
                      Tenants · Self-Service
                    </p>
                    <p className="text-[13px] leading-[1.55] tracking-[-0.01em] text-[#0A0A0A]">
                      &ldquo;I upload two photos when something leaks and watch
                      the technician visit update live — zero follow-up calls
                      needed.&rdquo;
                    </p>
                    <p className="mt-2.5 text-[11.5px] font-medium text-[#666472]">
                      Noora Hassan · Resident, Unit 4B
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:order-1">
                  <div className="rounded-xl bg-white border border-[#E6E2EE] p-4 sm:p-5 shadow-ref-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F2EFF8]">
                      <span className="text-xs font-semibold text-[#0A0A0A]">
                        Tenant Portal · Unit 4B
                      </span>
                      <span
                        key={tenantTab}
                        className="text-xs font-semibold text-[#3A1F72] animate-scene-in"
                      >
                        {tenantTab === 0
                          ? 'Balance clear'
                          : tenantTab === 1
                          ? 'Ticket #108 open'
                          : tenantTab === 2
                          ? '2 photos attached'
                          : 'Live status'}
                      </span>
                    </div>

                    <div className="rounded-lg bg-[#FAF9FC] border border-[#ECE8F4] p-3.5 sm:p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                        <span className="font-semibold text-[#0A0A0A]">
                          Ticket #108 · Bathroom pipe leak
                        </span>
                        <span className="font-semibold text-[#3A1F72]">
                          Technician assigned
                        </span>
                      </div>
                      <p className="text-xs text-[#666472]">
                        2 photos attached · Visit scheduled for tomorrow, 10:00
                        AM
                      </p>
                      <div className="pt-2 flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] font-medium text-[#666472]">
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E6E2EE] text-[#0A0A0A]">
                          Submitted
                        </span>
                        <span aria-hidden="true">→</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#3A1F72] text-white">
                          Assigned
                        </span>
                        <span aria-hidden="true">→</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E6E2EE]">
                          Completed
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#E6E2EE] grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center">
                    {['Balance', 'Requests', 'Photos', 'Updates'].map(
                      (tab, i) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setTenantTab(i)}
                          className={`py-1.5 px-2 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                            tenantTab === i
                              ? 'bg-white text-[#0A0A0A] shadow-ref-sm font-semibold'
                              : 'text-[#666472] hover:text-[#0A0A0A]'
                          }`}
                        >
                          {tab}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Role 3: Facility Management */}
              <div className="w-[88vw] max-w-[360px] shrink-0 snap-start lg:w-auto lg:max-w-none rounded-[20px] sm:rounded-[24px] bg-[#F7F5FA] border border-[#ECE8F4] p-4 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center">
                <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                  <h3
                    className="font-display text-[22px] sm:text-[30px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#0A0A0A]"
                    style={{ textWrap: 'balance' }}
                  >
                    Turn requests into finished work.
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                    Receive, assign, and track maintenance jobs, with status
                    updates visible to residents.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#3A1F72] hover:text-[#1E1040] transition-colors cursor-pointer"
                  >
                    <span>Explore Facility Teams</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  {/* PLACEHOLDER: Replace with confirmed facility manager quote */}
                  <div className="mt-4 rounded-xl bg-white border border-[#ECE8F4] p-4 sm:p-5 shadow-ref-sm relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 text-xs text-[#666472]"
                    >
                      ↗
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3A1F72] mb-2 pr-4">
                      Facility Management · Operations
                    </p>
                    <p className="text-[13px] leading-[1.55] tracking-[-0.01em] text-[#0A0A0A]">
                      &ldquo;Every technician sees today&apos;s queue, parts
                      notes, and unit access in one place — no lost WhatsApp
                      threads.&rdquo;
                    </p>
                    <p className="mt-2.5 text-[11.5px] font-medium text-[#666472]">
                      Khalid Mahmood · Head of Maintenance
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-xl bg-white border border-[#E6E2EE] p-4 sm:p-5 shadow-ref-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F2EFF8]">
                      <span
                        key={facilityTab}
                        className="text-xs font-semibold text-[#0A0A0A] animate-scene-in"
                      >
                        {facilityTab === 0
                          ? 'Maintenance Queue'
                          : facilityTab === 1
                          ? 'Technician Assignment'
                          : facilityTab === 2
                          ? 'Preventive Schedule'
                          : 'Completed Job History'}
                      </span>
                      <span className="text-xs text-[#666472] tabular-nums">
                        3 active jobs
                      </span>
                    </div>
                    {[
                      {
                        job: 'Elevator preventive check',
                        tech: 'Assigned: Team A',
                        state: 'Scheduled',
                      },
                      {
                        job: 'Unit 2B · AC cooling issue',
                        tech: 'Assigned: Technician Tariq',
                        state: 'In Progress',
                      },
                      {
                        job: 'Lobby lighting repair',
                        tech: 'Resident notified automatically',
                        state: 'Completed',
                      },
                    ].map((row) => (
                      <div
                        key={row.job}
                        className="py-2 flex items-center justify-between gap-3 text-xs border-b border-[#F5F3FA] last:border-b-0"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-[#0A0A0A]">
                            {row.job}
                          </p>
                          <p className="text-[#666472]">{row.tech}</p>
                        </div>
                        <span className="font-semibold text-[#3A1F72] shrink-0">
                          {row.state}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#E6E2EE] grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center">
                    {['Queue', 'Assign', 'Schedule', 'History'].map(
                      (tab, i) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setFacilityTab(i)}
                          className={`py-1.5 px-2 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                            facilityTab === i
                              ? 'bg-white text-[#0A0A0A] shadow-ref-sm font-semibold'
                              : 'text-[#666472] hover:text-[#0A0A0A]'
                          }`}
                        >
                          {tab}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Role 4: Homeowner Associations */}
              <div
                id="for-associations"
                className="w-[88vw] max-w-[360px] shrink-0 snap-start lg:w-auto lg:max-w-none scroll-mt-24 rounded-[20px] sm:rounded-[24px] bg-[#F7F5FA] border border-[#ECE8F4] p-4 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5 lg:order-2 space-y-4 sm:space-y-5">
                  <h3
                    className="font-display text-[22px] sm:text-[30px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#0A0A0A]"
                    style={{ textWrap: 'balance' }}
                  >
                    Run your community with clarity and fairness.
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                    Manage association fees, shared-area matters, notices, and
                    decisions in one transparent space.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#3A1F72] hover:text-[#1E1040] transition-colors cursor-pointer"
                  >
                    <span>Explore Associations</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  {/* PLACEHOLDER: Replace with confirmed HOA board quote */}
                  <div className="mt-4 rounded-xl bg-white border border-[#ECE8F4] p-4 sm:p-5 shadow-ref-sm relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 text-xs text-[#666472]"
                    >
                      ↗
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3A1F72] mb-2 pr-4">
                      Homeowner Associations · Clarity
                    </p>
                    <p className="text-[13px] leading-[1.55] tracking-[-0.01em] text-[#0A0A0A]">
                      &ldquo;Owners no longer ask where community fees go —
                      every invoice, shared-area booking, and notice lives right
                      inside their portal.&rdquo;
                    </p>
                    <p className="mt-2.5 text-[11.5px] font-medium text-[#666472]">
                      Fatima Al-Zayani · Association Board
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:order-1">
                  <div className="rounded-xl bg-white border border-[#E6E2EE] p-4 sm:p-5 shadow-ref-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F2EFF8]">
                      <span
                        key={hoaTab}
                        className="text-xs font-semibold text-[#0A0A0A] animate-scene-in"
                      >
                        {hoaTab === 0
                          ? 'Association Fees Ledger'
                          : hoaTab === 1
                          ? 'Shared-Area Bookings'
                          : hoaTab === 2
                          ? 'Community Notices'
                          : 'Transparent Budget Summary'}
                      </span>
                      <span className="text-xs font-semibold text-[#3A1F72]">
                        40 / 40 Owners
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                      <div className="rounded-lg bg-[#FAF9FC] border border-[#ECE8F4] p-2.5 sm:p-3.5">
                        <p className="font-semibold text-[#0A0A0A]">
                          Association Fees
                        </p>
                        <p className="text-[#666472] mt-1">
                          36 / 40 units paid this quarter
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#FAF9FC] border border-[#ECE8F4] p-2.5 sm:p-3.5">
                        <p className="font-semibold text-[#0A0A0A]">
                          Shared Areas
                        </p>
                        <p className="text-[#666472] mt-1">
                          Courtyard, gym &amp; parking rules synced
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#E6E2EE] grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center">
                    {['Fees', 'Shared', 'Notices', 'Ledger'].map((tab, i) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setHoaTab(i)}
                        className={`py-1.5 px-2 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                          hoaTab === i
                            ? 'bg-white text-[#0A0A0A] shadow-ref-sm font-semibold'
                            : 'text-[#666472] hover:text-[#0A0A0A]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FEATURES */}
      <section
        id="features"
        className="scroll-mt-20 bg-[#F7F5FA] py-10 md:py-24 border-t border-[#ECE8F4]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2
                className="font-display text-[clamp(1.6rem,4vw,3.1rem)] font-semibold leading-[1.12] sm:leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                Everything you need to manage property and community life.
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 no-scrollbar">
              {FEATURES_LIST.map((feat) => (
                <article
                  key={feat.title}
                  className="w-[78%] max-w-[280px] shrink-0 snap-start sm:w-auto sm:max-w-none h-full rounded-xl bg-white border border-[#E6E2EE] p-4 sm:p-6 shadow-ref-sm hover-lift hover:border-[#C5B7E3] flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#F4F1FA] text-[#3A1F72] inline-flex items-center justify-center shrink-0">
                    {feat.icon}
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#0A0A0A]">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.52] tracking-[-0.01em] text-[#666472]">
                      {feat.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
