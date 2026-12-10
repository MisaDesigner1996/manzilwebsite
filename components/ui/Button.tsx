import React from 'react';
import Link from 'next/link';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'dark'
  | 'white'
  | 'outline'
  | 'outlineWhite'
  | 'link';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'none';
export type ButtonRadius = 'full' | 'xl' | 'none';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'text-white bg-brand-primary hover:bg-brand-primary-hover active:bg-brand-night shadow-card-sm focus-visible:outline-brand-primary',
  secondary:
    'text-ink bg-brand-tint hover:bg-brand-tint-strong focus-visible:outline-brand-primary',
  dark:
    'text-white bg-brand-night hover:bg-brand-primary shadow-card-md focus-visible:outline-brand-primary',
  white:
    'text-ink bg-white hover:bg-brand-surface shadow-card-md focus-visible:outline-white',
  outline:
    'text-ink hover:text-brand-primary bg-white hover:bg-brand-surface border border-brand-border-mid focus-visible:outline-brand-primary',
  outlineWhite:
    'text-white border border-white/30 bg-white/12 hover:bg-white/20 focus-visible:outline-white',
  link:
    'text-brand-primary hover:text-brand-night bg-transparent focus-visible:outline-brand-primary',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-1.5 text-xs',
  md: 'h-[42px] px-5 text-sm',
  lg: 'min-h-[44px] px-6 py-2.5 text-sm',
  none: '',
};

const RADIUS_CLASSES: Record<ButtonRadius, string> = {
  full: 'rounded-full',
  xl: 'rounded-xl',
  none: '',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  radius = 'full',
  lift = false,
  className = '',
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: ButtonRadius;
  lift?: boolean;
  className?: string;
} = {}): string {
  const base =
    variant === 'link'
      ? 'inline-flex items-center gap-1.5 font-medium tracking-tight transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm'
      : `inline-flex items-center justify-center gap-2 ${RADIUS_CLASSES[radius]} font-medium tracking-tight transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2`;
  const liftClass = lift ? 'hover:-translate-y-0.5' : '';
  return [base, VARIANT_CLASSES[variant], SIZE_CLASSES[size], liftClass, className]
    .filter(Boolean)
    .join(' ');
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: ButtonRadius;
  lift?: boolean;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  ariaLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  radius = 'full',
  lift = false,
  href,
  onClick,
  type = 'button',
  className = '',
  ariaLabel,
}) => {
  const combined = buttonClasses({ variant, size, radius, lift, className });

  if (href) {
    return (
      <Link href={href} className={combined} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combined}
    >
      {children}
    </button>
  );
};
