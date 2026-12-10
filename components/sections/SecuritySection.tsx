import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { SECURITY_POINTS } from '@/lib/data/landing';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const SecuritySection: React.FC = () => {
  return (
    <section className="bg-white py-10 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <SectionHeader
                title="Your residents' data stays protected."
                description="Manzil gives each role access only to what it needs. Owners see their own records, tenants see their own account, and staff see only the tasks assigned to them."
                align="left"
              />

              <ul className="space-y-3 pt-2">
                {SECURITY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-tint text-brand-primary inline-flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium tracking-tight text-ink">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="group rounded-2xl overflow-hidden border border-brand-border bg-brand-surface p-2.5 sm:p-3 shadow-card-md transition-transform duration-300 ease-out hover:-translate-y-1">
                <div className="rounded-xl overflow-hidden bg-white">
                  <Image
                    src="/images/manzil-property-interior.jpg"
                    alt="Modern residential building lobby representing calm and secure community management"
                    width={960}
                    height={720}
                    className="w-full aspect-16/10 sm:aspect-4/3 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
