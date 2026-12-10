import React from 'react';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
  titleSize?: 'md' | 'lg';
  maxWidthClass?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  titleSize = 'lg',
  maxWidthClass = 'max-w-3xl',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const sizeClass =
    titleSize === 'md'
      ? 'text-2xl sm:text-3xl lg:text-4xl'
      : 'text-2xl sm:text-4xl lg:text-5xl';

  return (
    <div className={`${maxWidthClass} ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-widest mb-2.5 sm:mb-3 ${
            isDark ? 'text-white/80' : 'text-brand-secondary'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display ${sizeClass} font-semibold leading-tight tracking-tight text-balance ${
          isDark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 sm:mt-4 text-sm sm:text-lg font-normal leading-relaxed tracking-tight ${
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-md'
          } ${isDark ? 'text-white/85' : 'text-ink-muted'}`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
