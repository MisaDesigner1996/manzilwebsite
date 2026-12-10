import React from 'react';

export type CardSurface = 'white' | 'surface' | 'subtle' | 'night';
export type CardRadius = 'xl' | '2xl' | '3xl';

const CARD_SURFACE_CLASSES: Record<CardSurface, string> = {
  white: 'bg-white border border-brand-border-mid text-ink shadow-card-sm',
  surface: 'bg-brand-surface border border-brand-border text-ink',
  subtle: 'bg-brand-surface-alt border border-brand-border text-ink',
  night: 'bg-brand-night border border-brand-primary text-white shadow-card-lg',
};

const CARD_RADIUS_CLASSES: Record<CardRadius, string> = {
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
};

export interface CardProps {
  children: React.ReactNode;
  as?: 'div' | 'article';
  surface?: CardSurface;
  radius?: CardRadius;
  hoverLift?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  as = 'div',
  surface = 'white',
  radius = '2xl',
  hoverLift = false,
  className = '',
}) => {
  const Tag = as;
  const liftClass = hoverLift
    ? 'transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-accent'
    : '';

  return (
    <Tag
      className={`${CARD_RADIUS_CLASSES[radius]} ${CARD_SURFACE_CLASSES[surface]} ${liftClass} ${className}`}
    >
      {children}
    </Tag>
  );
};
