import React, { useEffect, useState } from 'react';

export interface NavbarProps {
  onOpenLogin: () => void;
  onOpenDemo: () => void;
}

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'For Associations', href: '#for-associations' },
  { label: 'For Landlords', href: '#for-landlords' },
  { label: 'For Tenants', href: '#for-tenants' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenLogin, onOpenDemo }) => {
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
      {/* Subtle top announcement bar matching reference screenshot */}
      {/* PLACEHOLDER: Confirm regional announcement text with client */}
      <div className="bg-[#F7F5FA] border-b border-[#EFEAF8] px-3 sm:px-4 py-1.5 sm:py-2 text-center text-[11px] sm:text-[12px] leading-snug font-medium tracking-[-0.01em] text-[#666472]">
        Built for Bahrain &amp; GCC · Arabic and English ·{' '}
        <button
          type="button"
          onClick={onOpenDemo}
          className="text-[#3A1F72] font-medium hover:underline cursor-pointer whitespace-nowrap"
        >
          Book a guided walkthrough →
        </button>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#ECE8F4] shadow-[0_1px_8px_rgba(10,10,10,0.04)]'
            : 'bg-white border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
          {/* Left: Unmodified Manzil Logo */}
          <a
            href="#top"
            aria-label="Manzil home"
            className="inline-flex items-center shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A1F72]"
          >
            <img
              src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
              alt="Manzil logo"
              className="h-9 sm:h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Center: Navigation Links (Inter 14px font-medium tight tracking) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[14px] font-medium tracking-[-0.01em] text-[#3B3945]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 whitespace-nowrap shrink-0 hover:text-[#3A1F72] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A1F72]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Log in · Book a Demo (pill buttons matching screenshot) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-4 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#0A0A0A] hover:text-[#3A1F72] bg-white hover:bg-[#F7F5FA] border border-[#E6E2EE] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-4 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-white bg-[#3A1F72] hover:bg-[#2E185C] active:bg-[#1E1040] rounded-full shadow-ref-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
            >
              Book a Demo
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#0A0A0A] hover:bg-[#F7F5FA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-white flex flex-col justify-between p-6 lg:hidden overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#ECE8F4]">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center"
                aria-label="Manzil home"
              >
                <img
                  src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
                  alt="Manzil logo"
                  className="h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#F7F5FA] cursor-pointer"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-8 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-base font-medium text-[#0A0A0A] hover:bg-[#F7F5FA] hover:text-[#3A1F72] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#ECE8F4] flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="w-full min-h-[46px] px-5 py-3 text-sm font-medium text-[#0A0A0A] bg-[#F7F5FA] hover:bg-[#EFEBF6] border border-[#E6E2EE] rounded-full transition-colors cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="w-full min-h-[46px] px-5 py-3 text-sm font-medium text-white bg-[#3A1F72] hover:bg-[#2E185C] rounded-full shadow-ref-sm transition-colors cursor-pointer"
            >
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </>
  );
};
