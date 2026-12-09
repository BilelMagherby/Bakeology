import React from 'react';
import { ImageAsset } from '../../types';
import { EditorialImage } from '../common/EditorialImage';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: ImageAsset;
  compact?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  compact = false,
}) => {
  if (!image) {
    return (
      <section className="border-b border-espresso/10 bg-ivory-warm py-14 sm:py-16">
        <div className="container-editorial">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.08] text-espresso sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-espresso-muted sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-ivory">
      {/* Clean photograph banner */}
      <div
        className={`relative w-full overflow-hidden ${
          compact
            ? 'h-[32vh] min-h-[220px] max-h-[420px] sm:h-[38vh]'
            : 'h-[38vh] min-h-[250px] max-h-[560px] sm:h-[48vh] lg:h-[52vh]'
        }`}
      >
        <EditorialImage asset={image} priority className="h-full w-full" />
      </div>

      {/* Title panel overlapping the photo — compact & fit-to-content */}
      <div className="container-editorial relative z-10 -mt-10 sm:-mt-16 lg:-mt-20">
        <div className="w-fit min-w-[240px] max-w-2xl rounded-2xl border border-brand-roseBeige/70 border-t-2 border-t-brand-dustyPink bg-brand-white/95 px-6 py-4 shadow-editorial backdrop-blur-md sm:px-8 sm:py-5">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-1.5 font-serif text-3xl font-medium leading-[1.15] text-brand-black sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-brand-dustyPurple sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
