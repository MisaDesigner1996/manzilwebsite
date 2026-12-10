import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Building2,
  CalendarClock,
  ChevronDown,
  CreditCard,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  HelpCircle,
  Home,
  LayoutGrid,
  LogOut,
  Moon,
  Navigation,
  PanelLeft,
  Plus,
  Receipt,
  Search,
  Ticket,
  Users,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react';

type PeriodKey = 'month' | 'quarter' | 'year';

interface PeriodDataset {
  dateRange: string;
  kpis: {
    rentOverdue: string;
    serviceUnpaid: string;
    paymentsReview: string;
    leasesEnding: string;
    docsExpiring: string;
    pendingTickets: string;
  };
  serviceCharge: {
    collected: string;
    total: string;
    pct: number;
  };
  rent: {
    collected: string;
    total: string;
    pct: number;
  };
  rentBreakdown: {
    paid: number;
    notDue: number;
    partly: number;
    overdue: number;
  };
  highlightRow: {
    name: string;
    since: string;
    amount: string;
  };
  yLabels: string[];
  bars: Array<{ month: string; value: number; bhd: string }>;
}

const DASHBOARD_DATA: Record<PeriodKey, PeriodDataset> = {
  month: {
    dateRange: '2026-11-01 to 2026-12-01',
    kpis: {
      rentOverdue: '1',
      serviceUnpaid: '14',
      paymentsReview: '25',
      leasesEnding: '4',
      docsExpiring: '2',
      pendingTickets: '12',
    },
    serviceCharge: {
      collected: '14,250.000',
      total: '15,800.000 BHD',
      pct: 90,
    },
    rent: {
      collected: '38,400.000',
      total: '41,200.000 BHD',
      pct: 93,
    },
    rentBreakdown: {
      paid: 84,
      notDue: 8,
      partly: 4,
      overdue: 1,
    },
    highlightRow: {
      name: 'Sara Khalil · Unit 3A',
      since: 'since 2026-11-01',
      amount: '400.000',
    },
    yLabels: ['40k', '30k', '20k', '10k', '0'],
    bars: [
      { month: 'Dec', value: 62, bhd: '24,800' },
      { month: 'Jan', value: 70, bhd: '28,100' },
      { month: 'Feb', value: 66, bhd: '26,400' },
      { month: 'Mar', value: 76, bhd: '30,400' },
      { month: 'Apr', value: 74, bhd: '29,600' },
      { month: 'May', value: 82, bhd: '32,800' },
      { month: 'Jun', value: 79, bhd: '31,600' },
      { month: 'Jul', value: 86, bhd: '34,400' },
      { month: 'Aug', value: 84, bhd: '33,600' },
      { month: 'Sep', value: 90, bhd: '36,000' },
      { month: 'Oct', value: 88, bhd: '35,200' },
      { month: 'Nov', value: 95, bhd: '38,400' },
    ],
  },
  quarter: {
    dateRange: '2026-10-01 to 2026-12-31',
    kpis: {
      rentOverdue: '3',
      serviceUnpaid: '19',
      paymentsReview: '18',
      leasesEnding: '11',
      docsExpiring: '5',
      pendingTickets: '16',
    },
    serviceCharge: {
      collected: '43,600.000',
      total: '47,400.000 BHD',
      pct: 92,
    },
    rent: {
      collected: '116,800.000',
      total: '123,600.000 BHD',
      pct: 94,
    },
    rentBreakdown: {
      paid: 256,
      notDue: 22,
      partly: 9,
      overdue: 3,
    },
    highlightRow: {
      name: 'Sara Khalil · Unit 3A',
      since: 'since 2026-10-01',
      amount: '400.000',
    },
    yLabels: ['120k', '90k', '60k', '30k', '0'],
    bars: [
      { month: 'Dec', value: 66, bhd: '79,200' },
      { month: 'Jan', value: 72, bhd: '86,400' },
      { month: 'Feb', value: 70, bhd: '84,000' },
      { month: 'Mar', value: 78, bhd: '93,600' },
      { month: 'Apr', value: 80, bhd: '96,000' },
      { month: 'May', value: 85, bhd: '102,000' },
      { month: 'Jun', value: 82, bhd: '98,400' },
      { month: 'Jul', value: 89, bhd: '106,800' },
      { month: 'Aug', value: 87, bhd: '104,400' },
      { month: 'Sep', value: 92, bhd: '110,400' },
      { month: 'Oct', value: 94, bhd: '112,800' },
      { month: 'Nov', value: 97, bhd: '116,800' },
    ],
  },
  year: {
    dateRange: '2026-01-01 to 2026-12-31',
    kpis: {
      rentOverdue: '5',
      serviceUnpaid: '24',
      paymentsReview: '14',
      leasesEnding: '18',
      docsExpiring: '7',
      pendingTickets: '19',
    },
    serviceCharge: {
      collected: '176,400.000',
      total: '189,600.000 BHD',
      pct: 93,
    },
    rent: {
      collected: '472,900.000',
      total: '494,400.000 BHD',
      pct: 96,
    },
    rentBreakdown: {
      paid: 1084,
      notDue: 34,
      partly: 16,
      overdue: 5,
    },
    highlightRow: {
      name: 'Sara Khalil · Unit 3A',
      since: 'since 2026-11-01',
      amount: '400.000',
    },
    yLabels: ['500k', '375k', '250k', '125k', '0'],
    bars: [
      { month: 'Dec', value: 70, bhd: '350,000' },
      { month: 'Jan', value: 74, bhd: '370,000' },
      { month: 'Feb', value: 73, bhd: '365,000' },
      { month: 'Mar', value: 81, bhd: '405,000' },
      { month: 'Apr', value: 84, bhd: '420,000' },
      { month: 'May', value: 88, bhd: '440,000' },
      { month: 'Jun', value: 86, bhd: '430,000' },
      { month: 'Jul', value: 91, bhd: '455,000' },
      { month: 'Aug', value: 90, bhd: '450,000' },
      { month: 'Sep', value: 94, bhd: '470,000' },
      { month: 'Oct', value: 95, bhd: '475,000' },
      { month: 'Nov', value: 98, bhd: '490,000' },
    ],
  },
};

