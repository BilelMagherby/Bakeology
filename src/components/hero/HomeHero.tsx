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
    <section className="relative bg-ivory pb-12 sm:pb-16">
      {/* Full-bleed looping bakery showcase video */}
      <div className="relative h-[56vh] min-h-[380px] w-full overflow-hidden bg-espresso-deep sm:h-[72vh]">
        <video
          className="h-full w-full object-cover"
          src="/videos/hero-pastry-showcase.mp4"
          poster="/images/hero/hero-butter-croissant.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="BAKEOLOGY artisanal gateaux and pastry showcase"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso-deep/25 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Overlapping Warm Cream Cover Panel — exact text preserved */}
      <div className="container-editorial relative z-20 -mt-28 sm:-mt-40">
        <div
          className="max-w-2xl border-t-2 border-caramel-gold bg-ivory px-7 py-9 shadow-editorial transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-12 sm:py-12"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
          }}
        >
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl font-medium tracking-[0.08em] text-caramel sm:text-6xl lg:text-7xl">
            BAKEOLOGY
          </h1>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.28em] text-olive-deep">
            {t.edition}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/our-story" className="btn-primary">
              {t.ctaStory}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
            <Link to="/collections" className="btn-secondary">
              {t.ctaCollections}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
