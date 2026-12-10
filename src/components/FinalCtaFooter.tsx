import React from 'react';
import { Reveal } from './Reveal';

export interface FinalCtaFooterProps {
  onOpenDemo: () => void;
  onOpenContact: () => void;
  onOpenInfo: (title: string, body: string) => void;
}

export const FinalCtaFooter: React.FC<FinalCtaFooterProps> = ({
  onOpenDemo,
  onOpenContact,
  onOpenInfo,
}) => {
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#DDD5EE_16%,#7060A0_42%,#3A1F72_72%,#1E1040_100%)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-24 bg-ref-dots-white opacity-25"
      />

      {/* 14. FINAL CTA */}
      <section className="relative pt-12 pb-10 sm:pt-24 sm:pb-20 md:pt-32 md:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2
              className="font-display text-[clamp(1.7rem,4.4vw,3.45rem)] font-semibold leading-[1.1] sm:leading-[1.08] tracking-[-0.025em] text-white drop-shadow-[0_1px_12px_rgba(30,16,64,0.28)]"
              style={{ textWrap: 'balance' }}
            >
              Bring your property and community into one place.
            </h2>
            <p className="mt-4 text-[15px] sm:text-[18px] font-normal leading-[1.5] sm:leading-[1.48] tracking-[-0.015em] text-white/90 max-w-lg mx-auto">
              Book a short demo and see how Manzil fits your buildings.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center justify-center h-[42px] px-5 rounded-full bg-white hover:bg-[#F5F2FA] hover:-translate-y-0.5 text-[#0A0A0A] text-[14px] font-medium tracking-[-0.01em] shadow-ref-md transition-all duration-300 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book a Demo
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center h-[42px] px-5 rounded-full border border-white/30 bg-white/12 hover:bg-white/20 hover:-translate-y-0.5 text-white text-[14px] font-medium tracking-[-0.01em] transition-all duration-300 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </button>
            </div>

            {/* PLACEHOLDER: Replace Phone, Email, and WhatsApp details with confirmed client contact info */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2 text-[12.5px] sm:text-[13px] font-medium tracking-[-0.01em] text-white/85">
              <span>+973 1700 4200</span>
              <span aria-hidden="true">·</span>
              <span>hello@manzil.app</span>
              <span aria-hidden="true">·</span>
              <span>WhatsApp +973 3600 4200</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 15. FOOTER */}
      <footer className="relative border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:py-14 md:py-16">
          <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
            <div className="lg:col-span-5 space-y-5">
              <a
                href="#top"
                aria-label="Manzil home"
                className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <img
                  src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
                  alt="Manzil logo"
                  className="h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>

              <p className="text-[13.5px] tracking-[-0.01em] text-white/80 max-w-xs">
                Property and community management in one portal.
              </p>

              {/* PLACEHOLDER: Replace social buttons with confirmed Manzil social URLs */}
              <div className="flex items-center gap-2">
                {[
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
                ].map((social) => (
                  <button
                    key={social.name}
                    type="button"
                    aria-label={`${social.name} link`}
                    onClick={() =>
                      onOpenInfo(
                        social.name,
                        `Manzil official ${social.name} profile will be linked prior to launch.`
                      )
                    }
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-[13px] font-semibold text-white mb-4">
                  Product
                </h3>
                <ul className="space-y-2.5 text-[13px] text-white/75">
                  <li>
                    <a
                      href="#features"
                      className="hover:text-white transition-colors"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      className="hover:text-white transition-colors"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#for-associations"
                      className="hover:text-white transition-colors"
                    >
                      For Associations
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] font-semibold text-white mb-4">
                  Company
                </h3>
                <ul className="space-y-2.5 text-[13px] text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfo(
                          'About',
                          'Manzil brings landlords, tenants, facility teams, and homeowner associations onto one portal.'
                        )
                      }
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Contact
                    </button>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="hover:text-white transition-colors"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] font-semibold text-white mb-4">
                  Legal
                </h3>
                <ul className="space-y-2.5 text-[13px] text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfo(
                          'Privacy Policy',
                          'Manzil uses role-based access and encrypted storage so each user accesses only what they need.'
                        )
                      }
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfo(
                          'Terms of Service',
                          'Terms of Service details will be published prior to launch.'
                        )
                      }
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Terms of Service
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          </Reveal>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/65">
            <span>© 2026 Manzil. All rights reserved.</span>
            <span>Serving 6 countries</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
