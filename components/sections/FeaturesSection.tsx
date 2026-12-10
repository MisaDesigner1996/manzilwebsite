import React from 'react';
import {
  BarChart3,
  Building2,
  CircleDollarSign,
  CreditCard,
  FileSignature,
  GitMerge,
  MessageCircle,
  Smartphone,
  Wrench,
} from 'lucide-react';
import type { FeatureItem } from '@/types';
import { FEATURES_LIST } from '@/lib/data/landing';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

const FEATURE_ICON_MAP = {
  currency: CircleDollarSign,
  mobile: Smartphone,
  wrench: Wrench,
  pdf: FileSignature,
  whatsapp: MessageCircle,
  sync: GitMerge,
  card: CreditCard,
  building: Building2,
  chart: BarChart3,
} satisfies Record<FeatureItem['iconKey'], React.ComponentType<{ className?: string }>>;

export const FeaturesSection: React.FC = () => {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-brand-surface py-10 md:py-24 border-t border-brand-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader title="Everything you need to manage property and community life." />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FEATURES_LIST.map((feat) => {
              const Icon = FEATURE_ICON_MAP[feat.iconKey];
              return (
                <Card
                  key={feat.title}
                  as="article"
                  surface="white"
                  radius="xl"
                  hoverLift
                  className="w-[78%] max-w-[280px] shrink-0 snap-start sm:w-auto sm:max-w-none h-full p-4 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-tint text-brand-primary inline-flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight text-ink">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed tracking-tight text-ink-muted">
                      {feat.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
