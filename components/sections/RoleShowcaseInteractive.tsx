'use client';

import React, { useState } from 'react';

interface RoleTabBarProps {
  tabs: readonly string[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

const RoleTabBar: React.FC<RoleTabBarProps> = ({ tabs, activeIndex, onSelect }) => (
  <div className="mt-5 sm:mt-6 pt-4 border-t border-brand-border-mid grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center">
    {tabs.map((tab, i) => (
      <button
        key={tab}
        type="button"
        onClick={() => onSelect(i)}
        className={`py-1.5 px-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
          activeIndex === i
            ? 'bg-white text-ink shadow-card-sm font-semibold'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        {tab}
      </button>
    ))}
  </div>
);

const LANDLORD_STATS = [
  { label: 'Rent Collected', value: '24 / 28 Units' },
  { label: 'Lease Status', value: '27 Active Leases' },
  { label: 'Tenant Records', value: '100% Verified' },
  { label: 'Portfolio Health', value: '3 Buildings' },
] as const;

const TENANT_STATUSES = [
  'Balance clear',
  'Ticket #108 open',
  '2 photos attached',
  'Live status',
] as const;

const FACILITY_TITLES = [
  'Maintenance Queue',
  'Technician Assignment',
  'Preventive Schedule',
  'Completed Job History',
] as const;

const FACILITY_ROWS = [
  { job: 'Elevator preventive check', tech: 'Assigned: Team A', state: 'Scheduled' },
  { job: 'Unit 2B · AC cooling issue', tech: 'Assigned: Technician Tariq', state: 'In Progress' },
  { job: 'Lobby lighting repair', tech: 'Resident notified automatically', state: 'Completed' },
] as const;

const HOA_TITLES = [
  'Association Fees Ledger',
  'Shared-Area Bookings',
  'Community Notices',
  'Transparent Budget Summary',
] as const;

export const LandlordShowcaseInteractive: React.FC = () => {
  const [landlordTab, setLandlordTab] = useState(0);
  const currentStat = LANDLORD_STATS[landlordTab];

  return (
    <div className="lg:col-span-7">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        <div className="sm:col-span-5 space-y-2.5">
          <div
            key={landlordTab}
            className="rounded-xl bg-white border border-brand-border-mid p-3.5 shadow-card-sm animate-scene-in"
          >
            <p className="text-[11px] font-semibold text-brand-primary">
              {currentStat.label}
            </p>
            <p className="mt-1 text-lg font-semibold tracking-tight text-ink tabular-nums">
              {currentStat.value}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-brand-border-mid p-3.5 shadow-card-sm text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="font-medium text-ink">Unit 101</span>
              <span className="font-semibold text-brand-primary">Paid</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium text-ink">Unit 204</span>
              <span className="font-semibold text-brand-secondary">
                Reminder sent
              </span>
            </div>
          </div>
        </div>

        <div className="sm:col-span-7">
          <div className="mx-auto max-w-[260px] rounded-3xl bg-brand-night-deep text-white p-3.5 sm:p-4 shadow-card-lg border border-brand-night-border">
            <div className="flex items-center justify-between text-[10px] text-white/60 pb-2.5 border-b border-white/10">
              <span>9:41</span>
              <span className="font-semibold text-white">Manzil Mobile</span>
              <span>100%</span>
            </div>
            <div className="mt-3 rounded-xl bg-brand-night-mid border border-white/10 p-3 sm:p-3.5">
              <p className="text-[11px] font-semibold text-white/75">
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
                <span className="text-white font-semibold">Paid today</span>
              </div>
              <div className="rounded-lg bg-white/8 px-3 py-2 flex justify-between">
                <span className="text-white/85">Unit 405</span>
                <span className="text-white/70">Due in 3d</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <RoleTabBar
        tabs={['Rent', 'Leases', 'Records', 'Portfolio']}
        activeIndex={landlordTab}
        onSelect={setLandlordTab}
      />
    </div>
  );
};

export const TenantShowcaseInteractive: React.FC = () => {
  const [tenantTab, setTenantTab] = useState(0);

  return (
    <div className="lg:col-span-7 lg:order-1">
      <div className="rounded-xl bg-white border border-brand-border-mid p-4 sm:p-5 shadow-card-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-brand-border">
          <span className="text-xs font-semibold text-ink">
            Tenant Portal · Unit 4B
          </span>
          <span
            key={tenantTab}
            className="text-xs font-semibold text-brand-primary animate-scene-in"
          >
            {TENANT_STATUSES[tenantTab]}
          </span>
        </div>

        <div className="rounded-lg bg-brand-surface-alt border border-brand-border p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
            <span className="font-semibold text-ink">
              Ticket #108 · Bathroom pipe leak
            </span>
            <span className="font-semibold text-brand-primary">
              Technician assigned
            </span>
          </div>
          <p className="text-xs text-ink-muted">
            2 photos attached · Visit scheduled for tomorrow, 10:00 AM
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] font-medium text-ink-muted">
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-brand-border-mid text-ink">
              Submitted
            </span>
            <span aria-hidden="true">→</span>
            <span className="px-2.5 py-0.5 rounded-full bg-brand-primary text-white">
              Assigned
            </span>
            <span aria-hidden="true">→</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-brand-border-mid">
              Completed
            </span>
          </div>
        </div>
      </div>

      <RoleTabBar
        tabs={['Balance', 'Requests', 'Photos', 'Updates']}
        activeIndex={tenantTab}
        onSelect={setTenantTab}
      />
    </div>
  );
};

export const FacilityShowcaseInteractive: React.FC = () => {
  const [facilityTab, setFacilityTab] = useState(0);

  return (
    <div className="lg:col-span-7">
      <div className="rounded-xl bg-white border border-brand-border-mid p-4 sm:p-5 shadow-card-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-brand-border">
          <span
            key={facilityTab}
            className="text-xs font-semibold text-ink animate-scene-in"
          >
            {FACILITY_TITLES[facilityTab]}
          </span>
          <span className="text-xs text-ink-muted tabular-nums">
            3 active jobs
          </span>
        </div>
        {FACILITY_ROWS.map((row) => (
          <div
            key={row.job}
            className="py-2 flex items-center justify-between gap-3 text-xs border-b border-brand-border last:border-b-0"
          >
            <div className="min-w-0">
              <p className="font-semibold text-ink">{row.job}</p>
              <p className="text-ink-muted">{row.tech}</p>
            </div>
            <span className="font-semibold text-brand-primary shrink-0">
              {row.state}
            </span>
          </div>
        ))}
      </div>

      <RoleTabBar
        tabs={['Queue', 'Assign', 'Schedule', 'History']}
        activeIndex={facilityTab}
        onSelect={setFacilityTab}
      />
    </div>
  );
};

export const HoaShowcaseInteractive: React.FC = () => {
  const [hoaTab, setHoaTab] = useState(0);

  return (
    <div className="lg:col-span-7 lg:order-1">
      <div className="rounded-xl bg-white border border-brand-border-mid p-4 sm:p-5 shadow-card-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-brand-border">
          <span
            key={hoaTab}
            className="text-xs font-semibold text-ink animate-scene-in"
          >
            {HOA_TITLES[hoaTab]}
          </span>
          <span className="text-xs font-semibold text-brand-primary">
            40 / 40 Owners
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs">
          <div className="rounded-lg bg-brand-surface-alt border border-brand-border p-2.5 sm:p-3.5">
            <p className="font-semibold text-ink">Association Fees</p>
            <p className="text-ink-muted mt-1">
              36 / 40 units paid this quarter
            </p>
          </div>
          <div className="rounded-lg bg-brand-surface-alt border border-brand-border p-2.5 sm:p-3.5">
            <p className="font-semibold text-ink">Shared Areas</p>
            <p className="text-ink-muted mt-1">
              Courtyard, gym &amp; parking rules synced
            </p>
          </div>
        </div>
      </div>

      <RoleTabBar
        tabs={['Fees', 'Shared', 'Notices', 'Ledger']}
        activeIndex={hoaTab}
        onSelect={setHoaTab}
      />
    </div>
  );
};
