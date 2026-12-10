'use client';

import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/data/landing';

export const FaqAccordion: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mt-8 sm:mt-10 rounded-2xl bg-white border border-brand-border-mid shadow-card-sm divide-y divide-brand-border overflow-hidden">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openFaq === idx;
        const btnId = `faq-trigger-${idx}`;
        const panelId = `faq-content-${idx}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-3 sm:gap-4 hover:bg-brand-surface-alt transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand-primary"
              >
                <span className="text-sm font-semibold tracking-tight text-ink">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`w-6 h-6 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-brand-surface text-brand-primary border-brand-border-mid'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0.5 text-xs sm:text-sm leading-relaxed tracking-tight text-ink-muted">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
