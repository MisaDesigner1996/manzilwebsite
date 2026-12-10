'use client';

import React from 'react';
import {
  AlertTriangle,
  CalendarClock,
  FileText,
  Receipt,
  Ticket,
  Wallet,
} from 'lucide-react';
import type { PeriodDataset } from '@/types';

interface CollectionProgressCardProps {
  title: string;
  collected: string;
  total: string;
  pct: number;
  barWidthClass: string;
}

const CollectionProgressCard: React.FC<CollectionProgressCardProps> = ({
  title,
  collected,
  total,
  pct,
  barWidthClass,
}) => (
  <div className="rounded-xl bg-white border border-dash-border p-3.5 shadow-2xs space-y-2 min-w-0">
    <p className="text-xs font-semibold text-dash-ink">{title}</p>
    <div className="flex items-baseline justify-between gap-2">
      <div className="min-w-0">
        <p className="font-display text-2xl font-bold text-dash-ink tabular-nums leading-none">
          {collected}
        </p>
        <p className="mt-1 text-[11px] text-dash-muted tabular-nums">of {total}</p>
      </div>
      <span className="font-display text-lg font-semibold text-dash-ink tabular-nums shrink-0">
        {pct}%
      </span>
    </div>
    <div className="h-1.5 rounded-full bg-dash-green-track overflow-hidden">
      <div
        className={`h-full rounded-full bg-dash-green-bright transition-all duration-500 ${barWidthClass}`}
      />
    </div>
    <p className="text-[11px] font-semibold text-dash-green">View all</p>
  </div>
);

export interface DashboardMetricsProps {
  data: PeriodDataset;
  hoveredBar: number | null;
  onHoverBar: (idx: number) => void;
}

