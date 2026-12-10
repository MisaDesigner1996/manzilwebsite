'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { useModal } from '@/components/providers/ModalProvider';

export const Navbar: React.FC = () => {
  const { openLogin, openDemo } = useModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="bg-brand-surface border-b border-brand-border px-3 sm:px-4 py-1.5 sm:py-2 text-center text-xs leading-snug font-medium tracking-tight text-ink-muted">
        Built for Bahrain &amp; GCC · Arabic and English ·{' '}
        <button
          type="button"
          onClick={() => openDemo()}
          className="text-brand-primary font-medium hover:underline cursor-pointer whitespace-nowrap"
        >
          Book a guided walkthrough →
        </button>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-brand-border shadow-header'
            : 'bg-white border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
          <Link
            href="#top"
            aria-label="Manzil home"
            className="inline-flex items-center shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
          >
            <BrandLogo priority />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium tracking-tight text-ink-secondary"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1 whitespace-nowrap shrink-0 hover:text-brand-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Button variant="outline" size="sm" onClick={openLogin} className="text-sm">
              Log in
            </Button>
            <Button variant="primary" size="sm" onClick={() => openDemo()} className="text-sm">
              Book a Demo
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-ink hover:bg-brand-surface transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-white flex flex-col justify-between p-6 lg:hidden overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-brand-border">
              <Link
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center"
                aria-label="Manzil home"
              >
                <BrandLogo className="h-9 w-auto object-contain" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full text-ink hover:bg-brand-surface cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-8 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-base font-medium text-ink hover:bg-brand-surface hover:text-brand-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-brand-border flex flex-col gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                openLogin();
              }}
              className="w-full min-h-[46px] bg-brand-surface hover:bg-brand-tint-soft"
            >
              Log in
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                openDemo();
              }}
              className="w-full min-h-[46px]"
            >
              Book a Demo
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
