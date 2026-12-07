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
        className={`relative w-full ${
          compact ? 'h-[34vh] min-h-[260px] sm:h-[40vh]' : 'h-[42vh] min-h-[300px] sm:h-[52vh]'
        }`}
      >
        <EditorialImage asset={image} priority className="h-full w-full" />
      </div>

      {/* Title panel overlapping the photo */}
      <div className="container-editorial relative z-10 -mt-20 sm:-mt-28">
        <div className="max-w-3xl border-t-2 border-caramel-gold bg-ivory px-7 py-8 shadow-editorial sm:px-12 sm:py-10">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.1] text-caramel sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-espresso-muted sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
