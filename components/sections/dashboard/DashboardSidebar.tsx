'use client';

import React from 'react';
import {
  Building2,
  CalendarClock,
  ChevronDown,
  CreditCard,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Home,
  LayoutGrid,
  LogOut,
  Navigation,
  Receipt,
  Ticket,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface SidebarNavItem {
  label: string;
  icon: LucideIcon;
  badge?: string;
  badgeStyle?: string;
}

interface SidebarNavGroup {
  heading: string;
  items: SidebarNavItem[];
}

const SIDEBAR_GROUPS: SidebarNavGroup[] = [
  {
    heading: 'Portfolio',
    items: [
      { label: 'Properties', icon: Building2 },
      { label: 'Units', icon: Home },
    ],
  },
  {
    heading: 'People',
    items: [{ label: 'People', icon: Users }],
  },
  {
    heading: 'Money',
    items: [
      {
        label: 'Invoices',
        icon: FileSpreadsheet,
        badge: '24',
        badgeStyle: 'bg-dash-red-bg text-dash-red-text',
      },
      {
        label: 'Payments',
        icon: CreditCard,
        badge: '25',
        badgeStyle: 'bg-dash-amber-bg text-dash-amber-text',
      },
      { label: 'Cheques', icon: Receipt },
      { label: 'Utilities', icon: Zap },
      { label: 'Owner statements', icon: FileText },
    ],
  },
  {
    heading: 'Leasing',
    items: [
      { label: 'Leases', icon: FileCheck2 },
      { label: 'Templates', icon: FileText },
      { label: 'Documents', icon: FolderOpen },
    ],
  },
  {
    heading: 'Operations',
    items: [
      {
        label: 'Tickets',
        icon: Ticket,
        badge: '12',
        badgeStyle: 'bg-dash-blue-bg text-dash-blue-text',
      },
      { label: 'FM overview', icon: Navigation },
      { label: 'Dispatch', icon: CalendarClock },
      { label: 'FM jobs', icon: Wrench },
      { label: 'Technicians', icon: Users },
    ],
  },
];

export interface DashboardSidebarProps {
  activeNav: string;
  onSelectNav: (label: string) => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeNav,
  onSelectNav,
}) => {
  return (
    <aside className="flex w-48 xl:w-50 shrink-0 flex-col justify-between bg-white border-r border-dash-border py-3 px-2.5">
      <div>
        <div className="flex items-center gap-2.5 px-2 pb-3.5">
          <div className="w-8 h-8 rounded-full bg-dash-mint-pill text-dash-green-dark text-xs font-bold flex items-center justify-center shrink-0">
            TI
          </div>
          <div className="min-w-0 leading-tight">
            <p className="text-xs font-bold tracking-tight text-dash-ink truncate">
              TALA ISLAND
            </p>
            <p className="text-[10px] text-dash-muted">Admin</p>
          </div>
        </div>

        <nav className="space-y-0.5 text-xs" aria-label="Dashboard preview navigation">
          <button
            type="button"
            onClick={() => onSelectNav('Dashboard')}
            className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeNav === 'Dashboard'
                ? 'bg-dash-mint-bg text-dash-ink font-semibold border-l-[3px] border-dash-mint-border'
                : 'text-dash-text hover:bg-dash-track'
            }`}
          >
            <LayoutGrid
              className={`w-3.5 h-3.5 shrink-0 ${
                activeNav === 'Dashboard' ? 'text-dash-green' : 'text-dash-muted'
              }`}
            />
            <span>Dashboard</span>
          </button>

          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.heading}>
              <p className="px-2.5 pt-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-dash-subtle">
                {group.heading}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onSelectNav(item.label)}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-dash-mint-bg text-dash-ink font-semibold'
                        : 'text-dash-text hover:bg-dash-track'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className="w-3.5 h-3.5 shrink-0 text-dash-muted" />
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
            </div>
          ))}

          <p className="px-2.5 pt-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-dash-subtle">
            Facility
          </p>
          <div className="flex items-center justify-between px-2.5 py-1 text-dash-text">
            <span className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-dash-muted" />
              <span>Quotes</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-dash-border-subtle shadow-2xs text-[10px] font-medium text-dash-text">
              <ChevronDown className="w-2.5 h-2.5" />
              <span>11 more</span>
            </span>
          </div>
        </nav>
      </div>

      <div className="pt-3 mt-3 border-t border-dash-track flex items-center justify-between px-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-full bg-dash-track text-dash-text text-[10px] font-semibold flex items-center justify-center shrink-0">
            TM
          </div>
          <div className="min-w-0 leading-tight">
            <p className="text-[11px] font-semibold text-dash-ink truncate">
              Tariq Mansoor
            </p>
            <p className="text-[10px] text-dash-muted truncate">Admin</p>
          </div>
        </div>
        <LogOut className="w-3.5 h-3.5 text-dash-subtle shrink-0" aria-hidden="true" />
      </div>
    </aside>
  );
};
