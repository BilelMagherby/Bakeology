import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Croissant,
  Expand,
  Heart,
  Home as HomeIcon,
  Sprout,
  X,
} from 'lucide-react';
import { HomeHero } from '../components/hero/HomeHero';
import { EditorialImage } from '../components/common/EditorialImage';
import { Reveal } from '../components/common/Reveal';
import { AtelierBoutiqueBlock } from '../components/boutique/AtelierBoutiqueBlock';
import { SOCIAL_CHANNELS } from '../components/contact/socialChannels';
import { COLLECTIONS } from '../data/collections';
import { SITE_IMAGES } from '../data/images';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const SEASONAL_EDITIONS = [
  {
    id: 'ramadan',
    numEn: '01',
    numAr: '٠١',
    en: 'Ramadan Mubarak',
    ar: 'رمضان مبارك',
    priceEn: 'SAR 26',
    priceAr: '٢٦ ر.س',
    descEn: 'Delicate flavors to nourish your body and soul this Ramadan.',
    descAr: 'نكهات رقيقة تغذي الجسد والروح في شهر رمضان المبارك.',
    src: '/images/gifting/seasonal-ramadan.jpg',
    alt: 'Ramadan Mubarak seasonal bake',
  },
  {
    id: 'eid',
    numEn: '02',
    numAr: '٠٢',
    en: 'Eid Collection',
    ar: 'عيد سعيد',
    priceEn: 'SAR 32',
    priceAr: '٣٢ ر.س',
    descEn: 'Celebrate with sweet moments and luxurious bakes.',
    descAr: 'احتفلوا بلحظات حلوة ومخبوزات فاخرة.',
    src: '/images/gifting/seasonal-eid.jpg',
    alt: 'Eid Collection seasonal bake',
  },
  {
    id: 'national-day',
    numEn: '03',
    numAr: '٠٣',
    en: 'Saudi National Day',
    ar: 'اليوم الوطني السعودي',
    priceEn: 'SAR 29',
    priceAr: '٢٩ ر.س',
    descEn: 'Proudly celebrating our heritage with local flavors and warmth.',
    descAr: 'نحتفل بفخر بتراثنا بنكهات محلية ودفء أصيل.',
    src: '/images/gifting/seasonal-national-day.jpg',
    alt: 'Saudi National Day heritage cake',
  },
  {
    id: 'date-season',
    numEn: '04',
    numAr: '٠٤',
    en: 'Date Season',
    ar: 'موسم التمور',
    priceEn: 'SAR 24',
    priceAr: '٢٤ ر.س',
    descEn: 'Rich, naturally sweet creations made with the finest dates.',
    descAr: 'إبداعات غنية وحلوة طبيعياً محضّرة بأجود أنواع التمور.',
    src: '/images/gifting/seasonal-date-season.jpg',
    alt: 'Date Season artisan cake',
  },
];

const PILLAR_ICONS = [Croissant, Sprout, Heart, HomeIcon];

