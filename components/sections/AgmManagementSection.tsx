import React from 'react';
import { Calendar, FileCheck2, Vote } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

const AGM_POINTS = [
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
] as const;

const AGM_SUMMARY_STATS = [
  { label: 'Scheduled', value: '18:00 AST', tabular: true },
  { label: 'Votes Cast', value: '38 / 40', tabular: true },
  { label: 'Minutes', value: 'Approved', tabular: false },
] as const;

export const AgmManagementSection: React.FC = () => {
  return (
    <section className="bg-white py-10 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-4 sm:space-y-5">
              <SectionHeader
                eyebrow="Community Governance"
                title="AGM Meeting Management"
                description="Meeting scheduling, voting, and minutes in one place. Give every association owner a clear schedule, transparent online ballots, and an official archive of decisions."
                align="left"
              />

              <div className="space-y-3 pt-1">
                {AGM_POINTS.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-brand-tint text-brand-primary inline-flex items-center justify-center shrink-0 mt-0.5">
                        <ItemIcon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {item.title}
                        </p>
                        <p className="text-xs leading-relaxed text-ink-muted">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <Card
                surface="night"
                radius="3xl"
                className="p-4 sm:p-7 space-y-4 sm:space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
                      Annual General Meeting
                    </p>
                    <p className="font-display text-base sm:text-lg font-semibold text-white mt-0.5">
                      Al Noor Tower · 2026 AGM
                    </p>
                  </div>
                  <Badge variant="white" className="px-3 py-1 text-[11px] shrink-0">
                    Quorum Reached
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                  {AGM_SUMMARY_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white/10 border border-white/15 p-2.5 sm:p-3"
                    >
                      <p className="text-[10.5px] text-white/70">{stat.label}</p>
                      <p
                        className={`text-xs sm:text-sm font-semibold text-white mt-0.5 ${
                          stat.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {stat.value}
                      </p>
                    </div>
                  ))}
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
              </Card>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
