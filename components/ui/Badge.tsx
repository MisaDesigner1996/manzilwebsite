import React from 'react';

export type BadgeVariant = 'tint' | 'primary' | 'white' | 'outline' | 'darkGlass';

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  tint: 'bg-brand-tint text-brand-primary',
  primary: 'bg-brand-primary text-white',
  white: 'bg-white text-brand-night',
  outline: 'bg-white border border-brand-border-mid text-ink',
  darkGlass: 'bg-white/15 text-white',
};

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'tint',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-tight ${BADGE_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