export const Home: React.FC = () => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const t = COPY[lang].home;
  const localizedCollections = COPY[lang].collectionsPage.items;
  const pillars = COPY[lang].standardPage.pillars;
  const [activeSeason, setActiveSeason] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [collectionsVisible, setCollectionsVisible] = useState(false);
  const collectionsGridRef = useRef<HTMLDivElement>(null);
  const currentSeason = SEASONAL_EDITIONS[activeSeason];

  useDocumentTitle('', 'BAKEOLOGY — Artisan Bakery · Brunch · Viennoiserie');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const node = collectionsGridRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCollectionsVisible(true);
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
            // Reset when scrolled back above the section so scrolling down replays the wave
            setCollectionsVisible(false);
          }
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-brand-white text-brand-black">
      {/* 1. Split Editorial Hero */}
      <HomeHero />

      {/* 2. Our Story — Framed Editorial Card on Soft Pastel Wash (Zero Empty White Void) */}
      <section
        className="border-b border-brand-roseBeige/60 py-8 lg:py-12"
        style={{
          background:
            'linear-gradient(135deg, #FFFFFF 0%, rgba(222,198,206,0.28) 55%, rgba(245,176,179,0.22) 100%)',
        }}
      >
        <div className="container-editorial">
          <Reveal>
            <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border border-brand-roseBeige/75 bg-brand-white shadow-editorial lg:grid-cols-12">
              <div className="lg:col-span-5">
                <EditorialImage
                  asset={SITE_IMAGES.brandIntro}
                  aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7 lg:p-9">
                <div>
                  <p className="eyebrow">{t.whoWeAre}</p>
                  <h2 className="mt-1.5 font-serif text-3xl font-medium text-brand-black sm:text-4xl">
                    {t.ourStory}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.8] text-brand-black/80 sm:text-base">
                    {t.storyP1}
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.8] text-brand-black/80 sm:text-base">
                    {t.storyP2}
                  </p>
                </div>

                {/* Craft Highlights Strip */}
                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-brand-roseBeige/70 py-3 text-center">
                  <div>
                    <p className="font-serif text-xl font-semibold text-brand-dustyPurple sm:text-2xl">
                      {isAr ? '٤٨ ساعة' : '48h'}
                    </p>
                    <p className="mt-0.5 text-xs text-brand-black/75">
                      {isAr ? 'تخمير بطيء' : 'Slow Ferment'}
                    </p>
                  </div>
                  <div className="border-x border-brand-roseBeige/70 px-2">
                    <p className="font-serif text-xl font-semibold text-brand-dustyPurple sm:text-2xl">
                      {isAr ? '٢٧ طبقة' : '27 Layers'}
                    </p>
                    <p className="mt-0.5 text-xs text-brand-black/75">
                      {isAr ? 'زبدة فرنسية' : 'French Butter'}
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-xl font-semibold text-brand-dustyPurple sm:text-2xl">
                      {isAr ? 'يومياً' : 'Daily'}
                    </p>
                    <p className="mt-0.5 text-xs text-brand-black/75">
                      {isAr ? 'يُخبز طازجاً' : 'Baked Fresh'}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/our-story"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-dustyPurple px-6 py-3 text-sm font-medium text-brand-white transition-all duration-300 hover:bg-brand-dustyPink hover:text-brand-black"
                  >
                    <span>{t.readOurStory}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                  <Link
                    to="/bakery"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-dustyPurple/55 px-6 py-3 text-sm font-medium text-brand-black transition-all duration-300 hover:border-brand-dustyPink hover:bg-brand-roseBeige/35"
                  >
                    <span>{t.theBakery}</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Our Collections — Full-Width Dedicated Block (Dusty Purple #997895) */}
      <section className="relative overflow-hidden border-b border-brand-mauve/40 bg-brand-dustyPurple py-12 text-brand-white lg:py-16">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 85% 15%, rgba(245,176,179,0.16) 0%, rgba(245,176,179,0) 65%)',
          }}
          aria-hidden="true"
        />
        <div className="container-editorial relative">
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow-light">{t.theMenu}</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-brand-white sm:text-4xl lg:text-5xl">
                {t.ourCollections}
              </h2>
              <p className="mt-2.5 text-base text-brand-white/85 sm:text-lg">
                {t.collectionsSub}
              </p>
            </div>

            <Link
              to="/collections"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand-white px-6 py-3 text-sm font-medium text-brand-black shadow-subtle transition-all duration-300 hover:bg-brand-softPink md:self-auto"
            >
              <span>{t.viewCollections}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <div
            ref={collectionsGridRef}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {COLLECTIONS.map((col, idx) => {
              const text = localizedCollections[col.id] ?? col;
              const numLabel = isAr
                ? ['٠١', '٠٢', '٠٣', '٠٤', '٠٥', '٠٦'][idx]
                : String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={col.id}
                  style={{
                    opacity: collectionsVisible ? 1 : 0,
                    transform: collectionsVisible
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : 'translate3d(120px, 0, 0) scale(0.96)',
                    transitionProperty: 'opacity, transform',
                    transitionDuration: collectionsVisible ? '950ms' : '0ms',
                    transitionDelay: collectionsVisible ? `${idx * 160}ms` : '0ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    willChange: collectionsVisible ? 'auto' : 'opacity, transform',
                  }}
                >
                  <Link
                    to={`/collections#${col.id}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-white/25 bg-brand-white text-brand-black shadow-editorial transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-brand-softPink hover:shadow-[0_24px_48px_-16px_rgba(28,28,26,0.32)]"
                  >
                    <div className="relative overflow-hidden">
                      <EditorialImage
                        asset={col.image}
                        priority
                        aspectClassName="aspect-[16/10]"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute start-3.5 top-3.5 rounded-full bg-brand-white/95 px-3 py-0.5 font-serif text-xs font-semibold tracking-wider text-brand-dustyPurple shadow-subtle backdrop-blur-sm">
                        {numLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-serif text-2xl font-medium text-brand-black transition-colors duration-300 group-hover:text-brand-dustyPurple">
                            {text.title}
                          </h3>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-dustyPink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-brand-black/75">
                          {text.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className="h-1 w-full origin-left scale-x-0 bg-gradient-brand-primary transition-transform duration-500 ease-out group-hover:scale-x-100 rtl:origin-right"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. From Our Daily Counter — Full-Width Shelf + 3-Card Spotlight Strip */}
      <AtelierBoutiqueBlock />

      {/* 5. Gift Boxes — Full-Width Dedicated Block (Dusty Purple #997895) */}
      <section className="relative overflow-hidden border-b border-brand-mauve/40 bg-brand-dustyPurple py-12 text-brand-white lg:py-16">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 60% at 18% 85%, rgba(245,176,179,0.16) 0%, rgba(245,176,179,0) 65%)',
          }}
          aria-hidden="true"
        />
        <div className="container-editorial relative">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <EditorialImage
                asset={SITE_IMAGES.giftingBanner}
                aspectClassName="aspect-[16/10]"
                className="rounded-3xl border-2 border-brand-white/30 shadow-editorial"
              />
            </Reveal>

            <Reveal delay={80} className="lg:col-span-6">
              <p className="eyebrow-light">{isAr ? 'هدايا مختارة' : 'Gifting Favorite'}</p>
              <h2 className="mt-2.5 font-serif text-3xl font-medium text-brand-white sm:text-4xl lg:text-5xl">
                {isAr ? 'صناديق الهدايا' : 'Gift Boxes'}
              </h2>
              <p className="mt-2 text-base font-semibold text-brand-softPink sm:text-lg">
                {isAr ? 'تُحضّر وتُغلّف طازجة عند الطلب' : 'Packed Warm to Order'}
              </p>
              <p className="mt-4 text-base leading-[1.85] text-brand-white/90 sm:text-lg">
                {t.giftingDesc}
              </p>

              <Link
                to="/occasions#gifting"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-white px-6 py-3 text-sm font-medium text-brand-black shadow-subtle transition-all duration-300 hover:bg-brand-softPink"
              >
                <span>{isAr ? 'استعرض صناديق الهدايا' : 'View Gift Boxes'}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Seasonal & Celebration Bakes — Interactive Haute-Pâtisserie Showcase */}
      <section className="border-b border-brand-roseBeige/60 bg-brand-white py-12 lg:py-16">
        <div className="container-editorial">
          {/* Header Row with Season Counter & Controls */}
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">{COPY[lang].seasonalBlock.eyebrow}</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-brand-black sm:text-4xl lg:text-5xl">
                {COPY[lang].seasonalBlock.title}
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <span className="font-serif text-base tabular-nums text-brand-dustyPurple">
                <strong className="text-brand-black">
                  {isAr ? currentSeason.numAr : currentSeason.numEn}
                </strong>{' '}
                / {isAr ? '٠٤' : '04'}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveSeason(
                    (prev) => (prev - 1 + SEASONAL_EDITIONS.length) % SEASONAL_EDITIONS.length
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-roseBeige text-brand-black transition-colors hover:border-brand-dustyPink hover:bg-brand-dustyPink hover:text-brand-black"
                aria-label="Previous seasonal edition"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSeason((prev) => (prev + 1) % SEASONAL_EDITIONS.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-roseBeige text-brand-black transition-colors hover:border-brand-dustyPink hover:bg-brand-dustyPink hover:text-brand-black"
                aria-label="Next seasonal edition"
              >
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </Reveal>

          {/* Main Gallery Stage + Interactive 4-Edition Chapter Index */}
          <Reveal delay={80} className="mt-9">
            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-brand-roseBeige/80 bg-brand-white shadow-editorial lg:grid-cols-12">
              {/* Left: Crossfading Full 16:9 Poster Stage */}
              <div className="relative bg-brand-roseBeige/20 p-4 sm:p-6 lg:col-span-7 lg:flex lg:flex-col lg:justify-between lg:p-7">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(activeSeason)}
                  aria-label={`Expand ${currentSeason.en}`}
                  className="group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-brand-roseBeige/70 bg-brand-black shadow-subtle focus:outline-none"
                >
                  {SEASONAL_EDITIONS.map((edition, idx) => (
                    <img
                      key={edition.id}
                      src={edition.src}
                      alt={edition.alt}
                      className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.025]"
                      style={{
                        opacity: idx === activeSeason ? 1 : 0,
                        transform: idx === activeSeason ? 'scale(1)' : 'scale(1.03)',
                      }}
                    />
                  ))}

                  <span className="pointer-events-none absolute start-4 top-4 rounded-full bg-brand-white/95 px-3.5 py-1 font-serif text-xs font-semibold tracking-wider text-brand-dustyPurple shadow-subtle backdrop-blur-sm">
                    {isAr ? currentSeason.numAr : currentSeason.numEn}
                  </span>

                  <span className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-white/90 text-brand-black shadow-subtle backdrop-blur-sm transition-all duration-300 group-hover:bg-brand-dustyPink">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                {/* Active Edition Narrative Under Poster */}
                <div
                  key={currentSeason.id}
                  className="animate-caption-in mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-serif text-2xl font-medium text-brand-black sm:text-3xl">
                        {isAr ? currentSeason.ar : currentSeason.en}
                      </h3>
                      <span className="rounded-full bg-brand-softPink/55 px-3.5 py-1 text-xs font-semibold text-brand-black">
                        {isAr ? currentSeason.priceAr : currentSeason.priceEn}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-brand-black/80 sm:text-base">
                      {isAr ? currentSeason.descAr : currentSeason.descEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIdx(activeSeason)}
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brand-dustyPurple/50 bg-brand-white px-4 py-2 text-xs font-semibold text-brand-black transition-colors hover:border-brand-dustyPink hover:bg-brand-dustyPink sm:self-auto"
                  >
                    <span>{isAr ? 'تكبير العرض' : 'View Poster'}</span>
                    <Expand className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right: Curated 4-Season Index Selector */}
              <div className="flex flex-col justify-center divide-y divide-brand-roseBeige/60 border-t border-brand-roseBeige/60 bg-brand-white lg:col-span-5 lg:border-s lg:border-t-0">
                {SEASONAL_EDITIONS.map((item, idx) => {
                  const isActive = idx === activeSeason;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSeason(idx)}
                      onMouseEnter={() => setActiveSeason(idx)}
                      className={`group relative flex w-full items-center gap-4 px-5 py-4 text-start transition-all duration-300 sm:px-6 sm:py-5 ${
                        isActive
                          ? 'bg-brand-roseBeige/25'
                          : 'bg-brand-white hover:bg-brand-roseBeige/15'
                      }`}
                    >
                      {/* Active Vertical Accent Bar */}
                      <span
                        className={`absolute inset-y-0 start-0 w-1 transition-all duration-300 ${
                          isActive ? 'bg-brand-dustyPink' : 'bg-transparent'
                        }`}
                        aria-hidden="true"
                      />

                      {/* Miniature Framed Thumbnail */}
                      <div
                        className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl border transition-all duration-300 sm:h-16 sm:w-24 ${
                          isActive
                            ? 'border-brand-dustyPink shadow-subtle'
                            : 'border-brand-roseBeige/70 opacity-80 group-hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Edition Details */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-serif text-xs font-semibold tracking-wider ${
                              isActive ? 'text-brand-dustyPink' : 'text-brand-dustyPurple'
                            }`}
                          >
                            {isAr ? item.numAr : item.numEn}
                          </span>
                          <span className="rounded-full bg-brand-roseBeige/40 px-2.5 py-0.5 text-[11px] font-semibold text-brand-black">
                            {isAr ? item.priceAr : item.priceEn}
                          </span>
                        </div>
                        <h4
                          className={`mt-1 truncate font-serif text-lg font-medium transition-colors sm:text-xl ${
                            isActive
                              ? 'text-brand-dustyPurple'
                              : 'text-brand-black group-hover:text-brand-dustyPurple'
                          }`}
                        >
                          {isAr ? item.ar : item.en}
                        </h4>
                        <p className="mt-0.5 line-clamp-1 text-xs text-brand-black/70">
                          {isAr ? item.descAr : item.descEn}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Occasions — Soft Pastel Rose Beige Band (Calm breathing space before gradient) */}
      <section className="border-b border-brand-roseBeige/60 bg-brand-roseBeige/25 py-12 text-brand-black lg:py-16">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <p className="eyebrow">{t.occasions}</p>
              <h2 className="mt-2.5 font-serif text-3xl font-medium text-brand-black sm:text-4xl lg:text-5xl">
                {t.cateringTitle}
              </h2>
              <p className="mt-4 text-base leading-[1.85] text-brand-black/80 sm:text-lg">
                {t.cateringDesc}
              </p>

              <Link
                to="/occasions"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-dustyPurple px-6 py-3 text-sm font-medium text-brand-white shadow-subtle transition-all duration-300 hover:bg-brand-dustyPink hover:text-brand-black"
              >
                <span>{t.exploreOccasions}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </Reveal>

            <Reveal delay={80} className="order-1 lg:order-2 lg:col-span-6">
              <EditorialImage
                asset={SITE_IMAGES.cateringBanner}
                aspectClassName="aspect-[16/10]"
                className="rounded-3xl border border-brand-roseBeige/70 shadow-editorial"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Our Baking Promise — Signature Pink → Purple → Lavender Jewel Band */}
      <section
        className="border-b border-brand-mauve/40 py-12 text-brand-white lg:py-16"
        style={{
          background: 'linear-gradient(135deg, #E88FA8 0%, #997895 52%, #8670B0 100%)',
        }}
      >
        <div className="container-editorial">
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-light">{t.ourStandard}</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-brand-white sm:text-4xl lg:text-5xl">
                {t.ourBakingPromise}
              </h2>
            </div>

            <Link
              to="/our-standard"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand-white px-6 py-3 text-sm font-medium text-brand-black shadow-subtle transition-all duration-300 hover:bg-brand-softPink md:self-auto"
            >
              <span>{t.readStandard}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Reveal key={item.title} delay={idx * 70} className="h-full">
                  <div className="flex h-full flex-col items-start rounded-2xl border border-brand-white/40 bg-brand-white p-6 text-brand-black shadow-editorial transition-all duration-300 hover:-translate-y-1">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-dustyPurple text-brand-white shadow-subtle">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-medium text-brand-black">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-black/80 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Connect With Us — Clean White Band Right Before Dusty Purple Footer */}
      <section className="bg-brand-white py-12 lg:py-16">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{isAr ? 'تابع بيكولوجي' : 'Follow Bakeology'}</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-brand-black sm:text-4xl lg:text-5xl">
              {isAr ? 'تواصل معنا' : 'Connect With Us'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-black/80 sm:text-lg">
              {isAr
                ? 'مخبوزاتنا اليومية، الإصدارات الموسمية، ولحظات من خلف الركن عبر قنواتنا الرسمية.'
                : 'Daily bakes, seasonal editions, and behind-the-counter moments across our official channels.'}
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-8">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${isAr ? channel.arName : channel.name} — ${channel.handle}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-brand-roseBeige/75 bg-brand-white px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-dustyPurple hover:bg-brand-dustyPurple hover:shadow-editorial"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-dustyPurple text-brand-white transition-colors duration-300 group-hover:bg-brand-white group-hover:text-brand-dustyPurple">
                      {channel.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-brand-black transition-colors duration-300 group-hover:text-brand-white">
                        {isAr ? channel.arName : channel.name}
                      </p>
                      <p
                        className="truncate text-xs text-brand-dustyPurple transition-colors duration-300 group-hover:text-brand-softPink"
                        dir="ltr"
                      >
                        {channel.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-dustyPink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-softPink" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox for Seasonal Posters with Prev/Next Navigation */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={SEASONAL_EDITIONS[lightboxIdx].en}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border-2 border-brand-dustyPink bg-brand-black p-2.5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-black/85 text-brand-white transition-colors hover:bg-brand-dustyPink hover:text-brand-black"
              aria-label="Close fullscreen view"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={SEASONAL_EDITIONS[lightboxIdx].src}
              alt={SEASONAL_EDITIONS[lightboxIdx].alt}
              className="aspect-[16/9] max-h-[76dvh] w-full rounded-2xl object-contain"
            />

            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 text-brand-white">
              <div>
                <p className="font-serif text-xl font-medium">
                  {isAr ? SEASONAL_EDITIONS[lightboxIdx].ar : SEASONAL_EDITIONS[lightboxIdx].en}
                </p>
                <p className="text-xs text-brand-white/80">
                  {isAr ? SEASONAL_EDITIONS[lightboxIdx].descAr : SEASONAL_EDITIONS[lightboxIdx].descEn}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + SEASONAL_EDITIONS.length) % SEASONAL_EDITIONS.length
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-white/35 text-brand-white transition-colors hover:bg-brand-dustyPink hover:text-brand-black"
                  aria-label="Previous seasonal edition"
                >
                  <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % SEASONAL_EDITIONS.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-white/35 text-brand-white transition-colors hover:bg-brand-dustyPink hover:text-brand-black"
                  aria-label="Next seasonal edition"
                >
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
