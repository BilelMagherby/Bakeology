import React from 'react';
import logoHorizontal from './logo-horizontal.png';
import logoStacked from './logo-stacked.png';

interface BrandLogoProps {
  layout?: 'horizontal' | 'stacked';
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Official BAKEOLOGY crest & wordmark logo.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  layout = 'horizontal',
  className = 'h-10 w-auto',
}) => (
  <img
    src={layout === 'stacked' ? logoStacked : logoHorizontal}
    alt="BAKEOLOGY — Stylish Breakfast & Brunch"
    className={`select-none object-contain ${className}`}
  />
);
