import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BellRing,
  Building2,
  Camera,
  CheckCircle2,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Home,
  Layers,
  MessageSquareWarning,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import { Reveal } from './Reveal';

const PAIN_CARDS = [
  {
    status: 'Rent Spreadsheet',
    text: 'Rent is late and no one knows who has paid',
    actor: 'Landlord',
    actorInitials: 'LM',
    pillBg: 'bg-[#3A1F72]',
    offset: 'justify-start sm:pl-4',
    icon: FileSpreadsheet,
  },
  {
    status: 'Phone & WhatsApp',
    text: 'Maintenance requests disappear between the tenant and the technician',
    actor: 'Tariq · Tech',
    actorInitials: 'TM',
    pillBg: 'bg-[#7060A0]',
    offset: 'justify-center',
    icon: MessageSquareWarning,
  },
  {
    status: 'Paper Notebooks',
    text: "Owners have no visibility into the association's finances",
    actor: 'HOA Board',
    actorInitials: 'HB',
    pillBg: 'bg-[#1E1040]',
    offset: 'justify-start sm:pl-6',
    icon: NotebookPen,
  },
  {
    status: 'Scattered Notices',
    text: 'Notices and decisions reach residents too late or not at all',
    actor: 'Noora · Resident',
    actorInitials: 'NH',
    pillBg: 'bg-[#593D99]',
    offset: 'justify-center',
    icon: BellRing,
  },
];

const SOLUTION_CARDS = [
  {
    status: 'Synced',
    text: 'Rent status updated — 24 / 28 units paid',
    actor: 'Manzil',
    actorInitials: 'M',
    pillBg: 'bg-[#3A1F72]',
    offset: 'justify-start sm:pl-4',
    icon: CreditCard,
  },
  {
    status: 'Assigned',
    text: 'Ticket #108 routed to Tariq with 2 photos',
    actor: 'Tariq · Tech',
    actorInitials: 'TM',
    pillBg: 'bg-[#7060A0]',
    offset: 'justify-center',
    icon: Wrench,
  },
  {
    status: 'Transparent',
    text: 'HOA fee ledger & reserve report live for owners',
    actor: 'Manzil',
    actorInitials: 'M',
    pillBg: 'bg-[#3A1F72]',
    offset: 'justify-start sm:pl-6',
    icon: Building2,
  },
  {
    status: 'Confirmed',
    text: 'Building notice delivered — 34 / 40 read',
    actor: 'Noora · Resident',
    actorInitials: 'NH',
    pillBg: 'bg-[#593D99]',
    offset: 'justify-center',
    icon: CheckCircle2,
  },
];

const ORBIT_MODULES = [
  { label: 'Rent', icon: CreditCard },
  { label: 'Leases', icon: FileText },
  { label: 'Photo Tickets', icon: Camera },
  { label: 'Facility Ops', icon: Wrench },
  { label: 'HOA Fees', icon: Building2 },
  { label: 'Notices', icon: BellRing },
];

const HUB_ROLES = [
  {
    id: 'landlords',
    role: 'Landlords',
    detail: 'Units, rent & leases',
    icon: Building2,
    coreHeadline: 'Portfolio & Rent Visibility',
    coreSummary:
      'Every unit, active lease, and rent reminder synced automatically without chasing spreadsheets.',
    metrics: [
      { label: 'Rent Collected', value: '24 / 28 Units' },
      { label: 'Active Leases', value: '27 Verified' },
      { label: 'Reminders', value: '4 Auto-sent' },
    ],
    spokeX: 140,
  },
  {
    id: 'tenants',
    role: 'Tenants',
    detail: 'Payments & photo tickets',
    icon: Home,
    coreHeadline: 'Self-Service Rent & Repairs',
    coreSummary:
      'Tenants check balances, submit maintenance requests with photos, and follow live repair progress.',
    metrics: [
      { label: 'Account Balance', value: 'Clear' },
      { label: 'Open Request', value: 'Ticket #108' },
      { label: 'Visit Status', value: 'Scheduled 10am' },
    ],
    spokeX: 380,
  },
  {
    id: 'facility',
    role: 'Facility Team',
    detail: 'Jobs & technician updates',
    icon: Wrench,
    coreHeadline: 'Assigned Jobs & Schedules',
    coreSummary:
      'Technicians receive clear job queues with unit photos while residents see every status update live.',
    metrics: [
      { label: 'Active Queue', value: '3 Jobs' },
      { label: 'Technician', value: 'Tariq Assigned' },
      { label: 'Preventive', value: 'On Schedule' },
    ],
    spokeX: 620,
  },
  {
    id: 'hoa',
    role: 'Homeowner Association',
    detail: 'Fees, notices & finances',
    icon: Users,
    coreHeadline: 'Transparent Community Governance',
    coreSummary:
      'Board members track unit fees, post building-wide notices, and share clear financial summaries.',
    metrics: [
      { label: 'HOA Fees', value: '36 / 40 Paid' },
      { label: 'Notice Read', value: '34 / 40 Owners' },
      { label: 'Shared Areas', value: 'Synced' },
    ],
    spokeX: 860,
  },
];