const CANONICAL_DASHBOARD_WIDTH = 960;

export const ManzilDashboardShowcase: React.FC = () => {
  const [period, setPeriod] = useState<PeriodKey>('month');
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [hoveredBar, setHoveredBar] = useState<number | null>(11);

  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scaleState, setScaleState] = useState<{
    isScaled: boolean;
    scale: number;
    height: number | undefined;
  }>({ isScaled: false, scale: 1, height: undefined });

  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    const contentEl = contentRef.current;
    if (!stageEl || !contentEl) return;

    const updateScale = () => {
      const availableWidth = stageEl.clientWidth;
      if (availableWidth > 0 && availableWidth < CANONICAL_DASHBOARD_WIDTH) {
        const nextScale = availableWidth / CANONICAL_DASHBOARD_WIDTH;
        const naturalHeight = contentEl.scrollHeight || 610;
        setScaleState({
          isScaled: true,
          scale: nextScale,
          height: Math.ceil(naturalHeight * nextScale),
        });
      } else {
        setScaleState({ isScaled: false, scale: 1, height: undefined });
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(stageEl);
    ro.observe(contentEl);
    window.addEventListener('resize', updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [period, activeNav]);

  const data = DASHBOARD_DATA[period];
  const totalStatus =
    data.rentBreakdown.paid +
    data.rentBreakdown.notDue +
    data.rentBreakdown.partly +
    data.rentBreakdown.overdue;

  const paidPct = (data.rentBreakdown.paid / totalStatus) * 100;
  const notDuePct = (data.rentBreakdown.notDue / totalStatus) * 100;
  const partlyPct = (data.rentBreakdown.partly / totalStatus) * 100;
  const overduePct = (data.rentBreakdown.overdue / totalStatus) * 100;

  return (
    <div className="mt-6 sm:mt-11 relative rounded-[16px] sm:rounded-[22px] overflow-hidden border border-[#E4DDF0] shadow-ref-lg text-left bg-[linear-gradient(180deg,#FAF8FD_0%,#EAE3F5_40%,#6E58A8_82%,#3A1F72_100%)] p-2 sm:p-4 lg:p-6 max-w-full">
      <div
        ref={stageRef}
        className="w-full overflow-hidden rounded-xl sm:rounded-2xl"
        style={
          scaleState.isScaled && scaleState.height
            ? { height: `${scaleState.height}px` }
            : undefined
        }
      >
        {/* Exact Manzil Web Portal Window — preserves 100% Option 1 landscape ratio on mobile */}
        <div
          ref={contentRef}
          className="rounded-xl sm:rounded-2xl bg-[#F8FAFB] border border-[#E2E8F0] shadow-ref-lg overflow-hidden"
          style={
            scaleState.isScaled
              ? {
                  width: `${CANONICAL_DASHBOARD_WIDTH}px`,
                  transform: `scale(${scaleState.scale})`,
                  transformOrigin: 'top left',
                }
              : undefined
          }
        >
          <div className="flex min-w-0">
            {/* LEFT SIDEBAR — 100% faithful to Option 1 screenshot across all viewports */}
            <aside className="flex w-[186px] xl:w-[196px] shrink-0 flex-col justify-between bg-white border-r border-[#EAECEF] py-3 px-2.5">
            <div>
              {/* Community Brand Switcher */}
              <div className="flex items-center gap-2.5 px-2 pb-3.5">
                <div className="w-8 h-8 rounded-full bg-[#DDF6E8] text-[#15803D] text-[11px] font-bold flex items-center justify-center shrink-0">
                  TI
                </div>
                <div className="min-w-0 leading-tight">
                  <p className="text-[11.5px] font-bold tracking-tight text-[#111827] truncate">
                    TALA ISLAND
                  </p>
                  <p className="text-[10px] text-[#6B7280]">Admin</p>
                </div>
              </div>

              {/* Nav Items */}
              <nav className="space-y-0.5 text-[11.5px]" aria-label="Dashboard preview navigation">
                <button
                  type="button"
                  onClick={() => setActiveNav('Dashboard')}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    activeNav === 'Dashboard'
                      ? 'bg-[#EAF9F0] text-[#111827] font-semibold border-l-[3px] border-[#34D399]'
                      : 'text-[#374151] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <LayoutGrid
                    className={`w-3.5 h-3.5 shrink-0 ${
                      activeNav === 'Dashboard' ? 'text-[#16A34A]' : 'text-[#6B7280]'
                    }`}
                  />
                  <span>Dashboard</span>
                </button>

                <p className="px-2.5 pt-2.5 pb-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  Portfolio
                </p>
                {[
                  { label: 'Properties', icon: Building2 },
                  { label: 'Units', icon: Home },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveNav(item.label)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        activeNav === item.label
                          ? 'bg-[#EAF9F0] text-[#111827] font-semibold'
                          : 'text-[#374151] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0 text-[#6B7280]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                <p className="px-2.5 pt-2.5 pb-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  People
                </p>
                <button
                  type="button"
                  onClick={() => setActiveNav('People')}
                  className={`w-full flex items-center gap-2 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    activeNav === 'People'
                      ? 'bg-[#EAF9F0] text-[#111827] font-semibold'
                      : 'text-[#374151] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0 text-[#6B7280]" />
                  <span>People</span>
                </button>

                <p className="px-2.5 pt-2.5 pb-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  Money
                </p>
                {[
                  {
                    label: 'Invoices',
                    icon: FileSpreadsheet,
                    badge: '24',
                    badgeStyle: 'bg-[#FEE2E2] text-[#DC2626]',
                  },
                  {
                    label: 'Payments',
                    icon: CreditCard,
                    badge: '25',
                    badgeStyle: 'bg-[#FEF3C7] text-[#D97706]',
                  },
                  { label: 'Cheques', icon: Receipt },
                  { label: 'Utilities', icon: Zap },
                  { label: 'Owner statements', icon: FileText },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveNav(item.label)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        activeNav === item.label
                          ? 'bg-[#EAF9F0] text-[#111827] font-semibold'
                          : 'text-[#374151] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 shrink-0 text-[#6B7280]" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold tabular-nums ${item.badgeStyle}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}

                <p className="px-2.5 pt-2.5 pb-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  Leasing
                </p>
                {[
                  { label: 'Leases', icon: FileCheck2 },
                  { label: 'Templates', icon: FileText },
                  { label: 'Documents', icon: FolderOpen },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveNav(item.label)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        activeNav === item.label
                          ? 'bg-[#EAF9F0] text-[#111827] font-semibold'
                          : 'text-[#374151] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0 text-[#6B7280]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                <p className="px-2.5 pt-2.5 pb-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  Operations
                </p>
                {[
                  {
                    label: 'Tickets',
                    icon: Ticket,
                    badge: '12',
                    badgeStyle: 'bg-[#E0F2FE] text-[#0284C7]',
                  },
                  { label: 'FM overview', icon: Navigation },
                  { label: 'Dispatch', icon: CalendarClock },
                  { label: 'FM jobs', icon: Wrench },
                  { label: 'Technicians', icon: Users },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveNav(item.label)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        activeNav === item.label
                          ? 'bg-[#EAF9F0] text-[#111827] font-semibold'
                          : 'text-[#374151] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 shrink-0 text-[#6B7280]" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold tabular-nums ${item.badgeStyle}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}

                <p className="px-2.5 pt-2.5 pb-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  Facility
                </p>
                <div className="flex items-center justify-between px-2.5 py-1 text-[#374151]">
                  <span className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-[#6B7280]" />
                    <span>Quotes</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#E5E7EB] shadow-2xs text-[9.5px] font-medium text-[#374151]">
                    <ChevronDown className="w-2.5 h-2.5" />
                    <span>11 more</span>
                  </span>
                </div>
              </nav>
            </div>

            {/* Bottom Profile Row */}
            <div className="pt-3 mt-3 border-t border-[#F0F1F3] flex items-center justify-between px-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-[#F3F4F6] text-[#374151] text-[10px] font-semibold flex items-center justify-center shrink-0">
                  TM
                </div>
                <div className="min-w-0 leading-tight">
                  <p className="text-[11px] font-semibold text-[#111827] truncate">
                    Tariq Mansoor
                  </p>
                  <p className="text-[9.5px] text-[#6B7280] truncate">
                    Admin
                  </p>
                </div>
              </div>
              <LogOut className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" aria-hidden="true" />
            </div>
          </aside>

          {/* RIGHT MAIN WORKSPACE */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Top Navigation Bar */}
            <div className="px-5 h-11 bg-white border-b border-[#EAECEF] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[11.5px] text-[#6B7280] min-w-0">
                <PanelLeft className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                <span>Admin</span>
                <span aria-hidden="true">&rsaquo;</span>
                <span className="font-semibold text-[#111827] truncate">
                  {activeNav}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Search Bar */}
                <div className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-[11px] text-[#6B7280] w-36">
                  <span className="inline-flex items-center gap-1.5">
                    <Search className="w-3 h-3" />
                    <span>Search...</span>
                  </span>
                  <kbd className="text-[9.5px] text-[#9CA3AF]">⌘K</kbd>
                </div>

                {/* Mint Green + New Pill */}
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#52DE8A] text-[#052E16] text-[11px] font-semibold shadow-2xs">
                  <Plus className="w-3 h-3" />
                  <span>New</span>
                </span>

                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-[#4B5563]"
                >
                  <Moon className="w-3.5 h-3.5" />
                </span>

                {/* Bilingual Help Pill */}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#E5E7EB] bg-white text-[10.5px] font-medium text-[#111827]">
                  <HelpCircle className="w-3 h-3 text-[#4B5563]" />
                  <span>How it works / كيف يعمل</span>
                </span>

                {/* Bell + Badge */}
                <div className="relative p-1.5 text-[#4B5563]">
                  <Bell className="w-3.5 h-3.5" />
                  <span className="absolute -top-0.5 -right-0.5 px-1 rounded-full bg-[#EF4444] text-white text-[8px] font-bold leading-tight">
                    12
                  </span>
                </div>

                {/* User Badge */}
                <div className="w-7 h-7 rounded-full bg-[#DDF6E8] text-[#15803D] text-[10px] font-bold flex items-center justify-center">
                  TM
                </div>
              </div>
            </div>

            {/* Dashboard Main Body */}
            <div className="p-5 space-y-3 bg-[#F8FAFB]">
              {/* Greeting + Date Range */}
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#111827]">
                    Hello, Tariq
                  </h2>
                  <p className="text-[11px] text-[#6B7280] tabular-nums">
                    {data.dateRange}
                  </p>
                </div>

                {/* Period Filter Pills: This month | Quarter | Year */}
                <div
                  role="group"
                  aria-label="Dashboard period selector"
                  className="inline-flex items-center gap-1"
                >
                  {(
                    [
                      { key: 'month', label: 'This month' },
                      { key: 'quarter', label: 'Quarter' },
                      { key: 'year', label: 'Year' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setPeriod(tab.key)}
                      aria-pressed={period === tab.key}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                        period === tab.key
                          ? 'bg-white border border-[#E5E7EB] text-[#111827] font-semibold shadow-2xs'
                          : 'text-[#6B7280] hover:text-[#111827]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 1: 6 KPI Cards — Always 6 across to preserve Option 1 ratio */}
              <div className="grid grid-cols-6 gap-2.5">
                {[
                  {
                    label: 'Rent overdue',
                    val: data.kpis.rentOverdue,
                    icon: AlertTriangle,
                    badgeClass: 'bg-[#FEE2E2] text-[#EF4444]',
                  },
                  {
                    label: 'Service charge unpaid',
                    val: data.kpis.serviceUnpaid,
                    icon: Receipt,
                    badgeClass: 'bg-[#FEF3C7] text-[#D97706]',
                  },
                  {
                    label: 'Payments to review',
                    val: data.kpis.paymentsReview,
                    icon: Wallet,
                    badgeClass: 'bg-[#F3E8FF] text-[#7E22CE]',
                  },
                  {
                    label: 'Leases ending (30d)',
                    val: data.kpis.leasesEnding,
                    icon: CalendarClock,
                    badgeClass: 'bg-[#DCFCE7] text-[#16A34A]',
                  },
                  {
                    label: 'Documents expiring',
                    val: data.kpis.docsExpiring,
                    icon: FileText,
                    badgeClass: 'bg-[#FFEDD5] text-[#EA580C]',
                  },
                  {
                    label: 'Pending tickets',
                    val: data.kpis.pendingTickets,
                    icon: Ticket,
                    badgeClass: 'bg-[#E0F2FE] text-[#0284C7]',
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="rounded-xl bg-white border border-[#EAECEF] p-2.5 shadow-2xs min-w-0"
                    >
                      <div
                        className={`w-6 h-6 rounded-lg inline-flex items-center justify-center ${kpi.badgeClass}`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <p className="mt-1.5 font-display text-[17px] font-semibold text-[#111827] tabular-nums leading-none">
                        {kpi.val}
                      </p>
                      <p className="mt-1 text-[9.5px] font-medium text-[#6B7280] leading-tight">
                        {kpi.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Row 2: Service charge collected & Rent collected (always 2 side-by-side cards) */}
              <div className="grid grid-cols-2 gap-3">
                {/* Card 1: Service charge collected */}
                <div className="rounded-xl bg-white border border-[#EAECEF] p-3.5 shadow-2xs space-y-2 min-w-0">
                  <p className="text-[12px] font-semibold text-[#111827]">
                    Service charge collected
                  </p>
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-display text-2xl font-bold text-[#111827] tabular-nums leading-none">
                        {data.serviceCharge.collected}
                      </p>
                      <p className="mt-1 text-[10.5px] text-[#6B7280] tabular-nums">
                        of {data.serviceCharge.total}
                      </p>
                    </div>
                    <span className="font-display text-lg font-semibold text-[#111827] tabular-nums shrink-0">
                      {data.serviceCharge.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#DCFCE7] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#4ADE80] transition-all duration-500"
                      style={{ width: `${data.serviceCharge.pct}%` }}
                    />
                  </div>
                  <p className="text-[10.5px] font-semibold text-[#16A34A]">
                    View all
                  </p>
                </div>

                {/* Card 2: Rent collected */}
                <div className="rounded-xl bg-white border border-[#EAECEF] p-3.5 shadow-2xs space-y-2 min-w-0">
                  <p className="text-[12px] font-semibold text-[#111827]">
                    Rent collected
                  </p>
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-display text-2xl font-bold text-[#111827] tabular-nums leading-none">
                        {data.rent.collected}
                      </p>
                      <p className="mt-1 text-[10.5px] text-[#6B7280] tabular-nums">
                        of {data.rent.total}
                      </p>
                    </div>
                    <span className="font-display text-lg font-semibold text-[#111827] tabular-nums shrink-0">
                      {data.rent.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#DCFCE7] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#4ADE80] transition-all duration-500"
                      style={{ width: `${data.rent.pct}%` }}
                    />
                  </div>
                  <p className="text-[10.5px] font-semibold text-[#16A34A]">
                    View all
                  </p>
                </div>
              </div>

              {/* Row 3: FULL-WIDTH "Is rent being paid?" Card */}
              <div className="rounded-xl bg-white border border-[#EAECEF] p-3.5 shadow-2xs space-y-2 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold text-[#111827]">
                    Is rent being paid?
                  </p>
                  <div className="flex items-center gap-4 text-[10.5px] text-[#4B5563] tabular-nums">
                    <span>Paid {data.rentBreakdown.paid}</span>
                    <span>Not due {data.rentBreakdown.notDue}</span>
                    <span>Partly {data.rentBreakdown.partly}</span>
                    <span>Overdue {data.rentBreakdown.overdue}</span>
                  </div>
                </div>

                {/* Full-width segmented bar */}
                <div className="h-2.5 w-full rounded-full overflow-hidden flex gap-0.5 bg-[#F3F4F6]">
                  <div
                    className="h-full bg-[#4ADE80] transition-all duration-500"
                    style={{ width: `${paidPct}%` }}
                  />
                  <div
                    className="h-full bg-[#CBD5E1] transition-all duration-500"
                    style={{ width: `${notDuePct}%` }}
                  />
                  <div
                    className="h-full bg-[#FBBF24] transition-all duration-500"
                    style={{ width: `${partlyPct}%` }}
                  />
                  <div
                    className="h-full bg-[#DC5252] transition-all duration-500"
                    style={{ width: `${overduePct}%` }}
                  />
                </div>

                {/* Highlight Row matching screenshot layout */}
                <div className="pt-1.5 border-t border-[#F3F4F6] flex items-center justify-between gap-3 text-[11px]">
                  <span className="font-semibold text-[#111827]">
                    {data.highlightRow.name}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10.5px] text-[#6B7280] tabular-nums">
                      {data.highlightRow.since}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] text-[10px] font-semibold tabular-nums">
                      {data.highlightRow.amount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 4: FULL-WIDTH "Collected, last 12 months" Bar Chart Card */}
              <div className="rounded-xl bg-white border border-[#EAECEF] p-3.5 shadow-2xs min-w-0 overflow-hidden">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <p className="text-[12px] font-semibold text-[#111827]">
                    Collected, last 12 months
                  </p>
                  {hoveredBar !== null && (
                    <span className="px-2 py-0.5 rounded-md bg-[#EAF9F0] text-[#15803D] text-[10.5px] font-semibold tabular-nums">
                      {data.bars[hoveredBar].month}: {data.bars[hoveredBar].bhd} BHD
                    </span>
                  )}
                </div>

                <div className="flex gap-3 items-stretch min-w-0">
                  {/* Y-Axis Ticks */}
                  <div className="flex flex-col justify-between text-[9.5px] text-[#9CA3AF] tabular-nums py-1 text-right min-w-[26px] shrink-0">
                    {data.yLabels.map((tick) => (
                      <span key={tick}>{tick}</span>
                    ))}
                  </div>

                  {/* Chart Grid + Bars */}
                  <div className="flex-1 min-w-0">
                    <div className="relative h-[96px] flex items-end justify-between gap-2 border-b border-[#EAECEF] px-1">
                      {/* Horizontal Guide Lines */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                      >
                        <div className="border-t border-[#F3F4F6]" />
                        <div className="border-t border-[#F3F4F6]" />
                        <div className="border-t border-[#F3F4F6]" />
                        <div className="border-t border-[#F3F4F6]" />
                        <div />
                      </div>

                      {data.bars.map((bar, idx) => {
                        const isActive = hoveredBar === idx;
                        return (
                          <button
                            key={bar.month}
                            type="button"
                            onMouseEnter={() => setHoveredBar(idx)}
                            onFocus={() => setHoveredBar(idx)}
                            onClick={() => setHoveredBar(idx)}
                            aria-label={`${bar.month}: ${bar.bhd} BHD`}
                            className="relative z-10 flex-1 min-w-0 h-full flex flex-col justify-end items-center group cursor-pointer focus:outline-none"
                          >
                            <div
                              className={`w-full max-w-[22px] rounded-t-md transition-all duration-300 ${
                                isActive
                                  ? 'bg-[#22C55E]'
                                  : 'bg-[#4ADE80] group-hover:bg-[#22C55E]'
                              }`}
                              style={{ height: `${bar.value}%` }}
                            />
                          </button>
                        );
                      })}
                    </div>

                    {/* X-Axis Month Labels */}
                    <div className="flex items-center justify-between gap-2 pt-1.5 px-1 text-[9.5px] text-[#6B7280]">
                      {data.bars.map((bar, idx) => (
                        <span
                          key={bar.month}
                          className={`flex-1 min-w-0 text-center ${
                            hoveredBar === idx ? 'font-semibold text-[#111827]' : ''
                          }`}
                        >
                          {bar.month}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};
