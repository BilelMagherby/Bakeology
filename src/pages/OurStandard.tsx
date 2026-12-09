import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Wheat } from 'lucide-react';
import { EditorialImage } from '../components/common/EditorialImage';
import { Reveal } from '../components/common/Reveal';
import { SITE_IMAGES } from '../data/images';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const pad = (n: number) => String(n).padStart(2, '0');

const PILLAR_IMAGES = [
  SITE_IMAGES.collectionMorningBake,
  SITE_IMAGES.standardHero,
  SITE_IMAGES.bakingPromise,
  SITE_IMAGES.cateringBanner,
];

export const OurStandard: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].standardPage;
  const pillars = t.pillars.map((p, idx) => ({
    ...p,
    image: PILLAR_IMAGES[idx],
  }));

  useDocumentTitle(t.eyebrow, t.nextChapterText);

  const [mounted, setMounted] = useState(false);
  const [activePillar, setActivePillar] = useState(0);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const currentPillar = pillars[activePillar];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-ivory">
      {/* ================= ARCHITECTURAL EDITORIAL HERO ================= */}
      <section
        className="relative overflow-hidden text-brand-black"
        style={{
          background: 'linear-gradient(135deg, #E88FA8 0%, #F5B0B3 52%, #BC9EB0 100%)',
        }}
      >
        <div className="container-editorial relative grid grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20 xl:py-24">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div
              className="transition-all duration-700"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'none' : 'translateY(10px)',
              }}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-black/85 sm:text-base sm:tracking-[0.22em]">
                {t.eyebrow}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.0] tracking-tight sm:mt-5 sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem]">
              {t.heroLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1.5">
                  <span
                    className="block"
                    style={{
                      transform: mounted ? 'translateY(0)' : 'translateY(110%)',
                      transition: `transform 1050ms ${EASE} ${140 + i * 130}ms`,
                    }}
                  >
                    {i === 1 ? (
                      <span className="italic text-brand-white drop-shadow-sm">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </h1>

            {/* Anchor Navigation */}
            <div
              className="mt-10 flex flex-wrap items-center gap-3 transition-all duration-1000"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'none' : 'translateY(14px)',
                transitionDelay: '520ms',
              }}
            >
              <button
                type="button"
                onClick={() => scrollTo('baking-promise')}
                className="btn-primary"
              >
                {t.promiseBtn}
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('next-chapter')}
                className="inline-flex items-center justify-center gap-2 border border-brand-white bg-brand-white/90 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-black transition-colors duration-300 hover:bg-brand-white sm:px-7 sm:py-3.5 sm:text-[0.8125rem]"
              >
                {t.aheadBtn}
              </button>
              <button
                type="button"
                onClick={() => scrollTo('memorable')}
                className="border border-brand-black/35 bg-brand-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-black backdrop-blur-sm transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-white sm:py-3.5"
              >
                {t.visitBtn}
              </button>
            </div>
          </div>

          {/* Right Layered Visual Composition */}
          <div className="relative h-[300px] sm:h-[420px] md:h-[480px] lg:col-span-6 lg:h-[520px] xl:h-[560px]">
            <div
              className="absolute right-0 top-0 h-[84%] w-[84%]"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0) scale(1)' : 'translateY(32px) scale(0.97)',
                transition: `opacity 1100ms ${EASE} 220ms, transform 1300ms ${EASE} 220ms`,
              }}
            >
              <span
                className="absolute -inset-3 border border-brand-white/60"
                aria-hidden="true"
              />
              <EditorialImage
                asset={SITE_IMAGES.standardHero}
                priority
                className="h-full w-full shadow-[0_30px_60px_-20px_rgba(28,28,26,0.45)]"
              />
            </div>

            <div
              className="absolute bottom-0 left-0 h-[48%] w-[50%] animate-float motion-reduce:animate-none"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 1200ms ${EASE} 420ms, transform 1400ms ${EASE} 420ms`,
              }}
            >
              <div className="h-full w-full border-2 border-ivory bg-ivory p-1.5 shadow-editorial">
                <EditorialImage
                  asset={SITE_IMAGES.bakingPromise}
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE OUR BAKING PROMISE ================= */}
      <section
        id="baking-promise"
        className="scroll-mt-24 py-12 lg:py-16"
      >
        <div className="container-editorial">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-caramel/20 pb-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">{t.eyebrow}</p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-caramel sm:text-5xl">
                {t.promiseTitle}
              </h2>
            </div>
            <p className="font-serif text-xl tabular-nums tracking-[0.2em] text-espresso-muted">
              {pad(activePillar + 1)} / {pad(pillars.length)}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Crossfading Photograph Stage */}
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-ivory-deep shadow-editorial">
                  {pillars.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="absolute inset-0 transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        opacity: idx === activePillar ? 1 : 0,
                        transform: idx === activePillar ? 'scale(1)' : 'scale(1.04)',
                      }}
                      aria-hidden={idx !== activePillar}
                    >
                      <EditorialImage
                        asset={pillar.image}
                        priority
                        className="h-full w-full"
                      />
                    </div>
                  ))}

                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso-deep/45 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute end-4 top-4 bg-ivory/95 px-3 py-1 font-serif text-xs tracking-[0.2em] text-caramel backdrop-blur-sm sm:end-5 sm:top-5 sm:px-3.5 sm:py-1.5 sm:text-sm">
                    {pad(activePillar + 1)}{' '}
                    <span className="text-espresso-muted">/ {pad(pillars.length)}</span>
                  </div>

                  {/* Caption Card */}
                  <div className="absolute inset-x-3 bottom-3 border-t-2 border-caramel-gold bg-ivory/95 p-4 backdrop-blur-sm sm:inset-x-6 sm:bottom-6 sm:p-6 lg:p-7">
                    <div key={currentPillar.title} className="animate-caption-in">
                      <h3 className="font-serif text-xl font-medium text-caramel sm:text-2xl lg:text-3xl">
                        {currentPillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-espresso-soft sm:text-sm">
                        {currentPillar.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-5 flex gap-2" aria-hidden="true">
                  {pillars.map((pillar, idx) => (
                    <span
                      key={pillar.title}
                      className={`h-[3px] flex-1 transition-colors duration-500 ${
                        idx === activePillar ? 'bg-caramel-gold' : 'bg-caramel/15'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive 4-Pillar Editorial List */}
            <ol className="border-t border-caramel/20 lg:col-span-6">
              {pillars.map((pillar, idx) => {
                const isActive = idx === activePillar;
                return (
                  <li key={pillar.title} className="border-b border-caramel/20">
                    <button
                      type="button"
                      onMouseEnter={() => setActivePillar(idx)}
                      onFocus={() => setActivePillar(idx)}
                      onClick={() => setActivePillar(idx)}
                      aria-expanded={isActive}
                      className="group relative flex w-full items-start gap-4 py-6 text-start sm:gap-6 sm:py-8"
                    >
                      <span
                        className={`absolute start-0 top-0 h-[2px] bg-caramel-gold transition-all duration-500 ease-out ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                        aria-hidden="true"
                      />

                      <span
                        className="shrink-0 font-serif text-3xl font-semibold leading-none tabular-nums text-transparent transition-all duration-300 sm:text-5xl"
                        style={{
                          WebkitTextStroke: isActive
                            ? '1.5px #E88FA8'
                            : '1px rgba(153,120,149,0.45)',
                        }}
                      >
                        {pad(idx + 1)}
                      </span>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3
                            className={`font-serif text-2xl font-medium transition-all duration-300 sm:text-3xl lg:text-4xl ${
                              isActive
                                ? 'text-caramel'
                                : 'text-espresso/75 group-hover:text-espresso'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-all duration-300 rtl:rotate-180 ${
                              isActive
                                ? 'translate-x-0 text-caramel opacity-100'
                                : '-translate-x-2 text-espresso-muted opacity-0'
                            }`}
                          />
                        </div>

                        <p
                          className={`mt-3 text-base leading-relaxed transition-colors duration-300 ${
                            isActive ? 'text-espresso-soft' : 'text-espresso-muted'
                          }`}
                        >
                          {pillar.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ================= LOOKING AHEAD — THE NEXT CHAPTER ================= */}
      <section
        id="next-chapter"
        className="scroll-mt-24 overflow-hidden border-y border-brand-mauve/40 py-12 text-brand-black lg:py-16"
        style={{
          background: 'linear-gradient(135deg, #E88FA8 0%, #F5B0B3 52%, #BC9EB0 100%)',
        }}
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative lg:col-span-6">
              <span
                className="pointer-events-none absolute -top-10 start-0 select-none font-serif text-[5rem] font-semibold leading-none text-transparent sm:-top-16 sm:text-[8rem] lg:-top-20 lg:text-[9.5rem]"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.45)' }}
                aria-hidden="true"
              >
                NEXT
              </span>

              <Reveal className="relative">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-black/80 sm:text-base sm:tracking-[0.22em]">
                  {t.lookingAhead}
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium text-brand-black sm:text-5xl lg:text-6xl">
                  {t.nextChapter}
                </h2>
                <div className="my-6 h-px w-16 bg-brand-white" />
                <p className="text-base leading-[1.9] text-brand-black/85 sm:text-lg">
                  {t.nextChapterText}
                </p>
              </Reveal>
            </div>

            <Reveal delay={140} className="lg:col-span-6">
              <div className="group relative">
                <EditorialImage
                  asset={SITE_IMAGES.nextChapter}
                  priority
                  aspectClassName="aspect-[16/11]"
                  className="border-2 border-brand-white/60 shadow-editorial"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <span
                  className="pointer-events-none absolute -bottom-4 -right-4 hidden h-28 w-28 border-b-2 border-r-2 border-brand-white sm:block"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= LET'S BAKE SOMETHING MEMORABLE ================= */}
      <section
        id="memorable"
        className="scroll-mt-24 bg-brand-roseBeige/30 py-12 lg:py-16"
      >
        <div className="container-editorial">
          <Reveal>
            <div className="relative mx-auto max-w-4xl border border-caramel/25 bg-ivory px-5 py-10 text-center shadow-editorial sm:px-12 sm:py-16 lg:px-16 lg:py-20">
              {/* Architectural Corner Accents */}
              <span className="pointer-events-none absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-caramel-gold" />
              <span className="pointer-events-none absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-caramel-gold" />
              <span className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-caramel-gold" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-caramel-gold" />

              <Wheat
                className="mx-auto h-7 w-7 text-caramel-gold sm:h-8 sm:w-8"
                strokeWidth={1.35}
                aria-hidden="true"
              />

              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.08] text-caramel sm:mt-5 sm:text-5xl lg:text-6xl">
                {t.memorableTitle}
              </h2>

              <div className="mx-auto my-5 h-px w-16 bg-caramel-gold sm:my-6" />

              <p className="mx-auto max-w-xl text-sm leading-[1.85] text-espresso-soft sm:text-base lg:text-lg">
                {t.memorableText}
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4">
                <Link to="/collections" className="btn-primary">
                  {COPY[lang].nav.collections}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link to="/occasions" className="btn-secondary">
                  {COPY[lang].nav.occasions}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CLOSING PROMISE MARQUEE ================= */}
      <section className="overflow-hidden border-t border-caramel/15 bg-ivory py-10">
        <div className="animate-bakeology-marquee" aria-hidden="true">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {Array.from({ length: 3 }).flatMap((_, r) =>
                pillars.map((p) => (
                  <span key={`${dup}-${r}-${p.title}`} className="flex items-center">
                    <span className="px-7 font-serif text-2xl font-medium tracking-wide text-caramel sm:text-3xl">
                      {p.title}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-caramel-gold" />
                  </span>
                ))
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
