import React from 'react';
import { PageHero } from '../components/hero/PageHero';
import { EditorialImage } from '../components/common/EditorialImage';
import { SITE_IMAGES } from '../data/images';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const BAKERY_IMAGES = [
  SITE_IMAGES.prodSignatureLavenderCroissant,
  SITE_IMAGES.prodCountrySourdough,
  SITE_IMAGES.collectionBrunchTable,
  SITE_IMAGES.prodEclairMacaron,
  SITE_IMAGES.prodCafeAuLait,
];

export const Bakery: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].bakery;

  useDocumentTitle(t.eyebrow, t.title);

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        image={SITE_IMAGES.bakeryHero}
      />

      {/* Intro */}
      <section className="py-10 lg:py-14">
        <div className="container-editorial">
          <div className="mx-auto max-w-5xl text-center">
            <p className="font-serif text-xl leading-relaxed text-espresso sm:text-2xl lg:text-3xl">
              {t.intro}
            </p>
          </div>
        </div>
      </section>

      {/* What We Bake */}
      <section className="border-t border-caramel/15 bg-brand-roseBeige/25 py-10 lg:py-14">
        <div className="container-editorial">
          <h2 className="font-serif text-3xl font-medium text-caramel sm:text-4xl lg:text-5xl">
            {t.whatWeBake}
          </h2>

          <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8 lg:mt-12 lg:space-y-10">
            {t.items.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={item.title}
                  className={`grid grid-cols-1 items-center border lg:grid-cols-12 ${
                    reversed
                      ? 'border-brand-mauve/40 bg-brand-dustyPurple text-brand-white'
                      : 'border-caramel/18 bg-ivory text-espresso'
                  }`}
                >
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <EditorialImage
                      asset={BAKERY_IMAGES[idx]}
                      aspectClassName="aspect-[16/10]"
                    />
                  </div>
                  <div
                    className={`p-5 sm:p-8 lg:col-span-6 lg:p-10 xl:p-12 ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <h3
                      className={`font-serif text-2xl font-medium sm:text-3xl lg:text-4xl ${
                        reversed ? 'text-brand-white' : 'text-caramel'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 text-base leading-relaxed sm:mt-4 sm:text-lg ${
                        reversed ? 'text-brand-white/90' : 'text-espresso-soft'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
