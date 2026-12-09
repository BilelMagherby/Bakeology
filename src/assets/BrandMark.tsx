import React from 'react';
import logoHorizontal from './logo-horizontal.png';
import logoHorizontalLight from './logo-horizontal-light.png';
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
  variant = 'dark',
  className = 'h-10 w-auto',
}) => {
  const src =
    layout === 'stacked'
      ? logoStacked
      : variant === 'light'
      ? logoHorizontalLight
      : logoHorizontal;

  return (
    <img
      src={src}
      alt="BAKEOLOGY — Stylish Breakfast & Brunch"
      className={`select-none object-contain ${className}`}
    />
  );
};
