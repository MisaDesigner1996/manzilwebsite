import React from 'react';
import Image from 'next/image';

export interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-9 sm:h-10 w-auto object-contain',
  priority = false,
}) => {
  return (
    <Image
      src="/assets/aistudio/manzil_logo_transparent_9f6b6dbe.png"
      alt="Manzil logo"
      width={140}
      height={40}
      priority={priority}
      className={className}
    />
  );
};
