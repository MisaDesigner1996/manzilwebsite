'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Building2,
  Camera,
  CreditCard,
  FileText,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import type { HubRoleItem } from '@/types';
import { HUB_ROLES } from '@/lib/data/landing';

const ORBIT_MODULES = [
  { label: 'Rent', icon: CreditCard },
  { label: 'Leases', icon: FileText },
  { label: 'Photo Tickets', icon: Camera },
  { label: 'Facility Ops', icon: Wrench },
  { label: 'HOA Fees', icon: Building2 },
  { label: 'Notices', icon: BellRing },
];

const getRoleIcon = (id: HubRoleItem['id']) => {
  switch (id) {
    case 'landlords':
      return Building2;
    case 'tenants':
      return Home;
    case 'facility':
      return Wrench;
    case 'hoa':
      return Users;
  }
};

export const SolutionHubInteractive: React.FC = () => {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const activeRole = HUB_ROLES[activeRoleIdx];
  const ActiveRoleIcon = getRoleIcon(activeRole.id);

  return (
    <div className="mt-7 sm:mt-14 relative rounded-3xl border border-brand-border-deep bg-orbital-glow pt-5 pb-5 sm:pt-12 sm:pb-10 px-3.5 sm:px-10 overflow-hidden shadow-card-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-[48%]"
      >
        <div className="w-[880px] h-[880px] rounded-full border border-brand-border" />
        <div className="absolute inset-[110px] rounded-full border border-brand-border-accent" />
        <div className="absolute inset-[220px] rounded-full border border-dashed border-brand-accent" />
        <div className="absolute inset-[310px] rounded-full bg-linear-to-t from-brand-primary/20 via-brand-secondary/10 to-transparent border border-brand-secondary/35" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-1.5 sm:gap-2.5 w-full pb-1 sm:pb-0 mb-4 sm:mb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {ORBIT_MODULES.map((mod) => {
            const ModIcon = mod.icon;
            return (
              <div
                key={mod.label}
                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/95 border border-brand-border-deep shadow-card-sm text-[11px] font-medium text-brand-night"
              >
                <ModIcon className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                <span>{mod.label}</span>
              </div>
            );
          })}
        </div>

        <div
          className="w-full flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-1 px-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Explore how each role uses Manzil"
        >
          {HUB_ROLES.map((item, idx) => {
            const RoleIcon = getRoleIcon(item.id);
            const isActive = activeRoleIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveRoleIdx(idx)}
                className={`w-[72%] max-w-[240px] shrink-0 snap-start sm:w-auto sm:max-w-none group text-left rounded-2xl p-3.5 sm:p-5 transition-all cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
                  isActive
                    ? 'bg-white border-brand-primary shadow-card-lg -translate-y-0.5'
                    : 'bg-white/90 hover:bg-white border-brand-border-deep shadow-card-sm hover:border-brand-accent'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                      isActive
                        ? 'bg-brand-primary text-white'
                        : 'bg-brand-tint-alt text-brand-primary group-hover:bg-brand-tint-strong'
                    }`}
                  >
                    <RoleIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-full transition-colors ${
                      isActive
                        ? 'bg-brand-tint-alt text-brand-primary'
                        : 'text-ink-muted'
                    }`}
                  >
                    {isActive ? 'Selected' : 'View'}
                  </span>
                </div>

                <p className="mt-3.5 text-sm font-semibold tracking-tight text-ink">
                  {item.role}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{item.detail}</p>
              </button>
            );
          })}
        </div>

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
                    className={
                      isActive
                        ? 'stroke-brand-primary'
                        : 'stroke-brand-border-accent'
                    }
                    strokeWidth={isActive ? '2.25' : '1.25'}
                    strokeDasharray={isActive ? 'none' : '4 4'}
                  />
                  {isActive && (
                    <circle
                      cx={item.spokeX}
                      cy="4"
                      r="4"
                      className="fill-brand-primary"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div
          aria-hidden="true"
          className="lg:hidden h-6 w-0.5 bg-brand-primary/30"
        />

        <div
          key={activeRole.id}
          role="tabpanel"
          className="w-full max-w-2xl rounded-2xl bg-linear-to-br from-brand-primary to-brand-night text-white p-4 sm:p-7 shadow-card-lg border border-white/15 relative overflow-hidden animate-scene-in"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-brand-secondary/30 blur-2xl"
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-white/15">
            <div className="flex items-start sm:items-center gap-3 sm:gap-3.5">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                    Manzil Shared System
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[10.5px] font-medium text-white">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>{activeRole.role}</span>
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-white mt-1 sm:mt-0.5 leading-snug">
                  {activeRole.coreHeadline}
                </h3>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/80 shrink-0">
              <ShieldCheck className="w-4 h-4 text-white" aria-hidden="true" />
              <span>Role-scoped access</span>
            </div>
          </div>

          <p className="relative mt-4 text-sm leading-relaxed text-white/85">
            {activeRole.coreSummary}
          </p>

          <div className="relative mt-4 sm:mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {activeRole.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-white/10 border border-white/15 px-2.5 py-2 sm:px-3.5 sm:py-3 min-w-0"
              >
                <p className="text-[10px] font-medium text-white/70 truncate">
                  {metric.label}
                </p>
                <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-white tabular-nums truncate">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-white/75">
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
  );
};
