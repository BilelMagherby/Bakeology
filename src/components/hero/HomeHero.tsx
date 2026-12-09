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

  const heroSubtitle =
    lang === 'ar'
      ? 'مخبز كرواسان ومقهى برانش عصري يحتفي بفن الفيينوازري الفرنسي والخبز الحرفي اليومي.'
      : 'A modern croissanterie, bakery, and brunch house dedicated to the art of French viennoiserie.';

  return (
    <section className="relative flex h-[calc(100svh-4rem)] min-h-[460px] w-full items-center overflow-hidden bg-brand-black sm:h-[calc(100svh-5rem)]">
      {/* Full-Bleed Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        src="/videos/hero-pastry-showcase.mp4"
        poster="/images/hero/hero-butter-croissant.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="BAKEOLOGY artisanal gateaux and pastry showcase"
      />

      {/* Refined Brand Gradient Scrim for Effortless Text Legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            lang === 'ar'
              ? 'linear-gradient(270deg, rgba(28,28,26,0.72) 0%, rgba(28,28,26,0.42) 48%, rgba(153,120,149,0.18) 100%)'
              : 'linear-gradient(90deg, rgba(28,28,26,0.72) 0%, rgba(28,28,26,0.42) 48%, rgba(153,120,149,0.18) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Hero Text Overlay — appears cleanly over the full-bleed background video */}
      <div className="container-editorial relative z-10 py-10">
        <div
          className="max-w-2xl"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
            transition: 'opacity 850ms ease, transform 950ms cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <p className="eyebrow-light drop-shadow-sm">{t.edition}</p>

          <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] tracking-[0.02em] text-brand-white drop-shadow-sm sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
            {t.eyebrow}
          </h1>

          <p className="mt-4 max-w-lg text-base leading-[1.85] text-brand-white/90 sm:text-lg">
            {heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/our-story"
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-dustyPink px-7 py-3 text-sm font-semibold text-brand-black shadow-editorial transition-all duration-300 hover:bg-brand-white hover:text-brand-black"
            >
              <span>{t.ctaStory}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-full border border-brand-white/65 bg-brand-black/25 px-6 py-3 text-sm font-medium text-brand-white backdrop-blur-sm transition-all duration-300 hover:border-brand-white hover:bg-brand-white hover:text-brand-black"
            >
              <span>{t.ctaCollections}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
