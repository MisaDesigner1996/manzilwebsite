import React from 'react';
import Image from 'next/image';

export interface BrandLogoProps {
  variant?: 'default' | 'white';
  className?: string;
  priority?: boolean;
}

const LOGO_SOURCES = {
  default: '/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png',
  white: '/assets/aistudio/Manzil_Cloud_Tower_Logo_4c2259f1.png',
} as const;

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'default',
  className = 'h-9 sm:h-10 w-auto object-contain',
  priority = false,
}) => {
  return (
    <Image
      src={LOGO_SOURCES[variant]}
      alt="Manzil logo"
      width={140}
      height={variant === 'white' ? 140 : 40}
      priority={priority}
      className={className}
    />
  );
};
