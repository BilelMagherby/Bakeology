import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Wheat } from 'lucide-react';
import { EditorialImage } from '../components/common/EditorialImage';
import { Reveal } from '../components/common/Reveal';
import { COLLECTIONS } from '../data/collections';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const pad = (n: number) => String(n).padStart(2, '0');
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/* ---------- Rotating circular badge ---------- */
const SpinningBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative ${className}`}>
    <svg
      viewBox="0 0 200 200"
      className="h-full w-full animate-spin-slow motion-reduce:animate-none"
      aria-hidden="true"
    >
      <defs>
        <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <circle cx="100" cy="100" r="99" fill="#F6EFDF" />
      <text
        fill="#B5783F"
        style={{ fontSize: '15.5px', letterSpacing: '4.2px', fontWeight: 600 }}
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        <textPath href="#badge-circle">ARTISAN BAKERY · BRUNCH · VIENNOISERIE ·</textPath>
      </text>
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <Wheat className="h-8 w-8 text-caramel-gold sm:h-10 sm:w-10" strokeWidth={1.4} />
    </div>
  </div>
);

/* ============================================================ */

export const Collections: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].collectionsPage;
  useDocumentTitle(t.title, t.subtitle);

  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const chaptersRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Hero entrance
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Active chapter tracking
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sectionRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Reading progress across the chapters
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = chaptersRef.current;
      const bar = progressRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Keep the active pill centred in the index bar on small screens
  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRefs.current[active];
    if (nav && pill && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({
        left: pill.offsetLeft - nav.clientWidth / 2 + pill.clientWidth / 2,
        behavior: 'smooth',
      });
    }
  }, [active]);

  const goTo = (idx: number) => {
    sectionRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const heroTiles = [
    { asset: COLLECTIONS[0].image, cls: 'left-0 top-[10%] w-[56%] aspect-[4/5]', delay: 0, float: '0s' },
    { asset: COLLECTIONS[4].image, cls: 'right-0 top-0 w-[42%] aspect-[3/4]', delay: 180, float: '-2.5s' },
    { asset: COLLECTIONS[1].image, cls: 'right-[8%] bottom-0 w-[48%] aspect-[4/3]', delay: 360, float: '-5s' },
  ];

  return (
    <div className="bg-ivory">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-espresso text-ivory">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 70% at 85% 30%, rgba(201,155,104,0.22) 0%, rgba(201,155,104,0) 60%), radial-gradient(50% 60% at 0% 100%, rgba(167,161,122,0.18) 0%, rgba(167,161,122,0) 60%)',
          }}
          aria-hidden="true"
        />

        <div className="container-editorial relative grid grid-cols-1 items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
          {/* Copy */}
          <div className="lg:col-span-6">
            <p
              className="eyebrow-light transition-all duration-700"
              style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'none' : 'translateY(10px)' }}
            >
              {t.eyebrow}
            </p>

            <h1 className="mt-5 font-serif text-[3.4rem] font-medium leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.5rem]">
              <span className="block overflow-hidden pb-2">
                <span
                  className="block"
                  style={{
                    transform: mounted ? 'translateY(0)' : 'translateY(110%)',
                    transition: `transform 1100ms ${EASE} 150ms`,
                  }}
                >
                  {t.title}
                </span>
              </span>
            </h1>

            <div
              className="mt-8 transition-all duration-1000"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'none' : 'translateY(14px)',
                transitionDelay: '520ms',
              }}
            >
              <p className="max-w-md font-serif text-xl italic text-ivory/85 sm:text-2xl">
                {t.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => goTo(0)}
              className="group mt-12 inline-flex items-center gap-4 transition-all duration-1000"
              style={{ opacity: mounted ? 1 : 0, transitionDelay: '760ms' }}
              aria-label="Scroll to the collections"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-caramel-gold/60 transition-colors duration-300 group-hover:bg-caramel-gold">
                <ArrowDown className="h-4 w-4 text-caramel-gold transition-colors group-hover:text-espresso-deep motion-safe:animate-bounce" />
              </span>
              <span className="font-serif text-lg tabular-nums tracking-[0.2em] text-ivory/70">
                01 — {pad(COLLECTIONS.length)}
              </span>
            </button>
          </div>

          {/* Floating collage */}
          <div className="relative h-[380px] sm:h-[500px] lg:col-span-6 lg:h-[600px]">
            {heroTiles.map((tile, i) => (
              <div
                key={i}
                className={`absolute ${tile.cls}`}
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.96)',
                  transition: `opacity 1200ms ${EASE} ${300 + tile.delay}ms, transform 1400ms ${EASE} ${300 + tile.delay}ms`,
                }}
              >
                <div
                  className="relative h-full w-full animate-float motion-reduce:animate-none"
                  style={{ animationDelay: tile.float }}
                >
                  <span
                    className="absolute -inset-2.5 border border-caramel-gold/35 sm:-inset-3"
                    aria-hidden="true"
                  />
                  <EditorialImage
                    asset={tile.asset}
                    priority
                    className="h-full w-full shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]"
                  />
                </div>
              </div>
            ))}

            <SpinningBadge className="absolute bottom-[4%] left-[30%] z-10 h-28 w-28 drop-shadow-xl sm:h-36 sm:w-36" />
          </div>
        </div>
      </section>

      {/* ================= STICKY INDEX ================= */}
      <div className="sticky top-20 z-30 border-b border-caramel/20 bg-ivory/90 backdrop-blur-md">
        <div className="container-editorial">
          <div
            ref={navRef}
            className="relative flex gap-1 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {COLLECTIONS.map((c, idx) => (
              <button
                key={c.id}
                ref={(el) => {
                  pillRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => goTo(idx)}
                className={`group flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-500 ${
                  active === idx
                    ? 'bg-espresso text-ivory shadow-subtle'
                    : 'text-espresso/65 hover:bg-ivory-warm hover:text-espresso'
                }`}
              >
                <span
                  className={`font-serif text-sm tabular-nums tracking-normal ${
                    active === idx ? 'text-caramel-gold' : 'text-caramel/70'
                  }`}
                >
                  {pad(idx + 1)}
                </span>
                {(t.items[c.id]?.title ?? c.title)}
              </button>
            ))}
          </div>
        </div>
        {/* Reading progress */}
        <div className="h-[2px] w-full bg-caramel/10">
          <div
            ref={progressRef}
            className="h-full origin-left bg-caramel-gold"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>

      {/* ================= CHAPTERS ================= */}
      <div ref={chaptersRef}>
        {COLLECTIONS.map((collection, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={collection.id}
              id={collection.id}
              data-index={idx}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              className={`relative scroll-mt-40 overflow-hidden py-20 sm:py-24 lg:py-32 ${
                reversed ? 'bg-ivory-warm' : 'bg-ivory'
              }`}
            >
              <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
                {/* Photograph */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <Reveal>
                    <div className="group relative">
                      <EditorialImage
                        asset={collection.image}
                        priority
                        aspectClassName="aspect-[4/3] w-full shadow-editorial lg:aspect-[16/12]"
                        imgClassName="group-hover:scale-105"
                      />
                      <span
                        className={`absolute -bottom-4 hidden h-24 w-24 border-b-2 border-caramel-gold sm:block ${
                          reversed ? '-left-4 border-l-2' : '-right-4 border-r-2'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </Reveal>
                </div>

                {/* Copy */}
                <div className={`relative lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <span
                    className="pointer-events-none absolute -top-20 left-0 select-none font-serif text-[8rem] font-semibold leading-none text-transparent sm:-top-24 sm:text-[10rem] lg:-top-32 lg:text-[13rem]"
                    style={{ WebkitTextStroke: '1.5px rgba(201,155,104,0.45)' }}
                    aria-hidden="true"
                  >
                    {pad(idx + 1)}
                  </span>

                  <Reveal className="relative">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-lg tabular-nums text-caramel-gold">
                        {pad(idx + 1)}
                      </span>
                      <span className="h-px w-10 bg-caramel-gold/60" />
                      <span className="font-serif text-lg tabular-nums text-espresso-muted/60">
                        {pad(COLLECTIONS.length)}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={120} className="relative">
                    <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.05] text-caramel sm:text-5xl lg:text-6xl">
                      {t.items[collection.id]?.title ?? collection.title}
                    </h2>
                  </Reveal>

                  <Reveal delay={240} className="relative">
                    <p className="mt-6 max-w-md text-lg leading-[1.8] text-espresso-soft">
                      {t.items[collection.id]?.description ?? collection.description}
                    </p>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ================= CLOSING BAND ================= */}
      <section className="relative overflow-hidden bg-espresso py-20 text-ivory sm:py-28">
        <div className="animate-bakeology-marquee" aria-hidden="true">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {Array.from({ length: 3 }).flatMap((_, r) =>
                ['Dine-in', 'Takeaway', 'Gift Boxes'].map((word) => (
                  <span key={`${dup}-${r}-${word}`} className="flex items-center">
                    <span
                      className="px-8 font-serif text-6xl font-medium uppercase tracking-wide text-transparent sm:text-8xl"
                      style={{ WebkitTextStroke: '1.2px rgba(201,155,104,0.7)' }}
                    >
                      {word}
                    </span>
                    <Wheat className="h-8 w-8 text-caramel-gold/70 sm:h-10 sm:w-10" strokeWidth={1.3} />
                  </span>
                ))
              )}
            </div>
          ))}
        </div>

        <Reveal className="container-editorial mt-14 sm:mt-20">
          <p className="mx-auto max-w-3xl text-center font-serif text-2xl leading-relaxed text-ivory/90 sm:text-3xl">
            {t.note}
          </p>
        </Reveal>
      </section>
    </div>
  );
};
