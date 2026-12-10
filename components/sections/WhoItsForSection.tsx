import React from 'react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';
import {
  FacilityShowcaseInteractive,
  HoaShowcaseInteractive,
  LandlordShowcaseInteractive,
  TenantShowcaseInteractive,
} from '@/components/sections/RoleShowcaseInteractive';

interface QuoteCardProps {
  eyebrow: string;
  quote: string;
  author: string;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ eyebrow, quote, author }) => (
  <Card radius="xl" className="mt-4 border-brand-border p-4 sm:p-5 relative">
    <span aria-hidden="true" className="absolute top-4 right-4 text-xs text-ink-muted">
      ↗
    </span>
    <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary mb-2 pr-4">
      {eyebrow}
    </p>
    <p className="text-xs leading-relaxed tracking-tight text-ink">
      &ldquo;{quote}&rdquo;
    </p>
    <p className="mt-2.5 text-[11px] font-medium text-ink-muted">{author}</p>
  </Card>
);

interface RoleSpotlightCardProps {
  id?: string;
  reverseOrder?: boolean;
  title: string;
  description: string;
  ctaLabel: string;
  quote: QuoteCardProps;
  children: React.ReactNode;
}

const RoleSpotlightCard: React.FC<RoleSpotlightCardProps> = ({
  id,
  reverseOrder = false,
  title,
  description,
  ctaLabel,
  quote,
  children,
}) => (
  <div
    id={id}
    className="w-[88vw] max-w-[360px] shrink-0 snap-start lg:w-auto lg:max-w-none scroll-mt-24 rounded-3xl bg-brand-surface border border-brand-border p-4 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center"
  >
    <div
      className={`lg:col-span-5 ${reverseOrder ? 'lg:order-2' : ''} space-y-4 sm:space-y-5`}
    >
      <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-ink text-balance">
        {title}
      </h3>
      <p className="text-sm leading-relaxed tracking-tight text-ink-muted">
        {description}
      </p>
      <ModalTriggerButton action={{ kind: 'demo' }} variant="link" size="none" className="text-sm">
        <span>{ctaLabel}</span>
        <span aria-hidden="true">→</span>
      </ModalTriggerButton>

      <QuoteCard {...quote} />
    </div>

    {children}
  </div>
);

export const WhoItsForSection: React.FC = () => {
  return (
    <section className="bg-white py-10 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            title="Built for every person in the building"
            description="Landlords, tenants, facility teams, and homeowner associations working together from one shared portal."
            className="mb-7 md:mb-20"
          />
        </Reveal>

        <Reveal delayMs={50}>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:block lg:space-y-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <RoleSpotlightCard
              id="for-landlords"
              title="Know where every unit stands."
              description="Track rent, leases, and tenant records, and see your portfolio in one view."
              ctaLabel="Explore Landlords"
              quote={{
                eyebrow: 'Landlords · Portfolio View',
                quote:
                  'Checking rent across 28 apartments used to take two spreadsheets and endless calls. Now we see every unit in ten seconds.',
                author: 'Tariq Al-Mansoor · Portfolio Owner',
              }}
            >
              <LandlordShowcaseInteractive />
            </RoleSpotlightCard>

            <RoleSpotlightCard
              id="for-tenants"
              reverseOrder
              title="Pay rent and report issues without the back-and-forth."
              description="Check your balance, submit maintenance requests with photos, and follow their progress."
              ctaLabel="Explore Tenants"
              quote={{
                eyebrow: 'Tenants · Self-Service',
                quote:
                  'I upload two photos when something leaks and watch the technician visit update live — zero follow-up calls needed.',
                author: 'Noora Hassan · Resident, Unit 4B',
              }}
            >
              <TenantShowcaseInteractive />
            </RoleSpotlightCard>

            <RoleSpotlightCard
              title="Turn requests into finished work."
              description="Receive, assign, and track maintenance jobs, with status updates visible to residents."
              ctaLabel="Explore Facility Teams"
              quote={{
                eyebrow: 'Facility Management · Operations',
                quote:
                  "Every technician sees today's queue, parts notes, and unit access in one place — no lost WhatsApp threads.",
                author: 'Khalid Mahmood · Head of Maintenance',
              }}
            >
              <FacilityShowcaseInteractive />
            </RoleSpotlightCard>

            <RoleSpotlightCard
              id="for-associations"
              reverseOrder
              title="Run your community with clarity and fairness."
              description="Manage association fees, shared-area matters, notices, and decisions in one transparent space."
              ctaLabel="Explore Associations"
              quote={{
                eyebrow: 'Homeowner Associations · Clarity',
                quote:
                  'Owners no longer ask where community fees go — every invoice, shared-area booking, and notice lives right inside their portal.',
                author: 'Fatima Al-Zayani · Association Board',
              }}
            >
              <HoaShowcaseInteractive />
            </RoleSpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
