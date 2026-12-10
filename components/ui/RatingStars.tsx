import React from 'react';
import { Star } from 'lucide-react';

export interface RatingStarsProps {
  count?: number;
  label?: string;
  className?: string;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  count = 5,
  label,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-1 text-brand-primary ${className}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
      ))}
      {label && (
        <span className="ml-1.5 text-xs font-semibold text-ink-muted">
          {label}
        </span>
      )}
    </div>
  );
};
