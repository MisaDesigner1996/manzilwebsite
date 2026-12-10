import React from 'react';
import Link from 'next/link';
import { FOOTER_LINK_GROUPS } from '@/lib/data/navigation';
import type { FooterNavItem } from '@/types';
import { Reveal } from '@/components/ui/Reveal';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'X',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 4l11.7 16h4.3l-11.7-16z" />
        <path d="M4 20l6.8-6.8" />
        <path d="M20 4l-6.8 6.8" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
] as const;

const FooterLinkEntry: React.FC<{ item: FooterNavItem }> = ({ item }) => {
  if (item.kind === 'link') {
    return (
      <Link href={item.href} className="hover:text-white transition-colors">
        {item.label}
      </Link>
    );
  }

  return (
    <ModalTriggerButton
      action={
        item.kind === 'contact'
          ? { kind: 'contact' }
          : { kind: 'info', title: item.title, body: item.body }
      }
      className="hover:text-white transition-colors cursor-pointer text-left"
    >
      {item.label}
    </ModalTriggerButton>
  );
};

export const FinalCtaFooter: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-linear-to-b from-white via-brand-secondary to-brand-night text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-24 bg-dots-white bg-size-[24px_24px] opacity-25"
      />

      <section className="relative pt-12 pb-10 sm:pt-24 sm:pb-20 md:pt-32 md:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight tracking-tight text-white text-balance drop-shadow-md">
              Bring your property and community into one place.
            </h2>
            <p className="mt-4 text-sm sm:text-lg font-normal leading-relaxed tracking-tight text-white/90 max-w-lg mx-auto">
              Book a short demo and see how Manzil fits your buildings.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
              <ModalTriggerButton
                action={{ kind: 'demo' }}
                variant="white"
                size="md"
                lift
              >
                Book a Demo
              </ModalTriggerButton>
              <ModalTriggerButton
                action={{ kind: 'contact' }}
                variant="outlineWhite"
                size="md"
                lift
              >
                Contact Us
              </ModalTriggerButton>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2 text-xs sm:text-sm font-medium tracking-tight text-white/85">
              <span>+973 1700 4200</span>
              <span aria-hidden="true">·</span>
              <span>hello@manzil.app</span>
              <span aria-hidden="true">·</span>
              <span>WhatsApp +973 3600 4200</span>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:py-14 md:py-16">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
              <div className="lg:col-span-5 space-y-5">
                <Link
                  href="#top"
                  aria-label="Manzil home"
                  className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <BrandLogo className="h-9 w-auto object-contain" />
                </Link>

                <p className="text-sm tracking-tight text-white/80 max-w-xs">
                  Property and community management in one portal.
                </p>

                <div className="flex items-center gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <ModalTriggerButton
                      key={social.name}
                      action={{
                        kind: 'info',
                        title: social.name,
                        body: `Manzil official ${social.name} profile will be linked prior to launch.`,
                      }}
                      ariaLabel={`${social.name} link`}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {social.icon}
                    </ModalTriggerButton>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
                {FOOTER_LINK_GROUPS.map((group) => (
                  <div key={group.heading}>
                    <h3 className="text-xs font-semibold text-white mb-4">
                      {group.heading}
                    </h3>
                    <ul className="space-y-2.5 text-xs text-white/75">
                      {group.items.map((item) => (
                        <li key={item.label}>
                          <FooterLinkEntry item={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/65">
            <span>© 2026 Manzil. All rights reserved.</span>
            <span>Serving 6 countries</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
