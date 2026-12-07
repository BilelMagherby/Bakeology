import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HomeHero } from '../components/hero/HomeHero';
import { EditorialImage } from '../components/common/EditorialImage';
import { Reveal } from '../components/common/Reveal';
import { CollectionsShowcase } from '../components/collections/CollectionsShowcase';
import { AtelierBoutiqueBlock } from '../components/boutique/AtelierBoutiqueBlock';
import { SeasonalCelebrationBlock } from '../components/collections/SeasonalCelebrationBlock';
import { HomeContactBlock } from '../components/contact/HomeContactBlock';
import { SITE_IMAGES } from '../data/images';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const Home: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].home;
  const pillars = COPY[lang].standardPage.pillars;

  useDocumentTitle('', 'BAKEOLOGY — Artisan Bakery · Brunch · Viennoiserie');

  return (
    <div>
      {/* Page 1: Cover */}
      <HomeHero />

      {/* Who We Are — Preview (Warm Limestone surface) */}
      <section className="border-y border-caramel/15 bg-ivory-warm py-10 lg:py-14">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow">{t.whoWeAre}</p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-espresso sm:text-4xl lg:text-5xl">
                {t.ourStory}
              </h2>
              <p className="mt-4 text-base leading-[1.85] text-espresso-soft sm:mt-5 sm:text-lg">
                {t.storyP1}
              </p>
              <p className="mt-3.5 text-base leading-[1.85] text-espresso-soft sm:mt-4 sm:text-lg">
                {t.storyP2}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
                <Link to="/our-story" className="btn-primary">
                  {t.readOurStory}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link to="/bakery" className="btn-secondary">
                  {t.theBakery}
                </Link>
              </div>
            </Reveal>

            <Reveal delay={140} className="lg:col-span-6">
              <EditorialImage
                asset={SITE_IMAGES.brandIntro}
                aspectClassName="aspect-[4/3.2]"
                className="shadow-editorial"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* The Menu — Our Collections (Cream surface) */}
      <section className="border-b border-caramel/15 bg-ivory py-10 lg:py-14">
        <div className="container-editorial">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">{t.theMenu}</p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-espresso sm:text-4xl lg:text-5xl">
                {t.ourCollections}
              </h2>
              <p className="mt-3 text-base text-espresso-muted sm:text-lg">
                {t.collectionsSub}
              </p>
            </div>
            <Link to="/collections" className="btn-secondary shrink-0 self-start md:self-auto">
              {t.viewCollections}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <Reveal delay={120} className="mt-12 lg:mt-16">
            <CollectionsShowcase />
          </Reveal>
        </div>
      </section>

      {/* Luxury Boutique E-Commerce Counter */}
      <AtelierBoutiqueBlock />

      {/* Seasonal & Celebration Bakes and Treats */}
      <SeasonalCelebrationBlock />

      {/* Occasions Preview (Warm Limestone surface) */}
      <section className="bg-ivory-warm py-10 lg:py-14">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
            <Reveal delay={0}>
              <div className="group relative flex min-h-[360px] items-end overflow-hidden bg-espresso-deep sm:min-h-[420px] lg:min-h-[460px] 2xl:min-h-[520px]">
                <div className="absolute inset-0">
                  <EditorialImage
                    asset={SITE_IMAGES.cateringBanner}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <div className="relative z-10 m-3 max-w-lg border-t-2 border-caramel-gold bg-ivory/95 p-5 shadow-editorial backdrop-blur-sm transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:m-5 sm:p-7 lg:m-6 lg:p-8">
                  <p className="eyebrow">{t.occasions}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-caramel sm:text-3xl lg:text-4xl">
                    {t.cateringTitle}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-espresso-muted sm:mt-3">
                    {t.cateringDesc}
                  </p>
                  <Link to="/occasions" className="btn-primary mt-5 sm:mt-6">
                    {t.exploreOccasions}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="group relative flex min-h-[360px] items-end overflow-hidden bg-espresso-deep sm:min-h-[420px] lg:min-h-[460px] 2xl:min-h-[520px]">
                <div className="absolute inset-0">
                  <EditorialImage
                    asset={SITE_IMAGES.giftingBanner}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <div className="relative z-10 m-3 max-w-lg border-t-2 border-caramel-gold bg-ivory/95 p-5 shadow-editorial backdrop-blur-sm transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:m-5 sm:p-7 lg:m-6 lg:p-8">
                  <p className="eyebrow">{t.gifting}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-caramel sm:text-3xl lg:text-4xl">
                    {t.giftingTitle}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-espresso-muted sm:mt-3">
                    {t.giftingDesc}
                  </p>
                  <Link to="/occasions#gifting" className="btn-primary mt-5 sm:mt-6">
                    {t.signatureConcepts}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Standard — Our Baking Promise */}
      <section className="bg-espresso py-10 text-ivory lg:py-14">
        <div className="container-editorial">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-light">{t.ourStandard}</p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-4xl lg:text-5xl">
                {t.ourBakingPromise}
              </h2>
            </div>
            <Link to="/our-standard" className="btn-light shrink-0 self-start md:self-auto">
              {t.readStandard}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90} className="h-full">
                <div className="h-full border border-olive/35 bg-espresso-deep/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-caramel-gold">
                  <h3 className="font-serif text-2xl font-medium text-caramel-gold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ivory/85">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us & Official Social Channels — directly before Footer */}
      <HomeContactBlock />
    </div>
  );
};
