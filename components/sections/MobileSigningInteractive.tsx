'use client';

import React, { useState } from 'react';
import { Check, CheckCircle2, PenTool, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';

const SIGNING_BENEFITS = [
  'Review lease terms & BHD schedule on mobile',
  'Hand-sign PDF directly on the touchscreen',
  "Instant signed copy filed in Owner's Vault",
] as const;

interface PhoneShellProps {
  time: string;
  battery: string;
  accentBorder?: boolean;
  header: React.ReactNode;
  body: React.ReactNode;
  footer: React.ReactNode;
}

const PhoneShell: React.FC<PhoneShellProps> = ({
  time,
  battery,
  accentBorder = false,
  header,
  body,
  footer,
}) => (
  <div
    className={`w-full max-w-[172px] sm:max-w-[285px] mx-auto h-full flex flex-col rounded-3xl sm:rounded-[38px] bg-brand-night-deep p-1.5 sm:p-2.5 shadow-card-lg border-2 sm:border-[3px] ${
      accentBorder ? 'border-brand-primary' : 'border-brand-night-border'
    }`}
  >
    <div className="flex-1 rounded-2xl sm:rounded-[30px] bg-white text-ink overflow-hidden flex flex-col justify-between min-h-[290px] sm:min-h-[480px]">
      <div>
        <div className="px-2.5 sm:px-5 pt-2 sm:pt-3 pb-1 sm:pb-2 flex items-center justify-between text-[8px] sm:text-[10.5px] font-semibold text-ink">
          <span>{time}</span>
          <span className="w-10 sm:w-20 h-2.5 sm:h-4 rounded-full bg-brand-night-deep" />
          <span>{battery}</span>
        </div>
        {header}
      </div>

      {body}

      <div className="px-2.5 sm:px-4 pt-1.5 sm:pt-2 pb-2 sm:pb-3 bg-white border-t border-brand-border space-y-1.5 sm:space-y-2.5">
        {footer}
        <div className="mx-auto w-12 sm:w-24 h-0.5 sm:h-1 rounded-full bg-brand-night-deep/20" />
      </div>
    </div>
  </div>
);

export const MobileSigningInteractive: React.FC = () => {
  const [mobileSigned, setMobileSigned] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
      <div className="lg:col-span-5 space-y-3.5 sm:space-y-5">
        <SectionHeader
          eyebrow="PDF E-Signature"
          title="Sign documents on mobile"
          description="Send lease agreements, renewal addenda, and owner approvals straight to the tenant or owner mobile app. Review clauses and sign right on your phone screen in seconds — zero printing or office visits."
          align="left"
        />

        <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm font-medium text-ink">
          {SIGNING_BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <Button
          variant="primary"
          size="none"
          onClick={() => setMobileSigned((s) => !s)}
          className="h-10 px-5 text-xs sm:text-sm"
        >
          <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {mobileSigned
              ? 'Watch live signing animation'
              : 'Lock in signed confirmation'}
          </span>
        </Button>
      </div>

      <div className="lg:col-span-7">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-7 items-stretch">
          <PhoneShell
            time="9:41"
            battery="5G"
            header={
              <div className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 border-b border-brand-border flex items-center justify-between bg-brand-surface-alt">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-md bg-brand-primary text-white text-[8px] sm:text-[10px] font-bold inline-flex items-center justify-center shrink-0">
                    M
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] sm:text-[11.5px] font-semibold text-ink leading-tight truncate">
                      Lease_Renewal_3A.pdf
                    </p>
                    <p className="text-[7.5px] sm:text-[9.5px] text-ink-muted truncate">
                      Al Noor Properties · 3A
                    </p>
                  </div>
                </div>
                <Smartphone
                  className="hidden sm:block w-3.5 h-3.5 text-brand-secondary shrink-0"
                  aria-hidden="true"
                />
              </div>
            }
            body={
              <div className="flex-1 p-2 sm:p-4 space-y-1.5 sm:space-y-3 bg-brand-surface/60 text-left flex flex-col justify-between">
                <div className="rounded-lg sm:rounded-xl bg-white border border-brand-border-mid p-2 sm:p-3.5 shadow-xs space-y-1.5 sm:space-y-2.5">
                  <div className="flex items-center justify-between border-b border-brand-border pb-1 sm:pb-2 gap-1">
                    <span className="text-[7.5px] sm:text-[10px] font-semibold uppercase tracking-wider text-brand-primary truncate">
                      Tenancy Agreement
                    </span>
                    <span className="text-[7.5px] sm:text-[10px] font-medium text-ink-muted shrink-0">
                      1 / 2
                    </span>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1.5 text-[8px] sm:text-[10.5px] text-ink-subtle leading-snug sm:leading-relaxed">
                    <p className="truncate">
                      <strong className="text-ink">Tenant:</strong> Noora Hassan
                    </p>
                    <p className="truncate">
                      <strong className="text-ink">Rent:</strong> 480 BHD / mo
                    </p>
                    <p className="truncate">
                      <strong className="text-ink">Term:</strong> 12 Months
                    </p>
                  </div>

                  <div className="pt-0.5 sm:pt-1 space-y-1 sm:space-y-1.5">
                    <div className="h-1 sm:h-1.5 w-full rounded bg-brand-border" />
                    <div className="h-1 sm:h-1.5 w-11/12 rounded bg-brand-border" />
                    <div className="hidden sm:block h-1.5 w-4/5 rounded bg-brand-border" />
                  </div>

                  <div className="pt-1 sm:pt-2 border-t border-dashed border-brand-border-accent flex items-center justify-between text-[7.5px] sm:text-[10px] gap-1">
                    <span className="text-ink-muted truncate">Signature</span>
                    <span className="font-semibold text-brand-primary shrink-0">
                      Required →
                    </span>
                  </div>
                </div>

                <div className="rounded-lg sm:rounded-xl bg-brand-tint-soft px-2 sm:px-3 py-1.5 sm:py-2 text-[7.5px] sm:text-[10.5px] text-brand-primary font-medium leading-tight">
                  Encrypted PDF · Owner&apos;s Vault
                </div>
              </div>
            }
            footer={
              <button
                type="button"
                onClick={() => setMobileSigned(true)}
                className="w-full py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-[9.5px] sm:text-xs font-semibold transition-colors cursor-pointer"
              >
                Tap to Sign
              </button>
            }
          />

          <PhoneShell
            time="9:42"
            battery="100%"
            accentBorder
            header={
              <div className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 border-b border-brand-border flex items-center justify-between bg-brand-surface-alt gap-1">
                <div className="min-w-0">
                  <p className="text-[9px] sm:text-[11.5px] font-semibold text-ink leading-tight truncate">
                    Sign Lease Agreement
                  </p>
                  <p className="text-[7.5px] sm:text-[9.5px] text-brand-secondary truncate">
                    Draw with finger
                  </p>
                </div>
                <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-brand-tint text-brand-primary text-[7.5px] sm:text-[9.5px] font-semibold shrink-0">
                  PDF
                </span>
              </div>
            }
            body={
              <div className="flex-1 p-2 sm:p-4 flex flex-col justify-between bg-white">
                <div className="rounded-lg sm:rounded-xl bg-brand-surface-alt border border-brand-border px-2 sm:px-3 py-1 sm:py-2 flex items-center justify-between text-[8px] sm:text-[10.5px] gap-1">
                  <span className="font-medium text-ink truncate">
                    3A · 480 BHD
                  </span>
                  <span className="font-semibold text-brand-primary shrink-0">
                    Verified
                  </span>
                </div>

                <div className="relative my-1.5 sm:my-3 rounded-xl sm:rounded-2xl bg-brand-surface border border-dashed sm:border-2 border-brand-accent-dashed p-1.5 sm:p-3 flex flex-col justify-between min-h-[96px] sm:min-h-[195px] overflow-hidden">
                  <div className="flex items-center justify-between text-[7.5px] sm:text-[10px] gap-1">
                    <span className="font-semibold uppercase tracking-wider text-brand-secondary truncate">
                      {mobileSigned ? 'Signed PDF' : 'Signature Pad'}
                    </span>
                    <span className="text-ink-muted shrink-0">Noora H.</span>
                  </div>

                  <svg
                    viewBox="0 0 220 90"
                    className="w-full h-14 sm:h-28 overflow-hidden"
                    aria-label="Animated hand drawing signature on mobile screen"
                  >
                    <line
                      x1="14"
                      y1="66"
                      x2="206"
                      y2="66"
                      className="stroke-brand-border-accent"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />

                    <path
                      d="M 24 54 C 36 22, 48 64, 64 34 C 76 16, 88 60, 104 38 C 120 18, 134 56, 152 40 C 166 28, 180 46, 196 34"
                      fill="none"
                      className="stroke-brand-primary"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={100}
                      strokeDasharray="100"
                      strokeDashoffset={mobileSigned ? 0 : 100}
                    >
                      {!mobileSigned && (
                        <animate
                          attributeName="stroke-dashoffset"
                          values="100;0;0;100"
                          keyTimes="0;0.64;0.9;1"
                          dur="4.4s"
                          repeatCount="indefinite"
                        />
                      )}
                    </path>

                    {!mobileSigned && (
                      <g>
                        <animateMotion
                          dur="4.4s"
                          repeatCount="indefinite"
                          path="M 24 54 C 36 22, 48 64, 64 34 C 76 16, 88 60, 104 38 C 120 18, 134 56, 152 40 C 166 28, 180 46, 196 34"
                          keyPoints="0;1;1;0"
                          keyTimes="0;0.64;0.9;1"
                          calcMode="linear"
                        />
                        <circle
                          cx="0"
                          cy="0"
                          r="7"
                          className="fill-brand-primary/15"
                        />
                        <circle
                          cx="0"
                          cy="0"
                          r="3"
                          className="fill-brand-primary"
                        />
                        <g transform="translate(-2, 2)">
                          <path
                            d="M 2 0 L 8 15 C 9 18, 13 18, 14 15 L 15 11 C 17 10, 20 12, 20 15 L 22 14 C 24 13, 27 15, 27 18 L 28 29 C 28 36, 22 41, 15 41 L 8 41 C 2 41, -3 36, -4 29 L -5 20 C -5 17, -2 15, 1 17 L 0 4 C -1 1, 1 -1, 2 0 Z"
                            className="fill-skin-warm stroke-brand-night"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M 1 4 L 4 12"
                            className="stroke-brand-night/45"
                            strokeWidth="1.1"
                            strokeLinecap="round"
                          />
                        </g>
                      </g>
                    )}
                  </svg>

                  <p className="text-[7px] sm:text-[10px] text-ink-muted text-right truncate">
                    Timestamped · Audit trail
                  </p>
                </div>

                <div
                  className={`rounded-lg sm:rounded-xl px-2 sm:px-3.5 py-1.5 sm:py-2.5 text-[7.5px] sm:text-[11px] flex items-center gap-1.5 sm:gap-2 transition-colors ${
                    mobileSigned
                      ? 'bg-brand-primary text-white'
                      : 'bg-brand-tint text-brand-primary'
                  }`}
                >
                  <CheckCircle2
                    className="w-3 h-3 sm:w-4 sm:h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-semibold truncate">
                    {mobileSigned
                      ? 'Saved to Owner Vault'
                      : 'Auto-saves to Vault'}
                  </span>
                </div>
              </div>
            }
            footer={
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setMobileSigned(false)}
                  className="py-1.5 sm:py-2 rounded-lg sm:rounded-xl border border-brand-border-mid text-ink text-[9px] sm:text-[11.5px] font-semibold cursor-pointer hover:bg-brand-surface"
                >
                  Replay
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSigned(true)}
                  className="py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-brand-primary text-white text-[9px] sm:text-[11.5px] font-semibold cursor-pointer hover:bg-brand-primary-hover"
                >
                  Confirm
                </button>
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
};
