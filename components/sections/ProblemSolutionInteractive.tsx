'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  BellRing,
  Building2,
  CheckCircle2,
  CreditCard,
  FileSpreadsheet,
  MessageSquareWarning,
  MousePointer2,
  NotebookPen,
  Wrench,
} from 'lucide-react';
import type { ProblemSolutionCardItem } from '@/types';
import { PAIN_CARDS, SOLUTION_CARDS } from '@/lib/data/landing';

const renderCardIcon = (key: ProblemSolutionCardItem['iconKey']) => {
  switch (key) {
    case 'spreadsheet':
      return FileSpreadsheet;
    case 'warning':
      return MessageSquareWarning;
    case 'notebook':
      return NotebookPen;
    case 'bell':
      return BellRing;
    case 'credit-card':
      return CreditCard;
    case 'wrench':
      return Wrench;
    case 'building':
      return Building2;
    case 'check':
      return CheckCircle2;
  }
};

export const ProblemSolutionInteractive: React.FC = () => {
  const [canvasMode, setCanvasMode] = useState<'problem' | 'solution'>('problem');
  const activeCards = canvasMode === 'problem' ? PAIN_CARDS : SOLUTION_CARDS;

  return (
    <>
      <div className="text-center max-w-3xl mx-auto">
        <div
          className="inline-flex items-center p-1 rounded-full bg-brand-border mb-6 sm:mb-7"
          role="group"
          aria-label="Compare fragmented tools and unified Manzil workflow"
        >
          <button
            type="button"
            onClick={() => setCanvasMode('problem')}
            aria-pressed={canvasMode === 'problem'}
            className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-tight transition-all cursor-pointer ${
              canvasMode === 'problem'
                ? 'bg-white text-ink shadow-card-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Problem
          </button>
          <button
            type="button"
            onClick={() => setCanvasMode('solution')}
            aria-pressed={canvasMode === 'solution'}
            className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-tight transition-all cursor-pointer ${
              canvasMode === 'solution'
                ? 'bg-white text-ink shadow-card-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Solution
          </button>
        </div>

        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-ink text-balance">
          Running a property or a community shouldn&apos;t feel like juggling
          five tools.
        </h2>

        <p className="mt-4 text-sm sm:text-lg font-normal leading-relaxed tracking-tight text-ink-muted max-w-2xl mx-auto">
          Rent in one spreadsheet, complaints in WhatsApp, association fees in a
          notebook, and maintenance requests lost in calls. Every group ends up
          chasing the others for answers.
        </p>
      </div>

      <div className="mt-7 sm:mt-14 flex flex-col items-center">
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-tight shadow-card-sm transition-colors ${
            canvasMode === 'problem'
              ? 'bg-brand-night text-white'
              : 'bg-brand-primary text-white'
          }`}
        >
          {canvasMode === 'problem' ? (
            <AlertCircle className="w-4 h-4 text-white" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-white" aria-hidden="true" />
          )}
          <span>
            {canvasMode === 'problem'
              ? 'Every group chasing answers'
              : 'All properties connected'}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:block w-full max-w-5xl h-16 -mb-0.5"
        >
          <svg
            viewBox="0 0 1000 64"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-full stroke-brand-border-accent"
          >
            <line x1="500" y1="0" x2="500" y2="30" strokeWidth="1.75" />
            <path
              d="M 500 24 Q 500 32 490 32 L 134 32 Q 122 32 122 44 L 122 64"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M 500 24 Q 500 32 490 32 L 386 32 Q 374 32 374 44 L 374 64"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M 500 24 Q 500 32 510 32 L 614 32 Q 626 32 626 44 L 626 64"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M 500 24 Q 500 32 510 32 L 866 32 Q 878 32 878 44 L 878 64"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div
          aria-hidden="true"
          className="lg:hidden h-6 w-px bg-brand-border-accent"
        />

        <div
          key={canvasMode}
          className="w-full flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 animate-scene-in [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {activeCards.map((card) => {
            const CardIcon = renderCardIcon(card.iconKey);
            return (
              <div
                key={card.text}
                className="w-[76%] max-w-[268px] shrink-0 snap-start sm:w-auto sm:max-w-none flex flex-col"
              >
                <div className="h-full rounded-xl bg-white border border-brand-border px-4 py-3.5 sm:py-4 shadow-card-md transition-all duration-300 ease-out hover:-translate-y-1 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-brand-tint-alt text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CardIcon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-brand-secondary">
                      {card.status}
                    </p>
                    <p className="mt-0.5 text-xs font-medium leading-snug tracking-tight text-ink">
                      {card.text}
                    </p>
                  </div>
                </div>

                <div className={`mt-3 flex ${card.offsetClass}`}>
                  <div className="relative inline-flex items-center">
                    <MousePointer2
                      className="w-3.5 h-3.5 text-ink fill-ink absolute -top-2.5 -right-2.5 rotate-90"
                      aria-hidden="true"
                    />
                    <div
                      className={`inline-flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-full ${card.pillBgClass} text-white text-[11px] font-medium shadow-card-sm`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white/20 text-[9px] font-semibold inline-flex items-center justify-center">
                        {card.actorInitials}
                      </span>
                      <span>{card.actor}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
