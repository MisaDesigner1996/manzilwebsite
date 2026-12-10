'use client';

import React, { useState } from 'react';
import type { PeriodKey } from '@/types';
import { DASHBOARD_DATA } from '@/lib/data/dashboard';
import { DashboardSidebar } from '@/components/sections/dashboard/DashboardSidebar';
import { DashboardTopBar } from '@/components/sections/dashboard/DashboardTopBar';
import { DashboardMetrics } from '@/components/sections/dashboard/DashboardMetrics';

const PERIOD_TABS: ReadonlyArray<{ key: PeriodKey; label: string }> = [
  { key: 'month', label: 'This month' },
  { key: 'quarter', label: 'Quarter' },
  { key: 'year', label: 'Year' },
];

export const ManzilDashboardShowcase: React.FC = () => {
  const [period, setPeriod] = useState<PeriodKey>('month');
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [hoveredBar, setHoveredBar] = useState<number | null>(11);

  const data = DASHBOARD_DATA[period];

  return (
    <div className="mt-6 sm:mt-11 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border-deep shadow-card-lg text-left bg-linear-to-b from-brand-surface-modal via-brand-tint-deep to-brand-primary p-2 sm:p-4 lg:p-6 max-w-full">
      <div className="@container w-full aspect-[1038/744] lg:aspect-auto overflow-hidden rounded-xl sm:rounded-2xl">
        <div className="w-[1038px] lg:w-full origin-top-left dash-mobile-scale rounded-xl sm:rounded-2xl bg-dash-bg border border-dash-border-alt shadow-card-lg overflow-hidden">
          <div className="flex min-w-0">
            <DashboardSidebar activeNav={activeNav} onSelectNav={setActiveNav} />

            <div className="flex-1 min-w-0 flex flex-col">
              <DashboardTopBar activeNav={activeNav} />

              <div className="p-5 space-y-3 bg-dash-bg">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold tracking-tight text-dash-ink">
                      Hello, Tariq
                    </h2>
                    <p className="text-[11px] text-dash-muted tabular-nums">
                      {data.dateRange}
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label="Dashboard period selector"
                    className="inline-flex items-center gap-1"
                  >
                    {PERIOD_TABS.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setPeriod(tab.key)}
                        aria-pressed={period === tab.key}
                        className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                          period === tab.key
                            ? 'bg-white border border-dash-border-subtle text-dash-ink font-semibold shadow-2xs'
                            : 'text-dash-muted hover:text-dash-ink'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <DashboardMetrics
                  data={data}
                  hoveredBar={hoveredBar}
                  onHoverBar={setHoveredBar}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
