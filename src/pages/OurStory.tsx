import React from 'react';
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
    <div className="bg-brand-white">
      {/* Hero Photograph Banner */}
      <section className="relative bg-brand-white pb-10 lg:pb-14">
        <div className="relative h-[38vh] min-h-[250px] max-h-[520px] w-full overflow-hidden">
          <EditorialImage
            asset={SITE_IMAGES.ourStoryHero}
            priority
            className="h-full w-full"
          />
        </div>

        {/* Unified Story Sheet: sits cleanly below the hero photo with official Pink Brand Gradient */}
        <div className="container-editorial relative z-10 mt-6 sm:mt-8 lg:mt-10">
          <div
            className="mx-auto max-w-5xl rounded-3xl border border-brand-mauve/40 px-6 py-8 text-brand-black shadow-editorial sm:px-10 sm:py-10 lg:px-14 lg:py-12"
            style={{
              background: 'linear-gradient(135deg, #E88FA8 0%, #F5B0B3 52%, #BC9EB0 100%)',
            }}
          >
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-black/80 sm:text-base sm:tracking-[0.22em]">
                {t.eyebrow}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-medium leading-[1.15] text-brand-black sm:text-4xl lg:text-5xl">
                {t.title}
              </h1>
              <div className="mx-auto my-6 h-px w-14 bg-brand-white" aria-hidden="true" />
            </div>

            <div className="space-y-5 text-base leading-[1.9] text-brand-black/90 sm:text-lg">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Interlude */}
      <section className="border-y border-caramel/15 bg-brand-roseBeige/25 py-10 lg:py-14">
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
      <section className="py-10 lg:py-14">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <article className="border border-caramel/20 bg-brand-roseBeige/30 p-6 sm:p-10 lg:p-12">
              <h2 className="font-serif text-2xl font-medium text-caramel sm:text-3xl lg:text-4xl">
                {t.visionTitle}
              </h2>
              <div className="my-5 h-px w-12 bg-caramel-gold sm:my-6" />
              <p className="text-base leading-[1.85] text-espresso-soft sm:text-lg">
                {t.visionText}
              </p>
            </article>

            <article className="border-t-2 border-brand-softPink bg-brand-dustyPurple p-6 text-brand-white sm:p-10 lg:p-12">
              <h2 className="font-serif text-2xl font-medium text-brand-white sm:text-3xl lg:text-4xl">
                {t.missionTitle}
              </h2>
              <div className="my-5 h-px w-12 bg-brand-softPink sm:my-6" />
              <p className="text-base leading-[1.85] text-brand-white/90 sm:text-lg">
                {t.missionText}
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
