import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  Home,
  Menu,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { Reveal } from '../Reveal';

export interface Option3HeroAndAnalyticsProps {
  onOpenLogin: () => void;
  onOpenDemo: (context?: string) => void;
}

const ANALYTICS_TABS = [
  {
    id: 'rent',
    label: 'Rent Collection',
    chartTitle: 'Monthly Rent Collected · Al Dana Residences',
    stat1Label: 'Units paid on time',
    stat1Value: '24 / 28',
    stat2Label: 'Collection rate',
    stat2Value: '86%',
    stat3Label: 'Automated reminders sent',
    stat3Value: '4',
    rows: [
      { unit: 'Unit 3A · Seef Tower', status: 'Paid', amount: 'BHD 540', date: 'Today' },
      { unit: 'Unit 204 · Al Dana', status: 'Reminder sent', amount: 'BHD 420', date: 'Due in 2d' },
      { unit: 'Unit 4C · Amwaj Marina', status: 'Paid', amount: 'BHD 680', date: 'Yesterday' },
    ],
  },
  {
    id: 'tickets',
    label: 'Open Tickets',
    chartTitle: 'Maintenance Resolution · Facility Team',
    stat1Label: 'Open maintenance tickets',
    stat1Value: '3',
    stat2Label: 'Completed this week',
    stat2Value: '19',
    stat3Label: 'Tickets with resident photos',
    stat3Value: '100%',
    rows: [
      { unit: 'Unit 2B · AC Cooling Issue', status: 'Assigned: Tariq', amount: '2 photos', date: 'In Progress' },
      { unit: 'Lobby · Intercom Check', status: 'Scheduled', amount: 'Team A', date: 'Tomorrow' },
      { unit: 'Unit 5C · Tap Leak', status: 'Completed', amount: 'Resident notified', date: 'Closed' },
    ],
  },
  {
    id: 'hoa',
    label: 'HOA Finances',
    chartTitle: 'Association Fees & Notices · Board View',
    stat1Label: 'Q4 HOA assessments paid',
    stat1Value: '36 / 40',
    stat2Label: 'Notice read confirmation',
    stat2Value: '34 / 40',
    stat3Label: 'Association compliance',
    stat3Value: '90%',
    rows: [
      { unit: 'Quarterly HOA Meeting Notice', status: 'Posted', amount: '85% read', date: 'Active' },
      { unit: 'Q4 Shared-Area Maintenance', status: 'Approved', amount: 'BHD 1,240', date: 'Synced' },
      { unit: 'Courtyard & Gym Guidelines', status: 'Published', amount: 'AR / EN', date: 'Live' },
    ],
  },
];

const ROLE_CARDS = [
  {
    role: 'Landlords',
    sub: 'Portfolio & Rent Tracking',
    icon: Building2,
    metrics: [
      { label: 'Units tracked in real time', value: '28' },
      { label: 'Rent collected this month', value: '86%' },
      { label: 'Verified active leases', value: '27' },
    ],
  },
  {
    role: 'Tenants',
    sub: 'Payments & Photo Tickets',
    icon: Home,
    metrics: [
      { label: 'Open resident requests', value: '3' },
      { label: 'Photo attachments logged', value: '100%' },
      { label: 'Avg status update time', value: '12m' },
    ],
  },
  {
    role: 'Facility Team',
    sub: 'Work Orders & Schedules',
    icon: Wrench,
    metrics: [
      { label: 'Assigned technician jobs', value: '12' },
      { label: 'Jobs completed this week', value: '19' },
      { label: 'Preventive checks on schedule', value: '100%' },
    ],
  },
  {
    role: 'Associations',
    sub: 'HOA Fees, Notices & Board',
    icon: Users,
    metrics: [
      { label: 'Owners with fee visibility', value: '40 / 40' },
      { label: 'Quarterly fees collected', value: '90%' },
      { label: 'Confirmed notice reads', value: '85%' },
    ],
  },
];

