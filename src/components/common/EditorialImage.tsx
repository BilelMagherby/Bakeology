import React, { useEffect, useRef, useState } from 'react';
import { ImageAsset } from '../../types';
import { BrandLogo } from '../../assets/BrandMark';

interface EditorialImageProps {
  asset: ImageAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClassName?: string;
}

/**
 * Displays mapped photography with subtle reveal, focal framing,
 * and a visually consistent BAKEOLOGY placeholder if an asset is missing.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [asset.src]);

  if (hasError || !asset?.src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-ivory-deep text-espresso-muted ${aspectClassName} ${className}`}
        role="img"
        aria-label={asset?.alt || 'BAKEOLOGY visual placeholder'}
      >
        <div className="pointer-events-none absolute inset-3 border border-espresso/15" />
        <BrandLogo variant="dark" className="mb-3 h-7 w-auto opacity-80" />
        <span className="mt-1 px-6 text-center text-[11px] uppercase tracking-[0.18em] text-espresso-muted">
          Photography Coming Soon
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-ivory-deep ${aspectClassName} ${className}`}
    >
      {!isLoaded && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-ivory-warm via-beige/40 to-ivory-deep"
          aria-hidden="true"
        />
      )}
      <img
        ref={imgRef}
        src={asset.src}
        alt={asset.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        style={{ objectPosition: asset.objectPosition || 'center center' }}
        className={`h-full w-full object-cover transition-transform duration-700 ${imgClassName}`}
      />
    </div>
  );
};
