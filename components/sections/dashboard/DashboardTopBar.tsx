import React from 'react';
import { Bell, HelpCircle, Moon, PanelLeft, Plus, Search } from 'lucide-react';

export interface DashboardTopBarProps {
  activeNav: string;
}

export const DashboardTopBar: React.FC<DashboardTopBarProps> = ({ activeNav }) => {
  return (
    <div className="px-5 h-11 bg-white border-b border-dash-border flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs text-dash-muted min-w-0">
        <PanelLeft className="w-3.5 h-3.5 text-dash-muted shrink-0" />
        <span>Admin</span>
        <span aria-hidden="true">&rsaquo;</span>
        <span className="font-semibold text-dash-ink truncate">{activeNav}</span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-dash-bg border border-dash-border-subtle text-xs text-dash-muted w-36">
          <span className="inline-flex items-center gap-1.5">
            <Search className="w-3 h-3" />
            <span>Search...</span>
          </span>
          <kbd className="text-[10px] text-dash-subtle">⌘K</kbd>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-dash-cta text-dash-cta-ink text-xs font-semibold shadow-2xs">
          <Plus className="w-3 h-3" />
          <span>New</span>
        </span>

        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-dash-text"
        >
          <Moon className="w-3.5 h-3.5" />
        </span>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-dash-border-subtle bg-white text-[11px] font-medium text-dash-ink">
          <HelpCircle className="w-3 h-3 text-dash-text" />
          <span>How it works / كيف يعمل</span>
        </span>

        <div className="relative p-1.5 text-dash-text">
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute -top-0.5 -right-0.5 px-1 rounded-full bg-dash-red-icon text-white text-[8px] font-bold leading-tight">
            12
          </span>
        </div>

        <div className="w-7 h-7 rounded-full bg-dash-mint-pill text-dash-green-dark text-[10px] font-bold flex items-center justify-center">
          TM
        </div>
      </div>
    </div>
  );
};
