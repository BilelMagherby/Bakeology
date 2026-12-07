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

      {/* Title panel overlapping the photo */}
      <div className="container-editorial relative z-10 -mt-12 sm:-mt-20 lg:-mt-28">
        <div className="max-w-3xl border-t-2 border-caramel-gold bg-ivory px-5 py-6 shadow-editorial sm:px-10 sm:py-9 lg:px-12 lg:py-10">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-2.5 font-serif text-3xl font-medium leading-[1.1] text-caramel sm:mt-3 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-espresso-muted sm:mt-4 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
