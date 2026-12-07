import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Sparkles, X } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';

interface SeasonalEdition {
  id: string;
  number: string;
  arabicTitle: string;
  title: string;
  price: string;
  arPrice: string;
  description: string;
  arDescription: string;
  src: string;
  alt: string;
}

const SEASONAL_EDITIONS: SeasonalEdition[] = [
  {
    id: 'ramadan',
    number: '01',
    arabicTitle: 'رمضان مبارك',
    title: 'Ramadan Mubarak',
    price: 'S.R. 26',
    arPrice: '٢٦ ر.س',
    description: 'Delicate flavors to nourish your body and soul this Ramadan.',
    arDescription: 'نكهات رقيقة تغذي الجسد والروح في شهر رمضان المبارك.',
    src: '/images/gifting/seasonal-ramadan.jpg',
    alt: 'Ramadan Mubarak — Pistachio baklava pastry, dates, lantern, and Arabic coffee',
  },
  {
    id: 'eid',
    number: '02',
    arabicTitle: 'عيد سعيد',
    title: 'Eid Collection',
    price: 'S.R. 32',
    arPrice: '٣٢ ر.س',
    description: 'Celebrate with sweet moments and luxurious bakes.',
    arDescription: 'احتفلوا بلحظات حلوة ومخبوزات فاخرة.',
    src: '/images/gifting/seasonal-eid.jpg',
    alt: 'Eid Collection — Pistachio rose celebration cake, maamoul cookies, and gift box',
  },
  {
    id: 'national-day',
    number: '03',
    arabicTitle: 'اليوم الوطني السعودي',
    title: 'Saudi National Day',
    price: 'S.R. 29',
    arPrice: '٢٩ ر.س',
    description: 'Proudly celebrating our heritage with local flavors and warmth.',
    arDescription: 'نحتفل بفخر بتراثنا بنكهات محلية ودفء أصيل.',
    src: '/images/gifting/seasonal-national-day.jpg',
    alt: 'Saudi National Day — Green pistachio heritage cake with palm emblem and Saudi flag',
  },
  {
    id: 'date-season',
    number: '04',
    arabicTitle: 'موسم التمور',
    title: 'Date Season',
    price: 'S.R. 24',
    arPrice: '٢٤ ر.س',
    description: 'Rich, naturally sweet creations made with the finest dates.',
    arDescription: 'إبداعات غنية وحلوة طبيعياً محضّرة بأجود أنواع التمور.',
    src: '/images/gifting/seasonal-date-season.jpg',
    alt: 'Date Season — Spiced date and nut artisan cake with premium Saudi dates',
  },
];

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const AUTO_MS = 5500;

