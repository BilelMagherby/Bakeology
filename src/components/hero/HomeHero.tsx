import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';

export const HomeHero: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const { lang } = useLanguage();
  const t = COPY[lang].hero;

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative bg-ivory pb-4 md:h-[calc(100svh-5rem)] md:min-h-[460px] md:pb-0">
      {/* Full-viewport looping bakery showcase video — fits cleanly below navbar with no scrolling */}
      <div className="relative h-[44svh] min-h-[220px] w-full overflow-hidden bg-espresso-deep md:h-full">
        <video
          className="block h-full w-full object-cover object-center"
          src="/videos/hero-pastry-showcase.mp4"
          poster="/images/hero/hero-butter-croissant.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="BAKEOLOGY artisanal gateaux and pastry showcase"
        />

        {/* Subtle lower vignette so the transparent glass panel stays crystal clear over any video frame */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-espresso-deep/65 via-espresso-deep/20 to-transparent md:block"
          aria-hidden="true"
        />
      </div>

      {/* Sheer Frosted-Glass Cover Panel — transparent over the video yet crystal clear */}
      <div className="container-editorial relative z-20 mt-3 md:pointer-events-none md:absolute md:inset-x-0 md:bottom-6 md:mt-0 lg:bottom-8 xl:bottom-10">
        <div className={`flex ${lang === 'ar' ? 'justify-end' : 'justify-start'}`} dir="ltr">
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="pointer-events-auto w-full border border-caramel-gold/40 border-t-2 border-t-caramel-gold bg-espresso-deep/90 px-5 py-4 text-ivory shadow-editorial backdrop-blur-md transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7 sm:py-5 md:w-fit md:max-w-lg md:bg-espresso-deep/40"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
            }}
          >
            <p className="eyebrow-light drop-shadow-sm">{t.eyebrow}</p>
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-[0.06em] text-ivory drop-shadow-sm sm:text-4xl lg:text-[3rem]">
              {lang === 'ar' ? 'بيكولوجي' : 'BAKEOLOGY'}
            </h1>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory/90 sm:text-sm">
              {t.edition}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                to="/our-story"
                className="inline-flex items-center justify-center gap-2 bg-caramel-gold px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-espresso-deep transition-colors duration-300 hover:bg-ivory hover:text-espresso-deep"
              >
                {t.ctaStory}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link to="/collections" className="btn-light !px-5 !py-2.5 !text-sm">
                {t.ctaCollections}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
