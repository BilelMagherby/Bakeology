import React from 'react';
import { PageHero } from '../components/hero/PageHero';
import { EditorialImage } from '../components/common/EditorialImage';
import { SITE_IMAGES } from '../data/images';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const OurStory: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].story;

  useDocumentTitle(t.title, 'Bakeology — Our Story, Our Vision, and Our Mission.');

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        image={SITE_IMAGES.ourStoryHero}
      />

      {/* Our Story */}
      <section className="py-16 lg:py-24">
        <div className="container-editorial">
          <div className="mx-auto max-w-5xl space-y-6 text-base leading-[1.9] text-espresso-soft sm:text-lg">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
            <p>{t.p3}</p>
          </div>
        </div>
      </section>

      {/* Visual Interlude */}
      <section className="border-y border-caramel/15 bg-ivory-warm py-14 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <EditorialImage
                asset={SITE_IMAGES.homeHero}
                aspectClassName="aspect-[16/10]"
              />
            </div>
            <div className="md:col-span-5">
              <EditorialImage
                asset={SITE_IMAGES.brandIntro}
                aspectClassName="aspect-[16/10] md:aspect-auto md:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision & Our Mission */}
      <section className="py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <article className="border border-caramel/20 bg-ivory-warm p-8 sm:p-12">
              <h2 className="font-serif text-3xl font-medium text-caramel sm:text-4xl">
                {t.visionTitle}
              </h2>
              <div className="my-6 h-px w-12 bg-caramel-gold" />
              <p className="text-base leading-[1.85] text-espresso-soft">
                {t.visionText}
              </p>
            </article>

            <article className="border-t-2 border-olive bg-espresso p-8 text-ivory sm:p-12">
              <h2 className="font-serif text-3xl font-medium text-ivory sm:text-4xl">
                {t.missionTitle}
              </h2>
              <div className="my-6 h-px w-12 bg-olive" />
              <p className="text-base leading-[1.85] text-ivory/85">
                {t.missionText}
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
