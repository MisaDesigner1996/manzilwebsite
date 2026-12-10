import React, { useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  FileCheck2,
  FileText,
  FolderLock,
  Lock,
  PenTool,
  Play,
  ShieldCheck,
  Smartphone,
  Vote,
  BarChart3,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { CLIENT_LOGOS } from './ClientLogosStrip';

export interface Option1NewSectionsProps {
  onOpenDemo: (context?: string) => void;
}

const DIFFERENTIATORS = [
  {
    aspect: 'Scope of tools',
    others: 'Rent & repairs only — HOA communities left on spreadsheets',
    manzil: 'Rentals, facility teams, and homeowner associations in one portal',
  },
  {
    aspect: 'Accounting & currency',
    others: 'Manual CSV exports or single-currency USD billing',
    manzil: 'Integrates with 6 accounting platforms with multi-currency BHD support',
  },
  {
    aspect: 'Resident & owner experience',
    others: 'WhatsApp chaos, lost paper forms, and chasing phone calls',
    manzil: 'Tenant mobile app, WhatsApp updates, PDF e-signatures, and live technician tracking',
  },
  {
    aspect: 'Governance & records',
    others: 'Unorganized folders with no audit trail or AGM history',
    manzil: "Property Owner's Vault and full AGM scheduling, voting, and minutes",
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Managing 180 residential units and an owners association across two towers used to take three spreadsheets and endless WhatsApp threads. Manzil brought rent in BHD, technician tracking, and Zoho Books syncing into one place.',
    name: 'Tariq Al-Mansoor',
    role: 'Managing Director · Al Noor Properties',
    location: 'Manama, Bahrain',
    initials: 'TM',
    logoName: 'Al Noor Properties',
  },
  {
    quote:
      "Our annual AGM used to drag on for weeks over email. Now owners receive the agenda, cast their votes inside Manzil, and review the approved minutes and Property Owner's Vault reports the same afternoon.",
    name: 'Fatima Al-Zayani',
    role: 'Association Chairperson · Bayt Al Manama HOA',
    location: 'Seef District, Bahrain',
    initials: 'FZ',
    logoName: 'Bayt Al Manama',
  },
  {
    quote:
      'Mobile PDF e-signatures and WhatsApp rent receipts cut our lease renewal turnaround from five days to under ten minutes. Tenants love following technician progress right on their phone.',
    name: 'Khalid Al-Dosari',
    role: 'Portfolio Manager · Qasr Holdings',
    location: 'Riffa & GCC Portfolios',
    initials: 'KD',
    logoName: 'Qasr Holdings',
  },
];

export const Option1NewSections: React.FC<Option1NewSectionsProps> = ({
  onOpenDemo,
}) => {
  const [mobileSigned, setMobileSigned] = useState(false);

  return (
    <>
      {/* 4a. HOW WE'RE DIFFERENT */}
      <section className="bg-white py-10 md:py-24 border-t border-[#ECE8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#7060A0] mb-2.5 sm:mb-3">
                Why Manzil
              </p>
              <h2
                className="font-display text-[clamp(1.6rem,4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                How we&apos;re different
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[17.5px] leading-[1.5] tracking-[-0.015em] text-[#666472] max-w-2xl mx-auto">
                Built specifically for landlords, residential communities, and
                property teams across Bahrain and the GCC — without patching
                disconnected tools together.
              </p>
            </div>

            <div className="mt-7 sm:mt-12 rounded-[20px] sm:rounded-[24px] bg-[#F7F5FA] border border-[#ECE8F4] p-3.5 sm:p-8 shadow-ref-sm">
              <div className="hidden md:grid grid-cols-12 gap-4 px-5 pb-3 text-[12px] font-semibold uppercase tracking-wider text-[#666472]">
                <div className="col-span-3">Area</div>
                <div className="col-span-4">Conventional Property Tools</div>
                <div className="col-span-5 text-[#3A1F72]">With Manzil</div>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-1 px-1 md:mx-0 md:px-0 md:pb-0 md:block md:space-y-3 no-scrollbar">
                {DIFFERENTIATORS.map((row) => (
                  <div
                    key={row.aspect}
                    className="w-[82%] max-w-[290px] shrink-0 snap-start md:w-auto md:max-w-none rounded-2xl bg-white border border-[#E6E2EE] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-4 items-center shadow-ref-sm hover-lift"
                  >
                    <div className="md:col-span-3">
                      <p className="text-[14px] font-semibold text-[#0A0A0A]">
                        {row.aspect}
                      </p>
                    </div>
                    <div className="md:col-span-4 text-[13px] sm:text-[13.5px] text-[#666472]">
                      <span className="md:hidden block text-[10.5px] font-semibold uppercase tracking-wider text-[#666472] mb-0.5">
                        Conventional tools
                      </span>
                      {row.others}
                    </div>
                    <div className="md:col-span-5 flex items-start gap-2 text-[13px] sm:text-[13.5px] font-medium text-[#0A0A0A]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#3A1F72] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{row.manzil}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 sm:mt-8 text-center">
                <button
                  type="button"
                  onClick={() => onOpenDemo("How we're different")}
                  className="inline-flex items-center justify-center h-[42px] px-6 text-[14px] font-medium tracking-[-0.01em] text-white bg-[#3A1F72] hover:bg-[#2E185C] active:bg-[#1E1040] rounded-full shadow-ref-sm transition-colors cursor-pointer"
                >
                  Contact us for a demo
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4b. PROPERTY OWNER'S VAULT */}
      <section className="bg-[#F7F5FA] py-10 md:py-24 border-y border-[#ECE8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-3.5 sm:space-y-5">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#7060A0]">
                  Owner Document Hub
                </p>
                <h2
                  className="font-display text-[clamp(1.6rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                  style={{ textWrap: 'balance' }}
                >
                  Property Owner&apos;s Vault
                </h2>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                  One secure place where owners keep all their documents — from
                  title deeds and signed leases to handover photos, maintenance
                  invoices, and association statements.
                </p>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
                  <div className="rounded-xl bg-white border border-[#E6E2EE] p-3.5 sm:p-5 shadow-ref-sm hover-lift">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#F4F1FA] text-[#3A1F72] inline-flex items-center justify-center mb-2 sm:mb-3">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-[13.5px] sm:text-[15px] font-semibold text-[#0A0A0A]">
                      Data Security
                    </h3>
                    <p className="mt-1 text-[11.5px] sm:text-[13px] leading-[1.45] sm:leading-[1.5] text-[#666472]">
                      Encrypted document storage with role-scoped owner access
                      and full audit logs.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white border border-[#E6E2EE] p-3.5 sm:p-5 shadow-ref-sm hover-lift">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#F4F1FA] text-[#3A1F72] inline-flex items-center justify-center mb-2 sm:mb-3">
                      <BarChart3 className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-[13.5px] sm:text-[15px] font-semibold text-[#0A0A0A]">
                      Reporting
                    </h3>
                    <p className="mt-1 text-[11.5px] sm:text-[13px] leading-[1.45] sm:leading-[1.5] text-[#666472]">
                      Download BHD income statements, expense receipts, and
                      building financial reports anytime.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[20px] sm:rounded-[24px] bg-white border border-[#E4DFF0] p-4 sm:p-6 shadow-ref-md space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFEAF8]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#3A1F72] text-white flex items-center justify-center shrink-0">
                        <FolderLock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13.5px] sm:text-[14px] font-semibold text-[#0A0A0A] truncate">
                          Owner Vault · Unit 3A &amp; 4C
                        </p>
                        <p className="text-[11.5px] sm:text-[12px] text-[#666472]">
                          Encrypted &amp; synced with Zoho Books
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3A1F72] bg-[#F4F1FA] px-2.5 py-1 rounded-full shrink-0">
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      <span>Private</span>
                    </span>
                  </div>

                  <div className="space-y-2.5 text-[12.5px]">
                    {[
                      {
                        doc: 'Title Deed & Registration Certificate.pdf',
                        cat: 'Ownership Record',
                        meta: 'Verified · 2.4 MB',
                      },
                      {
                        doc: 'Signed Tenancy Lease · Unit 3A (2026).pdf',
                        cat: 'PDF E-Signed',
                        meta: 'Signed by both parties',
                      },
                      {
                        doc: 'Q4 BHD Rental & HOA Financial Report.pdf',
                        cat: 'Reporting',
                        meta: '4,850 BHD net summary',
                      },
                      {
                        doc: 'AC & Handover Inspection Photos.zip',
                        cat: 'Facility Vault',
                        meta: '12 timestamped photos',
                      },
                    ].map((item) => (
                      <div
                        key={item.doc}
                        className="rounded-xl bg-[#FAF9FC] border border-[#ECE8F4] px-3 sm:px-4 py-2 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3"
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                          <FileText
                            className="w-4 h-4 text-[#3A1F72] shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0A0A0A] truncate">
                              {item.doc}
                            </p>
                            <p className="text-[11px] text-[#666472]">
                              {item.meta}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-[#3A1F72] shrink-0 pl-6 sm:pl-0">
                          {item.cat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4c. AGM MEETING MANAGEMENT */}
      <section className="bg-white py-10 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4 sm:space-y-5">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#7060A0]">
                  Community Governance
                </p>
                <h2
                  className="font-display text-[clamp(1.65rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                  style={{ textWrap: 'balance' }}
                >
                  AGM Meeting Management
                </h2>
                <p className="text-[15px] sm:text-[15.5px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                  Meeting scheduling, voting, and minutes in one place. Give
                  every association owner a clear schedule, transparent online
                  ballots, and an official archive of decisions.
                </p>

                <div className="space-y-3 pt-1">
                  {[
                    {
                      icon: Calendar,
                      title: 'Meeting scheduling & reminders',
                      desc: 'Publish AGM dates, agendas, and quorum targets with automated email & WhatsApp invites.',
                    },
                    {
                      icon: Vote,
                      title: 'Digital owner voting',
                      desc: 'Owners vote on budgets, repairs, and board elections directly from desktop or mobile.',
                    },
                    {
                      icon: FileCheck2,
                      title: 'Approved minutes & resolution records',
                      desc: 'Record attendance, resolutions, and downloadable meeting minutes in Arabic and English.',
                    },
                  ].map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-3.5">
                        <div className="w-8 h-8 rounded-lg bg-[#F4F1FA] text-[#3A1F72] inline-flex items-center justify-center shrink-0 mt-0.5">
                          <ItemIcon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-[14.5px] font-semibold text-[#0A0A0A]">
                            {item.title}
                          </p>
                          <p className="text-[13px] leading-[1.5] text-[#666472]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 lg:order-1">
                <div className="rounded-[20px] sm:rounded-[24px] bg-[#1E1040] text-white border border-[#3A1F72] p-4 sm:p-7 shadow-ref-lg space-y-4 sm:space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
                        Annual General Meeting
                      </p>
                      <p className="font-display text-base sm:text-lg font-semibold text-white mt-0.5">
                        Al Noor Tower · 2026 AGM
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white text-[#1E1040] text-[11px] font-semibold shrink-0">
                      Quorum Reached
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                    <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 sm:p-3">
                      <p className="text-[10px] sm:text-[10.5px] text-white/70">Scheduled</p>
                      <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 tabular-nums">
                        18:00 AST
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 sm:p-3">
                      <p className="text-[10px] sm:text-[10.5px] text-white/70">Votes Cast</p>
                      <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 tabular-nums">
                        38 / 40
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 sm:p-3">
                      <p className="text-[10px] sm:text-[10.5px] text-white/70">Minutes</p>
                      <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                        Approved
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/8 border border-white/15 p-3.5 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                      <span className="font-semibold text-white">
                        Resolution #2 · Courtyard Shade &amp; Solar Upgrade
                      </span>
                      <span className="text-white/80 font-semibold tabular-nums shrink-0">
                        89% Yes
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                      <div className="h-full w-[89%] bg-white rounded-full" />
                    </div>
                    <p className="text-[11.5px] text-white/75">
                      Minutes &amp; signed resolution stored automatically in
                      Property Owner&apos;s Vault.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4d. SIGN DOCUMENTS ON MOBILE */}
      <section className="bg-[#F7F5FA] py-10 md:py-24 border-y border-[#ECE8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-3.5 sm:space-y-5">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#7060A0]">
                  PDF E-Signature
                </p>
                <h2
                  className="font-display text-[clamp(1.6rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                  style={{ textWrap: 'balance' }}
                >
                  Sign documents on mobile
                </h2>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.55] tracking-[-0.01em] text-[#666472]">
                  Send lease agreements, renewal addenda, and owner approvals
                  straight to the tenant or owner mobile app. Review clauses and
                  sign right on your phone screen in seconds — zero printing or
                  office visits.
                </p>
                <ul className="space-y-2 sm:space-y-2.5 text-[13px] sm:text-[13.5px] font-medium text-[#0A0A0A]">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#3A1F72] shrink-0" aria-hidden="true" />
                    <span>Review lease terms &amp; BHD schedule on mobile</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#3A1F72] shrink-0" aria-hidden="true" />
                    <span>Hand-sign PDF directly on the touchscreen</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#3A1F72] shrink-0" aria-hidden="true" />
                    <span>Instant signed copy filed in Owner&apos;s Vault</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setMobileSigned((s) => !s)}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#3A1F72] hover:bg-[#2E185C] text-white text-[13px] font-medium shadow-ref-sm transition-colors cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {mobileSigned
                      ? 'Watch live signing animation'
                      : 'Lock in signed confirmation'}
                  </span>
                </button>
              </div>

              {/* Dual Full-Height Mobile Phone Screens — ALWAYS in same row & same height */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-7 items-stretch">
                  {/* Phone Screen 1: Full Mobile Document Review */}
                  <div className="w-full max-w-[172px] sm:max-w-[285px] mx-auto h-full flex flex-col rounded-[22px] sm:rounded-[38px] bg-[#14111D] p-1.5 sm:p-2.5 shadow-ref-lg border-[2px] sm:border-[3px] border-[#2C2344]">
                    <div className="flex-1 rounded-[17px] sm:rounded-[30px] bg-white text-[#0A0A0A] overflow-hidden flex flex-col justify-between min-h-[290px] sm:min-h-[480px]">
                      <div>
                        {/* iOS-style Status Bar & Dynamic Island */}
                        <div className="px-2.5 sm:px-5 pt-2 sm:pt-3 pb-1 sm:pb-2 flex items-center justify-between text-[8px] sm:text-[10.5px] font-semibold text-[#0A0A0A]">
                          <span>9:41</span>
                          <span className="w-10 sm:w-20 h-2.5 sm:h-4 rounded-full bg-[#14111D]" />
                          <span>5G</span>
                        </div>

                        {/* Mobile App Header */}
                        <div className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 border-b border-[#EFEAF8] flex items-center justify-between bg-[#FAF9FC]">
                          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                            <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-md bg-[#3A1F72] text-white text-[8px] sm:text-[10px] font-bold inline-flex items-center justify-center shrink-0">
                              M
                            </span>
                            <div className="min-w-0">
                              <p className="text-[9px] sm:text-[11.5px] font-semibold text-[#0A0A0A] leading-tight truncate">
                                Lease_Renewal_3A.pdf
                              </p>
                              <p className="text-[7.5px] sm:text-[9.5px] text-[#666472] truncate">
                                Al Noor Properties · 3A
                              </p>
                            </div>
                          </div>
                          <Smartphone
                            className="hidden sm:block w-3.5 h-3.5 text-[#7060A0] shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      {/* Document Page Inside Mobile Screen */}
                      <div className="flex-1 p-2 sm:p-4 space-y-1.5 sm:space-y-3 bg-[#F7F5FA]/60 text-left flex flex-col justify-between">
                        <div className="rounded-lg sm:rounded-xl bg-white border border-[#E6E2EE] p-2 sm:p-3.5 shadow-xs space-y-1.5 sm:space-y-2.5">
                          <div className="flex items-center justify-between border-b border-[#F2EFF8] pb-1 sm:pb-2 gap-1">
                            <span className="text-[7.5px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#3A1F72] truncate">
                              Tenancy Agreement
                            </span>
                            <span className="text-[7.5px] sm:text-[10px] font-medium text-[#666472] shrink-0">
                              1 / 2
                            </span>
                          </div>

                          <div className="space-y-0.5 sm:space-y-1.5 text-[8px] sm:text-[10.5px] text-[#4A4754] leading-snug sm:leading-relaxed">
                            <p className="truncate">
                              <strong className="text-[#0A0A0A]">Tenant:</strong>{' '}
                              Noora Hassan
                            </p>
                            <p className="truncate">
                              <strong className="text-[#0A0A0A]">Rent:</strong>{' '}
                              480 BHD / mo
                            </p>
                            <p className="truncate">
                              <strong className="text-[#0A0A0A]">Term:</strong>{' '}
                              12 Months
                            </p>
                          </div>

                          {/* Simulated Document Text Lines */}
                          <div className="pt-0.5 sm:pt-1 space-y-1 sm:space-y-1.5">
                            <div className="h-1 sm:h-1.5 w-full rounded bg-[#EFEAF8]" />
                            <div className="h-1 sm:h-1.5 w-11/12 rounded bg-[#EFEAF8]" />
                            <div className="hidden sm:block h-1.5 w-4/5 rounded bg-[#EFEAF8]" />
                          </div>

                          <div className="pt-1 sm:pt-2 border-t border-dashed border-[#D8D0EA] flex items-center justify-between text-[7.5px] sm:text-[10px] gap-1">
                            <span className="text-[#666472] truncate">
                              Signature
                            </span>
                            <span className="font-semibold text-[#3A1F72] shrink-0">
                              Required →
                            </span>
                          </div>
                        </div>

                        <div className="rounded-lg sm:rounded-xl bg-[#EFEBF8] px-2 sm:px-3 py-1.5 sm:py-2 text-[7.5px] sm:text-[10.5px] text-[#3A1F72] font-medium leading-tight">
                          Encrypted PDF · Owner&apos;s Vault
                        </div>
                      </div>

                      {/* Mobile Bottom Action Bar + Home Indicator */}
                      <div className="px-2.5 sm:px-4 pt-1.5 sm:pt-2 pb-2 sm:pb-3 bg-white border-t border-[#EFEAF8] space-y-1.5 sm:space-y-2.5">
                        <button
                          type="button"
                          onClick={() => setMobileSigned(true)}
                          className="w-full py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#3A1F72] hover:bg-[#2E185C] text-white text-[9.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer"
                        >
                          Tap to Sign
                        </button>
                        <div className="mx-auto w-12 sm:w-24 h-0.5 sm:h-1 rounded-full bg-[#14111D]/20" />
                      </div>
                    </div>
                  </div>

                  {/* Phone Screen 2: Animated Hand Signing Touchscreen */}
                  <div className="w-full max-w-[172px] sm:max-w-[285px] mx-auto h-full flex flex-col rounded-[22px] sm:rounded-[38px] bg-[#14111D] p-1.5 sm:p-2.5 shadow-ref-lg border-[2px] sm:border-[3px] border-[#3A1F72]">
                    <div className="flex-1 rounded-[17px] sm:rounded-[30px] bg-white text-[#0A0A0A] overflow-hidden flex flex-col justify-between min-h-[290px] sm:min-h-[480px]">
                      <div>
                        {/* iOS-style Status Bar & Dynamic Island */}
                        <div className="px-2.5 sm:px-5 pt-2 sm:pt-3 pb-1 sm:pb-2 flex items-center justify-between text-[8px] sm:text-[10.5px] font-semibold text-[#0A0A0A]">
                          <span>9:42</span>
                          <span className="w-10 sm:w-20 h-2.5 sm:h-4 rounded-full bg-[#14111D]" />
                          <span>100%</span>
                        </div>

                        {/* Mobile App Header */}
                        <div className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 border-b border-[#EFEAF8] flex items-center justify-between bg-[#FAF9FC] gap-1">
                          <div className="min-w-0">
                            <p className="text-[9px] sm:text-[11.5px] font-semibold text-[#0A0A0A] leading-tight truncate">
                              Sign Lease Agreement
                            </p>
                            <p className="text-[7.5px] sm:text-[9.5px] text-[#7060A0] truncate">
                              Draw with finger
                            </p>
                          </div>
                          <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-[#F4F1FA] text-[#3A1F72] text-[7.5px] sm:text-[9.5px] font-semibold shrink-0">
                            PDF
                          </span>
                        </div>
                      </div>

                      {/* Main Touchscreen Signing Canvas */}
                      <div className="flex-1 p-2 sm:p-4 flex flex-col justify-between bg-white">
                        <div className="rounded-lg sm:rounded-xl bg-[#FAF9FC] border border-[#ECE8F4] px-2 sm:px-3 py-1 sm:py-2 flex items-center justify-between text-[8px] sm:text-[10.5px] gap-1">
                          <span className="font-medium text-[#0A0A0A] truncate">
                            3A · 480 BHD
                          </span>
                          <span className="font-semibold text-[#3A1F72] shrink-0">
                            Verified
                          </span>
                        </div>

                        {/* Interactive Signature Pad with Animated Hand */}
                        <div className="relative my-1.5 sm:my-3 rounded-xl sm:rounded-2xl bg-[#F7F5FA] border border-dashed sm:border-2 border-[#B7A6DE] p-1.5 sm:p-3 flex flex-col justify-between min-h-[96px] sm:min-h-[195px] overflow-hidden">
                          <div className="flex items-center justify-between text-[7.5px] sm:text-[10px] gap-1">
                            <span className="font-semibold uppercase tracking-wider text-[#7060A0] truncate">
                              {mobileSigned ? 'Signed PDF' : 'Signature Pad'}
                            </span>
                            <span className="text-[#666472] shrink-0">Noora H.</span>
                          </div>

                          <svg
                            viewBox="0 0 220 90"
                            className="w-full h-14 sm:h-28 overflow-hidden"
                            aria-label="Animated hand drawing signature on mobile screen"
                          >
                            {/* Baseline signing guide */}
                            <line
                              x1="14"
                              y1="66"
                              x2="206"
                              y2="66"
                              stroke="#D8D0EA"
                              strokeWidth="1"
                              strokeDasharray="3 3"
                            />

                            {/* Cursive Handwritten Signature Stroke */}
                            <path
                              d="M 24 54 C 36 22, 48 64, 64 34 C 76 16, 88 60, 104 38 C 120 18, 134 56, 152 40 C 166 28, 180 46, 196 34"
                              fill="none"
                              stroke="#3A1F72"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              pathLength={100}
                              strokeDasharray="100"
                              strokeDashoffset={mobileSigned ? 0 : 100}
                            >
                              {!mobileSigned && (
                                <animate
                                  attributeName="stroke-dashoffset"
                                  values="100;0;0;100"
                                  keyTimes="0;0.64;0.9;1"
                                  dur="4.4s"
                                  repeatCount="indefinite"
                                />
                              )}
                            </path>

                            {/* Animated Signing Hand + Touchscreen Ripple */}
                            {!mobileSigned && (
                              <g>
                                <animateMotion
                                  dur="4.4s"
                                  repeatCount="indefinite"
                                  path="M 24 54 C 36 22, 48 64, 64 34 C 76 16, 88 60, 104 38 C 120 18, 134 56, 152 40 C 166 28, 180 46, 196 34"
                                  keyPoints="0;1;1;0"
                                  keyTimes="0;0.64;0.9;1"
                                  calcMode="linear"
                                />
                                {/* Touch contact ring at fingertip (0,0) */}
                                <circle
                                  cx="0"
                                  cy="0"
                                  r="7"
                                  fill="#3A1F72"
                                  fillOpacity="0.16"
                                />
                                <circle
                                  cx="0"
                                  cy="0"
                                  r="3"
                                  fill="#3A1F72"
                                />
                                {/* Illustrated Hand Holding Index / Stylus */}
                                <g transform="translate(-2, 2)">
                                  <path
                                    d="M 2 0 L 8 15 C 9 18, 13 18, 14 15 L 15 11 C 17 10, 20 12, 20 15 L 22 14 C 24 13, 27 15, 27 18 L 28 29 C 28 36, 22 41, 15 41 L 8 41 C 2 41, -3 36, -4 29 L -5 20 C -5 17, -2 15, 1 17 L 0 4 C -1 1, 1 -1, 2 0 Z"
                                    fill="#F6D5BE"
                                    stroke="#1E1040"
                                    strokeWidth="1.5"
                                    strokeLinejoin="round"
                                  />
                                  <path
                                    d="M 1 4 L 4 12"
                                    stroke="#1E1040"
                                    strokeWidth="1.1"
                                    strokeLinecap="round"
                                    opacity="0.45"
                                  />
                                </g>
                              </g>
                            )}
                          </svg>

                          <p className="text-[7px] sm:text-[10px] text-[#666472] text-right truncate">
                            Timestamped · Audit trail
                          </p>
                        </div>

                        {/* Bottom Confirmation Pill inside Phone Screen */}
                        <div
                          className={`rounded-lg sm:rounded-xl px-2 sm:px-3.5 py-1.5 sm:py-2.5 text-[7.5px] sm:text-[11px] flex items-center gap-1.5 sm:gap-2 transition-colors ${
                            mobileSigned
                              ? 'bg-[#3A1F72] text-white'
                              : 'bg-[#F4F1FA] text-[#3A1F72]'
                          }`}
                        >
                          <CheckCircle2
                            className="w-3 h-3 sm:w-4 sm:h-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-semibold truncate">
                            {mobileSigned
                              ? 'Saved to Owner Vault'
                              : 'Auto-saves to Vault'}
                          </span>
                        </div>
                      </div>

                      {/* Mobile Action Footer + Home Bar */}
                      <div className="px-2.5 sm:px-4 pt-1.5 sm:pt-2 pb-2 sm:pb-3 bg-white border-t border-[#EFEAF8] space-y-1.5 sm:space-y-2.5">
                        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                          <button
                            type="button"
                            onClick={() => setMobileSigned(false)}
                            className="py-1.5 sm:py-2 rounded-lg sm:rounded-xl border border-[#E6E2EE] text-[#0A0A0A] text-[9px] sm:text-[11.5px] font-semibold cursor-pointer hover:bg-[#F7F5FA]"
                          >
                            Replay
                          </button>
                          <button
                            type="button"
                            onClick={() => setMobileSigned(true)}
                            className="py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-[#3A1F72] text-white text-[9px] sm:text-[11.5px] font-semibold cursor-pointer hover:bg-[#2E185C]"
                          >
                            Confirm
                          </button>
                        </div>
                        <div className="mx-auto w-12 sm:w-24 h-0.5 sm:h-1 rounded-full bg-[#14111D]/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4e. WHATSAPP + TIKTOK INTEGRATION */}
      <section className="bg-white py-10 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#7060A0] mb-2.5 sm:mb-3">
                Messaging &amp; Social Channels
              </p>
              <h2
                className="font-display text-[clamp(1.6rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                WhatsApp + TikTok integration
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.55] tracking-[-0.01em] text-[#666472] max-w-2xl mx-auto">
                Keep daily resident communication automatic on WhatsApp while
                publishing unit tours and community updates on TikTok.
              </p>
            </div>

            <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-2 lg:gap-6 no-scrollbar">
              {/* WhatsApp Card */}
              <article className="w-[86%] max-w-[330px] shrink-0 snap-start lg:w-auto lg:max-w-none rounded-[20px] sm:rounded-[24px] bg-[#F7F5FA] border border-[#ECE8F4] p-4 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-6 hover-lift">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#25D366] text-white inline-flex items-center justify-center shadow-xs">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2.2C6.59 2.2 2.2 6.59 2.2 12c0 1.88.53 3.69 1.54 5.25L2.4 21.8l4.7-1.29A9.77 9.77 0 0 0 12 21.8c5.41 0 9.8-4.39 9.8-9.8S17.41 2.2 12 2.2Z"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.4 8.8c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.47.07-.72.34-.25.27-.95.92-.95 2.25s.97 2.6 1.1 2.78c.14.18 1.88 2.97 4.65 4.04 2.3.89 2.77.71 3.27.67.5-.04 1.61-.66 1.84-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.52-.32-.27-.14-1.61-.79-1.86-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.14-.6-1.48-.84-2.01Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0A0A0A]">
                    WhatsApp transactional channel
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-[#666472]">
                    Send automated rent due reminders in BHD, technician
                    arrival updates, AGM alerts, and signed PDF receipts right
                    where residents already read messages.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-[#E6E2EE] p-4 shadow-ref-sm space-y-2.5 text-[12px]">
                  <div className="rounded-lg bg-[#FAF9FC] border border-[#EFEAF8] px-3.5 py-2.5">
                    <p className="font-semibold text-[#3A1F72]">
                      Manzil Official · WhatsApp
                    </p>
                    <p className="text-[#0A0A0A] mt-0.5">
                      Rent receipt for Unit 3A (480 BHD) is ready. Technician
                      Tariq confirmed for 10:00 AM.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#666472] px-1">
                    <span>Delivered in Arabic &amp; English</span>
                    <span className="font-semibold text-[#3A1F72]">Read ✓✓</span>
                  </div>
                </div>
              </article>

              {/* TikTok Card */}
              <article className="w-[86%] max-w-[330px] shrink-0 snap-start lg:w-auto lg:max-w-none rounded-[20px] sm:rounded-[24px] bg-[#1E1040] text-white border border-[#3A1F72] p-4 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-6 shadow-ref-md hover-lift">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-black border border-white/25 text-white inline-flex items-center justify-center shadow-xs">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M15.8 3c.35 2.15 1.75 3.65 3.9 3.95v2.7a6.6 6.6 0 0 1-3.9-1.28v6.23a5.4 5.4 0 1 1-4.65-5.35v2.82a2.65 2.65 0 1 0 1.9 2.53V3h2.75Z"
                        fill="#25F4EE"
                        transform="translate(-0.7, -0.4)"
                      />
                      <path
                        d="M15.8 3c.35 2.15 1.75 3.65 3.9 3.95v2.7a6.6 6.6 0 0 1-3.9-1.28v6.23a5.4 5.4 0 1 1-4.65-5.35v2.82a2.65 2.65 0 1 0 1.9 2.53V3h2.75Z"
                        fill="#FE2C55"
                        transform="translate(0.7, 0.4)"
                      />
                      <path
                        d="M15.8 3c.35 2.15 1.75 3.65 3.9 3.95v2.7a6.6 6.6 0 0 1-3.9-1.28v6.23a5.4 5.4 0 1 1-4.65-5.35v2.82a2.65 2.65 0 1 0 1.9 2.53V3h2.75Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    TikTok property &amp; community showcase
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-white/80">
                    Connect your building&apos;s TikTok channel to showcase
                    vacant apartments, share community events, and turn local
                    viewers into verified rental inquiries.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 sm:p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-12 sm:w-11 sm:h-14 rounded-lg bg-[#3A1F72] border border-white/25 flex items-center justify-center shrink-0">
                      <Play className="w-4 h-4 text-white fill-current" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-white truncate">
                        2BR Seef Tour · 480 BHD / mo
                      </p>
                      <p className="text-[11.5px] text-white/75 truncate">
                        Direct lead routing into Manzil
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white text-[#1E1040] text-[11px] font-semibold shrink-0">
                    Connected
                  </span>
                </div>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4f. TESTIMONIALS — 3 Bahrain / GCC Property Managers & Owners */}
      <section className="bg-[#F7F5FA] py-10 md:py-24 border-t border-[#ECE8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-12">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#7060A0] mb-2.5 sm:mb-3">
                Customer Testimonials
              </p>
              <h2
                className="font-display text-[clamp(1.6rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                Trusted across Bahrain &amp; the GCC
              </h2>
            </div>

            {/* PLACEHOLDER: Confirm quoted names and organizations with Bahrain/GCC clients */}
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6 no-scrollbar">
              {TESTIMONIALS.map((item) => {
                const orgLogo = CLIENT_LOGOS.find(
                  (c) => c.name === item.logoName
                );
                return (
                  <article
                    key={item.name}
                    className="w-[84%] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none h-full rounded-2xl bg-white border border-[#E6E2EE] p-4 sm:p-7 shadow-ref-sm hover-lift flex flex-col justify-between space-y-4 sm:space-y-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                        <div className="flex items-center gap-1 text-[#3A1F72]">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <svg
                              key={starIdx}
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                          ))}
                        </div>
                        {orgLogo && (
                          <div
                            title={orgLogo.name}
                            className="w-[96px] sm:w-[116px] shrink-0 opacity-90"
                          >
                            {orgLogo.logo}
                          </div>
                        )}
                      </div>
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.6] tracking-[-0.01em] text-[#0A0A0A]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="pt-3.5 sm:pt-4 border-t border-[#F0ECF8] flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#3A1F72] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                        {item.initials}
                      </div>
                      <div>
                        <p className="text-[13px] sm:text-[13.5px] font-semibold text-[#0A0A0A]">
                          {item.name}
                        </p>
                        <p className="text-[11px] sm:text-[11.5px] text-[#666472]">
                          {item.role} · {item.location}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