export const DashboardMetrics: React.FC<DashboardMetricsProps> = ({
  data,
  hoveredBar,
  onHoverBar,
}) => {
  const kpiCards = [
    {
      label: 'Rent overdue',
      val: data.kpis.rentOverdue,
      icon: AlertTriangle,
      badgeClass: 'bg-dash-red-bg text-dash-red-icon',
    },
    {
      label: 'Service charge unpaid',
      val: data.kpis.serviceUnpaid,
      icon: Receipt,
      badgeClass: 'bg-dash-amber-bg text-dash-amber-text',
    },
    {
      label: 'Payments to review',
      val: data.kpis.paymentsReview,
      icon: Wallet,
      badgeClass: 'bg-dash-purple-bg text-dash-purple-text',
    },
    {
      label: 'Leases ending (30d)',
      val: data.kpis.leasesEnding,
      icon: CalendarClock,
      badgeClass: 'bg-dash-green-track text-dash-green',
    },
    {
      label: 'Documents expiring',
      val: data.kpis.docsExpiring,
      icon: FileText,
      badgeClass: 'bg-dash-orange-bg text-dash-orange-text',
    },
    {
      label: 'Pending tickets',
      val: data.kpis.pendingTickets,
      icon: Ticket,
      badgeClass: 'bg-dash-blue-bg text-dash-blue-text',
    },
  ];

  const breakdownSegments = [
    { colorClass: 'bg-dash-green-bright', widthClass: data.rentBreakdown.paidWidthClass },
    { colorClass: 'bg-dash-slate', widthClass: data.rentBreakdown.notDueWidthClass },
    { colorClass: 'bg-dash-amber-bar', widthClass: data.rentBreakdown.partlyWidthClass },
    { colorClass: 'bg-dash-red-bar', widthClass: data.rentBreakdown.overdueWidthClass },
  ];

  return (
    <>
      <div className="grid grid-cols-6 gap-2.5">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-xl bg-white border border-dash-border p-2.5 shadow-2xs min-w-0"
            >
              <div
                className={`w-6 h-6 rounded-lg inline-flex items-center justify-center ${kpi.badgeClass}`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <p className="mt-1.5 font-display text-base font-semibold text-dash-ink tabular-nums leading-none">
                {kpi.val}
              </p>
              <p className="mt-1 text-[10px] font-medium text-dash-muted leading-tight">
                {kpi.label}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <CollectionProgressCard
          title="Service charge collected"
          collected={data.serviceCharge.collected}
          total={data.serviceCharge.total}
          pct={data.serviceCharge.pct}
          barWidthClass={data.serviceCharge.barWidthClass}
        />
        <CollectionProgressCard
          title="Rent collected"
          collected={data.rent.collected}
          total={data.rent.total}
          pct={data.rent.pct}
          barWidthClass={data.rent.barWidthClass}
        />
      </div>

      <div className="rounded-xl bg-white border border-dash-border p-3.5 shadow-2xs space-y-2 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-dash-ink">Is rent being paid?</p>
          <div className="flex items-center gap-4 text-[11px] text-dash-text tabular-nums">
            <span>Paid {data.rentBreakdown.paid}</span>
            <span>Not due {data.rentBreakdown.notDue}</span>
            <span>Partly {data.rentBreakdown.partly}</span>
            <span>Overdue {data.rentBreakdown.overdue}</span>
          </div>
        </div>

        <div className="h-2.5 w-full rounded-full overflow-hidden flex gap-0.5 bg-dash-track">
          {breakdownSegments.map((seg, idx) => (
            <div
              key={idx}
              className={`h-full transition-all duration-500 ${seg.colorClass} ${seg.widthClass}`}
            />
          ))}
        </div>

        <div className="pt-1.5 border-t border-dash-track flex items-center justify-between gap-3 text-[11px]">
          <span className="font-semibold text-dash-ink">{data.highlightRow.name}</span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] text-dash-muted tabular-nums">
              {data.highlightRow.since}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-dash-red-bg text-dash-red-text text-[10px] font-semibold tabular-nums">
              {data.highlightRow.amount}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-dash-border p-3.5 shadow-2xs min-w-0 overflow-hidden">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <p className="text-xs font-semibold text-dash-ink">
            Collected, last 12 months
          </p>
          {hoveredBar !== null && (
            <span className="px-2 py-0.5 rounded-md bg-dash-mint-bg text-dash-green-dark text-[11px] font-semibold tabular-nums">
              {data.bars[hoveredBar].month}: {data.bars[hoveredBar].bhd} BHD
            </span>
          )}
        </div>

        <div className="flex gap-3 items-stretch min-w-0">
          <div className="flex flex-col justify-between text-[10px] text-dash-subtle tabular-nums py-1 text-right min-w-7 shrink-0">
            {data.yLabels.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>

          <div className="flex-1 min-w-0">
            <div className="relative h-24 flex items-end justify-between gap-2 border-b border-dash-border px-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col justify-between"
              >
                {[0, 1, 2, 3].map((line) => (
                  <div key={line} className="border-t border-dash-track" />
                ))}
                <div />
              </div>

              {data.bars.map((bar, idx) => {
                const isActive = hoveredBar === idx;
                return (
                  <button
                    key={bar.month}
                    type="button"
                    onMouseEnter={() => onHoverBar(idx)}
                    onFocus={() => onHoverBar(idx)}
                    onClick={() => onHoverBar(idx)}
                    aria-label={`${bar.month}: ${bar.bhd} BHD`}
                    className="relative z-10 flex-1 min-w-0 h-full flex flex-col justify-end items-center group cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-full max-w-5 rounded-t-md transition-all duration-300 ${bar.heightClass} ${
                        isActive
                          ? 'bg-dash-green-hover'
                          : 'bg-dash-green-bright group-hover:bg-dash-green-hover'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1.5 px-1 text-[10px] text-dash-muted">
              {data.bars.map((bar, idx) => (
                <span
                  key={bar.month}
                  className={`flex-1 min-w-0 text-center ${
                    hoveredBar === idx ? 'font-semibold text-dash-ink' : ''
                  }`}
                >
                  {bar.month}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