export const SeasonalCelebrationBlock: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].seasonalBlock;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const total = SEASONAL_EDITIONS.length;

  useEffect(() => {
    if (paused || lightboxIdx !== null) return undefined;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, lightboxIdx, total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setActive((p) => (p + 1) % total);
      if (e.key === 'ArrowLeft') setActive((p) => (p - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total]);

  const current = SEASONAL_EDITIONS[active];

  const getRelativeOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="seasonal-celebration-bakes"
      className="relative overflow-hidden border-y border-caramel/20 bg-ivory py-10 lg:py-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle warm radial wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 55%, rgba(201,155,104,0.16) 0%, rgba(245,235,221,0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Centered Editorial Heading */}
      <div className="container-editorial relative text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-caramel-gold" />
            <p className="eyebrow">{t.eyebrow}</p>
          </div>
          <h2 className="mt-3 font-serif text-3xl font-medium text-caramel sm:text-5xl lg:text-6xl">
            {t.title}
          </h2>
        </Reveal>

        {/* Season Selector Pills */}
        <Reveal delay={90} className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8 sm:gap-2.5">
          {SEASONAL_EDITIONS.map((edition, idx) => {
            const selected = idx === active;
            return (
              <button
                key={edition.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em] ${
                  selected
                    ? 'bg-espresso text-caramel-gold shadow-subtle'
                    : 'border border-caramel/25 bg-ivory-warm text-espresso/80 hover:border-caramel-gold hover:text-espresso'
                }`}
              >
                <span className="font-serif text-sm tabular-nums">{edition.number}</span>
                <span>{lang === 'ar' ? edition.arabicTitle : edition.title}</span>
              </button>
            );
          })}
        </Reveal>
      </div>

      {/* Panoramic Centered Stage */}
      <div className="relative mt-8 sm:mt-10 lg:mt-12">
        <div className="relative mx-auto h-[220px] w-full max-w-[1720px] sm:h-[340px] md:h-[420px] lg:h-[490px] xl:h-[580px] 2xl:h-[630px]">
          {SEASONAL_EDITIONS.map((edition, idx) => {
            const offset = getRelativeOffset(idx);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            const translateX = offset * 76;
            const scale = isCenter ? 1 : 0.82;
            const opacity = isCenter ? 1 : isVisible ? 0.42 : 0;
            const zIndex = isCenter ? 30 : isVisible ? 15 : 0;

            return (
              <div
                key={edition.id}
                className="absolute left-1/2 top-1/2 w-[90%] max-w-[1040px] sm:w-[78%] lg:w-[68%] xl:w-[64%]"
                style={{
                  transform: `translate(-50%, -50%) translate3d(${translateX}%, 0, 0) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition: `transform 900ms ${EASE}, opacity 700ms ease`,
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
              >
                <button
                  type="button"
                  onClick={() => (isCenter ? setLightboxIdx(idx) : setActive(idx))}
                  aria-label={isCenter ? `Expand ${edition.title}` : `View ${edition.title}`}
                  className={`group relative block w-full bg-ivory-warm p-2 text-left transition-shadow duration-500 focus:outline-none sm:p-3 ${
                    isCenter
                      ? 'border-2 border-caramel-gold shadow-[0_35px_80px_-25px_rgba(36,56,46,0.42)]'
                      : 'border border-caramel/25 shadow-subtle'
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#140E0A]">
                    <img
                      src={edition.src}
                      alt={edition.alt}
                      className={`h-full w-full object-cover transition-transform duration-700 ${
                        isCenter ? 'group-hover:scale-[1.025]' : ''
                      }`}
                    />
                    {isCenter && (
                      <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center bg-espresso/85 text-caramel-gold opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Left & Right Stage Controls + Synchronized Metadata */}
        <div className="container-editorial mt-8">
          <div className="mx-auto flex max-w-[1060px] flex-col items-center justify-between gap-6 border-t border-caramel/20 pt-6 sm:flex-row">
            <div key={current.id} className="animate-caption-in text-center sm:text-start">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <span className="font-serif text-lg tabular-nums text-caramel-gold">
                  {current.number}
                </span>
                <h3 className="font-serif text-2xl font-medium text-caramel sm:text-3xl">
                  {lang === 'ar' ? current.arabicTitle : current.title}
                </h3>
                {lang !== 'ar' && (
                  <span className="text-base text-olive-deep" dir="rtl">
                    {current.arabicTitle}
                  </span>
                )}
                <span className="border border-caramel/30 bg-ivory-warm px-2.5 py-0.5 text-xs font-semibold text-caramel">
                  {lang === 'ar' ? current.arPrice : current.price}
                </span>
              </div>
              <p className="mt-1.5 text-base text-espresso-soft">
                {lang === 'ar' ? current.arDescription : current.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setActive((active - 1 + total) % total)}
                className="flex h-11 w-11 items-center justify-center border border-caramel/30 bg-ivory-warm text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                aria-label="Previous edition"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => setActive((active + 1) % total)}
                className="flex h-11 w-11 items-center justify-center border border-caramel/30 bg-ivory-warm text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                aria-label="Next edition"
              >
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-deep/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={SEASONAL_EDITIONS[lightboxIdx].title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-5xl border-2 border-caramel-gold/60 bg-[#120D0A] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-espresso/90 text-ivory transition-colors hover:bg-caramel-gold hover:text-espresso-deep"
              aria-label="Close fullscreen view"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={SEASONAL_EDITIONS[lightboxIdx].src}
              alt={SEASONAL_EDITIONS[lightboxIdx].alt}
              className="aspect-[16/9] max-h-[82dvh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
