import React from 'react';
import { Button } from '@/components/ui/Button';
import { ModalTriggerButton } from '@/components/ui/ModalTriggerButton';
import { ManzilDashboardShowcase } from '@/components/sections/ManzilDashboardShowcase';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative bg-white pt-7 pb-6 sm:pt-14 sm:pb-12 md:pt-24 md:pb-16 overflow-x-clip"
    >
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-28 left-[9%] w-1.5 h-1.5 rounded-full bg-brand-secondary/65 animate-float-slow"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-52 left-[3%] w-2 h-2 rounded-full bg-brand-primary/45 animate-float-slow delay-1000"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-32 right-[8%] w-1.5 h-1.5 rounded-full bg-brand-secondary/40 animate-float-slow delay-700"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-64 right-[4%] w-1.5 h-1.5 rounded-full bg-brand-primary/50 animate-float-slow delay-1000"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs sm:text-sm font-medium tracking-tight text-brand-secondary mb-3 sm:mb-4 animate-hero-in">
          Property and community management
        </p>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-ink max-w-4xl mx-auto text-balance animate-hero-in delay-75">
          Run your properties and your community in one place.
        </h1>

        <p className="mt-4 sm:mt-5 text-sm sm:text-lg font-normal leading-relaxed tracking-tight text-ink-muted max-w-2xl mx-auto animate-hero-in delay-150">
          Manzil brings landlords, tenants, facility teams, and homeowner
          associations onto one portal. Collect rent, handle maintenance, and
          manage community matters without the paperwork and the phone calls.
        </p>

        <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 animate-hero-in delay-200">
          <ModalTriggerButton
            action={{ kind: 'demo' }}
            variant="primary"
            size="md"
            lift
          >
            Book a Demo
          </ModalTriggerButton>
          <Button
            href="#how-it-works"
            variant="secondary"
            size="md"
            lift
          >
            See how it works
          </Button>
        </div>

        <p className="mt-4 text-xs font-medium tracking-tight text-ink-muted animate-hero-in delay-200">
          14-day free trial included · Guided setup for every building
        </p>

        <div className="animate-hero-in delay-300">
          <ManzilDashboardShowcase />
        </div>
      </div>
    </section>
  );
};
