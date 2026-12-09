import React from 'react';
import { EditorialImage } from '../components/common/EditorialImage';
import { Reveal } from '../components/common/Reveal';
import { COLLECTIONS } from '../data/collections';
import { COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const AR_NUM = ['٠١', '٠٢', '٠٣', '٠٤', '٠٥', '٠٦'];

export const Collections: React.FC = () => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const t = COPY[lang].collectionsPage;
  useDocumentTitle(t.title, t.subtitle);

  const getCopy = (id: string, fallback: { title: string; description: string }) =>
    t.items[id] ?? fallback;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-ivory text-espresso">
      {/* ================= SERENE EDITORIAL MASTHEAD ================= */}
      <section className="border-b border-caramel-gold/30 bg-ivory py-12 sm:py-16">
        <div className="container-editorial text-center">
          <Reveal>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-espresso sm:mt-5 sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              {t.title}
            </h1>

            <div
              className="mx-auto my-6 h-8 w-px bg-caramel-gold/75 sm:my-8 sm:h-10"
              aria-hidden="true"
            />

            <p className="mx-auto max-w-xl font-serif text-lg italic leading-relaxed text-caramel sm:text-xl lg:text-2xl">
              {t.subtitle}
            </p>
          </Reveal>

          {/* Whisper-thin Editorial Index */}
          <Reveal delay={120}>
            <nav
              aria-label={t.title}
              className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-2.5 border-t border-caramel-gold/25 pt-6 sm:mt-12 sm:gap-x-6 sm:gap-y-3 sm:pt-8"
            >
              {COLLECTIONS.map((col, idx) => {
                const text = getCopy(col.id, col);
                return (
                  <React.Fragment key={col.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(col.id)}
                      className="group inline-flex items-baseline gap-2 py-1 text-sm text-espresso/80 transition-colors duration-300 hover:text-caramel"
                    >
                      <span className="font-serif text-xs tracking-[0.18em] text-caramel-gold">
                        {isAr ? AR_NUM[idx] : ROMAN[idx]}
                      </span>
                      <span className="font-serif text-lg tracking-wide group-hover:underline underline-offset-8 decoration-caramel-gold/70">
                        {text.title}
                      </span>
                    </button>
                    {idx < COLLECTIONS.length - 1 && (
                      <span
                        className="hidden h-1 w-1 rounded-full bg-caramel-gold/60 sm:inline-block"
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* ================= SIX UNHURRIED EDITORIAL PLATES ================= */}
      <div>
        {COLLECTIONS.map((col, idx) => {
          const text = getCopy(col.id, col);
          const isEven = idx % 2 === 1;

          return (
            <section
              key={col.id}
              id={col.id}
              className={`scroll-mt-24 border-b py-10 sm:py-14 ${
                isEven
                  ? 'border-brand-mauve/40 bg-brand-dustyPurple text-brand-white'
                  : 'border-caramel-gold/25 bg-ivory text-espresso'
              }`}
            >
              <div className="container-editorial">
                <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14 xl:max-w-7xl xl:gap-16">
                  {/* Fine-Art Framed Photograph */}
                  <Reveal
                    className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div
                      className={`group overflow-hidden border p-3 sm:p-4 ${
                        isEven
                          ? 'border-brand-white/30 bg-brand-white'
                          : 'border-caramel-gold/35 bg-brand-roseBeige/35'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <EditorialImage
                          asset={col.image}
                          priority
                          aspectClassName="aspect-[4/3]"
                          imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </Reveal>

                  {/* Quiet Editorial Typography */}
                  <Reveal
                    delay={120}
                    className={`lg:col-span-6 ${
                      isEven ? 'lg:order-1 lg:pe-8' : 'lg:order-2 lg:ps-8'
                    }`}
                  >
                    <div className="max-w-lg">
                      <p
                        className={`font-serif text-sm tracking-[0.26em] ${
                          isEven ? 'text-brand-softPink' : 'text-caramel-gold'
                        }`}
                      >
                        {isAr ? AR_NUM[idx] : ROMAN[idx]}
                      </p>

                      <h2
                        className={`mt-3 font-serif text-3xl font-normal leading-[1.12] sm:mt-4 sm:text-4xl lg:text-5xl ${
                          isEven ? 'text-brand-white' : 'text-espresso'
                        }`}
                      >
                        {text.title}
                      </h2>

                      <div
                        className={`my-5 h-px w-12 sm:my-7 ${
                          isEven ? 'bg-brand-softPink' : 'bg-caramel-gold'
                        }`}
                        aria-hidden="true"
                      />

                      <p
                        className={`text-sm leading-[1.95] sm:text-base lg:text-lg ${
                          isEven ? 'text-brand-white/90' : 'text-espresso-soft'
                        }`}
                      >
                        {text.description}
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ================= QUIET CLOSING COLOPHON ================= */}
      <section className="bg-ivory py-10 sm:py-14">
        <div className="container-editorial">
          <Reveal>
            <div className="mx-auto max-w-3xl border-y border-caramel-gold/45 py-10 text-center sm:py-12">
              <p className="font-serif text-xl italic leading-relaxed text-espresso sm:text-2xl">
                {t.note}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
