import React from 'react';
import { Play } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const ChannelsSection: React.FC = () => {
  return (
    <section className="bg-white py-10 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Messaging & Social Channels"
            title="WhatsApp + TikTok integration"
            description="Keep daily resident communication automatic on WhatsApp while publishing unit tours and community updates on TikTok."
          />

          <div className="mt-7 sm:mt-12 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-2 lg:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <Card
              as="article"
              surface="surface"
              radius="3xl"
              hoverLift
              className="w-[86%] max-w-[330px] shrink-0 snap-start lg:w-auto lg:max-w-none p-4 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-whatsapp text-white inline-flex items-center justify-center shadow-xs">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2.2C6.59 2.2 2.2 6.59 2.2 12c0 1.88.53 3.69 1.54 5.25L2.4 21.8l4.7-1.29A9.77 9.77 0 0 0 12 21.8c5.41 0 9.8-4.39 9.8-9.8S17.41 2.2 12 2.2Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.4 8.8c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.47.07-.72.34-.25.27-.95.92-.95 2.25s.97 2.6 1.1 2.78c.14.18 1.88 2.97 4.65 4.04 2.3.89 2.77.71 3.27.67.5-.04 1.61-.66 1.84-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.52-.32-.27-.14-1.61-.79-1.86-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.14-.6-1.48-.84-2.01Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                  WhatsApp transactional channel
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Send automated rent due reminders in BHD, technician arrival
                  updates, AGM alerts, and signed PDF receipts right where
                  residents already read messages.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-brand-border-mid p-4 shadow-card-sm space-y-2.5 text-xs">
                <div className="rounded-lg bg-brand-surface-alt border border-brand-border px-3.5 py-2.5">
                  <p className="font-semibold text-brand-primary">
                    Manzil Official · WhatsApp
                  </p>
                  <p className="text-ink mt-0.5">
                    Rent receipt for Unit 3A (480 BHD) is ready. Technician Tariq
                    confirmed for 10:00 AM.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted px-1">
                  <span>Delivered in Arabic &amp; English</span>
                  <span className="font-semibold text-brand-primary">
                    Read ✓✓
                  </span>
                </div>
              </div>
            </Card>

            <Card
              as="article"
              surface="night"
              radius="3xl"
              hoverLift
              className="w-[86%] max-w-[330px] shrink-0 snap-start lg:w-auto lg:max-w-none p-4 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-black border border-white/25 text-white inline-flex items-center justify-center shadow-xs">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M15.8 3c.35 2.15 1.75 3.65 3.9 3.95v2.7a6.6 6.6 0 0 1-3.9-1.28v6.23a5.4 5.4 0 1 1-4.65-5.35v2.82a2.65 2.65 0 1 0 1.9 2.53V3h2.75Z"
                      className="fill-tiktok-cyan"
                      transform="translate(-0.7, -0.4)"
                    />
                    <path
                      d="M15.8 3c.35 2.15 1.75 3.65 3.9 3.95v2.7a6.6 6.6 0 0 1-3.9-1.28v6.23a5.4 5.4 0 1 1-4.65-5.35v2.82a2.65 2.65 0 1 0 1.9 2.53V3h2.75Z"
                      className="fill-tiktok-pink"
                      transform="translate(0.7, 0.4)"
                    />
                    <path
                      d="M15.8 3c.35 2.15 1.75 3.65 3.9 3.95v2.7a6.6 6.6 0 0 1-3.9-1.28v6.23a5.4 5.4 0 1 1-4.65-5.35v2.82a2.65 2.65 0 1 0 1.9 2.53V3h2.75Z"
                      className="fill-white"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  TikTok property &amp; community showcase
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  Connect your building&apos;s TikTok channel to showcase vacant
                  apartments, share community events, and turn local viewers
                  into verified rental inquiries.
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 sm:p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-12 sm:w-11 sm:h-14 rounded-lg bg-brand-primary border border-white/25 flex items-center justify-center shrink-0">
                    <Play className="w-4 h-4 text-white fill-current" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">
                      2BR Seef Tour · 480 BHD / mo
                    </p>
                    <p className="text-[11.5px] text-white/75 truncate">
                      Direct lead routing into Manzil
                    </p>
                  </div>
                </div>
                <Badge variant="white" className="py-1 text-[11px] shrink-0">
                  Connected
                </Badge>
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
