'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import { FOOTER_LINK_GROUPS } from '@/lib/data/navigation';
import type { FooterNavItem } from '@/types';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';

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

export const FooterMenuColumns: React.FC = () => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (heading: string) => {
    setOpenGroups((prev) => ({ ...prev, [heading]: !prev[heading] }));
  };

  return (
    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 sm:gap-8 divide-y divide-white/15 sm:divide-y-0 border-y border-white/15 sm:border-y-0">
      {FOOTER_LINK_GROUPS.map((group) => {
        const isOpen = !!openGroups[group.heading];
        const panelId = `footer-group-${group.heading.toLowerCase()}`;

        return (
          <div key={group.heading}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleGroup(group.heading)}
              className="sm:hidden w-full py-3.5 flex items-center justify-between gap-3 text-left text-sm font-semibold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{group.heading}</span>
              <span
                aria-hidden="true"
                className="w-6 h-6 rounded-full bg-white/10 inline-flex items-center justify-center shrink-0 text-white"
              >
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
              </span>
            </button>

            <h3 className="hidden sm:block text-xs font-semibold text-white mb-4">
              {group.heading}
            </h3>

            <div
              id={panelId}
              className={`grid transition-all duration-300 ease-out sm:grid-rows-[1fr] sm:opacity-100 ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <ul className="pb-3.5 sm:pb-0 space-y-2.5 text-xs text-white/75">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <FooterLinkEntry item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
