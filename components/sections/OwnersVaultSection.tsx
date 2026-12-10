import React from 'react';
import {
  BarChart3,
  FileText,
  FolderLock,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { VAULT_DOCUMENTS } from '@/lib/data/landing';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

const VAULT_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Data Security',
    description:
      'Encrypted document storage with role-scoped owner access and full audit logs.',
  },
  {
    icon: BarChart3,
    title: 'Reporting',
    description:
      'Download BHD income statements, expense receipts, and building financial reports anytime.',
  },
] as const;

export const OwnersVaultSection: React.FC = () => {
  return (
    <section className="bg-brand-surface py-10 md:py-24 border-y border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-3.5 sm:space-y-5">
              <SectionHeader
                eyebrow="Owner Document Hub"
                title="Property Owner's Vault"
                description="One secure place where owners keep all their documents — from title deeds and signed leases to handover photos, maintenance invoices, and association statements."
                align="left"
              />

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
                {VAULT_HIGHLIGHTS.map((item) => {
                  const HighlightIcon = item.icon;
                  return (
                    <Card
                      key={item.title}
                      surface="white"
                      radius="xl"
                      hoverLift
                      className="p-3.5 sm:p-5"
                    >
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand-tint text-brand-primary inline-flex items-center justify-center mb-2 sm:mb-3">
                        <HighlightIcon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </Card>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <Card
                radius="3xl"
                className="border-brand-border-deep p-4 sm:p-6 shadow-card-md space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-brand-border">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                      <FolderLock className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">
                        Owner Vault · Unit 3A &amp; 4C
                      </p>
                      <p className="text-xs text-ink-muted">
                        Encrypted &amp; synced with Zoho Books
                      </p>
                    </div>
                  </div>
                  <Badge variant="tint" className="text-[11px] py-1 shrink-0">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    <span>Private</span>
                  </Badge>
                </div>

                <div className="space-y-2.5 text-xs">
                  {VAULT_DOCUMENTS.map((item) => (
                    <div
                      key={item.doc}
                      className="rounded-xl bg-brand-surface-alt border border-brand-border px-3 sm:px-4 py-2 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3"
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <FileText
                          className="w-4 h-4 text-brand-primary shrink-0"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-ink truncate">
                            {item.doc}
                          </p>
                          <p className="text-[11px] text-ink-muted">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-brand-primary shrink-0 pl-6 sm:pl-0">
                        {item.cat}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