export const Option3HeroAndAnalytics: React.FC<Option3HeroAndAnalyticsProps> = ({
  onOpenLogin,
  onOpenDemo,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [analyticsTabId, setAnalyticsTabId] = useState<'rent' | 'tickets' | 'hoa'>('rent');
  const [roleOffset, setRoleOffset] = useState(0);

  const activeBoard =
    ANALYTICS_TABS.find((t) => t.id === analyticsTabId) || ANALYTICS_TABS[0];

  const orderedRoleCards = [
    ROLE_CARDS[roleOffset % ROLE_CARDS.length],
    ROLE_CARDS[(roleOffset + 1) % ROLE_CARDS.length],
    ROLE_CARDS[(roleOffset + 2) % ROLE_CARDS.length],
  ];

  return (
    <div className="font-sendr bg-white text-[#111111]">
      {/* 1. CLEAN TOP NAVIGATION (Reference 1:1 structure) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EFEAF8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <a
              href="#opt3-top"
              aria-label="Manzil home"
              className="inline-flex items-center shrink-0"
            >
              <img
                src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
                alt="Manzil logo"
                className="h-9 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-[#4A4754]"
            >
              <a
                href="#opt3-features"
                className="inline-flex items-center gap-1 hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Features</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8A8599]" aria-hidden="true" />
              </a>
              <a
                href="#opt3-who-its-for"
                className="inline-flex items-center gap-1 hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Solutions</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8A8599]" aria-hidden="true" />
              </a>
              <a
                href="#opt3-associations"
                className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                For Associations
              </a>
              <a
                href="#opt3-pricing"
                className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                Pricing
              </a>
              <a
                href="#opt3-faq"
                className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                FAQ
              </a>
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-3.5 py-2 text-[13.5px] font-medium text-[#111111] hover:text-[#3A1F72] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="px-4 py-2 rounded-lg bg-[#3A1F72] hover:bg-[#2B1657] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 shadow-ref-sm cursor-pointer"
            >
              Book a Demo
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E2EE] text-[#111111] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#EFEAF8] bg-white px-4 py-4 space-y-2">
            {[
              { label: 'Features', href: '#opt3-features' },
              { label: 'Solutions', href: '#opt3-who-its-for' },
              { label: 'For Associations', href: '#opt3-associations' },
              { label: 'Pricing', href: '#opt3-pricing' },
              { label: 'FAQ', href: '#opt3-faq' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-[#111111] hover:bg-[#F7F5FA]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="flex-1 py-2.5 rounded-lg border border-[#E6E2EE] text-sm font-medium text-[#111111] cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="flex-1 py-2.5 rounded-lg bg-[#3A1F72] text-white text-sm font-semibold cursor-pointer"
              >
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO WITH ANNOUNCEMENT BAR, DUAL CTAs, MINI BADGE & PRODUCT MOCKUP */}
      <section
        id="opt3-top"
        className="relative pt-10 pb-16 md:pt-14 md:pb-20 bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_54%,#F4F0FA_82%,#FFFFFF_100%)]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Announcement Strip */}
          {/* PLACEHOLDER: Confirm regional Bahrain / GCC & PDPL wording with client */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-lg border border-[#E6E2EE] bg-white shadow-ref-sm text-[12px] text-[#4A4754] mb-7">
            <span>
              Built for <strong className="font-semibold text-[#111111]">Bahrain &amp; GCC</strong> · Arabic and English · Data protected under PDPL
            </span>
            <button
              type="button"
              onClick={() => onOpenDemo('Hero Announcement')}
              className="font-semibold text-[#3A1F72] hover:underline cursor-pointer whitespace-nowrap"
            >
              Book a Demo
            </button>
          </div>

          <h1
            className="text-[clamp(2.45rem,5vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#111111] max-w-3xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Run your properties and your community in one place.
          </h1>

          <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.6] text-[#5E5B6B] max-w-xl mx-auto">
            Manzil brings landlords, tenants, facility teams, and homeowner
            associations onto one portal. Collect rent, handle maintenance, and
            manage community matters without the paperwork and the phone calls.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDemo('Hero Primary CTA')}
              className="h-10 px-5 rounded-lg bg-[#3A1F72] hover:bg-[#2B1657] text-white text-[13.5px] font-semibold transition-colors shadow-ref-sm whitespace-nowrap cursor-pointer"
            >
              Book a Demo
            </button>
            <a
              href="#opt3-analytics"
              className="inline-flex items-center justify-center h-10 px-5 rounded-lg border border-[#E6E2EE] bg-white hover:bg-[#FAF9FC] text-[#111111] text-[13.5px] font-semibold transition-colors whitespace-nowrap"
            >
              See how it works
            </a>
          </div>

          {/* Bordered Trust Summary Card matching reference's centered mini-badge */}
          {/* PLACEHOLDER: Confirm trial & property count details with client */}
          <div className="mt-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-lg border border-[#E6DDF5] bg-white shadow-ref-sm text-left">
            <div className="w-6 h-6 rounded-md bg-[#3A1F72] text-white flex items-center justify-center shrink-0">
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7060A0]">
                14-day free trial included
              </p>
              <p className="text-[12px] font-semibold text-[#111111] tabular-nums">
                140+ properties · 4,800+ residents · 35 associations
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Portal Mockup Window (matching Talkbase hero window) */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <Reveal>
            <div className="rounded-2xl border border-[#E4DFF0] bg-white shadow-ref-lg overflow-hidden">
              {/* Top App Bar */}
              <div className="px-5 py-3 border-b border-[#EFEAF8] bg-[#FCFBFE] flex items-center justify-between text-[12px]">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-[#3A1F72]">Manzil Portal</span>
                  <span className="text-[#C7C2D4]" aria-hidden="true">/</span>
                  <span className="font-medium text-[#5E5B6B]">Al Dana Residences</span>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-[#6B6778] font-medium">
                  <span className="text-[#111111] font-semibold">Rent</span>
                  <span>Open Tickets</span>
                  <span>HOA Announcements</span>
                </div>
              </div>

              {/* Portal Body */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Sidebar Navigation */}
                <aside className="hidden lg:block lg:col-span-2 border-r border-[#EFEAF8] bg-[#FAF9FC] p-3.5 space-y-1 text-[12px]">
                  {[
                    { name: 'Building Home', icon: Building2, active: false },
                    { name: 'Rent & Leases', icon: CreditCard, active: true },
                    { name: 'Open Tickets', icon: Wrench, active: false },
                    { name: 'Photo Requests', icon: Camera, active: false },
                    { name: 'HOA Notices', icon: Bell, active: false },
                    { name: 'Board Reports', icon: FileText, active: false },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className={`px-2.5 py-2 rounded-md flex items-center gap-2 ${
                          item.active
                            ? 'bg-[#F0EBF9] text-[#3A1F72] font-semibold'
                            : 'text-[#5E5B6B]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.name}</span>
                      </div>
                    );
                  })}
                </aside>

                {/* Middle Building & Unit Profile Column */}
                <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#EFEAF8] p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#3A1F72] text-white font-semibold text-sm flex items-center justify-center shrink-0">
                      AD
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-[#111111]">
                        Al Dana Residences
                      </p>
                      <p className="text-[12px] text-[#6B6778]">
                        28 Rental Units · 40 HOA Owners
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#FAF9FC] border border-[#ECE8F4] p-3.5 space-y-2 text-[12px]">
                    <div className="flex justify-between">
                      <span className="text-[#6B6778]">Rent Collected</span>
                      <span className="font-semibold text-[#111111] tabular-nums">
                        24 / 28 Units (86%)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B6778]">Open Tickets</span>
                      <span className="font-semibold text-[#3A1F72] tabular-nums">
                        3 active · Tariq assigned
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B6778]">HOA Notices Read</span>
                      <span className="font-semibold text-[#111111] tabular-nums">
                        34 / 40 Owners
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7060A0] mb-2">
                      HOA Announcement
                    </p>
                    <div className="rounded-xl border border-[#ECE8F4] p-3 text-left">
                      <p className="text-[12.5px] font-semibold text-[#111111]">
                        Quarterly Association Meeting
                      </p>
                      <p className="text-[11.5px] text-[#6B6778] mt-1">
                        Financial ledger &amp; courtyard repair schedule shared
                        with all owners in Arabic and English.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Main Analytics & Activity Feed */}
                <div className="lg:col-span-6 p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-semibold text-[#111111]">
                        Rent, Tickets &amp; HOA Activity
                      </p>
                      <p className="text-[11.5px] text-[#6B6778]">
                        Live operations across landlords, tenants, and facility teams
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#3A1F72] tabular-nums">
                      Synced live
                    </span>
                  </div>

                  {/* Clean SVG Trend Line Chart matching reference */}
                  <div className="rounded-xl border border-[#EFEAF8] bg-[#FCFBFE] p-4">
                    <div className="flex items-center justify-between text-[11.5px] text-[#6B6778] mb-2">
                      <span>On-time collections &amp; resolved tickets</span>
                      <span className="font-semibold text-[#111111] tabular-nums">
                        94% resolution
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 460 110"
                      className="w-full h-24 overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="opt3HeroGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3A1F72" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#3A1F72" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="25" x2="460" y2="25" stroke="#EFEAF8" strokeDasharray="3 3" />
                      <line x1="0" y1="60" x2="460" y2="60" stroke="#EFEAF8" strokeDasharray="3 3" />
                      <line x1="0" y1="95" x2="460" y2="95" stroke="#EFEAF8" strokeDasharray="3 3" />
                      <path
                        d="M0 84 C60 80, 95 56, 150 62 C210 68, 250 38, 315 44 C370 49, 410 20, 460 16 L460 105 L0 105 Z"
                        fill="url(#opt3HeroGrad)"
                      />
                      <path
                        d="M0 84 C60 80, 95 56, 150 62 C210 68, 250 38, 315 44 C370 49, 410 20, 460 16"
                        fill="none"
                        stroke="#3A1F72"
                        strokeWidth="2.2"
                      />
                      <circle cx="315" cy="44" r="4" fill="#FFFFFF" stroke="#3A1F72" strokeWidth="2" />
                      <circle cx="460" cy="16" r="4" fill="#3A1F72" />
                    </svg>
                  </div>

                  {/* Bottom Side-by-Side KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px]">
                    <div className="rounded-xl border border-[#ECE8F4] bg-white p-3.5">
                      <p className="text-[11px] font-semibold text-[#7060A0]">
                        Open Maintenance
                      </p>
                      <p className="mt-1 font-semibold text-[#111111]">
                        Unit 2B · AC cooling issue
                      </p>
                      <p className="text-[11px] text-[#6B6778] mt-0.5">
                        2 photos attached · Assigned to Tariq
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#ECE8F4] bg-white p-3.5">
                      <p className="text-[11px] font-semibold text-[#7060A0]">
                        Rent Reminders
                      </p>
                      <p className="mt-1 font-semibold text-[#111111]">
                        Unit 3A &amp; 4C Paid · 4 Reminders Sent
                      </p>
                      <p className="text-[11px] text-[#6B6778] mt-0.5">
                        All leases &amp; records synced
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. TRUST / CLIENT LOGOS + MISSION STATEMENT */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#7D788D]">
            Built for property teams and homeowner associations across Bahrain &amp; GCC
          </p>

          {/* PLACEHOLDER: Replace with confirmed client/association logos */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center text-[#8C879B]">
            {[
              'Al Dana Estates',
              'Seef Towers',
              'Riffa Views HOA',
              'Amwaj Marina',
              'Dilmunia Homes',
              'Juffair Heights',
            ].map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center gap-1.5 text-[14px] font-semibold tracking-tight opacity-80"
              >
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{brand}</span>
              </div>
            ))}
          </div>

          <p className="mt-12 text-[17px] sm:text-[19px] leading-[1.55] text-[#4A4754] max-w-2xl mx-auto">
            Running a property or a community shouldn&apos;t feel like{' '}
            <strong className="font-semibold text-[#111111]">
              juggling five disconnected tools.
            </strong>{' '}
            Manzil replaces rent spreadsheets, WhatsApp complaints, paper
            notebooks, and lost calls with{' '}
            <strong className="font-semibold text-[#111111]">
              one shared portal.
            </strong>
          </p>
        </div>
      </section>

      {/* 4. ANALYTICS / OVERVIEW SECTION (Matching "Drive measurable results across the business") */}
      <section id="opt3-analytics" className="scroll-mt-20 py-14 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-md border border-[#E6DDF5] bg-[#FAF8FD] text-[11px] font-semibold text-[#3A1F72] mb-3">
              One Shared Portal
            </span>
            <h2
              className="text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111]"
              style={{ textWrap: 'balance' }}
            >
              Clarity across every unit, repair, and community fee
            </h2>
          </div>

          {/* Large Rounded Showcase Card */}
          <Reveal>
            <div className="mt-10 rounded-3xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 sm:p-10">
              <div className="text-center max-w-lg mx-auto mb-7">
                <h3 className="text-[19px] sm:text-[21px] font-semibold text-[#111111]">
                  See your entire building in one view
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#5E5B6B]">
                  Switch between rent tracking, maintenance jobs, and
                  association finances — everyone sees what they need.
                </p>

                <div className="mt-4 inline-flex items-center p-1 rounded-lg bg-white border border-[#E6E2EE]">
                  {ANALYTICS_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setAnalyticsTabId(tab.id as 'rent' | 'tickets' | 'hoa')
                      }
                      className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        analyticsTabId === tab.id
                          ? 'bg-[#3A1F72] text-white font-semibold'
                          : 'text-[#5E5B6B] hover:text-[#111111]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E6E2EE] shadow-ref-md p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFEAF8]">
                  <p className="text-[13.5px] font-semibold text-[#111111]">
                    {activeBoard.chartTitle}
                  </p>
                  <span className="text-[11.5px] font-medium text-[#6B6778]">
                    Arabic &amp; English synced
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-8 rounded-xl border border-[#EFEAF8] bg-[#FCFBFE] p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[12px] text-[#6B6778] mb-3">
                      <span>Building Performance Overview</span>
                      <span className="font-semibold text-[#3A1F72] tabular-nums">
                        Q4 Summary
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 460 120"
                      className="w-full h-28"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="30" x2="460" y2="30" stroke="#EFEAF8" />
                      <line x1="0" y1="65" x2="460" y2="65" stroke="#EFEAF8" />
                      <line x1="0" y1="100" x2="460" y2="100" stroke="#EFEAF8" />
                      <path
                        d="M0 95 L75 74 L150 78 L225 54 L300 45 L380 28 L460 18"
                        fill="none"
                        stroke="#3A1F72"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 105 L75 94 L150 92 L225 80 L300 76 L380 62 L460 52"
                        fill="none"
                        stroke="#A896E6"
                        strokeWidth="2"
                      />
                    </svg>
                    <div className="mt-4 pt-3 border-t border-[#EFEAF8] space-y-2 text-[12px]">
                      {activeBoard.rows.map((r) => (
                        <div
                          key={r.unit}
                          className="flex items-center justify-between gap-3"
                        >
                          <span className="font-medium text-[#111111] truncate">
                            {r.unit}
                          </span>
                          <div className="flex items-center gap-3 shrink-0 tabular-nums">
                            <span className="text-[#6B6778]">{r.amount}</span>
                            <span className="font-semibold text-[#3A1F72]">
                              {r.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 space-y-3 flex flex-col justify-between">
                    {[
                      {
                        label: activeBoard.stat1Label,
                        value: activeBoard.stat1Value,
                      },
                      {
                        label: activeBoard.stat2Label,
                        value: activeBoard.stat2Value,
                      },
                      {
                        label: activeBoard.stat3Label,
                        value: activeBoard.stat3Value,
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-[#EFEAF8] bg-white p-4"
                      >
                        <p className="text-[11.5px] text-[#6B6778]">
                          {stat.label}
                        </p>
                        <p className="mt-1 text-2xl font-bold text-[#111111] tabular-nums">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <p className="mt-14 mb-8 text-center text-[15px] font-semibold text-[#111111]">
            Solving the four daily headaches in property and community management
          </p>

          {/* 2x2 Grid matching Talkbase's 4 feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <Reveal>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6 space-y-3">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-[#111111]">
                      Rent &amp; Payment Status
                    </span>
                    <span className="font-semibold text-[#3A1F72] tabular-nums">
                      24 / 28 Paid
                    </span>
                  </div>
                  <div className="space-y-2 text-[11.5px]">
                    <div className="flex justify-between py-1.5 border-b border-[#F3EFFA]">
                      <span className="text-[#5E5B6B]">Unit 101 · Monthly Rent</span>
                      <span className="font-semibold text-[#3A1F72]">Paid</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-[#F3EFFA]">
                      <span className="text-[#5E5B6B]">Unit 204 · Reminder Sent</span>
                      <span className="font-semibold text-[#7060A0]">Automated</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-[#5E5B6B]">Unit 305 · Lease Renewed</span>
                      <span className="font-semibold text-[#111111]">Active</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Never wonder who has paid rent
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Track rent collections unit by unit, send automated
                    reminders, and record payments without chasing spreadsheets.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Card 2 */}
            <Reveal delayMs={40}>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6">
                  <p className="text-[12px] font-semibold text-[#111111] mb-3">
                    Maintenance Ticket Flow
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {[
                      { step: 'Submitted', val: '100%', h: 'h-16', bg: 'bg-[#3A1F72]' },
                      { step: 'Assigned', val: '96%', h: 'h-14', bg: 'bg-[#7060A0]' },
                      { step: 'Resolved', val: '92%', h: 'h-12', bg: 'bg-[#A896E6]' },
                    ].map((bar) => (
                      <div key={bar.step} className="flex flex-col items-center justify-end">
                        <span className="text-[12px] font-bold text-[#111111] tabular-nums mb-1.5">
                          {bar.val}
                        </span>
                        <div className={`w-full rounded-t-md ${bar.h} ${bar.bg}`} />
                        <span className="mt-1.5 text-[11px] text-[#5E5B6B]">
                          {bar.step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Keep every maintenance request tracked
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Tenants submit issues with photos, facility teams assign
                    technicians, and everyone follows live status updates.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Card 3 */}
            <Reveal delayMs={80}>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6 space-y-2 text-[12px]">
                  <p className="font-semibold text-[#111111] pb-2 border-b border-[#EFEAF8]">
                    Association Financial Visibility
                  </p>
                  <div className="flex justify-between py-1">
                    <span className="text-[#5E5B6B]">Q4 Community Fee Ledger</span>
                    <span className="font-semibold text-[#3A1F72] tabular-nums">
                      36 / 40 Paid
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#5E5B6B]">Elevator &amp; Courtyard Reserve</span>
                    <span className="font-semibold text-[#111111]">Shared</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#5E5B6B]">Board Expense Breakdown</span>
                    <span className="font-semibold text-[#3A1F72]">Transparent</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Give owners clear association finances
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Replace paper notebooks with unit-level fee tracking and
                    transparent community budgets visible to every owner.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Card 4 */}
            <Reveal delayMs={120}>
              <article className="h-full rounded-2xl bg-[#F7F6FA] border border-[#ECE8F4] p-6 flex flex-col justify-between">
                <div className="rounded-xl bg-white border border-[#E6E2EE] p-5 shadow-ref-sm mb-6 space-y-2.5 text-[12px]">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#111111]">
                      Building Notices · Read Receipts
                    </span>
                    <span className="text-[#3A1F72] font-semibold tabular-nums">
                      34 / 40 Read
                    </span>
                  </div>
                  {[
                    { name: 'Annual General Assembly', lang: 'AR / EN', status: 'Confirmed' },
                    { name: 'Water Tank Scheduled Cleaning', lang: 'AR / EN', status: 'Sent' },
                    { name: 'Shared Parking Policy Update', lang: 'AR / EN', status: 'Pinned' },
                  ].map((notice) => (
                    <div
                      key={notice.name}
                      className="flex items-center justify-between rounded-lg bg-[#FAF9FC] px-3 py-2"
                    >
                      <span className="font-medium text-[#111111] truncate">
                        {notice.name}
                      </span>
                      <span className="text-[11px] text-[#3A1F72] font-semibold shrink-0">
                        {notice.status}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#111111]">
                    Deliver notices and decisions on time
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5E5B6B]">
                    Send building-wide updates in Arabic and English that
                    residents can read and confirm right inside Manzil.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. CROSS-ROLE CLUSTER + 3-COLUMN METRIC CAROUSEL */}
      <section className="py-16 md:py-22 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Floating Circular Module Icon Cluster matching reference */}
          <div className="flex items-center justify-center gap-3 mb-7">
            {[
              { icon: Building2, size: 'w-10 h-10', offset: 'translate-y-2' },
              { icon: CreditCard, size: 'w-12 h-12', offset: '-translate-y-1' },
              { icon: ShieldCheck, size: 'w-14 h-14 bg-[#3A1F72] text-white border-[#3A1F72]', offset: 'translate-y-0' },
              { icon: Wrench, size: 'w-12 h-12', offset: '-translate-y-1' },
              { icon: Bell, size: 'w-10 h-10', offset: 'translate-y-2' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`${item.size} ${item.offset} rounded-full border border-[#E6E2EE] bg-white shadow-ref-md flex items-center justify-center text-[#3A1F72]`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
              );
            })}
          </div>

          <h2
            className="text-[clamp(1.85rem,3.6vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111]"
            style={{ textWrap: 'balance' }}
          >
            Here&apos;s what every team gets in one portal
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#5E5B6B] max-w-xl mx-auto">
            Landlords, tenants, facility teams, and homeowner associations work
            from the same source of truth — with role-scoped permissions.
          </p>

          {/* 3-Column Metric Cards + Carousel Buttons */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
            {orderedRoleCards.map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.role}
                  className="rounded-2xl border border-[#ECE8F4] bg-[#FCFBFE] p-5 shadow-ref-sm"
                >
                  <div className="flex items-center justify-center gap-3 pb-4 border-b border-[#EFEAF8]">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E6E2EE] flex items-center justify-center text-[#3A1F72] shadow-ref-sm">
                      <CardIcon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-[#9D97B0]" aria-hidden="true">
                      +
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#3A1F72] text-white flex items-center justify-center font-bold text-xs shadow-ref-sm">
                      M
                    </div>
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-[14px] font-semibold text-[#111111]">
                      {card.role}
                    </p>
                    <p className="text-[11.5px] text-[#6B6778]">{card.sub}</p>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {card.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white border border-[#EFEAF8] px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]"
                      >
                        <span className="text-[#5E5B6B]">{m.label}</span>
                        <span className="font-bold text-[#111111] tabular-nums">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() =>
                setRoleOffset((prev) => (prev - 1 + ROLE_CARDS.length) % ROLE_CARDS.length)
              }
              aria-label="Previous role card"
              className="w-9 h-9 rounded-full border border-[#E6E2EE] bg-white hover:bg-[#F7F5FA] text-[#111111] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setRoleOffset((prev) => (prev + 1) % ROLE_CARDS.length)}
              aria-label="Next role card"
              className="w-9 h-9 rounded-full border border-[#E6E2EE] bg-white hover:bg-[#F7F5FA] text-[#111111] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