export const ProblemAndSolution: React.FC = () => {
  const [canvasMode, setCanvasMode] = useState<'problem' | 'solution'>(
    'problem'
  );
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);

  const activeCards = canvasMode === 'problem' ? PAIN_CARDS : SOLUTION_CARDS;
  const activeRole = HUB_ROLES[activeRoleIdx];
  const ActiveRoleIcon = activeRole.icon;

  return (
    <>
      {/* 4. PROBLEM SECTION */}
      <section className="bg-[#F7F5FA] border-y border-[#ECE8F4] py-10 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <div
                className="inline-flex items-center p-1 rounded-full bg-[#ECE8F4] mb-6 sm:mb-7"
                role="group"
                aria-label="Compare fragmented tools and unified Manzil workflow"
              >
                <button
                  type="button"
                  onClick={() => setCanvasMode('problem')}
                  aria-pressed={canvasMode === 'problem'}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium tracking-[-0.01em] transition-all cursor-pointer ${
                    canvasMode === 'problem'
                      ? 'bg-white text-[#0A0A0A] shadow-ref-sm'
                      : 'text-[#666472] hover:text-[#0A0A0A]'
                  }`}
                >
                  Problem
                </button>
                <button
                  type="button"
                  onClick={() => setCanvasMode('solution')}
                  aria-pressed={canvasMode === 'solution'}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium tracking-[-0.01em] transition-all cursor-pointer ${
                    canvasMode === 'solution'
                      ? 'bg-white text-[#0A0A0A] shadow-ref-sm'
                      : 'text-[#666472] hover:text-[#0A0A0A]'
                  }`}
                >
                  Solution
                </button>
              </div>

              <h2
                className="font-display text-[clamp(1.7rem,4vw,3.25rem)] font-semibold leading-[1.12] sm:leading-[1.1] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                Running a property or a community shouldn&apos;t feel like
                juggling five tools.
              </h2>

              <p className="mt-4 text-[15px] sm:text-[18px] font-normal leading-[1.5] sm:leading-[1.48] tracking-[-0.015em] text-[#666472] max-w-2xl mx-auto">
                Rent in one spreadsheet, complaints in WhatsApp, association fees
                in a notebook, and maintenance requests lost in calls. Every
                group ends up chasing the others for answers.
              </p>
            </div>

            <div className="mt-7 sm:mt-14 flex flex-col items-center">
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium tracking-[-0.01em] shadow-ref-sm transition-colors ${
                  canvasMode === 'problem'
                    ? 'bg-[#1E1040] text-white'
                    : 'bg-[#3A1F72] text-white'
                }`}
              >
                {canvasMode === 'problem' ? (
                  <AlertCircle className="w-4 h-4 text-white" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-white" aria-hidden="true" />
                )}
                <span>
                  {canvasMode === 'problem'
                    ? 'Every group chasing answers'
                    : 'All properties connected'}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="hidden lg:block w-full max-w-5xl h-16 -mb-0.5"
              >
                <svg
                  viewBox="0 0 1000 64"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                >
                  <line
                    x1="500"
                    y1="0"
                    x2="500"
                    y2="30"
                    stroke="#DCD5EA"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M 500 24 Q 500 32 490 32 L 134 32 Q 122 32 122 44 L 122 64"
                    stroke="#DCD5EA"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 500 24 Q 500 32 490 32 L 386 32 Q 374 32 374 44 L 374 64"
                    stroke="#DCD5EA"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 500 24 Q 500 32 510 32 L 614 32 Q 626 32 626 44 L 626 64"
                    stroke="#DCD5EA"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 500 24 Q 500 32 510 32 L 866 32 Q 878 32 878 44 L 878 64"
                    stroke="#DCD5EA"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div
                aria-hidden="true"
                className="lg:hidden h-6 w-[1.5px] bg-[#DCD5EA]"
              />

              <div
                key={canvasMode}
                className="w-full flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 animate-scene-in no-scrollbar"
              >
                {activeCards.map((card) => {
                  const CardIcon = card.icon;
                  return (
                    <div
                      key={card.text}
                      className="w-[76%] max-w-[268px] shrink-0 snap-start sm:w-auto sm:max-w-none flex flex-col"
                    >
                      <div className="h-full rounded-xl bg-white border border-[#EAE5F3] px-4 py-3.5 sm:py-4 shadow-ref-md hover-lift flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-lg bg-[#F3EFFA] text-[#3A1F72] flex items-center justify-center shrink-0 mt-0.5">
                          <CardIcon className="w-4 h-4" aria-hidden="true" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#7060A0]">
                            {card.status}
                          </p>
                          <p className="mt-0.5 text-[12.5px] font-medium leading-[1.45] tracking-[-0.01em] text-[#0A0A0A]">
                            {card.text}
                          </p>
                        </div>
                      </div>

                      <div className={`mt-3 flex ${card.offset}`}>
                        <div className="relative inline-flex items-center">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 16 16"
                            fill="#0A0A0A"
                            aria-hidden="true"
                            className="absolute -top-2.5 -right-2.5 rotate-12"
                          >
                            <path d="M2 1.5L13.5 6.5L8.2 8.4L6.2 13.8L2 1.5Z" />
                          </svg>
                          <div
                            className={`inline-flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-full ${card.pillBg} text-white text-[11px] font-medium shadow-ref-sm`}
                          >
                            <span className="w-4 h-4 rounded-full bg-white/20 text-[9px] font-semibold inline-flex items-center justify-center">
                              {card.actorInitials}
                            </span>
                            <span>{card.actor}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SOLUTION SECTION — Interactive Orbital Platform Hub with modern Lucide icons */}
      <section id="solution-hub" className="bg-white pt-10 md:pt-28 pb-8 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-4xl mx-auto">
              <h2
                className="font-display text-[clamp(1.7rem,4.4vw,3.55rem)] font-semibold leading-[1.1] sm:leading-[1.08] tracking-[-0.025em] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                One portal for everyone who lives in, rents, or manages a
                building.
              </h2>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-[18px] font-normal leading-[1.5] sm:leading-[1.48] tracking-[-0.015em] text-[#666472] max-w-2xl mx-auto">
                Manzil connects the landlord, the tenant, the facility team, and
                the homeowner association in one shared system. Everyone sees
                what they need, and nothing gets lost.
              </p>
            </div>
          </Reveal>

          {/* Interactive Orbital Hub */}
          <Reveal delayMs={80}>
            <div className="mt-7 sm:mt-14 relative rounded-[22px] sm:rounded-[28px] border border-[#E6E0F2] bg-[radial-gradient(ellipse_at_bottom,rgba(112,96,160,0.16)_0%,rgba(247,245,250,0.9)_55%,#FFFFFF_100%)] pt-5 pb-5 sm:pt-12 sm:pb-10 px-3.5 sm:px-10 overflow-hidden shadow-ref-md">
              {/* Concentric Orbital Rings Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-[48%]"
              >
                <div className="w-[880px] h-[880px] rounded-full border border-[#EAE5F3]" />
                <div className="absolute inset-[110px] rounded-full border border-[#DED6EE]" />
                <div className="absolute inset-[220px] rounded-full border border-dashed border-[#C7BBE3]" />
                <div className="absolute inset-[310px] rounded-full bg-gradient-to-t from-[#3A1F72]/20 via-[#7060A0]/10 to-transparent border border-[#7060A0]/35" />
              </div>

              <div className="relative z-10 flex flex-col items-center">
                {/* Outer Orbit Shared Modules Strip */}
                <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-1.5 sm:gap-2.5 w-full pb-1 sm:pb-0 mb-4 sm:mb-8 no-scrollbar">
                  {ORBIT_MODULES.map((mod) => {
                    const ModIcon = mod.icon;
                    return (
                      <div
                        key={mod.label}
                        className="shrink-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/95 border border-[#E6E0F2] shadow-ref-sm text-[11px] sm:text-[11.5px] font-medium text-[#1E1040]"
                      >
                        <ModIcon
                          className="w-3.5 h-3.5 text-[#3A1F72]"
                          aria-hidden="true"
                        />
                        <span>{mod.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Interactive 4 Role Selector Cards */}
                <div
                  className="w-full flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-1 px-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3.5 no-scrollbar"
                  role="tablist"
                  aria-label="Explore how each role uses Manzil"
                >
                  {HUB_ROLES.map((item, idx) => {
                    const RoleIcon = item.icon;
                    const isActive = activeRoleIdx === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveRoleIdx(idx)}
                        className={`w-[72%] max-w-[240px] shrink-0 snap-start sm:w-auto sm:max-w-none group text-left rounded-2xl p-3.5 sm:p-5 transition-all cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72] ${
                          isActive
                            ? 'bg-white border-[#3A1F72] shadow-ref-lg -translate-y-0.5'
                            : 'bg-white/90 hover:bg-white border-[#E4DFF0] shadow-ref-sm hover:border-[#C5B7E3]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                              isActive
                                ? 'bg-[#3A1F72] text-white'
                                : 'bg-[#F3EFFA] text-[#3A1F72] group-hover:bg-[#EAE3F6]'
                            }`}
                          >
                            <RoleIcon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-full transition-colors ${
                              isActive
                                ? 'bg-[#F3EFFA] text-[#3A1F72]'
                                : 'text-[#666472]'
                            }`}
                          >
                            {isActive ? 'Selected' : 'View'}
                          </span>
                        </div>

                        <p className="mt-3.5 text-[15px] font-semibold tracking-[-0.01em] text-[#0A0A0A]">
                          {item.role}
                        </p>
                        <p className="mt-1 text-[12.5px] text-[#666472]">
                          {item.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Live Animated SVG Spoke Beams connecting selected Role -> Core */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block w-full h-14 -my-0.5"
                >
                  <svg
                    viewBox="0 0 1000 56"
                    fill="none"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                  >
                    {HUB_ROLES.map((item, idx) => {
                      const isActive = activeRoleIdx === idx;
                      return (
                        <g key={item.id}>
                          <path
                            d={`M ${item.spokeX} 0 C ${item.spokeX} 32, 500 22, 500 56`}
                            stroke={isActive ? '#3A1F72' : '#DDD5EC'}
                            strokeWidth={isActive ? '2.25' : '1.25'}
                            strokeDasharray={isActive ? 'none' : '4 4'}
                          />
                          {isActive && (
                            <circle
                              cx={item.spokeX}
                              cy="4"
                              r="4"
                              fill="#3A1F72"
                            />
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div
                  aria-hidden="true"
                  className="lg:hidden h-6 w-[2px] bg-[#3A1F72]/30"
                />

                {/* Central Interactive Manzil Shared Core Panel */}
                <div
                  key={activeRole.id}
                  role="tabpanel"
                  className="w-full max-w-2xl rounded-2xl bg-[linear-gradient(135deg,#3A1F72_0%,#1E1040_100%)] text-white p-4 sm:p-7 shadow-ref-lg border border-white/15 relative overflow-hidden animate-scene-in"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#7060A0]/30 blur-2xl"
                  />

                  <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-white/15">
                    <div className="flex items-start sm:items-center gap-3 sm:gap-3.5">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                        <Layers className="w-5 h-5 text-white" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-white/75">
                            Manzil Shared System
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[10px] sm:text-[10.5px] font-medium text-white">
                            <Sparkles className="w-3 h-3" aria-hidden="true" />
                            <span>{activeRole.role}</span>
                          </span>
                        </div>
                        <h3 className="font-display text-lg sm:text-2xl font-semibold text-white mt-1 sm:mt-0.5 leading-snug">
                          {activeRole.coreHeadline}
                        </h3>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5 text-[11.5px] text-white/80 shrink-0">
                      <ShieldCheck className="w-4 h-4 text-white" aria-hidden="true" />
                      <span>Role-scoped access</span>
                    </div>
                  </div>

                  <p className="relative mt-4 text-[13.5px] sm:text-[14px] leading-[1.6] text-white/85">
                    {activeRole.coreSummary}
                  </p>

                  {/* 3 Live Role-Specific Cards inside the Core */}
                  <div className="relative mt-4 sm:mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                    {activeRole.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl bg-white/10 border border-white/15 px-2.5 py-2 sm:px-3.5 sm:py-3 min-w-0"
                      >
                        <p className="text-[9.5px] sm:text-[10.5px] font-medium text-white/70 truncate">
                          {metric.label}
                        </p>
                        <p className="mt-0.5 sm:mt-1 text-[12px] sm:text-[14px] font-semibold text-white tabular-nums truncate">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Quick Next-Role Footer inside Core */}
                  <div className="relative mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-white/75">
                    <span className="inline-flex items-center gap-1.5">
                      <ActiveRoleIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Select any role above to preview their view</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveRoleIdx((prev) => (prev + 1) % HUB_ROLES.length)
                      }
                      className="inline-flex items-center gap-1 font-semibold text-white hover:text-white/80 cursor-pointer shrink-0"
                    >
                      <span>Next role</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
