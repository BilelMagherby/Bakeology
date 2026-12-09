import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/common/EditorialImage';
import { Reveal } from '../components/common/Reveal';
import { SITE_IMAGES } from '../data/images';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const pad = (n: number) => String(n).padStart(2, '0');

const CONCEPT_IMAGES = [
  SITE_IMAGES.prodBrunchBoard,
  SITE_IMAGES.prodCroissantAtelier,
  SITE_IMAGES.prodBakeologyBox,
];

export const Occasions: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].occasionsPage;
  const concepts = t.concepts.map((c, idx) => ({
    ...c,
    image: CONCEPT_IMAGES[idx],
  }));

  useDocumentTitle(t.eyebrow, t.cateringText);

  const [mounted, setMounted] = useState(false);
  const [activeConcept, setActiveConcept] = useState(0);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const currentConcept = concepts[activeConcept];

  const scrollToSection = (id: string) => {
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
          {/* Left Headline Column */}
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

            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.02] tracking-tight sm:mt-5 sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
              {t.heroLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1.5">
                  <span
                    className="block"
                    style={{
                      transform: mounted ? 'translateY(0)' : 'translateY(110%)',
                      transition: `transform 1050ms ${EASE} ${140 + i * 120}ms`,
                    }}
                  >
                    {i === 2 ? (
                      <span className="italic text-brand-white drop-shadow-sm">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </h1>

            {/* Quick Chapter Anchors */}
            <div
              className="mt-10 flex flex-wrap items-center gap-3 transition-all duration-1000"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'none' : 'translateY(14px)',
                transitionDelay: '540ms',
              }}
            >
              <button
                type="button"
                onClick={() => scrollToSection('catering')}
                className="btn-primary"
              >
                {t.cateringBtn}
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('gifting')}
                className="inline-flex items-center justify-center gap-2 border border-brand-white bg-brand-white/90 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-black transition-colors duration-300 hover:bg-brand-white sm:px-7 sm:py-3.5 sm:text-[0.8125rem]"
              >
                {t.giftingBtn}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('signature-concepts')}
                className="border border-brand-black/35 bg-brand-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-black backdrop-blur-sm transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-white sm:py-3.5"
              >
                {t.conceptsBtn}
              </button>
            </div>
          </div>

          {/* Right Layered Visual Composition */}
          <div className="relative h-[300px] sm:h-[420px] md:h-[480px] lg:col-span-6 lg:h-[520px] xl:h-[560px]">
            {/* Primary Framed Photograph */}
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
                asset={SITE_IMAGES.occasionsHero}
                priority
                className="h-full w-full shadow-[0_30px_60px_-20px_rgba(28,28,26,0.45)]"
              />
            </div>

            {/* Overlapping Secondary Detail Card */}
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
                  asset={SITE_IMAGES.giftingBanner}
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CHAPTER 01 · CATERING ================= */}
      <section id="catering" className="scroll-mt-24 overflow-hidden py-12 lg:py-16">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="relative lg:col-span-6">
              <span
                className="pointer-events-none absolute -top-10 start-0 select-none font-serif text-[5.5rem] font-semibold leading-none text-transparent sm:-top-16 sm:text-[8.5rem] lg:-top-20 lg:text-[10.5rem]"
                style={{ WebkitTextStroke: '1.5px rgba(188,158,176,0.55)' }}
                aria-hidden="true"
              >
                01
              </span>

              <Reveal className="relative">
                <span className="eyebrow">{t.cateringEyebrow}</span>
                <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] text-caramel sm:text-5xl">
                  {t.cateringTitle}
                </h2>
                <div className="my-6 h-px w-16 bg-caramel-gold" />
                <p className="text-base leading-[1.9] text-espresso-soft sm:text-lg">
                  {t.cateringText}
                </p>
              </Reveal>
            </div>

            <Reveal delay={140} className="lg:col-span-6">
              <div className="group relative">
                <EditorialImage
                  asset={SITE_IMAGES.cateringBanner}
                  priority
                  aspectClassName="aspect-[16/11]"
                  className="shadow-editorial"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <span
                  className="pointer-events-none absolute -bottom-4 -right-4 hidden h-28 w-28 border-b-2 border-r-2 border-caramel-gold sm:block"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= CHAPTER 02 · GIFTING ================= */}
      <section
        id="gifting"
        className="scroll-mt-24 overflow-hidden border-y border-brand-mauve/40 bg-brand-dustyPurple py-12 text-brand-white lg:py-16"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal delay={100} className="order-2 lg:order-1 lg:col-span-6">
              <div className="group relative">
                <EditorialImage
                  asset={SITE_IMAGES.giftingBanner}
                  priority
                  aspectClassName="aspect-[16/11]"
                  className="border border-brand-white/25 shadow-editorial"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <span
                  className="pointer-events-none absolute -bottom-4 -left-4 hidden h-28 w-28 border-b-2 border-l-2 border-brand-softPink sm:block"
                  aria-hidden="true"
                />
              </div>
            </Reveal>

            <div className="relative order-1 lg:order-2 lg:col-span-6">
              <span
                className="pointer-events-none absolute -top-10 start-0 select-none font-serif text-[5.5rem] font-semibold leading-none text-transparent sm:-top-16 sm:text-[8.5rem] lg:-top-20 lg:text-[10.5rem]"
                style={{ WebkitTextStroke: '1.5px rgba(245,176,179,0.45)' }}
                aria-hidden="true"
              >
                02
              </span>

              <Reveal className="relative">
                <span className="eyebrow-light">{t.giftingEyebrow}</span>
                <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] text-brand-white sm:text-5xl">
                  {t.giftingTitle}
                </h2>
                <div className="my-6 h-px w-16 bg-brand-softPink" />
                <p className="text-base leading-[1.9] text-brand-white/90 sm:text-lg">
                  {t.giftingText}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE SIGNATURE CONCEPTS STAGE ================= */}
      <section
        id="signature-concepts"
        className="scroll-mt-24 py-12 text-brand-black lg:py-16"
        style={{
          background: 'linear-gradient(135deg, #E88FA8 0%, #F5B0B3 52%, #BC9EB0 100%)',
        }}
      >
        <div className="container-editorial">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-brand-black/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-black/80 sm:text-base sm:tracking-[0.22em]">
                {t.curatedEyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-brand-black sm:text-5xl">
                {t.conceptsTitle}
              </h2>
            </div>

            {/* Prev / Next Controls */}
            <div className="flex items-center gap-3">
              <span className="mr-2 font-serif text-lg tabular-nums tracking-[0.2em] text-brand-black">
                {pad(activeConcept + 1)}{' '}
                <span className="text-brand-black/55">/ {pad(concepts.length)}</span>
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveConcept((prev) =>
                    prev === 0 ? concepts.length - 1 : prev - 1
                  )
                }
                className="flex h-11 w-11 items-center justify-center border border-brand-black/35 bg-brand-white/40 text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-white"
                aria-label="Previous concept"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveConcept((prev) => (prev + 1) % concepts.length)
                }
                className="flex h-11 w-11 items-center justify-center border border-brand-black/35 bg-brand-white/40 text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-white"
                aria-label="Next concept"
              >
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </Reveal>

          {/* Featured Stage */}
          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Crossfading Stage Image */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10.5] w-full overflow-hidden border-2 border-brand-white/60 bg-brand-white shadow-editorial">
                {concepts.map((concept, idx) => (
                  <div
                    key={concept.name}
                    className="absolute inset-0 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      opacity: idx === activeConcept ? 1 : 0,
                      transform: idx === activeConcept ? 'scale(1)' : 'scale(1.04)',
                    }}
                    aria-hidden={idx !== activeConcept}
                  >
                    <EditorialImage
                      asset={concept.image}
                      priority
                      className="h-full w-full"
                    />
                  </div>
                ))}

                <div className="absolute start-4 top-4 bg-brand-white/95 px-3 py-1 font-serif text-xs tracking-[0.2em] text-brand-dustyPurple backdrop-blur-sm sm:start-5 sm:top-5 sm:px-3.5 sm:py-1.5 sm:text-sm">
                  {pad(activeConcept + 1)} / {pad(concepts.length)}
                </div>
              </div>
            </div>

            {/* Active Concept Narrative */}
            <div className="lg:col-span-5">
              <div key={currentConcept.name} className="animate-caption-in">
                <span className="font-serif text-5xl text-brand-white/85">
                  {pad(activeConcept + 1)}
                </span>
                <h3 className="mt-3 font-serif text-4xl font-medium leading-tight text-brand-black sm:text-5xl">
                  {currentConcept.name}
                </h3>
                <div className="my-6 h-px w-14 bg-brand-white" />
                <p className="text-base leading-[1.85] text-brand-black/85 sm:text-lg">
                  {currentConcept.description}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive 3-Concept Selector Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {concepts.map((concept, idx) => {
              const selected = idx === activeConcept;
              return (
                <button
                  key={concept.name}
                  type="button"
                  onClick={() => setActiveConcept(idx)}
                  onMouseEnter={() => setActiveConcept(idx)}
                  className={`group relative flex flex-col border p-5 text-start transition-all duration-300 sm:p-6 ${
                    selected
                      ? 'border-brand-softPink bg-brand-dustyPurple shadow-editorial'
                      : 'border-brand-white/20 bg-brand-dustyPurple/75 hover:border-brand-softPink/70 hover:bg-brand-dustyPurple'
                  }`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-0.5 bg-brand-softPink transition-all duration-500 ${
                      selected ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif text-lg tabular-nums ${
                        selected ? 'text-brand-softPink' : 'text-brand-white/75'
                      }`}
                    >
                      {pad(idx + 1)}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-all duration-300 rtl:rotate-180 ${
                        selected
                          ? 'translate-x-0 text-brand-softPink opacity-100'
                          : '-translate-x-1 text-brand-white/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                  <h4
                    className={`mt-3 font-serif text-2xl font-medium transition-colors ${
                      selected ? 'text-brand-white' : 'text-brand-white/95'
                    }`}
                  >
                    {concept.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-brand-white/90">
                    {concept.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CLOSING MARQUEE ================= */}
      <section className="overflow-hidden border-t border-caramel/15 bg-ivory py-12">
        <div className="animate-bakeology-marquee" aria-hidden="true">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {Array.from({ length: 3 }).flatMap((_, r) =>
                concepts.map((c) => (
                  <span key={`${dup}-${r}-${c.name}`} className="flex items-center">
                    <span className="px-8 font-serif text-3xl font-medium tracking-wide text-caramel sm:text-4xl">
                      {c.name}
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
